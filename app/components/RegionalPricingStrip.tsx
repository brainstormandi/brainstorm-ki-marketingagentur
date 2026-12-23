import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { PACKAGES, ADDON_SHOP, ADDON_MAINTENANCE, ADDON_SEO_GEO, ADDON_VIDEO } from '../data/pricingData';

interface RegionalPricingStripProps {
  cityName: string;
}

export default function RegionalPricingStrip({ cityName }: RegionalPricingStripProps) {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-[#1C1C1C]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <ScrollReveal animation="reveal-right" className="max-w-2xl">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-3">
              Transparente Fixpreise · {cityName}
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
            >
              Klare Pakete ohne{' '}
              <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                Stundensatz-Risiko.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={80}>
            <Link
              href="/preise"
              className="btn-secondary text-[15px] sm:text-base py-2.5 px-5 shrink-0 justify-center"
            >
              <span>Alle Leistungen &amp; Vergleich ansehen</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg, idx) => {
            const isMiddle = Boolean(pkg.highlight);
            return (
              <ScrollReveal key={pkg.id} animation="reveal-up" delay={idx * 70} className="h-full">
                <div
                  className={`h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-colors ${
                    isMiddle
                      ? 'bg-[#F7C429] border-[#F7C429] text-[#1C1C1C] shadow-[0_14px_30px_-14px_rgba(28,28,28,0.18)]'
                      : 'bg-[#F5EFE6] border-[#D6CFC5] text-[#1C1C1C] hover:border-[#F7C429]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C]">
                        {pkg.title}
                      </h3>
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                          isMiddle
                            ? 'bg-[#1C1C1C] text-[#F7C429]'
                            : 'bg-white border border-[#1C1C1C]/10 text-[#1C1C1C]/80'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2 mb-3">
                      <span className="font-[var(--font-vollkorn)] text-3xl sm:text-4xl font-bold text-[#1C1C1C] tabular-nums leading-none">
                        {pkg.price}
                      </span>
                      <span
                        className={`font-[var(--font-inter)] text-sm font-semibold uppercase tracking-wide ${
                          isMiddle ? 'text-[#1C1C1C]/80' : 'text-[#1C1C1C]/65'
                        }`}
                      >
                        {pkg.priceNote}
                      </span>
                    </div>

                    <p
                      className={`font-[var(--font-inter)] text-[15px] sm:text-base leading-relaxed mb-5 ${
                        isMiddle ? 'text-[#1C1C1C]/90' : 'text-[#1C1C1C]/75'
                      }`}
                    >
                      {pkg.id === 'sprint'
                        ? 'One-Pager oder bis zu 5 Standard-Unterseiten zum selben Fixpreis – live in ca. 5–7 Tagen.'
                        : pkg.subtitle}
                    </p>
                  </div>

                  <Link
                    href="/preise"
                    className={`inline-flex items-center gap-1.5 text-[15px] font-[var(--font-inter)] font-bold underline underline-offset-4 transition-colors ${
                      isMiddle
                        ? 'text-[#1C1C1C] decoration-[#1C1C1C]/50 hover:decoration-[#1C1C1C]'
                        : 'text-[#1C1C1C] decoration-[#F7C429] hover:decoration-[#1C1C1C]'
                    }`}
                  >
                    <span>Details &amp; Leistungen ansehen</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mt-6 font-[var(--font-inter)] text-sm sm:text-[15px] text-[#1C1C1C]/70 leading-relaxed">
          <strong className="text-[#1C1C1C]">Weitere Bausteine:</strong>{' '}
          <span className="tabular-nums">
            {ADDON_SHOP.title} ({ADDON_SHOP.price}) · {ADDON_MAINTENANCE.title} ({ADDON_MAINTENANCE.price}/Monat) ·{' '}
            SEO-/GEO-Fundament ({ADDON_SEO_GEO.fundament.price}) · Laufende SEO-/GEO-Betreuung ({ADDON_SEO_GEO.betreuung.price}/Monat) ·{' '}
            <Link
              href="/ki-videoproduktion"
              className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
            >
              KI-Videoproduktion
            </Link>{' '}
            (Social-Media-Clips {ADDON_VIDEO.tiers[0].price}, 3er-Paket ab {ADDON_VIDEO.tiers[0].bundlePriceNumeric} €, Produktvideos {ADDON_VIDEO.tiers[1].price}, Imagevideos {ADDON_VIDEO.tiers[2].price}).
          </span>{' '}
          Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.
        </p>
      </div>
    </section>
  );
}
