"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, Facebook, Mail, Phone, MapPin, Star, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';

const AGENCY_LINKS = [
    { name: 'Leistungen', href: '/#loesungen' },
    { name: 'Angebote', href: '/#angebote' },
    { name: 'Erfolge', href: '/#erfolge' },
    { name: 'Über uns', href: '/#agentur' },
    { name: 'Gratis-Check', href: '/#gratis-check' },
    { name: 'FAQ', href: '/#faq' },
    { name: 'Blog & Ratgeber', href: '/blog' },
];

const REGION_LINKS = [
    { name: 'Amstetten', href: '/werbeagentur-amstetten' },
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

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="bg-[#F5EFE6] border-t border-[#1C1C1C]/12 text-[#1C1C1C]">
            <div className="w-full px-6 md:px-12 lg:px-28 xl:px-36 pt-16 pb-10">

                {/* ── BAND 1: BALANCED 4-COLUMN TOP GRID ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">

                    {/* Col 1: Brand & Trust */}
                    <div className="sm:col-span-2 lg:col-span-4 flex flex-col items-start">
                        <Link href="/" className="block mb-5 w-full max-w-[230px] group">
                            <div className="relative w-full aspect-[953/525] shrink-0">
                                <Image
                                    src="/logo/logo.webp"
                                    alt="BrainStorm Webagentur - Website Werbeagentur Niederösterreich"
                                    fill
                                    className="object-contain object-left"
                                />
                            </div>
                        </Link>
                        <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-[15px] leading-relaxed mb-5 max-w-xs">
                            Wir begleiten österreichische KMUs in die digitale Zukunft – mit Herz, Verstand und modernster KI-Technologie.
                        </p>
                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#1C1C1C]/10 text-xs sm:text-[13px] font-[var(--font-inter)] font-semibold text-[#1C1C1C] mb-5 shadow-xs">
                            <Star className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429] shrink-0" aria-hidden="true" />
                            <span className="tabular-nums">5,0 Google · 492+ KMUs · 32 Jahre Erfahrung</span>
                        </div>
                        <div className="flex gap-2.5">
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
                                    className="w-10 h-10 rounded-full border-2 border-[#1C1C1C]/15 flex items-center justify-center text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429] transition-all"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2: Agentur */}
                    <div className="lg:col-span-2">
                        <h2 className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4">
                            Agentur
                        </h2>
                        <ul className="space-y-2.5">
                            {AGENCY_LINKS.map((l) => (
                                <li key={l.name}>
                                    <Link
                                        href={l.href}
                                        className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/80 hover:text-[#1C1C1C] font-medium transition-colors no-underline"
                                    >
                                        {l.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3: Regionen */}
                    <div className="lg:col-span-2">
                        <h2 className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4">
                            Regionen
                        </h2>
                        <ul className="space-y-2.5">
                            {REGION_LINKS.map((r) => (
                                <li key={r.href}>
                                    <Link
                                        href={r.href}
                                        className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/80 hover:text-[#1C1C1C] font-medium transition-colors no-underline"
                                    >
                                        {r.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4: Direkter Kontakt Card */}
                    <div className="sm:col-span-2 lg:col-span-4">
                        <div className="bg-white rounded-2xl border border-[#1C1C1C]/10 p-6 shadow-xs flex flex-col justify-between h-full">
                            <div>
                                <h2 className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4">
                                    Direkter Kontakt
                                </h2>
                                <ul className="space-y-3.5 mb-6">
                                    <li>
                                        <a
                                            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                            className="flex items-center gap-3 text-[#1C1C1C] hover:text-[#1C1C1C]/75 transition-colors no-underline"
                                        >
                                            <Phone className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                                            <span className="font-[var(--font-inter)] text-[15px] font-semibold">{CONTACT_INFO.phone}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href={`mailto:${CONTACT_INFO.email}`}
                                            className="flex items-start gap-3 text-[#1C1C1C]/80 hover:text-[#1C1C1C] transition-colors no-underline"
                                        >
                                            <Mail className="w-4 h-4 text-[#F7C429] mt-0.5 shrink-0" aria-hidden="true" />
                                            <span className="font-[var(--font-inter)] text-[15px] font-medium break-all">{CONTACT_INFO.email}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="https://www.google.com/maps/search/?api=1&query=Am+Ziegelfeld+8,+3353+Seitenstetten"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-start gap-3 text-[#1C1C1C]/80 hover:text-[#1C1C1C] transition-colors no-underline"
                                        >
                                            <MapPin className="w-4 h-4 text-[#F7C429] mt-1 shrink-0" aria-hidden="true" />
                                            <span className="font-[var(--font-inter)] text-[15px] font-medium leading-snug">
                                                Am Ziegelfeld 8, 3353 Seitenstetten, AT
                                            </span>
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <Link
                                href="/#kontakt"
                                className="w-full inline-flex items-center justify-center gap-2 bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] rounded-xl px-5 py-3 font-[var(--font-inter)] text-[15px] font-bold transition-all no-underline"
                            >
                                <span>Kostenloses Erstgespräch</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* ── BAND 2: CLEAN HORIZONTAL BRANCHEN CHIP GRID ── */}
                <div className="border-t border-[#1C1C1C]/10 pt-8 mt-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                        <h2 className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70">
                            Branchen-Lösungen
                        </h2>
                        <Link
                            href="/#branchen"
                            className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                        >
                            <span>Alle 12 Branchen im Überblick</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                        {INDUSTRIES_OVERVIEW.map((item) => (
                            <Link
                                key={item.slug}
                                href={item.href}
                                className="bg-white hover:bg-[#F7C429] border border-[#1C1C1C]/10 hover:border-[#F7C429] text-[#1C1C1C] px-3 py-2.5 rounded-xl font-[var(--font-inter)] text-sm font-medium transition-colors flex items-center justify-center text-center leading-tight no-underline"
                            >
                                {FOOTER_INDUSTRY_LABELS[item.slug] || item.name}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* ── BAND 3: SLIM BOTTOM LEGAL BAR ── */}
                <div className="border-t border-[#1C1C1C]/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-[var(--font-inter)] text-sm text-[#1C1C1C]/70">
                    <span className="tabular-nums">
                        © {year} BrainStorm KI Werbeagentur · Andreas Sturm
                    </span>
                    <div className="flex flex-wrap gap-6">
                        <Link href="/impressum" className="hover:text-[#1C1C1C] transition-colors">Impressum</Link>
                        <Link href="/datenschutz" className="hover:text-[#1C1C1C] transition-colors">Datenschutz</Link>
                        <a href="/bilder/AGB%20BrainStorm.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-[#1C1C1C] transition-colors">AGB</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
