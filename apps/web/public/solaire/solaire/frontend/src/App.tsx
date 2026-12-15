import { useEffect, useState, FormEvent } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { api, Kit, Product } from './api';
import { SITE, waLink } from './config';

const nav = [
  ['/', 'Accueil'], ['/kits', 'Nos kits'], ['/boutique', 'Boutique'], ['/contact', 'Contact'],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-10 bg-paper/95 backdrop-blur border-b border-night/10">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-extrabold text-xl">{SITE.name}</Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {nav.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'text-night underline decoration-sun decoration-2 underline-offset-8' : 'text-night/70 hover:text-night'}>{label}</NavLink>
          ))}
        </nav>
        <a href={waLink('Bonjour, je souhaite demander un devis pour un kit solaire.')} className="rounded-full bg-sun px-4 py-2 text-sm font-semibold text-night hover:brightness-95">Demander un devis</a>
      </div>
      <nav className="md:hidden flex gap-4 overflow-x-auto px-4 pb-2 text-sm">
        {nav.map(([to, label]) => <Link key={to} to={to} className="whitespace-nowrap text-night/80">{label}</Link>)}
      </nav>
    </header>
  );
}

function KitCard({ kit }: { kit: Kit }) {
  return (
    <article className="rounded-2xl border border-night/10 bg-white p-6 flex flex-col">
      <p className="text-3xl font-display font-extrabold text-leaf">{kit.power}</p>
      <h3 className="mt-1 text-lg font-bold">{kit.name}</h3>
      <dl className="mt-4 space-y-1 text-sm text-night/80 flex-1">
        <div><dt className="inline font-semibold">Panneaux : </dt><dd className="inline">{kit.panels}</dd></div>
        <div><dt className="inline font-semibold">Batterie : </dt><dd className="inline">{kit.battery}</dd></div>
        <div><dt className="inline font-semibold">Onduleur : </dt><dd className="inline">{kit.inverter}</dd></div>
      </dl>
      <a href={waLink(`Bonjour, je souhaite un devis pour : ${kit.name}.`)} className="mt-5 rounded-lg bg-night px-4 py-2 text-center text-sm font-semibold text-white hover:bg-night/90">Demander ce kit</a>
    </article>
  );
}

function useKits() {
  const [kits, setKits] = useState<Kit[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => { api.kits().then(setKits).catch(() => setError(true)); }, []);
  return { kits, error };
}

function Home() {
  const { kits } = useKits();
  return (
    <>
      <section className="bg-night text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28 grid md:grid-cols-[1.4fr_1fr] gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.05]">Du courant toute la journée, même quand le réseau coupe.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">{SITE.tagline}. Kits complets, vente en gros et au détail, installation conseillée par nos techniciens.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/kits" className="rounded-full bg-sun px-6 py-3 font-semibold text-night">Voir les kits</Link>
              <a href={waLink('Bonjour, j’aimerais avoir des informations sur vos produits solaires.')} className="rounded-full border border-white/40 px-6 py-3 font-semibold">Écrire sur WhatsApp</a>
            </div>
          </div>
          <div aria-hidden className="hidden md:block aspect-square rounded-full bg-sun/90 shadow-[0_0_120px_30px_rgba(242,169,0,.35)]" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Nos kits phares</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">{kits?.map((k) => <KitCard key={k.id} kit={k} />)}</div>
      </section>

      <section className="bg-sky">
        <div className="mx-auto max-w-6xl px-4 py-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[['Garantie 5 ans', 'Sur les batteries lithium.'], ['Gros et détail', 'Particuliers, techniciens et revendeurs.'], ['Matériel d’origine', 'Distribution de marques fiables.'], ['SAV réactif', 'Un conseil technique après l’achat.']].map(([t, d]) => (
            <div key={t}><h3 className="font-bold text-lg">{t}</h3><p className="mt-1 text-night/75">{d}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}

function Kits() {
  const { kits, error } = useKits();
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Nos kits solaires</h1>
      <p className="mt-3 max-w-2xl text-night/75">Chaque kit contient les panneaux, les batteries et l’onduleur. Dites-nous ce que vous voulez alimenter, nous vous orientons.</p>
      {error && <p role="alert" className="mt-6 text-red-700">Les kits ne se chargent pas. Vérifiez que l’API est lancée.</p>}
      <div className="mt-8 grid gap-6 md:grid-cols-3">{kits?.map((k) => <KitCard key={k.id} kit={k} />)}</div>
    </section>
  );
}

function Shop() {
  const [cats, setCats] = useState<string[]>([]);
  const [cat, setCat] = useState<string>();
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => { api.categories().then(setCats).catch(() => {}); }, []);
  useEffect(() => { api.products(cat).then(setItems).catch(() => setItems([])); }, [cat]);
  const chip = (active: boolean) => `rounded-full border px-4 py-1.5 text-sm ${active ? 'bg-night text-white border-night' : 'border-night/20 hover:border-night'}`;
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-4xl font-extrabold">Boutique</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        <button onClick={() => setCat(undefined)} className={chip(!cat)}>Tout</button>
        {cats.map((c) => <button key={c} onClick={() => setCat(c)} className={chip(cat === c)}>{c}</button>)}
      </div>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <li key={p.id} className="rounded-xl border border-night/10 bg-white p-5">
            <p className="text-xs text-leaf font-semibold">{p.category}</p>
            <h3 className="mt-1 font-bold">{p.name}</h3>
            <p className="mt-1 text-sm text-night/75">{p.description}</p>
            <a href={waLink(`Bonjour, quel est le prix de : ${p.name} ?`)} className="mt-3 inline-block text-sm font-semibold underline decoration-sun decoration-2 underline-offset-4">Demander le prix</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | string>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus('sending');
    try {
      await api.quote({ name: String(f.get('name')), phone: String(f.get('phone')), message: String(f.get('message')) });
      setStatus('done');
    } catch (err) { setStatus((err as Error).message); }
  };
  const field = 'mt-1 w-full rounded-lg border border-night/20 bg-white px-3 py-2';
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 grid gap-12 md:grid-cols-2">
      <div>
        <h1 className="text-4xl font-extrabold">Demander un devis</h1>
        <p className="mt-3 text-night/75">Laissez votre numéro, nous vous rappelons. Pour une réponse immédiate, écrivez-nous sur WhatsApp.</p>
        <ul className="mt-6 space-y-1 text-sm">
          <li>{SITE.phone}</li><li>{SITE.address}</li><li>{SITE.hours}</li>
        </ul>
        <a href={waLink('Bonjour, j’aimerais un devis.')} className="mt-6 inline-block rounded-full bg-leaf px-6 py-3 font-semibold text-white">Discuter sur WhatsApp</a>
      </div>
      {status === 'done' ? (
        <p role="status" className="rounded-xl bg-sky p-6 font-semibold">Demande envoyée. Nous vous rappelons très vite.</p>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-semibold">Nom<input name="name" required className={field} /></label>
          <label className="block text-sm font-semibold">Téléphone<input name="phone" type="tel" required className={field} /></label>
          <label className="block text-sm font-semibold">Votre besoin<textarea name="message" rows={4} className={field} /></label>
          {status !== 'idle' && status !== 'sending' && <p role="alert" className="text-sm text-red-700">{status}</p>}
          <button disabled={status === 'sending'} className="rounded-lg bg-night px-6 py-3 font-semibold text-white disabled:opacity-60">Envoyer ma demande</button>
        </form>
      )}
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kits" element={<Kits />} />
          <Route path="/boutique" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <footer className="mt-16 bg-night text-white/80">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm flex flex-wrap justify-between gap-4">
          <span>© {new Date().getFullYear()} {SITE.name}</span><span>{SITE.phone} · {SITE.address}</span>
        </div>
      </footer>
      <a aria-label="Écrire sur WhatsApp" href={waLink('Bonjour, j’aimerais avoir des informations.')} className="fixed bottom-5 right-5 rounded-full bg-leaf px-5 py-3 font-semibold text-white shadow-lg">WhatsApp</a>
    </>
  );
}
