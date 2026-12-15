import { Link } from 'react-router-dom';
import KitCard from '../components/KitCard';
import HeroBackground from '../components/HeroBackground';
import { useKits } from '../hooks/useKits';
import { SITE, waLink } from '../config';
import Shop from './Shop';
import Contact from './Contact';

const highlights = [
	['Garantie 5 ans', 'Sur les batteries lithium.'],
	['Gros et détail', 'Particuliers, techniciens et revendeurs.'],
	['Matériel d’origine', 'Distribution de marques fiables.'],
	['SAV réactif', 'Un conseil technique après l’achat.'],
] as const;

const projects = [
	{ title: 'Installation résidentielle 4 KVA', place: 'Douala', detail: 'Villa familiale avec stockage lithium.' },
	{ title: 'Boutique alimentée en autonomie', place: 'Bafoussam', detail: 'Continuité de service malgré les coupures.' },
	{ title: 'Bureau équipé en 2 KVA', place: 'Douala', detail: 'Ordinateurs, éclairage et réseau.' },
] as const;

const posts = [
	{ title: 'Choisir la capacité de sa batterie', tag: 'Conseils' },
	{ title: 'Entretenir ses panneaux solaires', tag: 'Entretien' },
	{ title: 'Kit 2 KVA ou 4 KVA ?', tag: 'Guide' },
] as const;

const faqs: readonly [string, string][] = [
	['Quel kit pour ma maison ?', 'Cela dépend des appareils à alimenter. Notre équipe vous aide à dimensionner le kit adapté.'],
	['Quelle est la durée de vie des batteries ?', 'Nos batteries lithium sont garanties plus de 5 ans de durée de vie.'],
	['Intervenez-vous à Douala et Bafoussam ?', 'Oui, nous accompagnons particuliers, entreprises et revendeurs dans ces deux villes.'],
	['Comment obtenir un devis ?', 'Écrivez-nous sur WhatsApp ou remplissez le formulaire de contact plus bas.'],
];

export default function Home() {
	const { kits } = useKits();
	return (
		<>
			<section id="accueil" className="relative isolate flex min-h-[70vh] items-center overflow-hidden text-white md:min-h-[80vh]">
				<HeroBackground />
				<div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20">
					<div className="max-w-2xl rounded-2xl md:bg-black/10 md:px-7 md:py-8 md:backdrop-blur-[2px]">
						<h1 className="max-w-[680px] text-4xl font-extrabold leading-[1.08] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.75)] md:text-6xl">
							TEEKA SARL
							<span className="block text-sun">La force du solaire.</span>
						</h1>
						<p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
							<span className="font-semibold text-sun">{SITE.tagline}</span>. Kits complets, vente en gros et au détail, installation
							conseillée par nos techniciens.
						</p>
						<div className="mt-8 flex flex-wrap gap-3">
							<Link
								to="/#kits"
								className="sun-gradient rounded-full px-6 py-3 font-semibold text-night shadow-[0_6px_18px_rgba(242,169,0,0.18)] transition hover:-translate-y-0.5"
							>
								Voir les kits
							</Link>
							<a
								href={waLink('Bonjour, j’aimerais avoir des informations sur vos produits solaires.')}
								className="rounded-full border border-white/70 bg-black/25 px-6 py-3 font-semibold text-white backdrop-blur-sm"
							>
								Écrire sur WhatsApp
							</a>
						</div>
						<div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/20 pt-7 sm:max-w-xl">
							<div>
								<p className="text-2xl font-extrabold text-white drop-shadow-md sm:text-4xl">+500</p>
								<p className="mt-1 text-xs font-medium text-white/75 sm:text-sm">Clients accompagnés</p>
							</div>
							<div>
								<p className="text-2xl font-extrabold text-white drop-shadow-md sm:text-4xl">+10</p>
								<p className="mt-1 text-xs font-medium text-white/75 sm:text-sm">Années d’expérience</p>
							</div>
							<div>
								<p className="text-2xl font-extrabold text-white drop-shadow-md sm:text-4xl">+1000</p>
								<p className="mt-1 text-xs font-medium text-white/75 sm:text-sm">Installations réalisées</p>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section id="apropos" className="bg-white px-4 py-16 text-center md:py-20">
				<div className="mx-auto max-w-5xl">
					<h2 className="text-3xl font-extrabold leading-tight text-night md:text-[40px]">
						{SITE.name} : panneaux solaires, batteries et kits solaires
						<br className="hidden md:block" /> à Douala et Bafoussam, Cameroun
					</h2>
					<p className="mx-auto mt-8 max-w-4xl text-[15px] leading-7 text-night/75 md:text-base md:leading-8">
						{SITE.name} Sarl, distributeur solaire au Cameroun. Nous proposons des solutions solaires
						fiables — panneaux, batteries, onduleurs et kits complets — pour les particuliers, les
						entreprises, les techniciens et les revendeurs, avec des produits sélectionnés pour leur
						performance et leur durabilité.
					</p>
				</div>
			</section>

			<section className="bg-sky">
				<div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
					{highlights.map(([t, d]) => (
						<div key={t}>
							<h3 className="text-lg font-bold">{t}</h3>
							<p className="mt-1 text-night/75">{d}</p>
						</div>
					))}
				</div>
			</section>

			<section id="kits" className="mx-auto max-w-6xl px-4 py-16">
				<div className="flex items-center justify-between gap-4">
					<h2 className="text-3xl font-extrabold text-night md:text-4xl">Nos kits</h2>
					<Link to="/kits" className="text-sm font-semibold text-[#f6a000] hover:text-night">
						Voir tous les kits →
					</Link>
				</div>
				<div className="mt-8 grid gap-6 md:grid-cols-3">
					{kits?.map((k, index) => (
						<KitCard key={k.id} kit={k} index={index} />
					))}
				</div>
			</section>

			<section id="boutique">
				<Shop />
			</section>

			<section id="projets" className="mx-auto max-w-6xl px-4 py-16">
				<h2 className="text-3xl font-extrabold text-night md:text-4xl">Nos projets</h2>
				<p className="mt-3 max-w-2xl text-night/75">
					Quelques installations réalisées pour des particuliers, des commerces et des bureaux.
				</p>
				<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{projects.map((p) => (
						<article key={p.title} className="overflow-hidden rounded-2xl border border-night/10 bg-white">
							<div className="h-40 bg-sky" aria-hidden="true" />
							<div className="p-5">
								<p className="text-xs font-semibold uppercase tracking-wide text-[#f6a000]">{p.place}</p>
								<h3 className="mt-1 font-bold text-night">{p.title}</h3>
								<p className="mt-1 text-sm text-night/70">{p.detail}</p>
							</div>
						</article>
					))}
				</div>
			</section>

			<section id="blog" className="bg-sky">
				<div className="mx-auto max-w-6xl px-4 py-16">
					<h2 className="text-3xl font-extrabold text-night md:text-4xl">Blog</h2>
					<p className="mt-3 max-w-2xl text-night/75">
						Conseils et guides pour bien choisir et entretenir votre installation solaire.
					</p>
					<div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{posts.map((post) => (
							<article key={post.title} className="rounded-2xl border border-night/10 bg-white p-6">
								<span className="inline-block rounded-full bg-sun/15 px-3 py-1 text-xs font-bold text-deep">{post.tag}</span>
								<h3 className="mt-3 font-bold text-night">{post.title}</h3>
								<p className="mt-2 text-sm text-night/70">Article à venir. Besoin d’un conseil tout de suite ? Écrivez-nous.</p>
							</article>
						))}
					</div>
				</div>
			</section>

			<section id="faq" className="mx-auto max-w-4xl px-4 py-16">
				<h2 className="text-3xl font-extrabold text-night md:text-4xl">FAQ</h2>
				<div className="mt-8 space-y-3">
					{faqs.map(([q, a]) => (
						<details key={q} className="group rounded-xl border border-night/10 bg-white p-4">
							<summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-night [&::-webkit-details-marker]:hidden">
								{q}
								<span className="text-deep transition-transform group-open:rotate-180" aria-hidden="true">▾</span>
							</summary>
							<p className="mt-2 text-sm leading-6 text-night/75">{a}</p>
						</details>
					))}
				</div>
			</section>

			<section id="contact">
				<Contact />
			</section>
		</>
	);
}
