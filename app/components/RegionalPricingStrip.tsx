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
    <section className="py-16 md:py-20 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(247,196,41,0.10),transparent_44%)]"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <ScrollReveal animation="reveal-right" className="max-w-2xl">
            <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-3">
              Transparente Fixpreise · {cityName}
            </span>
            <h2
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
            >
              Klare Pakete ohne{' '}
              <span className="font-normal text-[#F5EFE6]/62">
                Stundensatz-Risiko.
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={80}>
            <Link
              href="/preise"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent bg-[#161513]/88 hover:border-[#F7C429] text-[#F5EFE6] hover:text-[#F7C429] font-[var(--font-geist)] font-semibold text-[15px] py-2.5 px-5 shrink-0 transition-colors no-underline"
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
                      ? 'bg-[#F7C429] border-[#F7C429] text-[#11100E] shadow-[0_20px_44px_-18px_rgba(247,196,41,0.28)]'
                      : 'bg-[#161513]/84 border-transparent text-[#F5EFE6] hover:border-[#F7C429]/75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3
                        className={`font-[var(--font-geist)] text-xl font-bold tracking-[-0.02em] ${
                          isMiddle ? 'text-[#11100E]' : 'text-[#F5EFE6]'
                        }`}
                      >
                        {pkg.title}
                      </h3>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-lg ${
                          isMiddle
                            ? 'bg-[#11100E] text-[#F7C429]'
                            : 'bg-white/10 text-[#F7C429]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2 mb-3">
                      <span
                        className={`font-[var(--font-geist)] text-3xl sm:text-4xl font-bold tabular-nums leading-none tracking-[-0.03em] ${
                          isMiddle ? 'text-[#11100E]' : 'text-[#F5EFE6]'
                        }`}
                      >
                        {pkg.price}
                      </span>
                      <span
                        className={`font-[var(--font-geist)] text-sm font-semibold uppercase tracking-wide ${
                          isMiddle ? 'text-[#11100E]/78' : 'text-[#F5EFE6]/64'
                        }`}
                      >
                        {pkg.priceNote}
                      </span>
                    </div>

                    <p
                      className={`font-[var(--font-geist)] text-[15px] leading-relaxed mb-5 ${
                        isMiddle ? 'text-[#11100E]/85' : 'text-[#F5EFE6]/74'
                      }`}
                    >
                      {pkg.id === 'sprint'
                        ? 'One-Pager oder bis zu 5 Standard-Unterseiten zum selben Fixpreis – live in ca. 5–7 Tagen.'
                        : pkg.subtitle}
                    </p>
                  </div>

                  <Link
                    href="/preise"
                    className={`inline-flex items-center gap-1.5 text-[15px] font-[var(--font-geist)] font-bold underline underline-offset-4 transition-colors ${
                      isMiddle
                        ? 'text-[#11100E] decoration-[#11100E]/50 hover:decoration-[#11100E]'
                        : 'text-[#F7C429] decoration-[#F7C429]/50 hover:text-[#FFF3C9]'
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

        <p className="mt-6 font-[var(--font-geist)] text-sm sm:text-[15px] text-[#F5EFE6]/72 leading-relaxed">
          <strong className="text-[#F7C429]">Weitere Bausteine:</strong>{' '}
          <span className="tabular-nums">
            {ADDON_SHOP.title} ({ADDON_SHOP.price}) · {ADDON_MAINTENANCE.title} ({ADDON_MAINTENANCE.price}/Monat) ·{' '}
            SEO-/GEO-Fundament ({ADDON_SEO_GEO.fundament.price}) · Laufende SEO-/GEO-Betreuung ({ADDON_SEO_GEO.betreuung.price}/Monat) ·{' '}
            <Link
              href="/ki-videoproduktion"
              className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:text-[#F7C429] transition-colors"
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
