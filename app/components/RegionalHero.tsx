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
    <section className="relative min-h-[calc(86svh-88px)] flex items-center w-full bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_38%,rgba(247,196,41,0.18),transparent_50%),radial-gradient(circle_at_16%_86%,rgba(181,132,18,0.11),transparent_42%)]"
      />

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-[var(--font-geist)] text-[14px] font-medium text-[#F5EFE6]/68">
              <li>
                <Link href="/" className="hover:text-[#F7C429] transition-colors">
                  Startseite
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#standorte" className="hover:text-[#F7C429] transition-colors">
                  Standorte
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#F5EFE6] font-semibold" aria-current="page">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2.5 mb-4">
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
            />
            <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
              {eyebrow}
            </span>
          </div>

          <h1
            className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-5"
            style={{ fontSize: 'clamp(2.05rem, 4.4vw, 3.85rem)' }}
          >
            {h1Lead} <br className="hidden sm:block" />
            <span className="text-[#F7C429]">{h1Highlight}</span>
          </h1>

          <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] md:text-[18px] leading-relaxed mb-7 max-w-[62ch]">
            {description}
          </p>

          <div className="flex flex-wrap gap-2.5 mb-8">
            {chips.map((label, idx) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161513]/82 text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[14px] sm:text-[15px] backdrop-blur-sm"
              >
                {chipIcons[idx]}
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center sm:items-start gap-2.5">
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#kontakt"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] sm:text-[16px] py-4 px-7 rounded-2xl transition-colors no-underline shadow-[0_14px_34px_-12px_rgba(247,196,41,0.55)] w-full sm:w-auto"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href="/preise"
                className="inline-flex items-center justify-center gap-2 bg-[#161513]/86 border border-transparent hover:border-[#F7C429] text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[15px] py-4 px-6 rounded-2xl transition-colors no-underline w-full sm:w-auto"
              >
                <span>Preise ansehen</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-[13px] sm:text-[14px] text-[#F5EFE6]/72 font-[var(--font-geist)] font-medium text-center sm:text-left">
              {regionNote}
            </p>
          </div>

          {/* Unified Dark Trust Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center flex-wrap gap-5 sm:gap-6 mt-9 pt-2 font-[var(--font-geist)] text-[12px] sm:text-[12.5px] font-bold uppercase tracking-[0.09em] text-[#F5EFE6]/82">
            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#F7C429] transition-colors"
            >
              <span className="text-[#F7C429] tracking-tight" aria-hidden="true">
                ★★★★★
              </span>
              <span className="text-[#F5EFE6] font-extrabold tabular-nums">5,0</span>
              <span className="text-[#F5EFE6]/70">Google Rezensionen</span>
            </a>

            <div className="flex items-center gap-2">
              <span
                className="w-4 h-4 rounded-full bg-[#F7C429] flex items-center justify-center text-[#11100E] text-[10px] font-black shrink-0"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>100 % DSGVO &amp; BFSG 2025</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#F7C429] font-extrabold tabular-nums">32</span>
              <span className="text-[#F5EFE6]/70">Jahre Erfahrung</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
