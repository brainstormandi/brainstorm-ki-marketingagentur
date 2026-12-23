"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';

const IndustryGrid = () => {
  return (
    <section
      id="branchen"
      className="scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 items-end">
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

        {/* ── 4×3 HAIRLINE GRID ── */}
        <ScrollReveal animation="reveal-up" delay={100}>
          <div className="rounded-2xl border border-[#1C1C1C]/15 bg-[#1C1C1C]/12 gap-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden shadow-sm">
            {INDUSTRIES_OVERVIEW.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group bg-white hover:bg-[#F5EFE6] transition-colors duration-200 p-6 md:p-7 flex flex-col justify-between gap-6 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:ring-inset"
              >
                <div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-2.5">
                    {item.name}
                  </h3>
                  <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75 leading-relaxed">
                    {item.shortDesc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[15px] font-[var(--font-inter)] font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 group-hover:decoration-[#1C1C1C] transition-colors mt-auto">
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </ScrollReveal>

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
