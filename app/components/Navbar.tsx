"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';

interface NavbarProps {
    theme?: 'light' | 'dark';
}

const Navbar = ({ theme = 'light' }: NavbarProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isBranchenOpen, setIsBranchenOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen && !isBranchenOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
                setIsBranchenOpen(false);
            }
        };
        const onClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsBranchenOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        document.addEventListener('mousedown', onClickOutside);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('mousedown', onClickOutside);
        };
    }, [isMobileMenuOpen, isBranchenOpen]);

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        };
    }, []);

    const handleDropdownEnter = () => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setIsBranchenOpen(true);
    };

    const handleDropdownLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setIsBranchenOpen(false);
        }, 120);
    };

    const mobileMenuItems = [
        { name: 'Leistungen', href: '/#loesungen' },
        { name: 'Branchen', href: '/#branchen' },
        { name: 'Angebote', href: '/#angebote' },
        { name: 'Erfolge', href: '/#erfolge' },
        { name: 'Über uns', href: '/#agentur' },
        { name: 'Gratis-Check', href: '/#gratis-check' },
        { name: 'FAQ', href: '/#faq' },
        { name: 'Blog', href: '/blog' },
    ];

    const isDark = theme === 'dark';

    const headerClasses = isDark
        ? isScrolled
            ? 'bg-[#1C1C1C]/92 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(0,0,0,0.4)] text-white'
            : 'bg-[#1C1C1C] text-white'
        : isScrolled
            ? 'bg-[#F5EFE6]/90 backdrop-blur-md shadow-[0_10px_30px_-14px_rgba(28,28,28,0.12)] text-[#1C1C1C]'
            : 'bg-[#F5EFE6]/95 text-[#1C1C1C]';

    return (
        <>
            {/* ── STICKY MODERN HEADER ── */}
            <header className={`sticky top-0 z-50 w-full overflow-visible transition-all duration-300 ${headerClasses}`}>
                <div
                    className={`w-full px-6 md:px-12 lg:px-28 xl:px-36 flex items-center justify-between gap-4 transition-all duration-300 ${
                        isScrolled ? 'h-[74px] lg:h-[80px]' : 'h-[88px] lg:h-[96px]'
                    }`}
                >
                    {/* Left: Oversized Brand Logo at top, fitting neatly inside header on scroll */}
                    <Link
                        href="/"
                        className="relative shrink-0 z-50 flex items-center h-full w-[170px] sm:w-[205px] lg:w-[155px] xl:w-[220px] 2xl:w-[240px] no-underline group"
                        aria-label="BrainStorm KI Werbeagentur Startseite"
                    >
                        <div
                            className={`absolute left-0 top-1/2 pointer-events-none transition-all duration-300 ${
                                isScrolled
                                    ? 'h-[56px] w-[125px] sm:h-[62px] sm:w-[140px] lg:h-[68px] lg:w-[155px] -translate-y-1/2'
                                    : 'h-[104px] w-[210px] sm:h-[118px] sm:w-[240px] lg:h-[136px] lg:w-[280px] -translate-y-[26%] drop-shadow-[0_6px_14px_rgba(28,28,28,0.08)]'
                            }`}
                        >
                            <Image
                                src="/logo/logo.webp"
                                alt="BrainStorm Webagentur - deine Webagentur & Werbeagentur in Niederösterreich"
                                fill
                                className="object-contain object-left group-hover:opacity-90 transition-opacity"
                                sizes="(max-width: 640px) 210px, (max-width: 1024px) 240px, 280px"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Center: Modern Rounded Navigation (Desktop) */}
                    <nav
                        aria-label="Hauptnavigation"
                        className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-white/80 border border-[#1C1C1C]/10 rounded-2xl px-1.5 xl:px-2 py-1.5 shadow-[0_2px_10px_-4px_rgba(28,28,28,0.06)]"
                    >
                        <Link
                            href="/#loesungen"
                            className="px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap no-underline"
                        >
                            Leistungen
                        </Link>

                        {/* Branchen Dropdown */}
                        <div
                            ref={dropdownRef}
                            className="relative"
                            onMouseEnter={handleDropdownEnter}
                            onMouseLeave={handleDropdownLeave}
                        >
                            <button
                                type="button"
                                onClick={() => setIsBranchenOpen((prev) => !prev)}
                                aria-expanded={isBranchenOpen}
                                aria-haspopup="menu"
                                className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                                    isBranchenOpen
                                        ? 'bg-[#F5EFE6] text-[#1C1C1C]'
                                        : 'text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6]'
                                }`}
                            >
                                <span>Branchen</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        isBranchenOpen ? 'rotate-180 text-[#1C1C1C]' : 'text-[#1C1C1C]/60'
                                    }`}
                                    aria-hidden="true"
                                />
                            </button>

                            {isBranchenOpen && (
                                <div
                                    role="menu"
                                    aria-label="Branchen-Lösungen"
                                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[560px]"
                                >
                                    <div className="bg-white rounded-2xl border border-[#1C1C1C]/12 shadow-[0_24px_50px_-18px_rgba(28,28,28,0.22)] p-4">
                                        <div className="grid grid-cols-2 gap-1.5">
                                            {INDUSTRIES_OVERVIEW.map((item) => (
                                                <Link
                                                    key={item.slug}
                                                    href={item.href}
                                                    role="menuitem"
                                                    onClick={() => setIsBranchenOpen(false)}
                                                    className="px-3.5 py-2.5 rounded-xl font-[var(--font-inter)] text-sm font-medium text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors flex items-center justify-between gap-2 no-underline group/item"
                                                >
                                                    <span>{item.name}</span>
                                                    <ArrowRight className="w-3.5 h-3.5 text-[#F7C429] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all shrink-0" />
                                                </Link>
                                            ))}
                                        </div>
                                        <div className="mt-3 pt-3 border-t border-[#1C1C1C]/10 flex items-center justify-between px-2">
                                            <span className="font-[var(--font-inter)] text-xs text-[#1C1C1C]/60">
                                                Passgenaue Webseiten, SEO &amp; Recruiting
                                            </span>
                                            <Link
                                                href="/#branchen"
                                                onClick={() => setIsBranchenOpen(false)}
                                                className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-xs font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                                            >
                                                <span>Alle 12 Branchen im Überblick</span>
                                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link
                            href="/#angebote"
                            className="px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap no-underline"
                        >
                            Angebote
                        </Link>
                        <Link
                            href="/#erfolge"
                            className="px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap no-underline"
                        >
                            Erfolge
                        </Link>
                        <Link
                            href="/#agentur"
                            className="px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap no-underline"
                        >
                            Über uns
                        </Link>
                        <Link
                            href="/blog"
                            className="px-2.5 xl:px-3.5 2xl:px-4 py-2 rounded-xl font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap no-underline"
                        >
                            Blog
                        </Link>
                    </nav>

                    {/* Right: Actions & Mobile Hamburger */}
                    <div className="flex items-center gap-3 2xl:gap-5 shrink-0">
                        <Link
                            href="/#gratis-check"
                            className={`hidden 2xl:inline-flex font-[var(--font-inter)] text-[17px] font-semibold underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors whitespace-nowrap ${
                                isDark
                                    ? 'text-white/85 hover:text-white'
                                    : 'text-[#1C1C1C]/80 hover:text-[#1C1C1C]'
                            }`}
                        >
                            Gratis-Check
                        </Link>

                        <Link
                            href="/#kontakt"
                            className="hidden sm:inline-flex items-center gap-1.5 bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] rounded-2xl px-5 xl:px-6 py-2.5 font-[var(--font-inter)] text-base xl:text-[17px] font-bold shadow-xs transition-all whitespace-nowrap no-underline"
                        >
                            <span>Kontakt</span>
                            <ArrowRight className="w-4 h-4 shrink-0" />
                        </Link>

                        {/* Hamburger menu */}
                        <button
                            type="button"
                            onClick={() => setIsMobileMenuOpen(true)}
                            className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-2xl border transition-all cursor-pointer ${
                                isDark
                                    ? 'border-white/25 text-white hover:border-white/60 hover:bg-white/10'
                                    : 'border-[#1C1C1C]/20 text-[#1C1C1C] hover:border-[#1C1C1C]/50 hover:bg-[#1C1C1C]/5'
                            }`}
                            aria-label="Menü öffnen"
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="mobile-menu-drawer"
                        >
                            <Menu className={`w-5 h-5 ${isDark ? 'text-white' : 'text-[#1C1C1C]'}`} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── MOBILE MENU DRAWER ── */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] animate-fade-in flex">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-[#111827]/40 backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-hidden="true"
                    />

                    {/* Drawer Content */}
                    <div
                        id="mobile-menu-drawer"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Hauptnavigation"
                        className="relative ml-auto w-full max-w-[380px] h-[100dvh] bg-[#F5EFE6] border-l border-[#1C1C1C]/10 flex flex-col p-5 sm:p-8 overflow-y-auto shadow-[0_24px_48px_-12px_rgba(28,28,28,0.28)] justify-between"
                    >
                        {/* Top Area: Logo and Close */}
                        <div className="flex justify-between items-center pb-3 sm:pb-4 border-b border-[#1C1C1C]/10 shrink-0">
                            <Link
                                href="/"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="relative h-[68px] w-60 sm:h-20 sm:w-72 select-none shrink-0"
                            >
                                <Image
                                    src="/logo/logo.webp"
                                    alt="BrainStorm KI"
                                    fill
                                    className="object-contain object-left"
                                    priority
                                />
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#1C1C1C] rounded-full border border-[#1C1C1C]/20 hover:bg-[#F7C429] hover:border-[#F7C429] transition-all cursor-pointer shrink-0"
                                aria-label="Menü schließen"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Middle Area: Links list */}
                        <div className="flex flex-col gap-2 sm:gap-2.5 py-2 sm:py-4 my-auto">
                            {mobileMenuItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-[var(--font-vollkorn)] font-semibold text-[22px] sm:text-2xl tracking-tight text-[#1C1C1C] hover:text-[#1C1C1C] hover:translate-x-1 transition-all cursor-pointer leading-tight py-0.5"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <Link
                                href="/#kontakt"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="font-[var(--font-vollkorn)] font-semibold text-[22px] sm:text-2xl tracking-tight text-[#1C1C1C] hover:translate-x-1 transition-all cursor-pointer leading-tight py-0.5"
                            >
                                Kontakt
                            </Link>
                        </div>

                        {/* Contact Info Buttons */}
                        <div className="flex flex-col gap-2 sm:gap-2.5 pt-3 sm:pt-4 border-t border-[#1C1C1C]/10 font-[var(--font-inter)] shrink-0">
                            <a
                                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                className="w-full py-2.5 sm:py-3 px-4 rounded-xl font-[var(--font-inter)] font-bold text-sm sm:text-base flex items-center justify-center bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
                            >
                                <span>{CONTACT_INFO.phone}</span>
                            </a>
                            <a
                                href={`mailto:${CONTACT_INFO.email}`}
                                className="w-full py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl font-[var(--font-inter)] font-bold text-[13px] sm:text-sm md:text-base flex items-center justify-center bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap tracking-tight sm:tracking-normal"
                            >
                                <span>{CONTACT_INFO.email}</span>
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
