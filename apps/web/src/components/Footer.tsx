import { Link } from 'react-router-dom';
import { SITE, waLink } from '../config';

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#1f5c94] text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="Teeka" className="h-11 w-11 rounded-lg bg-white p-1 object-contain" />
            <span className="font-display text-xl font-extrabold text-white">{SITE.name}</span>
          </Link>
          <p className="mt-4 max-w-[280px] text-sm leading-6 text-white/75">
            Panneaux solaires, batteries, onduleurs et kits solaires fiables à Douala et Bafoussam.
          </p>
          <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-white/75 hover:text-[#ffb52b]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" /></svg>
            Voir sur Google Maps
          </a>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-white">Contact</h2>
          <a href="tel:+237652693122" className="mt-5 flex items-center gap-2 text-sm text-white/85 hover:text-[#ffb52b]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-4-1-2 2c-3.6-1.5-6.5-4.4-8-8l2-2-1-4Z" stroke="currentColor" strokeWidth="1.8" /></svg>
            +237 652 69 31 22
          </a>
          <a href={waLink('Bonjour, je souhaite obtenir des informations sur vos solutions solaires.')} target="_blank" rel="noreferrer" className="mt-4 flex items-center gap-2 text-sm text-[#70d29a] hover:text-[#ffb52b]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.9 7l-4.1 1 1-4A8 8 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" /></svg>
            Discuter sur WhatsApp
          </a>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-white">Heures d’ouverture</h2>
          <dl className="mt-5 space-y-2 text-sm text-white/75">
            <div className="flex justify-between gap-4"><dt>Lundi</dt><dd>8h30 – 18h00</dd></div>
            <div className="flex justify-between gap-4"><dt>Mardi</dt><dd>8h30 – 18h00</dd></div>
            <div className="flex justify-between gap-4"><dt>Mercredi</dt><dd>8h30 – 18h00</dd></div>
            <div className="flex justify-between gap-4"><dt>Jeudi</dt><dd>8h30 – 18h00</dd></div>
            <div className="flex justify-between gap-4"><dt>Vendredi</dt><dd>8h30 – 18h00</dd></div>
            <div className="flex justify-between gap-4"><dt>Samedi</dt><dd>8h30 – 18h00</dd></div>
          </dl>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-white">Suivez-nous</h2>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877f2] text-xl font-bold text-white">f</a>
            <a href="#" aria-label="TikTok" className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-2xl text-white">♪</a>
          </div>
          <Link to="/contact" className="mt-5 inline-block text-sm font-semibold text-[#ffb52b] hover:text-white">Contactez-nous →</Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
