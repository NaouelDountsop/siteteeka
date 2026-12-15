import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { waLink } from '../config';
import { adaptateurs } from '../data/adaptateurs';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { api, type Product } from '../api';

export default function Shop() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFamily = searchParams.get('famille') || 'Tous les produits';
  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.products()
      .then(setCatalogProducts)
      .catch(() => setCatalogProducts([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const shopScrollY = (location.state as { shopScrollY?: number } | null)?.shopScrollY;
    if (typeof shopScrollY === 'number') {
      const frame = window.requestAnimationFrame(() => {
        window.scrollTo({ top: shopScrollY, left: 0, behavior: 'instant' });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [location.state]);

  const searchTerm = (searchParams.get('search') || '').trim().toLowerCase();
  const normalizedCatalogProducts = useMemo(
    () => catalogProducts.filter((product) =>
      !searchTerm || `${product.name} ${product.description}`.toLowerCase().includes(searchTerm),
    ),
    [catalogProducts, searchTerm],
  );

  const categoryNames = useMemo(() => {
    const names = catalogProducts
      .map((product) => product.category)
      .filter((name, index, list) => name && list.indexOf(name) === index);
    names.sort((a, b) => a.localeCompare(b, 'fr'));
    return names;
  }, [catalogProducts]);

  const families = useMemo(() => {
    const names = ['Tous les produits', ...categoryNames];
    if (!names.includes('Adaptateurs')) names.push('Adaptateurs');
    return names;
  }, [categoryNames]);

  const visibleCatalogGroups = useMemo(() => {
    const groups = new Map<string, Product[]>();
    normalizedCatalogProducts.forEach((product) => {
      const category = product.category || 'Divers';
      if (activeFamily !== 'Tous les produits' && category !== activeFamily) return;
      groups.set(category, [...(groups.get(category) || []), product]);
    });
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b, 'fr'));
  }, [normalizedCatalogProducts, activeFamily]);

  const visibleAdapters = useMemo(() => {
    if (activeFamily !== 'Tous les produits' && activeFamily !== 'Adaptateurs') return [];
    return adaptateurs.filter((item) =>
      !searchTerm || `${item.name} ${item.description}`.toLowerCase().includes(searchTerm),
    );
  }, [activeFamily, searchTerm]);

  const handleProductClick = () => {
    sessionStorage.setItem('scrollPosition', String(window.scrollY));
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Notre boutique</h1>
      <p className="mt-3 max-w-2xl text-night/75">
        Découvrez nos produits par famille. Chaque catégorie présente une sélection organisée pour vous aider à trouver rapidement l’article adapté.
      </p>

      <div className="mt-6 flex flex-wrap gap-2" aria-label="Familles de produits">
        {families.map((family) => {
          const selected = activeFamily === family;
          return (
            <button
              key={family}
              type="button"
              onClick={() => setSearchParams(family === 'Tous les produits' ? {} : { famille: family })}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                selected
                  ? 'border-[#1f5c94] bg-[#1f5c94] text-white'
                  : 'border-[#1f5c94]/30 bg-white text-[#1f5c94] hover:border-[#1f5c94]'
              }`}
            >
              {family}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="mt-10 rounded-2xl border border-night/10 bg-white p-8 text-center text-night/60">
          Chargement du catalogue…
        </div>
      ) : (
        <>
          {visibleCatalogGroups.map(([family, products]) => (
            <section key={family} className="mt-12">
              <div className="mb-5 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold text-deep">{family}</h2>
                <span className="shrink-0 rounded-full bg-sky px-3 py-1 text-xs font-bold text-deep">
                  {products.length} produit{products.length > 1 ? 's' : ''}
                </span>
              </div>

              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <li
                    key={product.id}
                    className="group flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-night/10 bg-white shadow-[0_4px_14px_rgba(13,43,69,0.08)] transition hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(13,43,69,0.12)]"
                  >
                    <div className="flex h-36 items-center justify-center bg-sky/60 p-5">
                      <img
                        src="/logo.png"
                        alt=""
                        className="h-20 w-20 object-contain opacity-55 transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#f6a000]">
                        {family}
                      </p>
                      <Link
                        to={`/boutique/${product.id}`}
                        state={{ shopScrollY: window.scrollY }}
                        onClick={handleProductClick}
                        className="mt-2 block"
                      >
                        <h3 className="font-bold leading-snug text-deep hover:text-[#f6a000]">{product.name}</h3>
                      </Link>
                      {product.description && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-night/65">
                          {product.description}
                        </p>
                      )}
                      <a
                        href={waLink(`Bonjour, je souhaite commander : ${product.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.18)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
                      >
                        <WhatsAppIcon />
                        Commander sur WhatsApp
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {visibleAdapters.length > 0 && (
            <section className="mt-12">
              <div className="mb-5 flex items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold text-deep">Adaptateurs</h2>
                <span className="shrink-0 rounded-full bg-sky px-3 py-1 text-xs font-bold text-deep">
                  {visibleAdapters.length} produit{visibleAdapters.length > 1 ? 's' : ''}
                </span>
              </div>

              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visibleAdapters.map((item) => (
                  <li
                    key={item.id}
                    className="group flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-night/10 bg-white shadow-[0_4px_14px_rgba(13,43,69,0.08)] transition hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(13,43,69,0.12)]"
                  >
                    <Link
                      to={`/boutique/${item.id}`}
                      state={{ shopScrollY: window.scrollY }}
                      onClick={handleProductClick}
                      className="block"
                    >
                      <div className="flex h-36 items-center justify-center bg-sky/60 p-5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5 pb-3">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#f6a000]">Adaptateurs</p>
                        <h3 className="mt-2 font-bold leading-snug text-deep group-hover:text-[#f6a000]">{item.name}</h3>
                      </div>
                    </Link>
                    <div className="mt-auto px-5 pb-5">
                      <Link
                        to={`/boutique/${item.id}`}
                        state={{ shopScrollY: window.scrollY }}
                        onClick={handleProductClick}
                        className="mb-3 block text-sm font-semibold text-[#f6a000] hover:text-night"
                      >
                        Voir les détails →
                      </Link>
                      <a
                        href={waLink(`Bonjour, je souhaite commander : ${item.name}.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.18)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
                      >
                        <WhatsAppIcon />
                        Commander sur WhatsApp
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {visibleCatalogGroups.length === 0 && visibleAdapters.length === 0 && (
            <div className="mt-10 rounded-2xl border border-night/10 bg-white p-8 text-center">
              <p className="font-semibold text-night">Aucun produit trouvé</p>
              <p className="mt-1 text-sm text-night/60">Essayez une autre famille ou modifiez votre recherche.</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
