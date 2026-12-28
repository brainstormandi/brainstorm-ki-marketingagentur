"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';
import { SERVICES_OVERVIEW } from '../data/servicesData';

interface NavbarProps {
    theme?: 'light' | 'dark';
}

type OpenDropdown = 'leistungen' | 'branchen' | null;

const Navbar = ({ theme = 'light' }: NavbarProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
    const navRef = useRef<HTMLElement | null>(null);
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        let rafId: number | null = null;
        const update = () => {
            rafId = null;
            const y = window.scrollY;
            setIsScrolled(y > 24);
            if (progressBarRef.current) {
                const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
                const ratio = Math.min(1, Math.max(0, y / max));
                progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
            }
        };
        const handleScroll = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(update);
            }
        };
        update();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, []);

    useEffect(() => {
        if (!isMobileMenuOpen && !openDropdown) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
                setOpenDropdown(null);
            }
        };
        const onClickOutside = (e: MouseEvent) => {
            if (navRef.current && !navRef.current.contains(e.target as Node)) {
                setOpenDropdown(null);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        document.addEventListener('mousedown', onClickOutside);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('mousedown', onClickOutside);
        };
    }, [isMobileMenuOpen, openDropdown]);

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        };
    }, []);

    const handleDropdownEnter = (menu: Exclude<OpenDropdown, null>) => {
        if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
        setOpenDropdown(menu);
    };

    const handleDropdownLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setOpenDropdown(null);
        }, 120);
    };

    const isDark = theme === 'dark';

    const headerClasses = isDark
        ? isScrolled
            ? 'bg-[#1C1C1C]/90 backdrop-blur-lg border-b border-white/10 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.45)] text-white before:bg-[#1C1C1C]'
            : 'bg-[#1C1C1C] border-b border-transparent text-white before:bg-[#1C1C1C]'
        : isScrolled
            ? 'bg-[#F5EFE6]/88 backdrop-blur-lg border-b border-[#1C1C1C]/8 shadow-[0_10px_30px_-14px_rgba(28,28,28,0.12)] text-[#1C1C1C] before:bg-[#F5EFE6]'
            : 'bg-[#F5EFE6]/95 border-b border-transparent text-[#1C1C1C] before:bg-[#F5EFE6]';

    const navLinkClass = isDark
        ? 'font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-white hover:underline decoration-[#F7C429] decoration-2 underline-offset-8 transition-colors whitespace-nowrap no-underline cursor-pointer'
        : 'font-[var(--font-inter)] text-base xl:text-[17px] font-semibold text-[#1C1C1C] hover:underline decoration-[#F7C429] decoration-2 underline-offset-8 transition-colors whitespace-nowrap no-underline cursor-pointer';

    return (
        <>
            {/* ── STICKY MODERN HEADER ── */}
            <header className={`sticky top-0 z-50 w-full overflow-visible transition-[background-color,border-color,box-shadow] duration-300 before:content-[''] before:pointer-events-none before:absolute before:-top-1 before:left-0 before:right-0 before:h-1 ${headerClasses}`}>
                <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between gap-4 h-[88px] lg:h-[96px]">
                    {/* Left: Full logo at top → compact WebP "b" symbol flush-left on mobile, optically centered over original "b" X on desktop */}
                    <Link
                        href="/"
                        className="relative shrink-0 z-50 flex items-center h-full w-[170px] sm:w-[205px] lg:w-[155px] xl:w-[220px] no-underline group"
                        aria-label="BrainStorm KI Werbeagentur Startseite"
                    >
                        <div
                            aria-hidden={isScrolled}
                            className={`relative aspect-[953/525] h-[88px] sm:h-[118px] lg:h-[136px] shrink-0 pointer-events-none drop-shadow-[0_6px_14px_rgba(28,28,28,0.08)] transition-all ease-out ${
                                isScrolled
                                    ? 'opacity-0 invisible translate-y-[6%] sm:translate-y-[18%] duration-150'
                                    : 'opacity-100 visible translate-y-[10%] sm:translate-y-[24%] duration-200 delay-100'
                            }`}
                        >
                            {/* Full logo layer (visible at scrollY <= 24) */}
                            <Image
                                src="/logo/logo.webp"
                                alt="BrainStorm Webagentur - deine Webagentur & Werbeagentur in Niederösterreich"
                                fill
                                className="object-contain transition-opacity duration-200 group-hover:opacity-85"
                                sizes="(max-width: 640px) 160px, (max-width: 1024px) 214px, 247px"
                                priority
                            />
                        </div>

                        {/* Scrolled WebP "b" symbol: flush-left on mobile, aligned to original "b" X and vertically centered inside header on desktop */}
                        <div
                            data-logo-symbol-box="true"
                            aria-hidden={!isScrolled}
                            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 lg:left-[90px] h-[52px] w-[39px] sm:h-[58px] sm:w-[44px] lg:h-[68px] lg:w-[51px] transition-all ease-out ${
                                isScrolled
                                    ? 'opacity-100 visible scale-100 duration-200 delay-100'
                                    : 'opacity-0 invisible scale-95 duration-150'
                            }`}
                        >
                            <Image
                                src="/logo/logo-symbol.webp"
                                alt="BrainStorm Symbol"
                                fill
                                sizes="(max-width: 640px) 39px, (max-width: 1024px) 44px, 51px"
                                className={`object-contain group-hover:opacity-85 transition-opacity ${
                                    isDark ? 'brightness-0 invert' : ''
                                }`}
                            />
                        </div>
                    </Link>

                    {/* Center: Clean Open Navigation (Desktop) */}
                    <nav
                        ref={navRef}
                        aria-label="Hauptnavigation"
                        className="hidden lg:flex items-center gap-6 xl:gap-7"
                    >
                        {/* Leistungen Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => handleDropdownEnter('leistungen')}
                            onMouseLeave={handleDropdownLeave}
                        >
                            <button
                                type="button"
                                onClick={() => setOpenDropdown((prev) => (prev === 'leistungen' ? null : 'leistungen'))}
                                aria-expanded={openDropdown === 'leistungen'}
                                aria-haspopup="menu"
                                className={`inline-flex items-center gap-1 ${navLinkClass} ${
                                    openDropdown === 'leistungen' ? 'underline' : ''
                                }`}
                            >
                                <span>Leistungen</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        openDropdown === 'leistungen'
                                            ? 'rotate-180 text-[#F7C429]'
                                            : isDark
                                                ? 'text-white/75'
                                                : 'text-[#1C1C1C]/70'
                                    }`}
                                    aria-hidden="true"
                                />
                            </button>

                            <div
                                role="menu"
                                aria-label="Leistungen"
                                aria-hidden={openDropdown !== 'leistungen'}
                                className={`absolute left-0 top-full pt-3 z-50 w-[400px] transition-all duration-150 ${
                                    openDropdown === 'leistungen'
                                        ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                                        : 'invisible opacity-0 -translate-y-1 pointer-events-none'
                                }`}
                            >
                                <div className="bg-white rounded-2xl border border-[#1C1C1C]/12 shadow-[0_24px_50px_-18px_rgba(28,28,28,0.22)] p-4">
                                    <div className="flex flex-col gap-1">
                                        {SERVICES_OVERVIEW.map((srv) => (
                                            <Link
                                                key={srv.slug}
                                                href={srv.href}
                                                role="menuitem"
                                                tabIndex={openDropdown === 'leistungen' ? 0 : -1}
                                                onClick={() => setOpenDropdown(null)}
                                                className="px-3.5 py-2.5 rounded-xl hover:bg-[#F5EFE6] transition-colors flex items-start justify-between gap-3 no-underline group/item"
                                            >
                                                <div>
                                                    <span className="font-[var(--font-inter)] text-[15px] font-semibold text-[#1C1C1C] block leading-snug">
                                                        {srv.name}
                                                    </span>
                                                    <span className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/70 block mt-0.5 leading-snug">
                                                        {srv.shortDesc}
                                                    </span>
                                                </div>
                                                <ArrowRight className="w-4 h-4 text-[#F7C429] shrink-0 mt-1 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all" />
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-[#1C1C1C]/10 flex items-center justify-between px-2">
                                        <span className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                                            Aus einer Hand
                                        </span>
                                        <Link
                                            href="/#loesungen"
                                            tabIndex={openDropdown === 'leistungen' ? 0 : -1}
                                            onClick={() => setOpenDropdown(null)}
                                            className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                                        >
                                            <span>Alle Leistungen auf der Startseite</span>
                                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Branchen Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => handleDropdownEnter('branchen')}
                            onMouseLeave={handleDropdownLeave}
                        >
                            <button
                                type="button"
                                onClick={() => setOpenDropdown((prev) => (prev === 'branchen' ? null : 'branchen'))}
                                aria-expanded={openDropdown === 'branchen'}
                                aria-haspopup="menu"
                                className={`inline-flex items-center gap-1 ${navLinkClass} ${
                                    openDropdown === 'branchen' ? 'underline' : ''
                                }`}
                            >
                                <span>Branchen</span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                        openDropdown === 'branchen'
                                            ? 'rotate-180 text-[#F7C429]'
                                            : isDark
                                                ? 'text-white/75'
                                                : 'text-[#1C1C1C]/70'
                                    }`}
                                    aria-hidden="true"
                                />
                            </button>

                            <div
                                role="menu"
                                aria-label="Branchen-Lösungen"
                                aria-hidden={openDropdown !== 'branchen'}
                                className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[560px] transition-all duration-150 ${
                                    openDropdown === 'branchen'
                                        ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                                        : 'invisible opacity-0 -translate-y-1 pointer-events-none'
                                }`}
                            >
                                <div className="bg-white rounded-2xl border border-[#1C1C1C]/12 shadow-[0_24px_50px_-18px_rgba(28,28,28,0.22)] p-4">
                                    <div className="grid grid-cols-2 gap-1.5">
                                        {INDUSTRIES_OVERVIEW.map((item) => (
                                            <Link
                                                key={item.slug}
                                                href={item.href}
                                                role="menuitem"
                                                tabIndex={openDropdown === 'branchen' ? 0 : -1}
                                                onClick={() => setOpenDropdown(null)}
                                                className="px-3.5 py-2.5 rounded-xl font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/85 hover:text-[#1C1C1C] hover:bg-[#F5EFE6] transition-colors flex items-center justify-between gap-2 no-underline group/item"
                                            >
                                                <span>{item.name}</span>
                                                <ArrowRight className="w-3.5 h-3.5 text-[#F7C429] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all shrink-0" />
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="mt-3 pt-3 border-t border-[#1C1C1C]/10 flex items-center justify-between px-2">
                                        <span className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                                            Passgenaue Webseiten, SEO &amp; Recruiting
                                        </span>
                                        <Link
                                            href="/#branchen"
                                            tabIndex={openDropdown === 'branchen' ? 0 : -1}
                                            onClick={() => setOpenDropdown(null)}
                                            className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                                        >
                                            <span>Alle 12 Branchen im Überblick</span>
                                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link href="/preise" className={navLinkClass}>
                            Preise
                        </Link>
                        <Link href="/ueber-uns" className={navLinkClass}>
                            Über uns
                        </Link>
                        <Link href="/blog" className={navLinkClass}>
                            Blog
                        </Link>
                    </nav>

                    {/* Right: Actions & Mobile Hamburger */}
                    <div className="flex items-center gap-4 xl:gap-6 shrink-0">
                        <Link
                            href="/#gratis-check"
                            className={`hidden xl:inline-flex font-[var(--font-inter)] text-[17px] font-semibold underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors whitespace-nowrap ${
                                isDark
                                    ? 'text-white hover:text-white/80'
                                    : 'text-[#1C1C1C] hover:text-[#1C1C1C]/75'
                            }`}
                        >
                            Gratis-Check
                        </Link>

                        <Link
                            href="/kontakt"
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

                {/* Ultra-thin 2px scroll progress bar flush at bottom of header */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
                >
                    <div
                        ref={progressBarRef}
                        className="h-full w-full bg-[#F7C429] origin-left"
                        style={{ transform: 'scaleX(0)' }}
                    />
                </div>
            </header>

            {/* ── MOBILE MENU DRAWER ── */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[60] animate-fade-in flex">
                    <div
                        className="fixed inset-0 bg-[#111827]/40 backdrop-blur-sm"
                        onClick={() => setIsMobileMenuOpen(false)}
                        aria-hidden="true"
                    />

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
                                    sizes="(max-width: 640px) 240px, 288px"
                                    className="object-contain object-left"
                                />
                            </Link>
                            <button
                                type="button"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center p-2 text-[#1C1C1C] rounded-2xl border border-[#1C1C1C]/20 hover:bg-[#F7C429] hover:border-[#F7C429] transition-all cursor-pointer shrink-0"
                                aria-label="Menü schließen"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Middle Area: Links (top-aligned, 44px touch targets) */}
                        <div className="flex flex-col gap-4 py-4 flex-1">
                            <div>
                                <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/65 block mb-2">
                                    Leistungen
                                </span>
                                <div className="flex flex-col gap-0.5">
                                    {SERVICES_OVERVIEW.map((srv) => (
                                        <Link
                                            key={srv.slug}
                                            href={srv.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="font-[var(--font-inter)] font-semibold text-base text-[#1C1C1C]/85 hover:text-[#1C1C1C] active:bg-[#1C1C1C]/6 min-h-[44px] flex items-center px-2 -mx-2 rounded-xl transition-colors"
                                        >
                                            {srv.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#1C1C1C]/10 flex flex-col gap-0.5">
                                {[
                                    { name: 'Branchen', href: '/#branchen' },
                                    { name: 'Preise', href: '/preise' },
                                    { name: 'Über uns', href: '/ueber-uns' },
                                    { name: 'Blog', href: '/blog' },
                                    { name: 'Kontakt', href: '/kontakt' },
                                ].map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="font-[var(--font-vollkorn)] font-semibold text-[21px] tracking-tight text-[#1C1C1C] active:bg-[#1C1C1C]/6 min-h-[44px] flex items-center px-2 -mx-2 rounded-xl transition-colors cursor-pointer leading-tight"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Contact Info Buttons */}
                        <div className="flex flex-col gap-2.5 pt-3 sm:pt-4 border-t border-[#1C1C1C]/10 font-[var(--font-inter)] shrink-0">
                            <a
                                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                className="w-full min-h-[48px] py-3 px-4 rounded-xl font-[var(--font-inter)] font-bold text-sm sm:text-base flex items-center justify-center bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
                            >
                                <span>{CONTACT_INFO.phone}</span>
                            </a>
                            <a
                                href={`mailto:${CONTACT_INFO.email}`}
                                className="w-full min-h-[48px] py-3 px-3 sm:px-4 rounded-xl font-[var(--font-inter)] font-bold text-[13px] sm:text-sm md:text-base flex items-center justify-center bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap tracking-tight sm:tracking-normal"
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
