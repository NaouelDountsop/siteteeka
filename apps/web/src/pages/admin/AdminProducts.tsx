import { useEffect, useState, type FormEvent } from 'react';
import {
  adminApi,
  type AdminBrandRecord,
  type AdminCategoryRecord,
  type AdminProductRecord,
  type ProductInput,
} from '../../api';
import { useAdminSession } from '../../components/admin/useAdminSession';
import AdminShell, {
  AdminBadge,
  AdminCard,
  AdminField,
  AdminModal,
  AdminPageHeader,
  adminInputClass,
} from '../../components/admin/AdminShell';

export default function AdminProducts() {
  const { adminKey } = useAdminSession();
  const [products, setProducts] = useState<AdminProductRecord[]>([]);
  const [categories, setCategories] = useState<AdminCategoryRecord[]>([]);
  const [brands, setBrands] = useState<AdminBrandRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminProductRecord | null>(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Toutes');

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    Promise.all([
      adminApi.products.list(adminKey),
      adminApi.categories.list(adminKey),
      adminApi.brands.list(adminKey),
    ])
      .then(([nextProducts, nextCategories, nextBrands]) => {
        if (!active) return;
        setProducts(nextProducts);
        setCategories(nextCategories);
        setBrands(nextBrands);
      })
      .catch((err) => {
        if (active) setError((err as Error).message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [adminKey]);

  const filtered = products.filter((product) => {
    const matchSearch = `${product.name} ${product.reference}`.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'Toutes' || product.category?.name === categoryFilter;
    return matchSearch && matchCategory;
  });

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (product: AdminProductRecord) => {
    setEditing(product);
    setModalOpen(true);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey) return;

    const f = new FormData(e.currentTarget);
    const slug = String(f.get('slug') ?? '').trim();
    const description = String(f.get('description') ?? '').trim();
    const internalPrice = String(f.get('internalPrice') ?? '').trim();

    const payload: ProductInput = {
      reference: String(f.get('reference') ?? '').trim(),
      name: String(f.get('name') ?? '').trim(),
      unit: String(f.get('unit') ?? 'UNITE'),
      isPublished: f.get('isPublished') === 'on',
      isFeatured: f.get('isFeatured') === 'on',
      categoryId: String(f.get('categoryId') ?? ''),
      brandId: String(f.get('brandId') ?? '') || null,
      internalPrice: internalPrice ? Number(internalPrice) : null,
      description: description || null,
    };
    if (slug) payload.slug = slug;

    setError('');
    try {
      if (editing) {
        const updated = await adminApi.products.update(adminKey, editing.id, payload);
        setProducts((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setNotice(`Produit « ${updated.name} » mis à jour.`);
      } else {
        const created = await adminApi.products.create(adminKey, payload);
        setProducts((current) => [created, ...current]);
        setNotice(`Produit « ${created.name} » créé.`);
      }
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (product: AdminProductRecord) => {
    if (!adminKey || !window.confirm(`Supprimer « ${product.name} » ?`)) return;
    try {
      await adminApi.products.remove(adminKey, product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setNotice(`Produit « ${product.name} » supprimé.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Produits" subtitle="Chargement du catalogue…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Produits"
        subtitle="Créez et organisez les fiches du catalogue TEEKA."
        action={<button onClick={openCreate} className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">+ Nouveau produit</button>}
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !modalOpen && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <AdminCard className="mb-5 p-4">
        <div className="grid gap-3 sm:grid-cols-[1fr_220px_auto]">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un produit ou une référence…" className={adminInputClass} />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className={adminInputClass}>
            <option>Toutes</option>
            {categories.map((item) => <option key={item.id}>{item.name}</option>)}
          </select>
          <button className="rounded-lg border border-night/15 px-4 py-2 text-sm font-semibold text-night/70">Filtrer</button>
        </div>
      </AdminCard>

      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-night/5 text-xs uppercase tracking-wide text-night/50">
              <tr>
                <th className="px-6 py-3">Produit</th>
                <th className="px-6 py-3">Catégorie</th>
                <th className="px-6 py-3">Marque</th>
                <th className="px-6 py-3">Prix interne</th>
                <th className="px-6 py-3">Statut</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-paper/70">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-night">{product.name}</p>
                    <p className="text-xs text-night/50">{product.reference} · {product.images.length} image(s)</p>
                  </td>
                  <td className="px-6 py-4 text-night/70">{product.category?.name ?? '—'}</td>
                  <td className="px-6 py-4 text-night/70">{product.brand?.name ?? '—'}</td>
                  <td className="px-6 py-4 font-semibold text-night">{product.internalPrice ?? '—'}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      <AdminBadge tone={product.isPublished ? 'success' : 'warning'}>{product.isPublished ? 'Publié' : 'Brouillon'}</AdminBadge>
                      {product.isFeatured && <AdminBadge tone="info">À la une</AdminBadge>}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openEdit(product)} className="rounded-lg px-2 py-1 text-sm font-semibold text-deep hover:bg-sky">Modifier</button>
                    <button onClick={() => remove(product)} className="rounded-lg px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {modalOpen && (
        <AdminModal
          title={editing ? 'Modifier le produit' : 'Nouveau produit'}
          subtitle={editing ? 'Mise à jour de la fiche via l’API.' : 'La fiche sera enregistrée dans la base de données.'}
          onClose={() => setModalOpen(false)}
        >
          <form key={editing?.id ?? 'new'} onSubmit={submit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Nom du produit"><input name="name" required defaultValue={editing?.name ?? ''} className={adminInputClass} placeholder="Ex. Panneau monocristallin 580 W" /></AdminField>
              <AdminField label="Référence"><input name="reference" required defaultValue={editing?.reference ?? ''} className={adminInputClass} placeholder="Ex. SOL-580-01" /></AdminField>
              <AdminField label="Slug" hint="Laissez vide pour génération automatique."><input name="slug" defaultValue={editing?.slug ?? ''} className={adminInputClass} placeholder="Généré automatiquement" /></AdminField>
              <AdminField label="Unité"><select name="unit" defaultValue={editing?.unit ?? 'UNITE'} className={adminInputClass}><option>UNITE</option><option>KIT</option><option>METRE</option><option>BOITE</option></select></AdminField>
            </div>

            <AdminField label="Description"><textarea name="description" rows={3} defaultValue={editing?.description ?? ''} className={adminInputClass} placeholder="Description publique du produit…" /></AdminField>

            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Catégorie">
                <select name="categoryId" required defaultValue={editing?.category?.id ?? categories[0]?.id ?? ''} className={adminInputClass}>
                  {categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </AdminField>
              <AdminField label="Marque">
                <select name="brandId" defaultValue={editing?.brand?.id ?? ''} className={adminInputClass}>
                  <option value="">Aucune</option>
                  {brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </AdminField>
            </div>

            <AdminField label="Prix interne (FCFA)" hint="Visible uniquement dans l'administration.">
              <input name="internalPrice" type="number" min="0" step="0.01" defaultValue={editing?.internalPrice ?? ''} className={adminInputClass} placeholder="Ex. 185000" />
            </AdminField>

            <div className="flex flex-wrap gap-6 rounded-xl bg-paper p-4">
              <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="isPublished" defaultChecked={editing?.isPublished ?? false} className="h-4 w-4 accent-[#f2a900]" /> Publier le produit</label>
              <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="isFeatured" defaultChecked={editing?.isFeatured ?? false} className="h-4 w-4 accent-[#f2a900]" /> Mettre à la une</label>
            </div>

            <div className="rounded-xl border border-dashed border-night/20 bg-paper p-6 text-center">
              <p className="text-sm font-semibold text-night">Ajouter des images</p>
              <p className="mt-1 text-xs text-night/50">Utilisez la page Images pour lier des visuels au produit.</p>
            </div>

            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

            <div className="flex justify-end gap-3 border-t border-night/10 pt-4">
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-night/15 px-5 py-2.5 text-sm font-semibold">Annuler</button>
              <button type="submit" className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">Enregistrer</button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminShell>
  );
}
