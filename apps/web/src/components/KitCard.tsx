import { type Kit } from '../api';
import { Link } from 'react-router-dom';
import { waLink } from '../config';
import WhatsAppIcon from './WhatsAppIcon';

const kitImages = [
  '/Adaptateur/Adaptateur éthernet.jpeg',
  '/Adaptateur/Adaptateur VGA HDMI.jpeg',
  '/Adaptateur/Adaptateur HDMI VGA.jpeg',
];

export default function KitCard({ kit, index = 0 }: { kit: Kit; index?: number }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-night/10 bg-white shadow-[0_4px_14px_rgba(13,43,69,0.08)]">
      <div className="relative h-[250px] overflow-hidden bg-white">
        <img
          src={kitImages[index % kitImages.length]}
          alt={kit.name}
          className="h-full w-full object-contain p-5 transition duration-500 hover:scale-105"
        />
        <span className="absolute right-4 top-4 rounded-full bg-[#ffb52b] px-4 py-2 text-sm font-bold text-night">
          {kit.power}
        </span>
      </div>

      <div className="flex min-h-[235px] flex-col p-5">
        <h3 className="text-[17px] font-bold leading-snug text-night">{kit.name}</h3>
        <dl className="mt-4 space-y-2 text-sm leading-5 text-night/75">
          <div><dt className="inline font-semibold text-night">Panneaux : </dt><dd className="inline">{kit.panels}</dd></div>
          <div><dt className="inline font-semibold text-night">Batterie : </dt><dd className="inline">{kit.battery}</dd></div>
          <div><dt className="inline font-semibold text-night">Onduleur : </dt><dd className="inline">{kit.inverter}</dd></div>
        </dl>

        <Link
          to={`/kits/${kit.id}`}
          className="mt-auto pt-5 text-sm font-semibold text-[#f6a000] hover:text-night"
        >
          Voir les détails →
        </Link>
      </div>

      <a
        href={waLink(`Bonjour, je souhaite commander le kit : ${kit.name}.`)}
        target="_blank"
        rel="noreferrer"
        className="mx-5 mb-5 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-[0_4px_12px_rgba(37,211,102,0.18)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
      >
        <WhatsAppIcon />
        Commander sur WhatsApp
      </a>
    </article>
  );
}
