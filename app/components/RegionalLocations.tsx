"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, Sparkles, Clock } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface RegionItem {
  slug: string;
  shortName: string;
  city: string;
  href: string;
  title: string;
  desc: string;
  tag: string;
  driveTime: string;
  isPrimary?: boolean;
  x: number;
  y: number;
  labelPos: 'top' | 'bottom' | 'left' | 'right' | 'bottom-left';
}

const REGIONS: RegionItem[] = [
  {
    slug: 'amstetten',
    shortName: 'Amstetten',
    city: 'Amstetten & Mostviertel',
    href: '/werbeagentur-amstetten',
    title: 'Werbeagentur & Webdesign Amstetten',
    desc: 'Moderne Webseiten, High-End Webdesign, Suchmaschinenoptimierung (SEO) & Social Recruiting für KMUs und Handwerk im Bezirk Amstetten.',
    isPrimary: true,
    tag: 'Vor-Ort-Service · 15 Min.',
    driveTime: 'ca. 15 Min. · Vor Ort',
    x: 364,
    y: 166,
    labelPos: 'bottom',
  },
  {
    slug: 'steyr',
    shortName: 'Steyr',
    city: 'Steyr & Ennstal',
    href: '/werbeagentur-steyr',
    title: 'Werbeagentur & Webdesign Steyr',
    desc: 'Verkaufsstarke Firmen-Homepages, Webdesign & SEO für erfolgreiche Betriebe im Raum Steyr und Ennstal.',
    tag: 'Region Steyr',
    driveTime: 'ca. 20 Min. · Vor Ort',
    x: 300,
    y: 184,
    labelPos: 'bottom-left',
  },
  {
    slug: 'linz',
    shortName: 'Linz',
    city: 'Linz & Zentralraum OÖ',
    href: '/werbeagentur-linz',
    title: 'Werbeagentur & SEO Linz',
    desc: 'Sprint-Webseiten in 7 Tagen, Suchmaschinenoptimierung (SEO), GEO & KI-Marketing für den Großraum Linz.',
    tag: 'Zentralraum OÖ',
    driveTime: 'ca. 45 Min. · Vor Ort & Online',
    x: 280,
    y: 128,
    labelPos: 'left',
  },
  {
    slug: 'perg',
    shortName: 'Perg',
    city: 'Perg & Machland',
    href: '/werbeagentur-perg',
    title: 'Werbeagentur & Webdesign Perg',
    desc: 'Maßgeschneiderte Homepages, Webdesign und regionale Google-Sichtbarkeit für Gewerbe und Mittelstand.',
    tag: 'Machland',
    driveTime: 'ca. 35 Min. · Vor Ort & Online',
    x: 332,
    y: 118,
    labelPos: 'top',
  },
  {
    slug: 'st-poelten',
    shortName: 'St. Pölten',
    city: 'St. Pölten & NÖ Mitte',
    href: '/werbeagentur-st-poelten',
    title: 'Werbeagentur & SEO St. Pölten',
    desc: 'Digitale Vertriebsmaschinen, barrierefreies Webdesign, SEO und Mitarbeitergewinnung in der Landeshauptstadt.',
    tag: 'NÖ Mitte',
    driveTime: 'ca. 45 Min. · Vor Ort & Online',
    x: 454,
    y: 146,
    labelPos: 'bottom',
  },
  {
    slug: 'salzburg',
    shortName: 'Salzburg',
    city: 'Salzburg & Salzburger Land',
    href: '/werbeagentur-salzburg',
    title: 'Werbeagentur & Webdesign Salzburg',
    desc: 'High-End Webdesign, Landingpages, SEO, GEO & KI-Marketing für Salzburger Traditions- und Innovationsbetriebe.',
    tag: 'Salzburger Land',
    driveTime: 'Vor Ort & Hybrid',
    x: 170,
    y: 214,
    labelPos: 'bottom',
  },
  {
    slug: 'wien',
    shortName: 'Wien',
    city: 'Wien & Umgebung',
    href: '/werbeagentur-wien',
    title: 'Werbeagentur & SEO Wien',
    desc: 'High-Performance Webentwicklung, SEO/GEO-Optimierung für KI-Assistenten und strategisches KI-Marketing.',
    tag: 'Metropolregion',
    driveTime: 'Vor Ort auf Wunsch & Online',
    x: 544,
    y: 132,
    labelPos: 'top',
  },
];

const HUB = REGIONS[0];
const SECONDARY_REGIONS = REGIONS.slice(1);

const MAP_W = 640;
const MAP_H = 340;

const LABEL_POS_CLASS: Record<RegionItem['labelPos'], string> = {
  top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
  bottom: 'top-full mt-2 left-1/2 -translate-x-1/2',
  left: 'right-full mr-2.5 top-1/2 -translate-y-1/2',
  right: 'left-full ml-2.5 top-1/2 -translate-y-1/2',
  'bottom-left': 'top-full mt-1.5 right-0',
};

interface RegionalLocationsProps {
  theme?: 'agency' | 'classic';
}

export default function RegionalLocations({ theme = 'agency' }: RegionalLocationsProps) {
  const isAgency = theme === 'agency';
  const [activeSlug, setActiveSlug] = useState<string>('amstetten');

  const activeRegion = REGIONS.find((r) => r.slug === activeSlug) ?? HUB;

  return (
    <section
      id="standorte"
      className={
        isAgency
          ? 'scroll-mt-20 py-20 md:py-28 bg-[#F5EFE6] text-[#1C1C1C] border-y border-[#1C1C1C]/12 relative'
          : 'scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative'
      }
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span
              className={
                isAgency
                  ? 'font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1C1C1C]/62 mb-4 inline-flex items-center gap-2'
                  : 'font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 inline-flex items-center gap-1.5'
              }
            >
              <MapPin
                className={isAgency ? 'w-3.5 h-3.5 text-[#B58412]' : 'w-3.5 h-3.5 text-[#F7C429]'}
                aria-hidden="true"
              />
              Regionale Nähe &amp; Handschlagqualität
            </span>
            <h2
              className={
                isAgency
                  ? 'font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]'
                  : 'font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-tight'
              }
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Deine Werbeagentur vor Ort – <br className="hidden sm:block" />
              <span
                className={
                  isAgency
                    ? 'text-[#1C1C1C]/58 font-normal'
                    : 'text-[#1C1C1C]/75 italic font-normal'
                }
              >
                persönlich im Mostviertel &amp; darüber hinaus.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
            <p
              className={
                isAgency
                  ? 'font-[var(--font-geist)] text-[#1C1C1C]/74 text-base leading-relaxed'
                  : 'font-[var(--font-inter)] text-[#1C1C1C]/75 text-base leading-relaxed'
              }
            >
              Wir beraten dich persönlich bei dir vor Ort im Betrieb oder flexibel per Video-Call. Wähle deine Region für maßgeschneiderte Lösungen und lokale Google-Platzierungen:
            </p>
          </ScrollReveal>
        </div>

        {/* ── TOP 2-COLUMN STAGE: INTERACTIVE AUSTRIA SVG MAP + PRIMARY FOCUS CARD ── */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch ${isAgency ? 'mb-8' : 'mb-6'}`}>
          {/* LEFT: Dark Interactive Austria Map Card */}
          <ScrollReveal animation="reveal-up" className="lg:col-span-7">
            <div
              className={
                isAgency
                  ? 'h-full rounded-2xl bg-[#11100E] p-5 sm:p-6 flex flex-col justify-between shadow-[0_24px_56px_-20px_rgba(17,16,14,0.38)]'
                  : 'h-full rounded-2xl bg-[#1C1C1C] border border-[#1C1C1C]/20 p-5 sm:p-6 flex flex-col justify-between shadow-[0_24px_56px_-20px_rgba(28,28,28,0.35)]'
              }
            >
              {/* Map Top Readout */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span
                  className={`${
                    isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                  } text-[11px] font-bold uppercase tracking-[0.16em] text-[#F7C429] inline-flex items-center gap-2`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#F7C429] animate-pulse" aria-hidden="true" />
                  Standort-Radar · Seitenstetten / Mostviertel
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 ${
                    isAgency ? 'rounded-lg font-[var(--font-geist)]' : 'rounded-full font-[var(--font-inter)]'
                  } bg-white/8 text-xs font-semibold text-white`}
                >
                  <Clock className="w-3 h-3 text-[#F7C429]" aria-hidden="true" />
                  <span>{activeRegion.shortName}:</span>
                  <span className="text-[#F7C429]">{activeRegion.driveTime}</span>
                </span>
              </div>

              {/* Responsive Interactive SVG Map + HTML Pin Overlays */}
              <div
                className={`relative w-full aspect-[640/340] rounded-xl overflow-hidden ${
                  isAgency ? 'bg-[#161513]' : 'bg-[#161615] border border-white/8'
                }`}
              >
                <svg
                  viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                  className="absolute inset-0 w-full h-full select-none pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="at-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="rgba(245,239,230,0.04)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="rgba(247,196,41,0.22)" />
                      <stop offset="100%" stopColor="rgba(247,196,41,0)" />
                    </radialGradient>
                  </defs>

                  <rect width={MAP_W} height={MAP_H} fill="url(#at-grid)" />

                  {/* Stylized Austria Silhouette (West-to-East Focus) */}
                  <path
                    d="M 28 242 L 58 218 L 96 226 L 138 206 L 178 190 L 214 146 L 266 96 L 336 88 L 418 74 L 502 68 L 566 92 L 598 134 L 586 184 L 568 232 L 502 252 L 424 276 L 330 282 L 246 276 L 166 266 L 98 258 L 56 264 Z"
                    fill="#242321"
                    stroke="rgba(245,239,230,0.24)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />

                  {/* Subtle Hub Glow + Concentric Drive-Time Rings */}
                  <circle cx={HUB.x} cy={HUB.y} r="130" fill="url(#hub-glow)" />
                  <circle
                    cx={HUB.x}
                    cy={HUB.y}
                    r="46"
                    fill="none"
                    stroke="rgba(247,196,41,0.34)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <circle
                    cx={HUB.x}
                    cy={HUB.y}
                    r="104"
                    fill="none"
                    stroke="rgba(245,239,230,0.14)"
                    strokeWidth="1"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx={HUB.x}
                    cy={HUB.y}
                    r="186"
                    fill="none"
                    stroke="rgba(245,239,230,0.08)"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                  />

                  {/* Subtle Ring Labels */}
                  <text
                    x={HUB.x + 12}
                    y={HUB.y - 50}
                    fill="rgba(247,196,41,0.7)"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="sans-serif"
                    letterSpacing="0.06em"
                  >
                    15 MIN
                  </text>
                  <text
                    x={HUB.x + 62}
                    y={HUB.y - 88}
                    fill="rgba(245,239,230,0.45)"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="sans-serif"
                    letterSpacing="0.06em"
                  >
                    45 MIN
                  </text>
                  <text
                    x="60"
                    y="249"
                    fill="rgba(245,239,230,0.35)"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="sans-serif"
                    letterSpacing="0.08em"
                  >
                    AT
                  </text>

                  {/* Curved Connection Routes from Hub (Seitenstetten/Amstetten) */}
                  {SECONDARY_REGIONS.map((region) => {
                    const isActive = activeSlug === region.slug;
                    const midX = (HUB.x + region.x) / 2;
                    const midY = (HUB.y + region.y) / 2 - (region.slug === 'steyr' ? -14 : 18);
                    return (
                      <path
                        key={region.slug}
                        d={`M ${HUB.x} ${HUB.y} Q ${midX} ${midY} ${region.x} ${region.y}`}
                        fill="none"
                        stroke={isActive ? '#F7C429' : 'rgba(245,239,230,0.22)'}
                        strokeWidth={isActive ? 2.6 : 1.3}
                        strokeDasharray={isActive ? undefined : '4 4'}
                        strokeLinecap="round"
                        style={{ transition: 'stroke 220ms ease, stroke-width 220ms ease' }}
                      />
                    );
                  })}
                </svg>

                {/* Accessible HTML Pin Links layered accurately over SVG */}
                {REGIONS.map((region) => {
                  const isActive = activeSlug === region.slug;
                  const isHub = Boolean(region.isPrimary);
                  return (
                    <Link
                      key={region.slug}
                      href={region.href}
                      onMouseEnter={() => setActiveSlug(region.slug)}
                      onFocus={() => setActiveSlug(region.slug)}
                      onMouseLeave={() => setActiveSlug('amstetten')}
                      onBlur={() => setActiveSlug('amstetten')}
                      aria-label={`${region.title} (${region.driveTime})`}
                      style={{
                        left: `${(region.x / MAP_W) * 100}%`,
                        top: `${(region.y / MAP_H) * 100}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 focus-visible:outline-none"
                    >
                      <span className="relative flex items-center justify-center">
                        {isHub && (
                          <span
                            aria-hidden="true"
                            className="absolute w-7 h-7 rounded-full bg-[#F7C429]/25 animate-ping"
                          />
                        )}
                        <span
                          className={`block rounded-full border-2 transition-all duration-200 ${
                            isHub
                              ? 'w-4 h-4 bg-[#F7C429] border-[#1C1C1C] shadow-[0_0_0_4px_rgba(247,196,41,0.3)]'
                              : isActive
                              ? 'w-3.5 h-3.5 bg-[#F7C429] border-[#1C1C1C] scale-125 shadow-[0_0_0_4px_rgba(247,196,41,0.28)]'
                              : 'w-3 h-3 bg-[#F5EFE6] border-[#1C1C1C] group-hover:bg-[#F7C429] group-hover:scale-125'
                          }`}
                        />
                        <span
                          className={`absolute whitespace-nowrap px-2 py-0.5 ${
                            isAgency ? 'rounded-md font-[var(--font-geist)]' : 'rounded-md font-[var(--font-inter)]'
                          } text-[11px] font-bold tracking-tight border transition-all duration-200 pointer-events-none ${
                            LABEL_POS_CLASS[region.labelPos]
                          } ${
                            isActive || isHub
                              ? 'block'
                              : 'hidden sm:block'
                          } ${
                            isHub
                              ? 'bg-[#F7C429] text-[#11100E] border-[#F7C429]'
                              : isActive
                              ? 'bg-[#F7C429] text-[#11100E] border-[#F7C429] shadow-md'
                              : 'bg-[#11100E]/92 text-[#F5EFE6] border-white/15 group-hover:bg-[#F7C429] group-hover:text-[#11100E] group-hover:border-[#F7C429]'
                          }`}
                        >
                          {region.shortName}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Mobile City Selector (wrapped cleanly with no horizontal scroll) */}
              <div className="sm:hidden mt-3.5">
                <div
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Standort auswählen"
                >
                  {REGIONS.map((region) => {
                    const isActive = activeSlug === region.slug;
                    return (
                      <button
                        key={region.slug}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveSlug(region.slug)}
                        className={`min-h-[40px] px-3 py-2 rounded-xl ${
                          isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                        } text-[13px] font-bold border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#F7C429] text-[#11100E] border-[#F7C429]'
                            : 'bg-white/6 text-[#F5EFE6]/85 border-transparent'
                        }`}
                      >
                        {region.shortName}
                      </button>
                    );
                  })}
                </div>
                <Link
                  href={activeRegion.href}
                  className={`mt-2.5 min-h-[44px] w-full inline-flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/8 text-[13px] ${
                    isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                  } font-semibold text-white no-underline`}
                >
                  <span className="truncate">{activeRegion.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                </Link>
              </div>

              {/* Map Legend */}
              <div
                className={`mt-4 pt-2 flex flex-wrap items-center justify-between gap-3 ${
                  isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                } text-xs text-white/70`}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F7C429]" aria-hidden="true" />
                    Sitz: Seitenstetten
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5EFE6]" aria-hidden="true" />
                    Vor-Ort-Korridor A1 / Westbahn
                  </span>
                </div>
                <span className="text-white/55">Klick auf Stadt öffnet Regionalseite</span>
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT: Primary Yellow Focus Card (Amstetten & Mostviertel) */}
          <ScrollReveal animation="reveal-up" delay={60} className="lg:col-span-5">
            <Link
              href={HUB.href}
              onMouseEnter={() => setActiveSlug(HUB.slug)}
              onFocus={() => setActiveSlug(HUB.slug)}
              className={`group block p-7 sm:p-8 rounded-2xl transition-all duration-300 no-underline h-full flex flex-col justify-between bg-[#F7C429] ${
                isAgency
                  ? 'text-[#11100E] shadow-[0_24px_48px_-18px_rgba(17,16,14,0.22)]'
                  : `border shadow-[0_20px_40px_-15px_rgba(28,28,28,0.16)] ${
                      activeSlug === HUB.slug
                        ? 'border-[#1C1C1C]/45 shadow-[0_24px_48px_-16px_rgba(28,28,28,0.25)]'
                        : 'border-[#F7C429] hover:border-[#1C1C1C]/40'
                    }`
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 ${
                      isAgency ? 'rounded-lg font-[var(--font-geist)] bg-[#11100E]/10 text-[#11100E]' : 'rounded-md bg-[#1C1C1C]/10 text-[#1C1C1C]'
                    }`}
                  >
                    {HUB.tag}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-extrabold text-[#F7C429] px-2.5 py-1 ${
                      isAgency ? 'rounded-lg font-[var(--font-geist)] bg-[#11100E]' : 'rounded-md bg-[#1C1C1C]'
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-[#F7C429]" aria-hidden="true" /> Fokus-Standort
                  </span>
                </div>

                <h3
                  className={
                    isAgency
                      ? 'font-[var(--font-geist)] font-semibold text-2xl sm:text-[26px] tracking-[-0.025em] text-[#11100E] leading-snug group-hover:underline decoration-2 decoration-[#11100E] underline-offset-4 transition-colors mb-3'
                      : 'font-[var(--font-vollkorn)] font-bold text-2xl sm:text-[26px] text-[#1C1C1C] leading-snug group-hover:underline decoration-2 decoration-[#1C1C1C] underline-offset-4 transition-colors mb-3'
                  }
                >
                  {HUB.title}
                </h3>
                <p
                  className={
                    isAgency
                      ? 'font-[var(--font-geist)] text-[15px] sm:text-base text-[#11100E]/82 leading-relaxed mb-6'
                      : 'font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed mb-6'
                  }
                >
                  {HUB.desc}
                </p>

                <div
                  className={`rounded-xl p-4 mb-6 text-sm ${
                    isAgency
                      ? 'bg-[#11100E]/8 font-[var(--font-geist)] text-[#11100E]/88'
                      : 'bg-[#1C1C1C]/8 border border-[#1C1C1C]/10 font-[var(--font-inter)] text-[#1C1C1C]/90'
                  }`}
                >
                  <strong className={`font-bold block mb-0.5 ${isAgency ? 'text-[#11100E]' : 'text-[#1C1C1C]'}`}>
                    Direkt aus dem Mostviertel
                  </strong>
                  Persönliches Treffen in deinem Betrieb in Amstetten, Waidhofen/Ybbs, Haag oder direkt bei uns in Seitenstetten.
                </div>
              </div>

              <div className={`pt-4 border-t flex items-center justify-start ${isAgency ? 'border-[#11100E]/15' : 'border-[#1C1C1C]/15'}`}>
                <span
                  className={
                    isAgency
                      ? 'inline-flex items-center gap-2 bg-[#11100E] text-[#F5EFE6] px-5 py-3 rounded-xl font-[var(--font-geist)] text-sm font-semibold group-hover:bg-[#1C1C1C] group-hover:text-[#F7C429] border-2 border-[#11100E] transition-colors'
                      : 'inline-flex items-center gap-2 bg-[#1C1C1C] text-white px-5 py-3 rounded-xl text-sm font-bold group-hover:bg-white group-hover:text-[#1C1C1C] border-2 border-[#1C1C1C] transition-colors'
                  }
                >
                  <span>Webdesign, SEO &amp; Leistungen ansehen</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </ScrollReveal>
        </div>

        {/* ── BOTTOM 3×2 GRID: ALL 6 REMAINING SEO LOCATION TILES ── */}
        {isAgency ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECONDARY_REGIONS.map((region, idx) => {
              const isActive = activeSlug === region.slug;
              return (
                <Link
                  key={region.href}
                  href={region.href}
                  onMouseEnter={() => setActiveSlug(region.slug)}
                  onFocus={() => setActiveSlug(region.slug)}
                  onMouseLeave={() => setActiveSlug('amstetten')}
                  onBlur={() => setActiveSlug('amstetten')}
                  className={`group rounded-2xl p-6 sm:p-7 flex flex-col justify-between border border-transparent transition-all duration-300 no-underline h-full shadow-[0_12px_32px_-20px_rgba(17,16,14,0.12)] ${
                    isActive
                      ? 'bg-[#11100E] text-[#F5EFE6]'
                      : 'bg-white text-[#1C1C1C] hover:border-[#11100E] hover:bg-[#11100E] hover:text-[#F5EFE6]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="inline-flex items-center gap-2.5">
                        <span
                          className={`font-[var(--font-geist)] text-xs font-bold tracking-[0.22em] tabular-nums transition-colors ${
                            isActive ? 'text-[#F7C429]' : 'text-[#B58412] group-hover:text-[#F7C429]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-[var(--font-geist)] text-[11px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-lg transition-colors ${
                            isActive
                              ? 'bg-[#F7C429]/14 text-[#F7C429]'
                              : 'bg-[#F5EFE6] text-[#1C1C1C]/72 group-hover:bg-[#F7C429]/14 group-hover:text-[#F7C429]'
                          }`}
                        >
                          {region.tag}
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 font-[var(--font-geist)] text-[11.5px] font-medium transition-colors ${
                          isActive ? 'text-[#F5EFE6]/72' : 'text-[#1C1C1C]/58 group-hover:text-[#F5EFE6]/72'
                        }`}
                      >
                        <Clock className="w-3 h-3 text-[#F7C429]" aria-hidden="true" />
                        {region.driveTime}
                      </span>
                    </div>
                    <h3 className="font-[var(--font-geist)] font-semibold text-lg sm:text-[19px] tracking-[-0.02em] leading-snug mb-2">
                      {region.title}
                    </h3>
                    <p
                      className={`font-[var(--font-geist)] text-[14.5px] leading-relaxed mb-5 transition-colors ${
                        isActive ? 'text-[#F5EFE6]/76' : 'text-[#1C1C1C]/72 group-hover:text-[#F5EFE6]/76'
                      }`}
                    >
                      {region.desc}
                    </p>
                  </div>
                  <div
                    className={`pt-3.5 border-t flex items-center justify-between font-[var(--font-geist)] text-[13.5px] font-semibold transition-colors ${
                      isActive ? 'border-white/12 text-[#F5EFE6]' : 'border-[#1C1C1C]/10 text-[#1C1C1C] group-hover:border-white/12 group-hover:text-[#F5EFE6]'
                    }`}
                  >
                    <span>Webdesign, SEO &amp; Leistungen ansehen</span>
                    <ArrowRight
                      className={`w-4 h-4 transform group-hover:translate-x-1 transition-all shrink-0 ${
                        isActive ? 'text-[#F7C429]' : 'text-[#B58412] group-hover:text-[#F7C429]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECONDARY_REGIONS.map((region, idx) => {
              const isActive = activeSlug === region.slug;
              return (
                <ScrollReveal key={region.href} animation="reveal-up" delay={idx * 40}>
                  <Link
                    href={region.href}
                    onMouseEnter={() => setActiveSlug(region.slug)}
                    onFocus={() => setActiveSlug(region.slug)}
                    onMouseLeave={() => setActiveSlug('amstetten')}
                    onBlur={() => setActiveSlug('amstetten')}
                    className={`group block p-4 sm:p-6 rounded-2xl border transition-all duration-200 no-underline h-full flex flex-col justify-between ${
                      isActive
                        ? 'bg-white border-[#F7C429] shadow-[0_14px_34px_-16px_rgba(28,28,28,0.18)] -translate-y-0.5'
                        : 'bg-white/85 border-[#1C1C1C]/10 hover:bg-white hover:border-[#F7C429]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 sm:mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-[#1C1C1C]/75 bg-[#F5EFE6]">
                          {region.tag}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1C1C1C]/65">
                          <Clock className="w-3 h-3 text-[#F7C429]" aria-hidden="true" />
                          {region.driveTime}
                        </span>
                      </div>
                      <h3 className="font-[var(--font-vollkorn)] font-bold text-lg sm:text-xl text-[#1C1C1C] group-hover:underline decoration-2 decoration-[#F7C429] underline-offset-4 transition-colors mb-1.5 sm:mb-2">
                        {region.title}
                      </h3>
                      <p className="font-[var(--font-inter)] text-[14px] sm:text-[15px] leading-snug sm:leading-relaxed mb-3 sm:mb-4 text-[#1C1C1C]/75">
                        {region.desc}
                      </p>
                    </div>
                    <div className="pt-2.5 sm:pt-3 min-h-[44px] border-t border-[#1C1C1C]/10 flex items-center justify-between text-sm font-bold text-[#1C1C1C] transition-colors">
                      <span>Webdesign, SEO &amp; Leistungen ansehen</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        )}
        {/* ── HUB-ÜBERSICHT: BUNDESLÄNDER & SEO-SCHWERPUNKT ── */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="font-[var(--font-geist)] text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]/62 mr-1">
            Regional-Hubs:
          </span>
          {[
            { href: '/werbeagentur-niederoesterreich', label: 'Werbeagentur Niederösterreich' },
            { href: '/werbeagentur-oberoesterreich', label: 'Werbeagentur Oberösterreich' },
            { href: '/seo-agentur-amstetten', label: 'SEO Agentur Amstetten' },
          ].map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-transparent hover:border-[#F7C429] hover:bg-[#F7C429]/15 font-[var(--font-geist)] text-sm font-semibold text-[#1C1C1C] transition-colors shadow-xs no-underline"
            >
              <span>{hub.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
