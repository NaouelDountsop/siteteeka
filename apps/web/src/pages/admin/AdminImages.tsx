import { useEffect, useState, type FormEvent } from 'react';
import {
  adminApi,
  type AdminImageRecord,
  type AdminProductRecord,
  type ImageInput,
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

export default function AdminImages() {
  const { adminKey } = useAdminSession();
  const [rows, setRows] = useState<AdminImageRecord[]>([]);
  const [products, setProducts] = useState<AdminProductRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    Promise.all([adminApi.images.list(adminKey), adminApi.products.list(adminKey)])
      .then(([images, nextProducts]) => {
        if (!active) return;
        setRows(images);
        setProducts(nextProducts);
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

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey) return;

    const f = new FormData(e.currentTarget);
    const altText = String(f.get('altText') ?? '').trim();
    const payload: ImageInput = {
      productId: String(f.get('productId') ?? ''),
      url: String(f.get('url') ?? '').trim(),
      altText: altText || null,
      isPrimary: f.get('isPrimary') === 'on',
    };

    setError('');
    try {
      const created = await adminApi.images.create(adminKey, payload);
      setRows((current) => [...current, created]);
      setNotice(`Image ajoutée à « ${created.product?.name ?? 'un produit'} ».`);
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const setPrimary = async (row: AdminImageRecord) => {
    if (!adminKey) return;
    try {
      const updated = await adminApi.images.update(adminKey, row.id, { isPrimary: true });
      setRows((current) => current.map((item) => ({ ...item, isPrimary: item.id === updated.id ? true : item.product?.id === updated.product?.id ? false : item.isPrimary })));
      setNotice(`Image principale mise à jour pour « ${updated.product?.name ?? 'le produit'} ».`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (row: AdminImageRecord) => {
    if (!adminKey || !window.confirm('Supprimer cette image ?')) return;
    try {
      await adminApi.images.remove(adminKey, row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      setNotice('Image supprimée.');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Images" subtitle="Chargement des images…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Images"
        subtitle="Associez des visuels aux fiches produits."
        action={<button onClick={() => setModalOpen(true)} className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">+ Ajouter une image</button>}
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !modalOpen && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((row) => (
          <AdminCard key={row.id} className="overflow-hidden">
            <div className="grid h-40 place-items-center bg-sky/60 text-night/40">
              <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 5h18v14H3V5Zm4 10 4-5 3 3 3-4 4 6H7Z" /></svg>
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-night">{row.product?.name ?? 'Produit supprimé'}</p>
                  <p className="truncate text-xs text-night/50">{row.url}</p>
                </div>
                {row.isPrimary && <AdminBadge tone="warning">Principale</AdminBadge>}
              </div>
              <p className="mt-3 text-sm text-night/60">{row.altText || 'Aucun texte alternatif'}</p>
              <div className="mt-4 flex gap-2">
                {!row.isPrimary && <button onClick={() => setPrimary(row)} className="rounded-lg px-2 py-1 text-sm font-semibold text-deep hover:bg-sky">Définir principale</button>}
                <button onClick={() => remove(row)} className="rounded-lg px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50">Supprimer</button>
              </div>
            </div>
          </AdminCard>
        ))}
      </div>

      {modalOpen && (
        <AdminModal title="Ajouter une image" subtitle="L’URL de l’image est enregistrée dans l’API." onClose={() => setModalOpen(false)}>
          <form onSubmit={submit} className="space-y-4">
            <AdminField label="Produit">
              <select name="productId" required className={adminInputClass}>
                <option value="">Choisir un produit</option>
                {products.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </AdminField>
            <AdminField label="URL de l'image"><input name="url" required className={adminInputClass} placeholder="/images/produit.jpeg" /></AdminField>
            <AdminField label="Texte alternatif"><input name="altText" className={adminInputClass} /></AdminField>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" name="isPrimary" className="h-4 w-4 accent-[#f2a900]" /> Image principale</label>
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
