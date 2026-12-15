import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE, waLink } from '../config';

const nav = [
	{ to: '/#accueil', fr: 'Accueil', en: 'Home' },
	{ to: '/#apropos', fr: 'À propos de nous', en: 'About us' },
	{ to: '/#kits', fr: 'Nos kits', en: 'Our kits' },
	{ to: '/#boutique', fr: 'Boutique', en: 'Shop' },
	{ to: '/#projets', fr: 'Nos projets', en: 'Projects' },
	{ to: '/#blog', fr: 'Blog', en: 'Blog' },
	{ to: '/#faq', fr: 'FAQ', en: 'FAQ' },
	{ to: '/#contact', fr: 'Contact', en: 'Contact' },
] as const;

function SolarLogo() {
	return (
		<span className="flex items-center gap-2.5" aria-label={SITE.name}>
			<span className="flex h-[84px] w-[84px] shrink-0 translate-y-1 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(13,43,69,0.18)] ring-1 ring-night/10">
				<img src="/logo.png" alt="" className="h-14 w-14 object-contain" />
			</span>
			<span className="font-display text-[21px] font-extrabold tracking-tight text-sun">{SITE.name}</span>
		</span>
	);
}

export default function Header() {
	const [language, setLanguage] = useState<'fr' | 'en'>(() => {
		const saved = localStorage.getItem('teeka-language');
		return saved === 'en' ? 'en' : 'fr';
	});
	const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const languageMenuRef = useRef<HTMLDivElement>(null);
	const { hash } = useLocation();

	useEffect(() => {
		localStorage.setItem('teeka-language', language);
		document.documentElement.lang = language;
	}, [language]);

	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (!languageMenuRef.current?.contains(event.target as Node)) {
				setLanguageMenuOpen(false);
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);
		return () => document.removeEventListener('mousedown', handleOutsideClick);
	}, []);

	const chooseLanguage = (nextLanguage: 'fr' | 'en') => {
		setLanguage(nextLanguage);
		setLanguageMenuOpen(false);
	};

	const isItemActive = (to: string) => {
		const targetHash = `#${to.split('#')[1] ?? ''}`;
		return hash === targetHash || (hash === '' && targetHash === '#accueil');
	};

	const languageLabel = language === 'fr' ? 'Français' : 'English';
	const languageFlag = language === 'fr' ? '🇫🇷' : '🇬🇧';
	const quoteLabel = language === 'fr' ? 'Demander un devis' : 'Request a quote';
	const quoteMessage = language === 'fr'
		? 'Bonjour, je souhaite demander un devis pour une installation solaire.'
		: 'Hello, I would like to request a quote for a solar installation.';

	return (
		<header className="sticky top-0 z-50 border-b border-white/10 bg-[#1f5c94] shadow-[0_2px_12px_rgba(13,43,69,0.12)] backdrop-blur">
			<div className="mx-auto flex h-[76px] max-w-[1320px] items-center px-5 lg:px-8">
				<Link to="/" className="shrink-0">
					<SolarLogo />
				</Link>

				<nav className="ml-auto hidden items-center gap-6 xl:flex" aria-label="Navigation principale">
					{nav.map((item) => {
						const label = language === 'fr' ? item.fr : item.en;
						const active = isItemActive(item.to);
						return (
							<Link
								key={label}
								to={item.to}
								className={`relative py-7 text-[14px] font-medium transition-colors ${
									active ? 'text-sun' : 'text-white/85 hover:text-sun'
								}`}
							>
								{label}
							</Link>
						);
					})}
				</nav>

				<div className="ml-auto flex items-center gap-3 xl:ml-8">
					<div className="relative hidden lg:block" ref={languageMenuRef}>
						<button
							type="button"
							className="flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-sm text-white/90 transition hover:border-sun hover:text-sun"
							aria-label="Choisir la langue"
							aria-haspopup="menu"
							aria-expanded={languageMenuOpen}
							onClick={() => setLanguageMenuOpen((open) => !open)}
						>
							<span className="text-[18px] leading-none" aria-hidden="true">{languageFlag}</span>
							{languageLabel}
							<svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
								<path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
							</svg>
						</button>

						{languageMenuOpen && (
							<div className="absolute right-0 mt-2 w-36 rounded-xl border border-night/10 bg-white p-1.5 shadow-xl" role="menu">
								<button
									type="button"
									role="menuitem"
									onClick={() => chooseLanguage('fr')}
									className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm ${language === 'fr' ? 'bg-sun/15 font-semibold text-night' : 'text-night/70 hover:bg-night/5'}`}
								>
									<span className="mr-2 text-lg" aria-hidden="true">🇫🇷</span>
									Français
								</button>
								<button
									type="button"
									role="menuitem"
									onClick={() => chooseLanguage('en')}
									className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm ${language === 'en' ? 'bg-sun/15 font-semibold text-night' : 'text-night/70 hover:bg-night/5'}`}
								>
									<span className="mr-2 text-lg" aria-hidden="true">🇬🇧</span>
									English
								</button>
							</div>
						)}
					</div>

					<button
						type="button"
						className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-sun hover:text-sun xl:hidden"
						aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
						aria-expanded={mobileMenuOpen}
						aria-controls="mobile-menu"
						onClick={() => setMobileMenuOpen((open) => !open)}
					>
						{mobileMenuOpen ? (
							<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
								<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
							</svg>
						) : (
							<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
								<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
							</svg>
						)}
					</button>

					<a
						href={waLink(quoteMessage)}
						target="_blank"
						rel="noreferrer"
						className="sun-gradient whitespace-nowrap rounded-full px-4 py-[10px] text-[13px] font-bold text-night shadow-[0_4px_14px_rgba(242,169,0,0.22)] transition hover:-translate-y-0.5 hover:brightness-105 sm:px-5 sm:py-[11px] sm:text-[14px]"
					>
						<span className="sm:hidden">{language === 'fr' ? 'Devis' : 'Quote'}</span>
						<span className="hidden sm:inline">{quoteLabel}</span>
					</a>
				</div>
			</div>

			{mobileMenuOpen && (
				<nav id="mobile-menu" className="border-t border-white/10 px-5 py-2 xl:hidden" aria-label="Navigation mobile">
					<ul className="flex flex-col">
						{nav.map((item) => {
							const label = language === 'fr' ? item.fr : item.en;
							const active = isItemActive(item.to);
							return (
								<li key={label}>
									<Link
										to={item.to}
										onClick={() => setMobileMenuOpen(false)}
										className={`block border-b border-white/10 py-3 text-sm font-medium ${active ? 'text-sun' : 'text-white/85'}`}
									>
										{label}
									</Link>
								</li>
							);
						})}
					</ul>

					<div className="mt-3 flex gap-1 rounded-full border border-white/30 p-1 lg:hidden">
						<button type="button" onClick={() => chooseLanguage('fr')} className={`flex items-center rounded-full px-2 py-1 text-xs ${language === 'fr' ? 'bg-sun text-night font-bold' : 'text-white/75'}`}>
							<span className="mr-1 text-lg" aria-hidden="true">🇫🇷</span>
							FR
						</button>
						<button type="button" onClick={() => chooseLanguage('en')} className={`flex items-center rounded-full px-2 py-1 text-xs ${language === 'en' ? 'bg-sun text-night font-bold' : 'text-white/75'}`}>
							<span className="mr-1 text-lg" aria-hidden="true">🇬🇧</span>
							EN
						</button>
					</div>
				</nav>
			)}
		</header>
	);
}
