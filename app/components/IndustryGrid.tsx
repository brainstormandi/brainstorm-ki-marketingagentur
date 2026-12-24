"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  HardHat,
  Wrench,
  Compass,
  Factory,
  Stethoscope,
  Activity,
  Scale,
  Briefcase,
  Utensils,
  BedDouble,
  Store,
  Cpu,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';

type CategoryKey = 'alle' | 'bau-handwerk' | 'gesundheit-kanzleien' | 'gastro-handel-it';

const INDUSTRY_META: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; focus: string; category: Exclude<CategoryKey, 'alle'> }
> = {
  bauunternehmen: { icon: HardHat, focus: '60s-Recruiting', category: 'bau-handwerk' },
  handwerk: { icon: Wrench, focus: 'Anfragen 24/7', category: 'bau-handwerk' },
  architekten: { icon: Compass, focus: 'Projekt-Portfolio', category: 'bau-handwerk' },
  industrie: { icon: Factory, focus: 'B2B & GEO', category: 'bau-handwerk' },
  arztpraxen: { icon: Stethoscope, focus: 'BFSG 2025', category: 'gesundheit-kanzleien' },
  physiotherapie: { icon: Activity, focus: 'Online-Termin', category: 'gesundheit-kanzleien' },
  steuerberater: { icon: Scale, focus: 'Kanzlei-Karriere', category: 'gesundheit-kanzleien' },
  unternehmensberater: { icon: Briefcase, focus: 'Erstgespräche', category: 'gesundheit-kanzleien' },
  gastronomie: { icon: Utensils, focus: 'Google Maps', category: 'gastro-handel-it' },
  hotels: { icon: BedDouble, focus: 'Direktbuchung', category: 'gastro-handel-it' },
  handel: { icon: Store, focus: 'Local SEO', category: 'gastro-handel-it' },
  'it-dienstleister': { icon: Cpu, focus: 'KI-Sichtbarkeit', category: 'gastro-handel-it' },
};

const CATEGORIES: { key: CategoryKey; label: string; count: number }[] = [
  { key: 'alle', label: 'Alle', count: 12 },
  { key: 'bau-handwerk', label: 'Bau, Handwerk & Industrie', count: 4 },
  { key: 'gesundheit-kanzleien', label: 'Gesundheit & Kanzleien', count: 4 },
  { key: 'gastro-handel-it', label: 'Gastro, Handel & IT', count: 4 },
];

const IndustryGrid = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('alle');

  return (
    <section
      id="branchen"
      className="scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-10 items-end">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
              Branchen-Expertise
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              12 Branchen –{' '}
              <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                eine klare Strategie.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex items-end">
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base leading-relaxed">
              Ein Bauunternehmen gewinnt Kunden und Fachkräfte völlig anders als eine Arztpraxis oder ein Hotel. Deshalb richten wir jede Webseite, Suchstrategie und Bewerber-Strecke exakt darauf aus, wie deine Zielgruppe entscheidet.
            </p>
          </ScrollReveal>
        </div>

        {/* ── CATEGORY FILTER TABS (hidden on mobile, wrapping cleanly on md+) ── */}
        <div
          className="hidden md:flex flex-wrap items-center gap-2.5 mb-8"
          role="tablist"
          aria-label="Branchen filtern"
        >
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.key)}
                className={`shrink-0 min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-[var(--font-inter)] text-sm font-semibold border transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                  isSelected
                    ? 'bg-[#1C1C1C] text-[#F7C429] border-[#1C1C1C] shadow-sm'
                    : 'bg-white/80 text-[#1C1C1C]/80 border-[#1C1C1C]/12 hover:bg-white hover:border-[#1C1C1C]/30 hover:text-[#1C1C1C]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                    isSelected
                      ? 'bg-[#F7C429] text-[#1C1C1C]'
                      : 'bg-[#EDE7DB] text-[#1C1C1C]/70'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── RESPONSIVE ICON CARD GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {INDUSTRIES_OVERVIEW.map((item) => {
            const meta = INDUSTRY_META[item.slug];
            const Icon = meta?.icon ?? Briefcase;
            const focus = meta?.focus ?? 'Branchenlösung';
            const isHiddenOnDesktop =
              activeCategory !== 'alle' && meta?.category !== activeCategory;

            return (
              <Link
                key={item.slug}
                href={item.href}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                }}
                className={`spotlight-card-light group relative overflow-hidden bg-white rounded-2xl border border-[#1C1C1C]/12 hover:border-[#F7C429] hover:shadow-[0_18px_38px_-18px_rgba(28,28,28,0.16)] hover:-translate-y-0.5 transition-all duration-200 p-4 sm:p-6 flex flex-col justify-between gap-3 sm:gap-6 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                  isHiddenOnDesktop ? 'md:hidden' : ''
                }`}
              >
                {/* Animated #F7C429 top accent line */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[3px] bg-[#F7C429] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />

                <div>
                  {/* Icon Badge + Focus Chip Row */}
                  <div className="flex items-center justify-between gap-2.5 mb-3 sm:mb-5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F5EFE6] border border-[#1C1C1C]/10 text-[#1C1C1C] flex items-center justify-center shrink-0 group-hover:bg-[#1C1C1C] group-hover:text-[#F7C429] group-hover:border-[#1C1C1C] transition-colors duration-200">
                      <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" aria-hidden="true" />
                    </div>
                    <span className="font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#1C1C1C]/75 whitespace-nowrap">
                      {focus}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-vollkorn)] text-[17px] sm:text-xl font-bold text-[#1C1C1C] leading-snug mb-1.5 sm:mb-2.5">
                    {item.name}
                  </h3>
                  <p className="font-[var(--font-inter)] text-[14px] sm:text-[15px] text-[#1C1C1C]/75 leading-snug sm:leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 min-h-[36px] sm:min-h-0 text-[14px] sm:text-[15px] font-[var(--font-inter)] font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 group-hover:decoration-[#1C1C1C] transition-colors mt-auto">
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* ── SUBTLE FOOTER LINE ── */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-[var(--font-inter)] text-base text-[#1C1C1C]/75">
          <span>
            Deine Branche ist nicht dabei? Wir betreuen über <strong className="font-bold text-[#1C1C1C] tabular-nums">492</strong> KMUs quer durch Österreich.
          </span>
          <Link
            href="/#kontakt"
            className="btn-secondary text-[15px] py-2.5 px-5"
          >
            <span>Kostenloses Erstgespräch vereinbaren</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
