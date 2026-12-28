import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';

interface NeighborLink {
  href: string;
  label: string;
}

interface RegionalInternalLinksProps {
  cityName: string;
  regionSubtitle: string;
  homeAnchor: string;
  guideSlugs: string[];
  neighbors: NeighborLink[];
}

export default function RegionalInternalLinks({
  cityName,
  regionSubtitle,
  homeAnchor,
  guideSlugs,
  neighbors,
}: RegionalInternalLinksProps) {
  const guides = guideSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="py-20 bg-[#F5EFE6] text-[#1C1C1C] border-y border-[#1C1C1C]/12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1C1C1C]/62 block mb-2">
              Wissen &amp; Ratgeber
            </span>
            <h2 className="font-[var(--font-geist)] text-3xl sm:text-4xl font-semibold tracking-[-0.028em] text-[#1C1C1C]">
              Praxis-Guides für Unternehmen in {cityName}
            </h2>
            <p className="font-[var(--font-geist)] text-sm sm:text-base text-[#1C1C1C]/72 mt-2">
              {regionSubtitle}
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.14em] text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:text-[#B58412] transition-colors shrink-0"
          >
            Zum gesamten Blog
            <ArrowRight className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/blog/${guide.slug}`}
              className="group bg-white border border-transparent hover:border-[#F7C429] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors no-underline shadow-xs"
            >
              <div>
                {guide.category && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/60 block mb-2">
                    {guide.category}
                  </span>
                )}
                <h3 className="font-[var(--font-geist)] text-[16px] font-bold text-[#1C1C1C] leading-snug line-clamp-3">
                  {guide.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1C1C1C] group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4">
                <span>Lesen</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Zurück zur Startseite & zentrale Leistungen + Nachbarregionen */}
        <div className="mt-12 pt-8 border-t border-[#1C1C1C]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]/62 block mb-3">
              Überblick &amp; Angebote
            </span>
            <p className="font-[var(--font-geist)] text-sm sm:text-base text-[#1C1C1C]/78 leading-relaxed">
              Entdecke das gesamte Leistungsportfolio unserer{' '}
              <Link
                href="/"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                {homeAnchor}
              </Link>
              {' '}– von{' '}
              <Link
                href="/webdesign-landingpages"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                Webdesign &amp; Landingpages
              </Link>{' '}
              über{' '}
              <Link
                href="/ki-videoproduktion"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                KI-Videoproduktion
              </Link>{' '}
              bis zu unseren{' '}
              <Link
                href="/preise"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                transparenten Webdesign-Fixpreisen
              </Link>
              . Lerne{' '}
              <Link
                href="/ueber-uns"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                unser Team &amp; 32 Jahre Erfahrung
              </Link>{' '}
              kennen, sichere dir einen{' '}
              <Link
                href="/#gratis-check"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                kostenlosen Webseiten-Check
              </Link>{' '}
              oder nimm{' '}
              <Link
                href="/kontakt"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
              >
                direkt Kontakt
              </Link>{' '}
              auf.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]/62 mb-3">
              <MapPin className="w-4 h-4 text-[#B58412]" aria-hidden="true" />
              Weitere Standorte in deiner Nähe
            </div>
            <div className="flex flex-wrap gap-2.5">
              {neighbors.map((neighbor) => (
                <Link
                  key={neighbor.href}
                  href={neighbor.href}
                  className="px-4 py-2 rounded-xl bg-white border border-transparent font-[var(--font-geist)] text-[14.5px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors shadow-xs"
                >
                  {neighbor.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Branchenlösungen für die Region */}
        <div className="mt-8 pt-8 border-t border-[#1C1C1C]/12">
          <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1C1C1C]/62 block mb-3">
            Branchenlösungen für {cityName}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {INDUSTRIES_OVERVIEW.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="px-3.5 py-1.5 rounded-xl bg-white border border-transparent font-[var(--font-geist)] text-[14px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors shadow-xs"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
