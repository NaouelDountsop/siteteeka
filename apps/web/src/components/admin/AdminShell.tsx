import { useState, type FormEvent, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { adminApi } from '../../api';
import { useAdminSession } from './useAdminSession';

const navItems = [
  { to: '/admin', label: 'Tableau de bord', icon: 'M3 12h6v-6H3v6Zm0 8h6v-6H3v6Zm8 0h10v-6H11v6Zm0-14v6h10V6H11Z' },
  { to: '/admin/produits', label: 'Produits', icon: 'M20 7 12 3 4 7v10l8 4 8-4V7Zm-8 4 8-4m-8 4-8-4m8 4v10' },
  { to: '/admin/categories', label: 'Catégories', icon: 'M4 5h6v6H4V5Zm10 0h6v6h-6V5ZM4 15h6v4H4v-4Zm10 0h6v4h-6v-4Z' },
  { to: '/admin/marques', label: 'Marques', icon: 'M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 5 5 3v6l-5 3-5-3v-6l5-3Z' },
  { to: '/admin/attributs', label: 'Attributs', icon: 'M4 6h16M4 12h16M4 18h10' },
  { to: '/admin/images', label: 'Images', icon: 'M3 5h18v14H3V5Zm4 10 4-5 3 3 3-4 4 6H7Z' },
  { to: '/admin/demandes', label: 'Demandes de prix', icon: 'M4 4h16v12H8l-4 4V4Zm4 4h8M8 12h5' },
];

export function AdminBadge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }) {
  const tones = {
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    warning: 'bg-amber-50 text-amber-700 ring-amber-600/20',
    danger: 'bg-red-50 text-red-700 ring-red-600/20',
    info: 'bg-sky-50 text-sky-700 ring-sky-600/20',
    neutral: 'bg-night/5 text-night/70 ring-night/15',
  };
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${tones[tone]}`}>{children}</span>;
}

export function AdminCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-night/10 bg-white shadow-[0_10px_35px_rgba(13,43,69,0.06)] ${className}`}>{children}</div>;
}

export function AdminPageHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold text-night">{title}</h1>
        <p className="mt-1 text-sm text-night/60">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function AdminStat({ label, value, note, icon }: { label: string; value: string; note: string; icon: string }) {
  return (
    <AdminCard className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-night/60">{label}</p>
          <p className="mt-2 text-3xl font-extrabold text-night">{value}</p>
          <p className="mt-2 text-xs text-night/50">{note}</p>
        </div>
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-sky text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={icon} /></svg>
        </div>
      </div>
    </AdminCard>
  );
}

export function AdminField({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block text-sm font-semibold text-night">
      {label}
      <div className="mt-1">{children}</div>
      {hint && <span className="mt-1 block text-xs font-normal text-night/50">{hint}</span>}
    </label>
  );
}

export const adminInputClass = 'w-full rounded-lg border border-night/20 bg-white px-3 py-2 text-sm outline-none focus:border-sun focus:ring-2 focus:ring-sun/20';

export function AdminModal({ title, subtitle, onClose, children }: { title: string; subtitle: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-night/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title}>
      <div className="my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-night/10 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-night">{title}</h2>
            <p className="mt-1 text-sm text-night/60">{subtitle}</p>
          </div>
          <button onClick={onClose} aria-label="Fermer" className="rounded-lg p-2 text-night/50 hover:bg-night/5 hover:text-night">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

function AdminLogin({ onSuccess }: { onSuccess: (key: string) => void }) {
  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await adminApi.check(key.trim());
      onSuccess(key.trim());
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-paper px-4">
      <div className="w-full max-w-md rounded-2xl border border-night/10 bg-white p-8 shadow-xl">
        <div className="flex items-center gap-3">
          <img src="/logo-favicon.png" alt="" className="h-10 w-10 object-contain" />
          <div>
            <p className="font-display text-xl font-extrabold">TEEKA</p>
            <p className="text-sm text-night/50">Administration</p>
          </div>
        </div>
        <h1 className="mt-8 text-2xl font-extrabold text-night">Connexion admin</h1>
        <p className="mt-2 text-sm text-night/60">Saisissez la clé API définie dans <code className="rounded bg-night/5 px-1">ADMIN_API_KEY</code>.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <AdminField label="Clé API admin">
            <input value={key} onChange={(e) => setKey(e.target.value)} type="password" required className={adminInputClass} autoFocus />
          </AdminField>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button disabled={busy} className="w-full rounded-lg bg-night px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
            {busy ? 'Vérification…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const { adminKey, setAdminKey, logout } = useAdminSession();
  const location = useLocation();
  const navigate = useNavigate();
  const current = navItems.find((item) => item.to === location.pathname)?.label ?? ' Administration';

  if (!adminKey) return <AdminLogin onSuccess={setAdminKey} />;

  return (
    <div className="min-h-screen bg-paper text-night">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-night/10 bg-white lg:flex">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 border-b border-night/10 px-6 py-5 text-left">
          <img src="/logo-favicon.png" alt="" className="h-9 w-9 object-contain" />
          <div>
            <p className="font-display text-lg font-extrabold">TEEKA</p>
            <p className="text-xs text-night/50">Administration</p>
          </div>
        </button>
        <nav className="flex-1 space-y-1 px-3 py-5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-night text-white' : 'text-night/70 hover:bg-night/5 hover:text-night'}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={item.icon} /></svg>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-night/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-sky/70 p-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-night text-sm font-bold text-white">AD</div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Admin TEEKA</p>
              <p className="truncate text-xs text-night/50">Connecté à l’API</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-night/10 bg-paper/95 px-4 py-4 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <img src="/logo-favicon.png" alt="" className="h-8 w-8 object-contain" />
            <span className="font-display font-extrabold">TEEKA</span>
          </div>
          <div className="hidden text-sm text-night/50 lg:block">Administration / <span className="font-semibold text-night">{current}</span></div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="rounded-lg border border-night/15 bg-white px-3 py-2 text-sm font-semibold text-night/70 hover:border-night/30">Aperçu du site</button>
            <NavLink to="/admin/produits" className="rounded-lg bg-sun px-4 py-2 text-sm font-bold text-night hover:brightness-105">+ Nouveau produit</NavLink>
            <button onClick={() => { logout(); navigate('/admin'); }} className="rounded-lg border border-night/15 bg-white px-3 py-2 text-sm font-semibold text-night/70 hover:border-night/30">Déconnexion</button>
          </div>
        </header>

        <nav className="flex gap-2 overflow-x-auto border-b border-night/10 bg-white px-4 py-3 lg:hidden">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/admin'} className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${isActive ? 'bg-night text-white' : 'bg-night/5 text-night/70'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
