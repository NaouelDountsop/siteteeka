import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { api, type Product } from '../api';
import { waLink } from '../config';
import { adaptateurs } from '../data/adaptateurs';

export default function ProductDetail() {
  const { id = '' } = useParams();
  const location = useLocation();
  const adapter = adaptateurs.find((item) => item.id === id);
  const [databaseProduct, setDatabaseProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(!adapter);
  const [error, setError] = useState(false);

  const stateScrollY = (location.state as { shopScrollY?: number } | null)?.shopScrollY;
  const savedScrollY = typeof stateScrollY === 'number'
    ? stateScrollY
    : Number(sessionStorage.getItem('scrollPosition') ?? 0);

  useEffect(() => {
    if (adapter) return;

    api.product(id)
      .then(setDatabaseProduct)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [adapter, id]);

  if (loading) {
    return <div className="mx-auto max-w-5xl px-4 py-16 text-night/60">Chargement du produit…</div>;
  }

  if (!adapter && (error || !databaseProduct)) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <p role="alert">Ce produit n’existe pas.</p>
        <Link to="/boutique" state={{ shopScrollY: savedScrollY }} className="mt-4 inline-block text-sm font-semibold text-[#f6a000]">
          ← Retour à la boutique
        </Link>
      </div>
    );
  }

  const productName = adapter?.name ?? databaseProduct?.name ?? '';
  const productDescription = adapter?.description ?? databaseProduct?.description ?? '';
  const productCategory = adapter ? 'Adaptateurs' : databaseProduct?.category ?? 'Produit';
  const productImage = adapter?.image ?? databaseProduct?.image ?? '/logo.png';
  const productReference = databaseProduct?.reference;
  const productUnit = databaseProduct?.unit;

  const others = adapter
    ? adaptateurs.filter((item) => item.id !== adapter.id).slice(0, 3)
    : [];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12">
      <Link to="/boutique" state={{ shopScrollY: savedScrollY }} className="text-sm font-semibold text-[#f6a000]">
        ← Retour à la boutique
      </Link>

      <header className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
        <div className="overflow-hidden rounded-2xl border border-deep/15 bg-white p-6">
          <img src={productImage} alt={productName} className="h-[320px] w-full object-contain" />
        </div>
        <div>
          <span className="inline-block rounded-full bg-sky px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-deep">
            {productCategory}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-deep sm:text-4xl">{productName}</h1>
          {productReference && <p className="mt-2 text-sm font-semibold text-night/50">Référence : {productReference}</p>}
          {productUnit && <p className="mt-1 text-sm text-night/60">Unité : {productUnit}</p>}
          <p className="mt-4 leading-7 text-night/75">
            {productDescription || 'Des informations complémentaires sont disponibles auprès de notre équipe. Contactez-nous pour connaître les caractéristiques exactes de ce produit.'}
          </p>
          <a
            href={waLink(`Bonjour, je souhaite des informations et le prix de : ${productName}.`)}
            target="_blank"
            rel="noreferrer"
            className="sun-gradient mt-6 inline-block rounded-full px-6 py-3 font-semibold text-night"
          >
            Demander le prix sur WhatsApp
          </a>
        </div>
      </header>

      <section className="mt-10 rounded-2xl border border-deep/15 bg-sky p-6">
        <h2 className="text-xl font-bold text-deep">Besoin de plus de détails ?</h2>
        <p className="mt-2 text-sm leading-6 text-night/75">
          Compatibilité, référence, alimentation ou installation : notre équipe vous répond et vous conseille sur le choix adapté à votre matériel.
        </p>
        <Link to="/contact" className="mt-3 inline-block text-sm font-semibold text-[#f6a000] hover:text-night">
          Parler à un technicien ›
        </Link>
      </section>

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-deep">Autres produits</h2>
          <ul className="mt-5 grid gap-5 sm:grid-cols-3">
            {others.map((item) => (
              <li key={item.id}>
                <Link to={`/boutique/${item.id}`} state={{ shopScrollY: savedScrollY }} className="block overflow-hidden rounded-2xl border border-deep/15 bg-white transition hover:border-deep/40">
                  <div className="flex h-40 items-center justify-center bg-white p-4">
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                  </div>
                  <div className="p-4"><h3 className="text-sm font-bold text-deep">{item.name}</h3></div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
