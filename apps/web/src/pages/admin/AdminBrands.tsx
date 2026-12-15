import { useEffect, useState, type FormEvent } from 'react';
import { adminApi, type AdminBrandRecord, type BrandInput } from '../../api';
import { useAdminSession } from '../../components/admin/useAdminSession';
import AdminShell, {
  AdminCard,
  AdminField,
  AdminModal,
  AdminPageHeader,
  adminInputClass,
} from '../../components/admin/AdminShell';

export default function AdminBrands() {
  const { adminKey } = useAdminSession();
  const [rows, setRows] = useState<AdminBrandRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBrandRecord | null>(null);

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    adminApi.brands.list(adminKey)
      .then((brands) => {
        if (active) setRows(brands);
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

  const openEdit = (row: AdminBrandRecord) => {
    setEditing(row);
    setModalOpen(true);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey) return;

    const f = new FormData(e.currentTarget);
    const slug = String(f.get('slug') ?? '').trim();
    const logoUrl = String(f.get('logoUrl') ?? '').trim();
    const websiteUrl = String(f.get('websiteUrl') ?? '').trim();
    const payload: BrandInput = {
      name: String(f.get('name') ?? '').trim(),
      logoUrl: logoUrl || null,
      websiteUrl: websiteUrl || null,
    };
    if (slug) payload.slug = slug;

    setError('');
    try {
      if (editing) {
        const updated = await adminApi.brands.update(adminKey, editing.id, payload);
        setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setNotice(`Marque « ${updated.name} » mise à jour.`);
      } else {
        const created = await adminApi.brands.create(adminKey, payload);
        setRows((current) => [...current, created]);
        setNotice(`Marque « ${created.name} » créée.`);
      }
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (row: AdminBrandRecord) => {
    if (!adminKey || !window.confirm(`Supprimer « ${row.name} » ?`)) return;
    try {
      await adminApi.brands.remove(adminKey, row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      setNotice(`Marque « ${row.name} » supprimée.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Marques" subtitle="Chargement des marques…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Marques"
        subtitle="Gérez les fabricants associés aux produits."
        action={<button onClick={openCreate} className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">+ Nouvelle marque</button>}
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !modalOpen && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((brand) => (
          <AdminCard key={brand.id} className="p-5">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-sky font-display text-lg font-extrabold text-deep">{brand.name.slice(0, 2).toUpperCase()}</div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(brand)} className="text-sm font-semibold text-deep hover:underline">Modifier</button>
                <button onClick={() => remove(brand)} className="text-sm font-semibold text-red-600 hover:underline">Supprimer</button>
              </div>
            </div>
            <h2 className="mt-4 text-lg font-bold text-night">{brand.name}</h2>
            <p className="text-sm text-night/50">/{brand.slug}</p>
            <p className="mt-3 text-sm text-night/70">{brand.websiteUrl || 'Aucun site renseigné'}</p>
          </AdminCard>
        ))}
      </div>

      {modalOpen && (
        <AdminModal
          title={editing ? 'Modifier la marque' : 'Nouvelle marque'}
          subtitle="Les modifications sont enregistrées via l’API."
          onClose={() => setModalOpen(false)}
        >
          <form key={editing?.id ?? 'new'} onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Nom"><input name="name" required defaultValue={editing?.name ?? ''} className={adminInputClass} /></AdminField>
              <AdminField label="Slug" hint="Laissez vide pour génération automatique."><input name="slug" defaultValue={editing?.slug ?? ''} className={adminInputClass} /></AdminField>
              <AdminField label="Site web"><input name="websiteUrl" defaultValue={editing?.websiteUrl ?? ''} className={adminInputClass} placeholder="ex. growatt.com" /></AdminField>
              <AdminField label="Logo (URL)"><input name="logoUrl" defaultValue={editing?.logoUrl ?? ''} className={adminInputClass} placeholder="/logos/growatt.png" /></AdminField>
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
