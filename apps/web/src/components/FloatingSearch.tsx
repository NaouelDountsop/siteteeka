import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { adaptateurs } from '../data/adaptateurs';

const quickLinks = [
  { name: 'Kit solaire 2 KVA', to: '/kits/kit-2kva', icon: '⚡' },
  { name: 'Kit solaire 4 KVA', to: '/kits/kit-4kva-1', icon: '⚡' },
  { name: 'Toutes nos solutions', to: '/kits', icon: '☀' },
  { name: 'Notre boutique', to: '/boutique', icon: '▦' },
];

export default function FloatingSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) setOpen(false);
    };

    if (open) {
      document.addEventListener('mousedown', closeOnOutsideClick);
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }

    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();
  const products = normalizedQuery
    ? adaptateurs.filter((item) =>
        `${item.name} ${item.description}`.toLowerCase().includes(normalizedQuery)
      ).slice(0, 5)
    : [];

  const links = normalizedQuery
    ? quickLinks.filter((item) => item.name.toLowerCase().includes(normalizedQuery)).slice(0, 4)
    : quickLinks;

  const closeSearch = () => {
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={panelRef} className="fixed right-4 top-[92px] z-40 flex flex-col items-end gap-3 sm:right-6 sm:top-[96px]">
      {open && (
        <div className="w-[calc(100vw-40px)] max-w-[390px] overflow-hidden rounded-[22px] border border-deep/10 bg-white shadow-[0_18px_50px_rgba(13,43,69,0.24)]">
          <div className="bg-[#1f5c94] px-4 pb-4 pt-3">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">Recherche Teeka</p>
                <p className="mt-0.5 text-xs text-white/65">Kits, accessoires et solutions</p>
              </div>
              <button
                type="button"
                aria-label="Fermer la recherche"
                onClick={closeSearch}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <label className="flex h-12 items-center gap-3 rounded-xl border border-white/40 bg-white px-3.5 shadow-[0_4px_16px_rgba(13,43,69,0.12)]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#1f5c94]"
              >
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher un produit ou kit..."
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-night outline-none placeholder:text-night/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Effacer"
                  className="text-xs font-bold text-night/40 hover:text-night"
                >
                  Effacer
                </button>
              )}
            </label>
          </div>

          <div className="max-h-[330px] overflow-y-auto p-2.5">
            {!normalizedQuery && (
              <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-night/40">
                Suggestions
              </p>
            )}

            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeSearch}
                className="group mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-night transition hover:bg-sky"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky text-base text-[#1f5c94] transition group-hover:bg-white">
                  {item.icon}
                </span>
                <span className="flex-1">{item.name}</span>
                <span className="text-night/30 transition group-hover:translate-x-1 group-hover:text-sun">→</span>
              </Link>
            ))}

            {normalizedQuery && products.length > 0 && (
              <>
                <p className="px-3 pb-2 pt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-night/40">
                  Produits trouvés
                </p>
                {products.map((item) => (
                  <Link
                    key={item.id}
                    to={`/boutique/${item.id}`}
                    onClick={closeSearch}
                    className="group flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-night transition hover:bg-sky"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-night/5 bg-white p-1.5 shadow-sm">
                      <img src={item.image} alt="" className="h-full w-full object-contain" />
                    </div>
                    <span className="min-w-0 flex-1 font-semibold leading-snug">{item.name}</span>
                    <span className="pr-2 text-night/30 transition group-hover:translate-x-1 group-hover:text-sun">→</span>
                  </Link>
                ))}
              </>
            )}

            {normalizedQuery && products.length === 0 && links.length === 0 && (
              <div className="px-5 py-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky text-xl text-[#1f5c94]">
                  ⌕
                </div>
                <p className="mt-3 text-sm font-semibold text-night">Aucun résultat trouvé</p>
                <p className="mt-1 text-xs text-night/50">Essayez « adaptateur » ou « kit solaire ».</p>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Fermer la recherche' : 'Ouvrir la recherche'}
        aria-expanded={open}
        className="group flex h-14 items-center rounded-full border border-white/40 bg-[#1f5c94] px-4 text-white shadow-[0_10px_30px_rgba(13,43,69,0.30)] ring-4 ring-white/70 transition duration-300 hover:-translate-y-1 hover:bg-[#164e80]"
      >
        {open ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        ) : (
          <>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-night">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.9" />
                <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </span>
            <span className="ml-2.5 pr-1 text-sm font-bold">Rechercher</span>
          </>
        )}
      </button>
    </div>
  );
}
