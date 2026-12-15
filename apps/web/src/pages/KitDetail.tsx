import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, type Kit } from '../api';
import { SITE, waLink } from '../config';

const kitImages = [
  '/Adaptateur/Adaptateur éthernet.jpeg',
  '/Adaptateur/Adaptateur VGA HDMI.jpeg',
  '/Adaptateur/Adaptateur HDMI VGA.jpeg',
];

export default function KitDetail() {
  const { id = '' } = useParams();
  const [kit, setKit] = useState<Kit | null>(null);
  const [error, setError] = useState(false);
  const [openPart, setOpenPart] = useState<string | null>(null);

  useEffect(() => {
    api.kit(id).then((result) => {
      setKit(result);
      setError(false);
    }).catch(() => setError(true));
  }, [id]);

  if (error) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <p role="alert">Ce kit n’existe pas ou l’API ne répond pas.</p>
        <Link to="/kits" className="mt-4 inline-block text-sm font-semibold text-[#f6a000]">← Voir tous les kits</Link>
      </div>
    );
  }

  if (!kit) return <div className="mx-auto max-w-5xl px-4 py-16 text-night/60">Chargement…</div>;

  const imageIndex = kit.id === 'kit-2kva' ? 0 : kit.id === 'kit-4kva-1' ? 1 : 2;
  const parts = [
    { label: 'Panneaux', text: kit.panels, category: 'Panneaux solaires', image: kitImages[0] },
    { label: 'Batterie', text: kit.battery, category: 'Batteries lithium', image: kitImages[1] },
    { label: 'Onduleur', text: kit.inverter, category: 'Onduleurs hybrides', image: kitImages[2] },
  ];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12">
      <Link to="/kits" className="text-sm font-semibold text-[#f6a000]">← Voir tous les kits</Link>

      <header className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <span className="inline-block rounded-full bg-[#ffb52b] px-4 py-2 text-sm font-bold text-night">{kit.power}</span>
          <h1 className="mt-4 text-3xl font-extrabold text-deep sm:text-4xl">{kit.name}</h1>
          <p className="mt-4 leading-7 text-night/75">
            Kit complet vendu et installé par {SITE.name}, à {SITE.address}. Prix sur demande : demandez un devis sur WhatsApp.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-deep/15 bg-white p-4">
          <img src={kitImages[imageIndex]} alt={kit.name} className="h-[280px] w-full object-contain" />
        </div>
      </header>

      <section aria-label="Caractéristiques du kit" className="mt-10 overflow-hidden rounded-2xl border border-deep/15 bg-white">
        <h2 className="bg-sky px-6 py-4 text-xl font-bold text-deep">Caractéristiques</h2>
        <div className="divide-y divide-deep/10">
          {parts.map((part) => {
            const isOpen = openPart === part.label;
            return (
              <div key={part.label}>
                <button
                  type="button"
                  onClick={() => setOpenPart(isOpen ? null : part.label)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-sky/60"
                >
                  <span className="font-semibold text-night">{part.label}</span>
                  <span className={`text-deep transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true">▾</span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-night/75">{part.text}</p>
                    <Link to={`/boutique?categorie=${encodeURIComponent(part.category)}`} className="mt-2 inline-block text-xs font-semibold text-[#f6a000]">
                      Voir le produit ›
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <p className="mt-6 rounded-xl border border-leaf/30 bg-leaf/10 p-4 text-sm leading-6 text-leaf">
        Batterie au lithium garantie plus de 5 ans de durée de vie. Accessoires complets (protection, câblage, installation et fixation).{' '}
        <Link to="/boutique?categorie=Protections" className="font-medium underline">
          Voir nos dispositifs et câbles de protection ›
        </Link>
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-deep">Ce que ce kit peut alimenter</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-night/80">
          {(kit.supplies ?? []).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-sm text-night/70">
          Des coupures de courant fréquentes ? Un technicien peut vérifier avec vous quel kit correspond à vos appareils.{' '}
          <Link to="/contact" className="font-semibold text-[#f6a000] hover:text-night">Parler à un technicien</Link>.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-deep">Ce que contient ce kit</h2>
        <p className="mt-1 text-sm text-night/70">Chaque composant est également vendu individuellement.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          {parts.map((part) => (
            <Link key={part.label} to={`/boutique?categorie=${encodeURIComponent(part.category)}`} className="overflow-hidden rounded-2xl border border-deep/15 bg-white transition hover:border-deep/40">
              <div className="h-44 bg-white p-4"><img src={part.image} alt={part.label} className="h-full w-full object-contain" /></div>
              <div className="p-4">
                <h3 className="font-bold text-deep">{part.label}</h3>
                <p className="mt-1 text-sm text-night/75">{part.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <a
        href={waLink(`Bonjour, je souhaite un devis pour : ${kit.name}.`)}
        target="_blank"
        rel="noreferrer"
        className="mt-10 inline-block rounded-full bg-deep px-6 py-3 font-semibold text-white shadow-[0_6px_18px_rgba(18,59,99,0.22)] transition hover:-translate-y-0.5 hover:bg-[#1f5c94]"
      >
        Demander un devis sur WhatsApp
      </a>
    </article>
  );
}
