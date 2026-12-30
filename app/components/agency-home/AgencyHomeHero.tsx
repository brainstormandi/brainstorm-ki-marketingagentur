"use client";

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Clock,
  Globe,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Video,
  Zap,
} from 'lucide-react';

const MANIFESTO_WORDS: { text: string; accent?: boolean }[] = [
  { text: '„Wir' },
  { text: 'glauben,' },
  { text: 'dass' },
  { text: 'starke' },
  { text: 'Marken' },
  { text: 'nicht' },
  { text: 'durch' },
  { text: 'hübsche' },
  { text: 'Spielereien' },
  { text: 'entstehen,' },
  { text: 'sondern' },
  { text: 'durch' },
  { text: 'Strategie,', accent: true },
  { text: 'Verkaufspsychologie', accent: true },
  { text: 'und' },
  { text: 'messbare', accent: true },
  { text: 'Anfragen.', accent: true },
  { text: 'Jede' },
  { text: 'Webseite' },
  { text: 'und' },
  { text: 'KI-Kampagne' },
  { text: 'wird' },
  { text: 'gebaut,' },
  { text: 'um' },
  { text: 'Vertrauen', accent: true },
  { text: 'zu' },
  { text: 'wecken' },
  { text: 'und' },
  { text: 'dein' },
  { text: 'Geschäft' },
  { text: 'planbar' },
  { text: 'wachsen' },
  { text: 'zu' },
  { text: 'lassen.“' },
];

const CHALLENGES = [
  {
    num: '01',
    icon: Users,
    title: 'Fachkräftemangel',
    badge: 'Bremse',
    desc: 'Gutes Personal ist rar, teuer und schwer zu halten. Offene Stellen bremsen dein tägliches Wachstum.',
    solution: '60s-Recruiting-System',
    href: '/blog/die-webseite-als-recruiting-maschine',
  },
  {
    num: '02',
    icon: TrendingUp,
    title: 'Konkurrenz im Netz',
    badge: 'Gefahr',
    desc: 'Konzerne besetzen mit riesigen Budgets die Suchergebnisse und drängen regionale KMUs zurück.',
    solution: 'SEO & KI-Suche (GEO)',
    href: '/blog/wie-viel-kostet-seo-oesterreich',
  },
  {
    num: '03',
    icon: Clock,
    title: 'Massiver Zeitmangel',
    badge: 'Verlust',
    desc: 'Du steckst voll im Tagesgeschäft. Marketing bleibt liegen – und damit planbare neue Kunden.',
    solution: 'KI-Automatisierung',
    href: '/blog/ki-marketing-grundlagen-chancen-kmu',
  },
];

const DASH_BARS = [
  { label: 'M1', height: 28, value: '+12' },
  { label: 'M2', height: 46, value: '+24' },
  { label: 'M3', height: 64, value: '+38' },
  { label: 'M4', height: 80, value: '+51' },
  { label: 'M5', height: 96, value: '+67' },
];

const DASH_LINKS = [
  {
    href: '/webdesign-landingpages',
    title: 'Webdesign & Landingpages',
    meta: 'Live in 5–7 Tagen',
    icon: Globe,
  },
  {
    href: '/seo-geo-ki-suche',
    title: 'SEO & KI-Suche (GEO)',
    meta: 'Google + AI',
    icon: Search,
  },
  {
    href: '/social-recruiting',
    title: 'Social Recruiting',
    meta: '60s mobil',
    icon: Users,
  },
  {
    href: '/ki-videoproduktion',
    title: 'KI-Videoproduktion',
    meta: 'ab 290 €',
    icon: Video,
  },
];

export default function AgencyHomeHero() {
  const manifestoRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Word-by-word scroll fill for the Orvante manifesto
  useEffect(() => {
    const section = manifestoRef.current;
    if (!section) return;

    const total = MANIFESTO_WORDS.length;

    const applyProgress = (progress: number) => {
      const litEdge = progress * (total + 3);
      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const t = Math.min(1, Math.max(0, (litEdge - i) / 3));
        const isAccent = Boolean(MANIFESTO_WORDS[i].accent);
        if (t >= 0.99) {
          el.style.color = isAccent ? '#F7C429' : '#F5EFE6';
          el.style.opacity = '1';
        } else if (t <= 0.01) {
          el.style.color = '#948E85';
          el.style.opacity = '1';
        } else {
          el.style.color = isAccent ? '#F7C429' : '#F5EFE6';
          el.style.opacity = String(0.55 + t * 0.45);
        }
      }
    };

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.35 - rect.height * 0.25;
      const raw = (start - rect.top) / Math.max(1, start - end);
      applyProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      {/* ── 1. HIGH-CONVERSION SEO HERO (Ambrel fibres shine directly behind) ── */}
      <section
        id="start"
        className="relative min-h-[calc(92svh-88px)] flex items-center pt-14 pb-16 sm:pt-16 sm:pb-20 bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/42 to-transparent text-[#F5EFE6]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span
                aria-hidden="true"
                className="w-3.5 h-3.5 rounded-full border-2 border-[#F7C429] shadow-[0_0_12px_rgba(247,196,41,0.65)] shrink-0"
              />
              <span className="font-[var(--font-geist)] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/86">
                BrainStorm KI Werbeagentur · Seitenstetten, Niederösterreich &amp; Österreich
              </span>
            </div>

            <h1
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4.25rem)' }}
            >
              KI-Werbeagentur für Webdesign,
              <br />
              <span className="text-[#F7C429]">SEO &amp; GEO in Österreich.</span>
            </h1>

            <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] sm:text-[18px] leading-relaxed mb-8 max-w-[62ch]">
              Für KMUs aus{' '}
              <Link
                href="/werbeagentur-amstetten"
                className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                Amstetten
              </Link>
              ,{' '}
              <Link
                href="/werbeagentur-niederoesterreich"
                className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                Niederösterreich
              </Link>
              {' '}und{' '}
              <Link
                href="/werbeagentur-oberoesterreich"
                className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                Oberösterreich
              </Link>{' '}
              verbinden wir Online Marketing mit{' '}
              <Link
                href="/blog/ultimativer-guide-kmu-webseiten-oesterreich"
                className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                verkaufsstarken Webseiten
              </Link>
              , die durch gezielte{' '}
              <Link
                href="/blog/wie-viel-kostet-seo-oesterreich"
                className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                SEO- und GEO-Optimierung
              </Link>{' '}
              bei Google und in der KI-Suche ganz oben stehen.{' '}
              <strong className="font-bold text-[#F5EFE6]">Dein bester digitaler Verkäufer</strong>, der rund um die Uhr verlässlich{' '}
              <Link
                href="/blog/social-recruiting-fachkraefte-handwerk-kmu"
                className="font-bold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
              >
                neue Kunden und Mitarbeiter
              </Link>{' '}
              bringt – kombiniert mit <strong className="font-bold text-[#F5EFE6]">32 Jahren Marketing-Erfahrung</strong>, echter Handschlagqualität und schlüsselfertig in <strong className="font-bold text-[#F5EFE6]">5–7 Tagen</strong>.
            </p>

            {/* Primary Low-Friction CTA + Secondary Price CTA */}
            <div className="flex flex-col items-start gap-2.5">
              <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center w-full sm:w-auto">
                <a
                  href="#gratis-check"
                  className="inline-flex items-center justify-center gap-3 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] sm:text-[16px] px-7 py-4 rounded-2xl transition-colors no-underline shadow-[0_14px_34px_-12px_rgba(247,196,41,0.55)]"
                >
                  <span>Kostenlosen Webseiten-Check sichern</span>
                  <span className="w-6 h-6 rounded-lg bg-[#11100E] text-[#F7C429] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </a>
                <a
                  href="#preise"
                  className="inline-flex items-center justify-center gap-2 bg-[#161513]/86 border border-transparent hover:border-[#F7C429] text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[15px] px-6 py-4 rounded-2xl transition-colors no-underline"
                >
                  <span>Preise ansehen</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[13px] sm:text-[14px] text-[#F5EFE6]/72 font-[var(--font-geist)] font-medium">
                Erhalte in 24h die 3 Hebel für mehr Anfragen – 100 % unverbindlich
              </p>
            </div>

            {/* Above-the-Fold Trust Bar */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 mt-8 pt-2 font-[var(--font-geist)] text-[11.5px] sm:text-[12px] font-bold uppercase tracking-[0.09em] text-[#F5EFE6]/82">
              <div className="flex items-center gap-2">
                <span className="text-[#F7C429] tracking-tight" aria-hidden="true">
                  ★★★★★
                </span>
                <span className="text-[#F5EFE6] tabular-nums">5,0</span>
                <span className="text-[#F5EFE6]/70">Google Rezensionen</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#F7C429] tabular-nums">492+</span>
                <span className="text-[#F5EFE6]/70">KMUs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-[#F7C429] text-[#11100E] flex items-center justify-center text-[10px] font-black shrink-0" aria-hidden="true">
                  ✓
                </span>
                <span>100 % DSGVO &amp; BaFG</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#F7C429] tabular-nums">32</span>
                <span className="text-[#F5EFE6]/70">Jahre Erfahrung</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ORVANTE EDITORIAL STATUS BAR ── */}
      <div className="bg-[#11100E]/72 backdrop-blur-[2px] text-[#F5EFE6]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-[12px] sm:text-[13px] font-[var(--font-geist)] font-semibold uppercase tracking-[0.2em]">
          <div className="text-center sm:text-left">
            <span className="text-[#F5EFE6]/70">SEIT </span>
            <span className="text-[#F7C429] tabular-nums">1994</span>
          </div>
          <a
            href="#manifesto"
            className="inline-flex items-center justify-center gap-2.5 text-[#F5EFE6] hover:text-[#F7C429] transition-colors no-underline"
          >
            <span>Weiter scrollen</span>
            <span className="w-7 h-7 rounded-xl bg-[#161513]/88 flex items-center justify-center">
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
          <div className="text-center sm:text-right text-[#F5EFE6]/68">
            Handschlagqualität · Österreich
          </div>
        </div>
      </div>

      {/* ── 3. ORVANTE SCROLL-FILL MANIFESTO + 3 KMU-ENGPÄSSE (fibres shine through!) ── */}
      <section
        id="manifesto"
        ref={manifestoRef}
        className="scroll-mt-20 bg-[#11100E]/64 text-[#F5EFE6] py-20 sm:py-28"
      >
        <div className="max-w-[1040px] mx-auto px-6 md:px-12 text-center">
          <p
            className="font-[var(--font-geist)] font-medium leading-[1.26] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(1.7rem, 3.8vw, 3.15rem)' }}
          >
            {MANIFESTO_WORDS.map((word, idx) => (
              <React.Fragment key={`${word.text}-${idx}`}>
                <span
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  className="inline-block transition-opacity duration-150"
                  style={{ color: word.accent ? '#F7C429' : '#F5EFE6' }}
                >
                  {word.text}
                </span>{' '}
              </React.Fragment>
            ))}
          </p>

          <p className="mt-10 sm:mt-12 font-[var(--font-geist)] text-[18px] sm:text-[22px] leading-snug tracking-[-0.015em] text-[#F5EFE6]">
            32 Jahre Marketing-Handwerk, verbunden mit modernster KI.{' '}
            <span className="text-[#F5EFE6]/74">Persönlich. Direkt. Ohne Agentur-Blabla.</span>
          </p>
        </div>

        {/* 3 KMU Challenges integrated cleanly below the manifesto */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-16 sm:mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="rounded-2xl bg-[#161513]/82 backdrop-blur-md p-6 sm:p-7 border border-transparent hover:border-[#F7C429]/75 hover:bg-[#1B1916] transition-all flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-lg bg-[#F7C429]/12 text-[#F7C429] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-[var(--font-geist)] text-[12px] font-bold tabular-nums text-[#F5EFE6]/74">
                          {item.num}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white/10 text-[#F5EFE6]/78">
                        {item.badge}
                      </span>
                    </div>
                    <h2 className="font-[var(--font-geist)] text-[20px] font-bold text-[#F5EFE6] mb-2">
                      {item.title}
                    </h2>
                    <p className="font-[var(--font-geist)] text-[14.5px] leading-relaxed text-[#F5EFE6]/75">
                      {item.desc}
                    </p>
                  </div>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-[14px] font-bold text-[#F7C429] hover:text-[#FFF3C9] transition-colors no-underline"
                  >
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.solution}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. BRAINSTORM KI · WACHSTUMS-COCKPIT (inline, floating over fibres) ── */}
      <section id="cockpit" className="scroll-mt-24 bg-[#11100E]/68 pb-20 sm:pb-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1240px] mx-auto mb-8 text-center">
          <span className="font-[var(--font-geist)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-2">
            Ein System · Alle Ergebnisse
          </span>
          <h2
            className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.85rem)' }}
          >
            Dein digitales Wachstums-Cockpit.
          </h2>
        </div>

        <div className="max-w-[1240px] mx-auto rounded-2xl bg-[#151310]/88 backdrop-blur-md shadow-[0_36px_90px_-24px_rgba(0,0,0,0.8),0_0_70px_-25px_rgba(247,196,41,0.14)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar (desktop) */}
            <aside className="hidden lg:flex lg:col-span-3 flex-col bg-[#12100E]/90 p-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="relative w-7 h-9 shrink-0">
                  <Image
                    src="/logo/logo-symbol.webp"
                    alt="BrainStorm Symbol"
                    fill
                    sizes="28px"
                    className="object-contain brightness-0 invert"
                  />
                </div>
                <div className="leading-tight">
                  <span className="font-[var(--font-geist)] font-bold text-[15px] text-[#F5EFE6] block">
                    BrainStorm KI
                  </span>
                  <span className="font-[var(--font-geist)] text-[11px] text-[#F7C429] uppercase tracking-[0.16em]">
                    Wachstums-Cockpit
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-[13px] font-medium">
                {[
                  { icon: BarChart3, label: 'Übersicht', active: true },
                  { icon: Globe, label: 'Web & SEO', active: false },
                  { icon: Sparkles, label: 'KI-Suche (GEO)', active: false },
                  { icon: Users, label: 'Recruiting', active: false },
                  { icon: Bot, label: 'Automatisierung', active: false },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg ${
                        item.active
                          ? 'bg-[#F7C429] text-[#11100E] font-bold'
                          : 'text-[#F5EFE6]/68 border border-transparent'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-center gap-2 text-[12px] text-[#F5EFE6]/72">
                  <span className="w-2 h-2 rounded-full bg-[#F7C429]" aria-hidden="true" />
                  <span>Live-System · Mostviertel / AT</span>
                </div>
              </div>
            </aside>

            {/* Main dashboard content */}
            <div className="lg:col-span-9 p-5 sm:p-7 space-y-4 sm:space-y-5">
              {/* KPI Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Betreute KMUs', value: '492+' },
                  { label: 'Google Rating', value: '5,0 ★' },
                  { label: 'Go-Live Tempo', value: '5–7 T.' },
                  { label: 'Conversion-Plus', value: '+80 %' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl bg-[#1B1916]/90 px-4 py-3"
                  >
                    <span className="font-[var(--font-geist)] text-[11px] uppercase tracking-[0.12em] text-[#F5EFE6]/74 block mb-1">
                      {kpi.label}
                    </span>
                    <span className="font-[var(--font-geist)] font-bold text-xl sm:text-2xl text-[#F5EFE6] tabular-nums">
                      {kpi.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Highlight Strip */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#F7C429]/12 px-4 sm:px-5 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#F7C429] text-[#11100E] flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-[var(--font-geist)] text-[13px] sm:text-[14px] font-semibold text-[#F5EFE6] block truncate">
                      Fixpreis-Startpaket · Sprint-Webseite inkl. SEO &amp; GEO
                    </span>
                    <span className="font-[var(--font-geist)] text-[12px] text-[#F5EFE6]/70">
                      Ohne laufende Plugin-Fallen · netto zzgl. 20 % USt.
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-[var(--font-geist)] font-bold text-xl text-[#F7C429] tabular-nums">
                    ab 1.790 €
                  </span>
                  <a
                    href="#preise"
                    className="inline-flex items-center gap-1.5 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] text-[12px] font-bold px-3.5 py-2 rounded-xl transition-colors no-underline"
                  >
                    <span>Fixpreise</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Middle row: Bar chart + Live signals */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-6 rounded-xl bg-[#1B1916]/90 p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-[var(--font-geist)] text-[14px] font-semibold text-[#F5EFE6]">
                        Anfragen-Wachstum
                      </h3>
                      <p className="font-[var(--font-geist)] text-[12px] text-[#F5EFE6]/74">
                        Entwicklung nach Launch &amp; SEO/GEO
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-[#F7C429] bg-[#F7C429]/12 px-2.5 py-1 rounded-lg">
                      Trend ↑
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2.5 items-end h-[112px] pt-2">
                    {DASH_BARS.map((bar) => (
                      <div key={bar.label} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <span className="text-[11px] font-semibold text-[#F7C429] tabular-nums">
                          {bar.value}
                        </span>
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-[#B58412] via-[#F7C429] to-[#FFF3C9]"
                          style={{ height: `${bar.height}%` }}
                        />
                        <span className="text-[11px] text-[#F5EFE6]/74">{bar.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-6 rounded-xl bg-[#1B1916]/90 p-4 sm:p-5 flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-[var(--font-geist)] text-[14px] font-semibold text-[#F5EFE6]">
                      Live KI- &amp; Google-Signale
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F7C429]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F7C429]" aria-hidden="true" />
                      Aktiv
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="rounded-lg bg-[#12100E] p-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] font-semibold text-[#F5EFE6]">
                          ChatGPT &amp; Perplexity Zitierung
                        </p>
                        <p className="text-[12px] text-[#F5EFE6]/74 mt-0.5">
                          Top-Empfehlung in NÖ, OÖ, Wien &amp; Salzburg
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#F7C429] shrink-0">Aktiv</span>
                    </div>
                    <div className="rounded-lg bg-[#12100E] p-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[13px] font-semibold text-[#F5EFE6]">
                          60-Sekunden-Recruiting
                        </p>
                        <p className="text-[12px] text-[#F5EFE6]/74 mt-0.5">
                          +300 % mehr Bewerbungen über Smartphone
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#F7C429] shrink-0">Aktiv</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom row: 4 clickable service tiles */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {DASH_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-xl border border-transparent bg-[#1B1916]/90 hover:border-[#F7C429] hover:bg-[#221E19] p-3.5 transition-colors flex flex-col justify-between gap-2.5 no-underline"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-8 h-8 rounded-lg bg-[#11100E] text-[#F7C429] flex items-center justify-center">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#F5EFE6]/45 group-hover:text-[#F7C429] transition-colors" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="font-[var(--font-geist)] text-[13px] font-semibold text-[#F5EFE6] block leading-snug">
                          {item.title}
                        </span>
                        <span className="font-[var(--font-geist)] text-[11px] text-[#F7C429] font-medium block mt-0.5">
                          {item.meta}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
