import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  adminApi,
  type AdminCategoryRecord,
  type AdminImageRecord,
  type AdminInquiryRecord,
  type AdminProductRecord,
} from '../../api';
import { useAdminSession } from '../../components/admin/useAdminSession';
import AdminShell, { AdminBadge, AdminCard, AdminPageHeader, AdminStat } from '../../components/admin/AdminShell';

export default function AdminDashboard() {
  const { adminKey } = useAdminSession();
  const [products, setProducts] = useState<AdminProductRecord[]>([]);
  const [categories, setCategories] = useState<AdminCategoryRecord[]>([]);
  const [images, setImages] = useState<AdminImageRecord[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!adminKey) return;
    let active = true;
    Promise.all([
      adminApi.products.list(adminKey),
      adminApi.categories.list(adminKey),
      adminApi.images.list(adminKey),
      adminApi.inquiries.list(adminKey),
    ])
      .then(([nextProducts, nextCategories, nextImages, nextInquiries]) => {
        if (!active) return;
        setProducts(nextProducts);
        setCategories(nextCategories);
        setImages(nextImages);
        setInquiries(nextInquiries);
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

  const recent = products.slice(0, 4);
  const pending = inquiries.filter((item) => item.status === 'NEW' || item.status === 'IN_PROGRESS').slice(0, 4);
  const activeCategories = categories.filter((item) => item.isActive).length;

  if (loading) return <AdminShell><AdminPageHeader title="Tableau de bord" subtitle="Chargement des données…" /></AdminShell>;
  if (error) return <AdminShell><div role="alert" className="rounded-xl bg-red-50 p-6 text-sm font-semibold text-red-700">{error}</div></AdminShell>;

  return (
    <AdminShell>
      <AdminPageHeader
        title="Tableau de bord"
        subtitle="Vue d'ensemble du catalogue et des demandes de prix."
        action={<span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-night/60 ring-1 ring-night/10">Connecté à l’API</span>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <AdminStat label="Produits" value={String(products.length)} note="Catalogue TEEKA" icon="M20 7 12 3 4 7v10l8 4 8-4V7Z" />
        <AdminStat label="Catégories" value={String(categories.length)} note={`${activeCategories} actives`} icon="M4 5h6v6H4V5Zm10 0h6v6h-6V5ZM4 15h6v4H4v-4Zm10 0h6v4h-6v-4Z" />
        <AdminStat label="Images" value={String(images.length)} note="Liées aux produits" icon="M3 5h18v14H3V5Zm4 10 4-5 3 3 3-4 4 6H7Z" />
        <AdminStat label="Demandes" value={String(inquiries.length)} note={`${pending.length} à traiter`} icon="M4 4h16v12H8l-4 4V4Zm4 4h8M8 12h5" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <AdminCard className="xl:col-span-2">
          <div className="flex items-center justify-between border-b border-night/10 px-6 py-4">
            <div>
              <h2 className="font-bold text-night">Produits récents</h2>
              <p className="text-sm text-night/50">Dernières fiches du catalogue.</p>
            </div>
            <Link to="/admin/produits" className="text-sm font-semibold text-deep hover:underline">Voir tout</Link>
          </div>
          <div className="divide-y divide-night/5">
            {recent.map((product) => (
              <div key={product.id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-night">{product.name}</p>
                  <p className="text-sm text-night/50">{product.reference} · {product.category?.name ?? 'Sans catégorie'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <AdminBadge tone={product.isPublished ? 'success' : 'warning'}>{product.isPublished ? 'Publié' : 'Brouillon'}</AdminBadge>
                  {product.isFeatured && <AdminBadge tone="info">À la une</AdminBadge>}
                </div>
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard>
          <div className="flex items-center justify-between border-b border-night/10 px-6 py-4">
            <div>
              <h2 className="font-bold text-night">Demandes récentes</h2>
              <p className="text-sm text-night/50">Derniers prospects à contacter.</p>
            </div>
            <Link to="/admin/demandes" className="text-sm font-semibold text-deep hover:underline">Voir tout</Link>
          </div>
          <div className="divide-y divide-night/5">
            {pending.map((item) => (
              <div key={item.id} className="px-6 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-night">{item.fullName}</p>
                  <AdminBadge tone={item.status === 'NEW' ? 'warning' : 'info'}>{item.status}</AdminBadge>
                </div>
                <p className="mt-1 text-sm text-night/50">{item.product?.name ?? 'Produit supprimé'}</p>
                <p className="mt-1 text-xs text-night/40">{item.phone}</p>
              </div>
            ))}
          </div>
        </AdminCard>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { title: 'Ajouter un produit', text: 'Créer une fiche complète avec attributs, prix interne et images.', to: '/admin/produits' },
          { title: 'Organiser les catégories', text: 'Structurer le catalogue par familles et sous-catégories.', to: '/admin/categories' },
          { title: 'Suivre les demandes', text: 'Traiter les demandes de prix reçues depuis le site public.', to: '/admin/demandes' },
        ].map((action) => (
          <Link key={action.title} to={action.to} className="rounded-2xl border border-night/10 bg-white p-5 transition hover:border-sun hover:shadow-lg">
            <p className="font-bold text-night">{action.title}</p>
            <p className="mt-2 text-sm text-night/60">{action.text}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-deep">Ouvrir →</span>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
