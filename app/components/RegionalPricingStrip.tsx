import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PACKAGES } from '../data/pricingData';

interface RegionalPricingStripProps {
  cityName: string;
}

const SERVICE_SHORTCUTS = [
  { href: '/webdesign-landingpages', label: 'Webdesign & Landingpages' },
  { href: '/seo-geo-ki-suche', label: 'SEO, Maps & KI-Suche (GEO)' },
  { href: '/social-recruiting', label: 'Social Recruiting' },
  { href: '/ki-automatisierung', label: 'KI-Automatisierung' },
];

export default function RegionalPricingStrip({ cityName }: RegionalPricingStripProps) {
  return (
    <section className="py-12 md:py-14 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(247,196,41,0.10),transparent_44%)]"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="rounded-2xl bg-[#161513]/88 border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-2">
              Fixpreise &amp; Leistungen · {cityName}
            </span>
            <h2 className="font-[var(--font-geist)] text-2xl sm:text-3xl font-semibold text-[#F5EFE6] tracking-[-0.025em] leading-snug mb-2">
              Sprint-Webseite {PACKAGES[0].price} · Kombi-System {PACKAGES[1].price} · Wachstumssystem {PACKAGES[2].price}
            </h2>
            <p className="font-[var(--font-geist)] text-sm sm:text-[15px] text-[#F5EFE6]/72">
              Alle Preise netto zzgl. 20 % USt. · Schlüsselfertig in 5–7 Tagen · ohne Knebelverträge.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SERVICE_SHORTCUTS.map((srv) => (
                <Link
                  key={srv.href}
                  href={srv.href}
                  className="px-3 py-1.5 rounded-lg bg-[#11100E] border border-white/10 hover:border-[#F7C429] text-xs sm:text-[13px] font-medium text-[#F5EFE6]/85 hover:text-[#F7C429] transition-colors no-underline"
                >
                  {srv.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              href="/preise"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] py-3 px-6 transition-colors no-underline"
            >
              <span>Alle Fixpreise ansehen</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 hover:border-[#F7C429] text-[#F5EFE6] hover:text-[#F7C429] font-[var(--font-geist)] font-semibold text-[14px] py-2.5 px-5 transition-colors no-underline"
            >
              <span>Gratis-Check anfragen</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
