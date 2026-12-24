import React from 'react';
import Link from 'next/link';
import { ArrowRight, Globe, Monitor, Rocket } from 'lucide-react';
import { GOOGLE_REVIEW_LINK } from '../constants';

interface RegionalHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  description: string;
  chips: [string, string, string];
  ctaLabel: string;
  regionNote?: string;
}

export default function RegionalHero({
  breadcrumbLabel,
  eyebrow,
  h1Lead,
  h1Highlight,
  description,
  chips,
  ctaLabel,
  regionNote = 'Erhalte in 24h eine ehrliche Ersteinschätzung für deinen Betrieb',
}: RegionalHeroProps) {
  const chipIcons = [
    <Globe key="globe" className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />,
    <Monitor key="monitor" className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />,
    <Rocket key="rocket" className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />,
  ];

  return (
    <section className="w-full bg-[#F5EFE6] overflow-hidden flex flex-col relative pt-8 sm:pt-12 lg:pt-0 lg:h-[calc(100vh-96px)] lg:min-h-[680px]">
      <link
        rel="preload"
        as="image"
        href="/video/werbeagentur-ki-video-3-poster.webp"
        type="image/webp"
      />
      {/* Video Background - matches Startseite Hero.tsx */}
      <div className="relative w-full aspect-video lg:absolute lg:inset-0 lg:w-full lg:h-full lg:aspect-auto z-0 order-1 lg:order-none">
        <video
          autoPlay
          muted
          playsInline
          preload="metadata"
          poster="/video/werbeagentur-ki-video-3-poster.webp"
          aria-hidden="true"
          className="w-full h-full object-cover object-[75%_center] sm:object-center"
        >
          <source src="/video/werbeagentur-ki-video-3.webm" type="video/webm" />
          <source src="/video/werbeagentur-ki-video-3.mp4" type="video/mp4" />
        </video>
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #F5EFE5 0%, #F5EFE5 32%, rgba(245, 239, 229, 0.95) 48%, rgba(245, 239, 229, 0.62) 72%, transparent 100%)',
          }}
        />
        <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-6 px-2 py-0.5 rounded bg-black/35 backdrop-blur-xs text-[10px] font-[var(--font-inter)] font-normal text-white/65 border border-white/10 tracking-wider select-none z-10 pointer-events-none">
          KI-generiert
        </span>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full flex flex-col justify-start pt-8 pb-16 lg:absolute lg:inset-0 lg:h-full lg:justify-center lg:py-0 order-2 lg:order-none">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/65">
                <li>
                  <Link href="/" className="hover:text-[#1C1C1C] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#standorte" className="hover:text-[#1C1C1C] transition-colors">
                    Standorte
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">
                  {breadcrumbLabel}
                </li>
              </ol>
            </nav>

            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
              {eyebrow}
            </span>

            <h1
              className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em] mb-5"
              style={{ fontSize: 'clamp(1.85rem, 4.1vw, 3.6rem)' }}
            >
              {h1Lead} <br className="hidden sm:block" />
              <span className="text-underline-yellow">{h1Highlight}</span>
            </h1>

            <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] lg:text-[19px] leading-relaxed mb-6 max-w-[62ch]">
              {description}
            </p>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {chips.map((label, idx) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#1C1C1C]/10 text-[#1C1C1C] font-[var(--font-inter)] font-semibold text-[15px] shadow-xs"
                >
                  {chipIcons[idx]}
                  <span>{label}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-col items-center sm:items-start gap-2.5">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <a
                  href="#kontakt"
                  className="btn-primary text-center !whitespace-normal sm:!whitespace-nowrap text-sm sm:text-base py-4 px-6 sm:px-8 flex items-center justify-center gap-3 w-full sm:w-auto"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href="/preise"
                  className="btn-secondary text-center !whitespace-nowrap text-sm sm:text-base py-4 px-6 flex items-center justify-center gap-2 w-full sm:w-auto"
                >
                  <span>Preise ansehen</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <p className="text-sm sm:text-[15px] text-[#1C1C1C]/70 font-[var(--font-inter)] font-medium text-center sm:text-left">
                {regionNote}
              </p>
            </div>

            {/* Unified Trust Elements */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center flex-wrap gap-5 sm:gap-6 mt-9 pt-6 border-t border-[#1C1C1C]/12 font-[var(--font-inter)] text-sm xl:text-[15px] font-bold uppercase tracking-[0.08em] text-[#1C1C1C]/75">
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#1C1C1C] transition-colors"
              >
                <div className="flex text-[#F7C429] gap-0.5 text-[15px]" aria-hidden="true">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
                <span className="text-[#1C1C1C] font-extrabold text-[15px] tabular-nums">5.0</span>
                <span>Google Rezensionen</span>
              </a>

              <div className="flex items-center gap-2">
                <div
                  className="w-5 h-5 rounded-full bg-[#1C1C1C] flex items-center justify-center text-[#F7C429] text-[11px] shrink-0 font-sans"
                  aria-hidden="true"
                >
                  ✓
                </div>
                <span>100% DSGVO &amp; BFSG 2025</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[#1C1C1C] font-extrabold text-[15px] tabular-nums">32</span>
                <span>Jahre Erfahrung</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
