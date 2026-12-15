import { useEffect, useState, type FormEvent } from 'react';
import { adminApi, type AdminAttributeRecord, type AttributeInput } from '../../api';
import { useAdminSession } from '../../components/admin/useAdminSession';
import AdminShell, {
  AdminBadge,
  AdminCard,
  AdminField,
  AdminModal,
  AdminPageHeader,
  adminInputClass,
} from '../../components/admin/AdminShell';

const typeLabels: Record<AdminAttributeRecord['dataType'], string> = {
  TEXT: 'TEXTE',
  NUMBER: 'NOMBRE',
  BOOLEAN: 'BOOLEEN',
  SELECT: 'LISTE',
};

export default function AdminAttributes() {
  const { adminKey } = useAdminSession();
  const [rows, setRows] = useState<AdminAttributeRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminAttributeRecord | null>(null);

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    adminApi.attributes.list(adminKey)
      .then((attributes) => {
        if (active) setRows(attributes);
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

  const openEdit = (row: AdminAttributeRecord) => {
    setEditing(row);
    setModalOpen(true);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey) return;

    const f = new FormData(e.currentTarget);
    const slug = String(f.get('slug') ?? '').trim();
    const description = String(f.get('description') ?? '').trim();
    const unit = String(f.get('unit') ?? '').trim();
    const payload: AttributeInput = {
      name: String(f.get('name') ?? '').trim(),
      dataType: String(f.get('dataType') ?? 'TEXT'),
      description: description || null,
      unit: unit || null,
    };
    if (slug) payload.slug = slug;

    setError('');
    try {
      if (editing) {
        const updated = await adminApi.attributes.update(adminKey, editing.id, payload);
        setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
        setNotice(`Attribut « ${updated.name} » mis à jour.`);
      } else {
        const created = await adminApi.attributes.create(adminKey, payload);
        setRows((current) => [...current, created]);
        setNotice(`Attribut « ${created.name} » créé.`);
      }
      setModalOpen(false);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (row: AdminAttributeRecord) => {
    if (!adminKey || !window.confirm(`Supprimer « ${row.name} » ?`)) return;
    try {
      await adminApi.attributes.remove(adminKey, row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      setNotice(`Attribut « ${row.name} » supprimé.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Attributs" subtitle="Chargement des attributs…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Attributs"
        subtitle="Définissez les caractéristiques techniques dynamiques du catalogue."
        action={<button onClick={openCreate} className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">+ Nouvel attribut</button>}
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !modalOpen && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <AdminCard className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-night/5 text-xs uppercase tracking-wide text-night/50">
              <tr><th className="px-6 py-3">Nom</th><th className="px-6 py-3">Slug</th><th className="px-6 py-3">Type</th><th className="px-6 py-3">Unité</th><th className="px-6 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-paper/70">
                  <td className="px-6 py-4 font-semibold text-night">{row.name}</td>
                  <td className="px-6 py-4 text-night/60">/{row.slug}</td>
                  <td className="px-6 py-4"><AdminBadge tone="info">{typeLabels[row.dataType]}</AdminBadge></td>
                  <td className="px-6 py-4 text-night/70">{row.unit || '—'}</td>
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
          title={editing ? 'Modifier l’attribut' : 'Nouvel attribut'}
          subtitle="Les modifications sont enregistrées via l’API."
          onClose={() => setModalOpen(false)}
        >
          <form key={editing?.id ?? 'new'} onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <AdminField label="Nom"><input name="name" required defaultValue={editing?.name ?? ''} className={adminInputClass} /></AdminField>
              <AdminField label="Slug" hint="Laissez vide pour génération automatique."><input name="slug" defaultValue={editing?.slug ?? ''} className={adminInputClass} /></AdminField>
              <AdminField label="Type de données">
                <select name="dataType" defaultValue={editing?.dataType ?? 'TEXT'} className={adminInputClass}>
                  {(Object.keys(typeLabels) as AdminAttributeRecord['dataType'][]).map((type) => <option key={type} value={type}>{typeLabels[type]}</option>)}
                </select>
              </AdminField>
              <AdminField label="Unité"><input name="unit" defaultValue={editing?.unit ?? ''} className={adminInputClass} placeholder="Ex. W, V, kWh" /></AdminField>
            </div>
            <AdminField label="Description"><textarea name="description" rows={3} defaultValue={editing?.description ?? ''} className={adminInputClass} /></AdminField>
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
