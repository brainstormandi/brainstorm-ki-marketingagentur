import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Facebook, Star, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';
import { SERVICES_OVERVIEW } from '../data/servicesData';

const AGENCY_LINKS = [
    { name: 'Startseite', href: '/' },
    { name: 'Preise & Pakete', href: '/preise' },
    { name: 'Über uns', href: '/ueber-uns' },
    { name: 'Blog & Ratgeber', href: '/blog' },
    { name: 'Gratis-Check', href: '/#gratis-check' },
    { name: 'Kontakt', href: '/kontakt' },
];

const REGION_LINKS = [
    { name: 'Niederösterreich', href: '/werbeagentur-niederoesterreich' },
    { name: 'Oberösterreich', href: '/werbeagentur-oberoesterreich' },
    { name: 'Amstetten', href: '/werbeagentur-amstetten' },
    { name: 'SEO Amstetten', href: '/seo-agentur-amstetten' },
    { name: 'Steyr', href: '/werbeagentur-steyr' },
    { name: 'Linz', href: '/werbeagentur-linz' },
    { name: 'Salzburg', href: '/werbeagentur-salzburg' },
    { name: 'Perg', href: '/werbeagentur-perg' },
    { name: 'St. Pölten', href: '/werbeagentur-st-poelten' },
    { name: 'Wien', href: '/werbeagentur-wien' },
];

const FOOTER_INDUSTRY_LABELS: Record<string, string> = {
    bauunternehmen: 'Bauunternehmen',
    handwerk: 'Handwerk & Gewerbe',
    architekten: 'Architekten',
    industrie: 'Industrie & Produktion',
    arztpraxen: 'Arztpraxen',
    physiotherapie: 'Physiotherapie',
    steuerberater: 'Steuerberater',
    unternehmensberater: 'Berater & Dienstleister',
    gastronomie: 'Gastronomie',
    hotels: 'Hotels & Tourismus',
    handel: 'Handel & Shops',
    'it-dienstleister': 'IT-Dienstleister',
};

interface FooterProps {
    variant?: 'agency' | 'classic';
    hideContactCta?: boolean;
}

const Footer = ({ variant = 'agency', hideContactCta = false }: FooterProps) => {
    const year = new Date().getFullYear();
    const isAgency = variant === 'agency';

    return (
        <footer
            className={`relative z-10 overflow-hidden ${
                isAgency
                    ? 'bg-[#11100E]/74 text-[#F5EFE6]'
                    : 'bg-[#F5EFE6] border-t border-[#1C1C1C]/10 text-[#1C1C1C]'
            }`}
        >
            <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">

                {/* ── TIER 1: OPEN BRAND & DIRECT CONTACT ── */}
                <div className="pt-16 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left: Brand & Inline Trust */}
                    <div className="lg:col-span-6 flex flex-col items-start">
                        <Link
                            href="/"
                            className={`block mb-5 w-full group ${
                                isAgency ? 'max-w-[220px]' : 'max-w-[205px]'
                            }`}
                        >
                            <div className="relative w-full aspect-[953/525] shrink-0">
                                <Image
                                    src={isAgency ? '/logo/logo-dark.webp' : '/logo/logo.webp'}
                                    alt="BrainStorm Webagentur - Website Werbeagentur Niederösterreich"
                                    fill
                                    sizes="220px"
                                    className="object-contain object-left"
                                />
                            </div>
                        </Link>
                        <p
                            className={`font-[var(--font-geist)] text-base leading-relaxed mb-5 max-w-md ${
                                isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/75'
                            }`}
                        >
                            Wir begleiten österreichische KMUs in die digitale Zukunft – mit Herz, Verstand und modernster KI-Technologie.
                        </p>
                        <div
                            className={`inline-flex items-center gap-2 font-[var(--font-geist)] text-[15px] font-medium tabular-nums ${
                                isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/75'
                            }`}
                        >
                            <Star className="w-4 h-4 fill-[#F7C429] text-[#F7C429] shrink-0" aria-hidden="true" />
                            <span>5,0 Google · 492+ KMUs · 32 Jahre Erfahrung</span>
                        </div>
                    </div>

                    {/* Right: Calm Direct Contact & CTA */}
                    <div className="lg:col-span-6 flex flex-col lg:items-end lg:text-right">
                        <a
                            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                            className={`font-[var(--font-geist)] text-xl sm:text-2xl font-bold hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors whitespace-nowrap no-underline ${
                                isAgency ? 'text-[#F5EFE6] hover:text-[#F7C429]' : 'text-[#1C1C1C]'
                            }`}
                        >
                            {CONTACT_INFO.phone}
                        </a>
                        <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className={`font-[var(--font-geist)] text-base sm:text-lg font-medium hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors whitespace-nowrap mt-1.5 no-underline ${
                                isAgency ? 'text-[#F5EFE6]/82 hover:text-[#F7C429]' : 'text-[#1C1C1C]/80 hover:text-[#1C1C1C]'
                            }`}
                        >
                            {CONTACT_INFO.email}
                        </a>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Am+Ziegelfeld+8,+3353+Seitenstetten"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`font-[var(--font-geist)] text-[15px] transition-colors mt-2 no-underline ${
                                isAgency ? 'text-[#F5EFE6]/68 hover:text-[#F7C429]' : 'text-[#1C1C1C]/70 hover:text-[#1C1C1C]'
                            }`}
                        >
                            Am Ziegelfeld 8, 3353 Seitenstetten, AT
                        </a>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            {[
                                { href: 'https://www.linkedin.com/in/brainstorm-andi/', label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" /> },
                                { href: 'https://www.facebook.com/BrainStorm.Werbeagentur', label: 'Facebook', icon: <Facebook className="w-4 h-4" /> },
                            ].map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all ${
                                        isAgency
                                            ? 'border-transparent bg-[#161513]/88 text-[#F5EFE6]/85 hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#11100E]'
                                            : 'border-[#1C1C1C]/20 text-[#1C1C1C]/80 hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#1C1C1C]'
                                    }`}
                                >
                                    {s.icon}
                                </a>
                            ))}
                            {!hideContactCta && (
                                <Link
                                    href="/kontakt"
                                    className={`inline-flex items-center gap-2 rounded-2xl px-6 py-2.5 font-[var(--font-geist)] text-[15px] font-bold transition-all whitespace-nowrap no-underline ${
                                        isAgency
                                            ? 'bg-[#F7C429] text-[#11100E] border-2 border-[#F7C429] hover:bg-[#FFF3C9] hover:border-[#FFF3C9]'
                                            : 'bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C]'
                                    }`}
                                >
                                    <span>Erstgespräch sichern</span>
                                    <ArrowRight className="w-4 h-4 shrink-0" />
                                </Link>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── TIER 2: SPACIOUS 3-COLUMN NAVIGATION BAND ── */}
                <div
                    className={`py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 ${
                        isAgency ? '' : 'border-t border-[#1C1C1C]/10'
                    }`}
                >
                    {/* Col 1: Leistungen */}
                    <div className="lg:col-span-4">
                        <h2
                            className={`font-[var(--font-geist)] text-[13px] font-bold uppercase tracking-[0.18em] mb-4 ${
                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/65'
                            }`}
                        >
                            Leistungen
                        </h2>
                        <ul className="space-y-0.5 sm:space-y-2.5">
                            {SERVICES_OVERVIEW.map((srv) => (
                                <li key={srv.slug}>
                                    <Link
                                        href={srv.href}
                                        className={`inline-flex items-center min-h-[40px] sm:min-h-0 py-1.5 sm:py-0 font-[var(--font-geist)] text-[15px] hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors no-underline ${
                                            isAgency ? 'text-[#F5EFE6]/80 hover:text-[#F5EFE6]' : 'text-[#1C1C1C]/80 hover:text-[#1C1C1C]'
                                        }`}
                                    >
                                        {srv.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 2: Agentur */}
                    <div className="lg:col-span-4">
                        <h2
                            className={`font-[var(--font-geist)] text-[13px] font-bold uppercase tracking-[0.18em] mb-4 ${
                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/65'
                            }`}
                        >
                            Agentur
                        </h2>
                        <ul className="space-y-0.5 sm:space-y-2.5">
                            {AGENCY_LINKS.map((l) => (
                                <li key={l.name}>
                                    <Link
                                        href={l.href}
                                        className={`inline-flex items-center min-h-[40px] sm:min-h-0 py-1.5 sm:py-0 font-[var(--font-geist)] text-[15px] hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors no-underline ${
                                            isAgency ? 'text-[#F5EFE6]/80 hover:text-[#F5EFE6]' : 'text-[#1C1C1C]/80 hover:text-[#1C1C1C]'
                                        }`}
                                    >
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Regionen (2-column balanced sub-grid) */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <h2
                            className={`font-[var(--font-geist)] text-[13px] font-bold uppercase tracking-[0.18em] mb-4 ${
                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/65'
                            }`}
                        >
                            Regionen
                        </h2>
                        <ul className="grid grid-cols-2 gap-x-6 gap-y-0.5 sm:gap-y-2.5">
                            {REGION_LINKS.map((r) => (
                                <li key={r.href}>
                                    <Link
                                        href={r.href}
                                        className={`inline-flex items-center min-h-[40px] sm:min-h-0 py-1.5 sm:py-0 font-[var(--font-geist)] text-[15px] hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors no-underline ${
                                            isAgency ? 'text-[#F5EFE6]/80 hover:text-[#F5EFE6]' : 'text-[#1C1C1C]/80 hover:text-[#1C1C1C]'
                                        }`}
                                    >
                                        {r.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* ── TIER 3: LIGHTWEIGHT OPEN BRANCHEN ROW ── */}
                <div className={`py-8 ${isAgency ? '' : 'border-t border-[#1C1C1C]/10'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <h2
                            className={`font-[var(--font-geist)] text-[13px] font-bold uppercase tracking-[0.18em] ${
                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/65'
                            }`}
                        >
                            Branchen
                        </h2>
                        <Link
                            href="/#branchen"
                            className={`inline-flex items-center gap-1.5 font-[var(--font-geist)] text-[15px] font-bold underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors ${
                                isAgency ? 'text-[#F5EFE6] hover:text-[#F7C429]' : 'text-[#1C1C1C] hover:decoration-[#1C1C1C]'
                            }`}
                        >
                            <span>Alle 12 im Überblick</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                        </Link>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-0.5 sm:gap-x-7 sm:gap-y-2.5">
                        {INDUSTRIES_OVERVIEW.map((item) => (
                            <Link
                                key={item.slug}
                                href={item.href}
                                className={`inline-flex items-center min-h-[40px] sm:min-h-0 py-1.5 sm:py-0 font-[var(--font-geist)] text-[15px] hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors no-underline ${
                                    isAgency ? 'text-[#F5EFE6]/76 hover:text-[#F5EFE6]' : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                                }`}
                            >
                                {FOOTER_INDUSTRY_LABELS[item.slug] || item.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* ── TIER 4: SLIM LEGAL BAR ── */}
                <div
                    className={`pt-6 pb-10 sm:pb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-[var(--font-geist)] text-sm ${
                        isAgency ? 'text-[#F5EFE6]/68' : 'border-t border-[#1C1C1C]/10 text-[#1C1C1C]/65'
                    }`}
                >
                    <span className="tabular-nums">
                        © {year} BrainStorm KI Werbeagentur · Andreas Sturm
                    </span>
                    <div className="flex flex-wrap gap-x-6 gap-y-1">
                        <Link
                            href="/impressum"
                            className={`inline-flex items-center min-h-[40px] sm:min-h-0 transition-colors ${
                                isAgency ? 'hover:text-[#F7C429]' : 'hover:text-[#1C1C1C]'
                            }`}
                        >
                            Impressum
                        </Link>
                        <Link
                            href="/datenschutz"
                            className={`inline-flex items-center min-h-[40px] sm:min-h-0 transition-colors ${
                                isAgency ? 'hover:text-[#F7C429]' : 'hover:text-[#1C1C1C]'
                            }`}
                        >
                            Datenschutz
                        </Link>
                        <a
                            href="/bilder/AGB%20BrainStorm.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center min-h-[40px] sm:min-h-0 transition-colors ${
                                isAgency ? 'hover:text-[#F7C429]' : 'hover:text-[#1C1C1C]'
                            }`}
                        >
                            AGB
                        </a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
