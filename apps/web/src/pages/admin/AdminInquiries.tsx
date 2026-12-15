import { useEffect, useState, type FormEvent } from 'react';
import { adminApi, type AdminInquiryRecord } from '../../api';
import { useAdminSession } from '../../components/admin/useAdminSession';
import AdminShell, {
  AdminBadge,
  AdminCard,
  AdminField,
  AdminModal,
  AdminPageHeader,
  adminInputClass,
} from '../../components/admin/AdminShell';

const statusLabels: Record<AdminInquiryRecord['status'], string> = {
  NEW: 'NOUVEAU',
  IN_PROGRESS: 'EN COURS',
  ANSWERED: 'RÉPONDU',
  CLOSED: 'CLOS',
};

const statusTones: Record<AdminInquiryRecord['status'], 'warning' | 'info' | 'success' | 'neutral'> = {
  NEW: 'warning',
  IN_PROGRESS: 'info',
  ANSWERED: 'success',
  CLOSED: 'neutral',
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value));

export default function AdminInquiries() {
  const { adminKey } = useAdminSession();
  const [rows, setRows] = useState<AdminInquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editing, setEditing] = useState<AdminInquiryRecord | null>(null);
  const [status, setStatus] = useState<AdminInquiryRecord['status']>('NEW');
  const [adminNote, setAdminNote] = useState('');

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    adminApi.inquiries.list(adminKey)
      .then((inquiries) => {
        if (active) setRows(inquiries);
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

  const openEdit = (row: AdminInquiryRecord) => {
    setEditing(row);
    setStatus(row.status);
    setAdminNote(row.adminNote ?? '');
  };

  const changeStatus = async (row: AdminInquiryRecord, nextStatus: AdminInquiryRecord['status']) => {
    if (!adminKey) return;
    try {
      const updated = await adminApi.inquiries.update(adminKey, row.id, { status: nextStatus });
      setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setNotice(`Demande de « ${updated.fullName} » : ${statusLabels[updated.status]}.`);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!adminKey || !editing) return;

    setError('');
    try {
      const updated = await adminApi.inquiries.update(adminKey, editing.id, { status, adminNote: adminNote.trim() || null });
      setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
      setNotice(`Demande de « ${updated.fullName} » mise à jour.`);
      setEditing(null);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const remove = async (row: AdminInquiryRecord) => {
    if (!adminKey || !window.confirm(`Supprimer la demande de « ${row.fullName} » ?`)) return;
    try {
      await adminApi.inquiries.remove(adminKey, row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      setNotice('Demande supprimée.');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (loading) return <AdminShell><AdminPageHeader title="Demandes de prix" subtitle="Chargement des demandes…" /></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Demandes de prix"
        subtitle="Suivez et traitez les demandes envoyées depuis le site."
      />

      {notice && <div role="status" className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {error && !editing && <div role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}

      <div className="grid gap-4 lg:grid-cols-4">
        {(Object.keys(statusLabels) as AdminInquiryRecord['status'][]).map((key) => (
          <AdminCard key={key} className="p-5">
            <p className="text-sm text-night/60">{statusLabels[key]}</p>
            <p className="mt-2 text-3xl font-extrabold">{rows.filter((item) => item.status === key).length}</p>
          </AdminCard>
        ))}
      </div>

      <AdminCard className="mt-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-night/5 text-xs uppercase tracking-wide text-night/50">
              <tr><th className="px-6 py-3">Client</th><th className="px-6 py-3">Téléphone</th><th className="px-6 py-3">Produit</th><th className="px-6 py-3">Date</th><th className="px-6 py-3">Statut</th><th className="px-6 py-3 text-right">Actions</th></tr>
            </thead>
            <tbody className="divide-y divide-night/5">
              {rows.map((item) => (
                <tr key={item.id} className="hover:bg-paper/70">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-night">{item.fullName}</p>
                    <p className="text-xs text-night/50">{item.email || 'Aucun e-mail'}</p>
                  </td>
                  <td className="px-6 py-4 text-night/70">{item.phone}</td>
                  <td className="px-6 py-4 text-night/70">{item.product?.name ?? 'Produit supprimé'}</td>
                  <td className="px-6 py-4 text-night/60">{formatDate(item.createdAt)}</td>
                  <td className="px-6 py-4">
                    <select value={item.status} onChange={(e) => changeStatus(item, e.target.value as AdminInquiryRecord['status'])} className="rounded-lg border border-night/15 bg-white px-3 py-1.5 text-sm font-semibold">
                      {(Object.keys(statusLabels) as AdminInquiryRecord['status'][]).map((key) => <option key={key} value={key}>{statusLabels[key]}</option>)}
                    </select>
                    <div className="mt-2"><AdminBadge tone={statusTones[item.status]}>{statusLabels[item.status]}</AdminBadge></div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => openEdit(item)} className="rounded-lg px-2 py-1 text-sm font-semibold text-deep hover:bg-sky">Traiter</button>
                    <button onClick={() => remove(item)} className="rounded-lg px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>

      {editing && (
        <AdminModal title="Traiter la demande" subtitle={`Demande de ${editing.fullName}`} onClose={() => setEditing(null)}>
          <form onSubmit={submit} className="space-y-4">
            <AdminField label="Statut">
              <select value={status} onChange={(e) => setStatus(e.target.value as AdminInquiryRecord['status'])} className={adminInputClass}>
                {(Object.keys(statusLabels) as AdminInquiryRecord['status'][]).map((key) => <option key={key} value={key}>{statusLabels[key]}</option>)}
              </select>
            </AdminField>
            <AdminField label="Note interne"><textarea rows={4} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} className={adminInputClass} placeholder="Suivi de la demande…" /></AdminField>
            <div className="rounded-xl bg-paper p-4 text-sm text-night/70">
              <p><span className="font-semibold">Téléphone :</span> {editing.phone}</p>
              {editing.email && <p><span className="font-semibold">E-mail :</span> {editing.email}</p>}
              {editing.message && <p className="mt-2"><span className="font-semibold">Message :</span> {editing.message}</p>}
            </div>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <div className="flex justify-end gap-3 border-t border-night/10 pt-4">
              <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-night/15 px-5 py-2.5 text-sm font-semibold">Annuler</button>
              <button type="submit" className="rounded-lg bg-night px-5 py-2.5 text-sm font-bold text-white hover:bg-deep">Enregistrer</button>
            </div>
          </form>
        </AdminModal>
      )}
    </AdminShell>
  );
}
