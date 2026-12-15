import { useEffect, useState, type FormEvent } from 'react';
import {
  adminApi,
  type AdminCategoryRecord,
  type AdminProductRecord,
  type CategoryInput,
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

export default function AdminCategories() {
  const { adminKey } = useAdminSession();
  const [rows, setRows] = useState<AdminCategoryRecord[]>([]);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategoryRecord | null>(null);

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    Promise.all([adminApi.categories.list(adminKey), adminApi.products.list(adminKey)])
      .then(([categories, products]) => {
        if (!active) return;
        setRows(categories);
        const counts: Record<string, number> = {};
        products.forEach((product: AdminProductRecord) => {
          if (product.category?.id) counts[product.category.id] = (counts[product.category.id] ?? 0) + 1;
        });
        setProductCounts(counts);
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

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (row: AdminCategoryRecord) => {
    setEditing(row);
    setModalOpen(true);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey) return;

    const f = new FormData(e.currentTarget);
    const slug = String(f.get('slug') ?? '').trim();
    const description = String(f.get('description') ?? '').trim();
    const payload: CategoryInput = {
      name: String(f.get('name') ?? '').trim(),
      isActive: f.get('isActive') === 'on',
      parentId: String(f.get('parentId') ?? '') || null,
      description: description || null,
    };
    if (slug) payload.slug = slug;

    setError('');
    try {
      if (editing) {
        const updated = await adminApi.categories.update(adminKey, editing.id, payload);
        setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setNotice(`Catégorie « ${updated.name} » mise à jour.`);
      } else {
        const created = await adminApi.categories.create(adminKey, payload);
        setRows((current) => [...current, created]);
        setNotice(`Catégorie « ${created.name} » créée.`);
      }
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (row: AdminCategoryRecord) => {
    if (!adminKey || !window.confirm(`Supprimer « ${row.name} » ?`)) return;
    try {
      await adminApi.categories.remove(adminKey, row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      setNotice(`Catégorie « ${row.name} » supprimée.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Catégories" subtitle="Chargement des catégories…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Catégories"
        subtitle="Organisez le catalogue par familles et sous-catégories."
        action={<button onClick={openCreate} className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">+ Nouvelle catégorie</button>}
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !modalOpen && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-night/5 text-xs uppercase tracking-wide text-night/50">
              <tr><th className="px-6 py-3">Nom</th><th className="px-6 py-3">Slug</th><th className="px-6 py-3">Produits</th><th className="px-6 py-3">Statut</th><th className="px-6 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-paper/70">
                  <td className="px-6 py-4 font-semibold text-night">{row.name}</td>
                  <td className="px-6 py-4 text-night/60">/{row.slug}</td>
                  <td className="px-6 py-4 text-night/70">{productCounts[row.id] ?? 0}</td>
                  <td className="px-6 py-4"><AdminBadge tone={row.isActive ? 'success' : 'neutral'}>{row.isActive ? 'Active' : 'Inactive'}</AdminBadge></td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openEdit(row)} className="rounded-lg px-2 py-1 text-sm font-semibold text-deep hover:bg-sky">Modifier</button>
                    <button onClick={() => remove(row)} className="rounded-lg px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {modalOpen && (
        <AdminModal
          title={editing ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
          subtitle="Les modifications sont enregistrées via l’API."
          onClose={() => setModalOpen(false)}
        >
          <form key={editing?.id ?? 'new'} onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Nom"><input name="name" required defaultValue={editing?.name ?? ''} className={adminInputClass} /></AdminField>
              <AdminField label="Slug" hint="Laissez vide pour génération automatique."><input name="slug" defaultValue={editing?.slug ?? ''} className={adminInputClass} placeholder="ex. accessoires-solaires" /></AdminField>
            </div>
            <AdminField label="Catégorie parente">
              <select name="parentId" defaultValue={editing?.parent?.id ?? ''} className={adminInputClass}>
                <option value="">Aucune</option>
                {rows.filter((item) => item.id !== editing?.id).map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
              </select>
            </AdminField>
            <AdminField label="Description"><textarea name="description" rows={3} defaultValue={editing?.description ?? ''} className={adminInputClass} /></AdminField>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="isActive" defaultChecked={editing?.isActive ?? true} className="h-4 w-4 accent-[#f2a900]" /> Catégorie active</label>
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
