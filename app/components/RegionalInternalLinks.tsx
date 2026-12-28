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
    <section className="py-20 bg-[#EDE7DB] border-t border-[#1C1C1C]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-2">
              Wissen &amp; Ratgeber
            </span>
            <h2 className="font-[var(--font-vollkorn)] text-3xl sm:text-4xl font-semibold text-[#1C1C1C]">
              Praxis-Guides für Unternehmen in {cityName}
            </h2>
            <p className="font-[var(--font-inter)] text-sm sm:text-base text-[#1C1C1C]/75 mt-2">
              {regionSubtitle}
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors shrink-0"
          >
            Zum gesamten Blog
            <ArrowRight className="w-4 h-4 text-[#F7C429]" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/blog/${guide.slug}`}
              className="group bg-white rounded-2xl p-6 border border-[#1C1C1C]/10 hover:border-[#F7C429] transition-all flex flex-col justify-between shadow-sm"
            >
              <div>
                {guide.category && (
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-3">
                    {guide.category}
                  </span>
                )}
                <h3 className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] text-lg leading-snug mb-2 group-hover:text-[#1C1C1C]/80 line-clamp-3">
                  {guide.title}
                </h3>
                <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75 leading-relaxed mb-4 line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors mt-auto">
                Artikel lesen
                <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" />
              </span>
            </Link>
          ))}
        </div>

        {/* Zurück zur Startseite & zentrale Leistungen + Nachbarregionen */}
        <div className="mt-12 pt-8 border-t border-[#1C1C1C]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-3">
              Überblick &amp; Angebote
            </span>
            <p className="font-[var(--font-inter)] text-sm sm:text-base text-[#1C1C1C]/80 leading-relaxed">
              Entdecke das gesamte Leistungsportfolio unserer{' '}
              <Link
                href="/"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                {homeAnchor}
              </Link>
              {' '}– von{' '}
              <Link
                href="/webdesign-landingpages"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                Webdesign &amp; Landingpages
              </Link>{' '}
              über{' '}
              <Link
                href="/ki-videoproduktion"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                KI-Videoproduktion
              </Link>{' '}
              bis zu unseren{' '}
              <Link
                href="/preise"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                transparenten Webdesign-Fixpreisen
              </Link>
              . Lerne{' '}
              <Link
                href="/ueber-uns"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                unser Team &amp; 32 Jahre Erfahrung
              </Link>{' '}
              kennen, sichere dir einen{' '}
              <Link
                href="/#gratis-check"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                kostenlosen Webseiten-Check
              </Link>{' '}
              oder nimm{' '}
              <Link
                href="/kontakt"
                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                direkt Kontakt
              </Link>{' '}
              auf.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-3">
              <MapPin className="w-4 h-4 text-[#F7C429]" />
              Weitere Standorte in deiner Nähe
            </div>
            <div className="flex flex-wrap gap-2.5">
              {neighbors.map((neighbor) => (
                <Link
                  key={neighbor.href}
                  href={neighbor.href}
                  className="px-4 py-2 rounded-full bg-white border border-[#1C1C1C]/10 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
                >
                  {neighbor.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Branchenlösungen für die Region */}
        <div className="mt-8 pt-8 border-t border-[#1C1C1C]/10">
          <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-3">
            Branchenlösungen für {cityName}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {INDUSTRIES_OVERVIEW.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full bg-white border border-[#1C1C1C]/10 text-[14px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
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
