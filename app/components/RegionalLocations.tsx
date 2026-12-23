"use client";
import React from 'react';
import Link from 'next/link';
import { MapPin, ArrowRight, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const REGIONS = [
  {
    city: "Amstetten & Mostviertel",
    href: "/werbeagentur-amstetten",
    title: "Werbeagentur & Webdesign Amstetten",
    desc: "Moderne Webseiten, High-End Webdesign, Suchmaschinenoptimierung (SEO) & Social Recruiting für KMUs und Handwerk im Bezirk Amstetten.",
    isPrimary: true,
    tag: "Vor-Ort-Service · 15 Min."
  },
  {
    city: "Steyr & Ennstal",
    href: "/werbeagentur-steyr",
    title: "Werbeagentur & Webdesign Steyr",
    desc: "Verkaufsstarke Firmen-Homepages, Webdesign & SEO für erfolgreiche Betriebe im Raum Steyr und Ennstal.",
    tag: "Region Steyr"
  },
  {
    city: "Linz & Zentralraum OÖ",
    href: "/werbeagentur-linz",
    title: "Werbeagentur & SEO Linz",
    desc: "Sprint-Webseiten in 7 Tagen, Suchmaschinenoptimierung (SEO), GEO & KI-Marketing für den Großraum Linz.",
    tag: "Zentralraum OÖ"
  },
  {
    city: "Perg & Machland",
    href: "/werbeagentur-perg",
    title: "Werbeagentur & Webdesign Perg",
    desc: "Maßgeschneiderte Homepages, Webdesign und regionale Google-Sichtbarkeit für Gewerbe und Mittelstand.",
    tag: "Machland"
  },
  {
    city: "St. Pölten & NÖ Mitte",
    href: "/werbeagentur-st-poelten",
    title: "Werbeagentur & SEO St. Pölten",
    desc: "Digitale Vertriebsmaschinen, barrierefreies Webdesign, SEO und Mitarbeitergewinnung in der Landeshauptstadt.",
    tag: "NÖ Mitte"
  },
  {
    city: "Salzburg & Salzburger Land",
    href: "/werbeagentur-salzburg",
    title: "Werbeagentur & Webdesign Salzburg",
    desc: "High-End Webdesign, Landingpages, SEO, GEO & KI-Marketing für Salzburger Traditions- und Innovationsbetriebe.",
    tag: "Salzburger Land"
  },
  {
    city: "Wien & Umgebung",
    href: "/werbeagentur-wien",
    title: "Werbeagentur & SEO Wien",
    desc: "High-Performance Webentwicklung, SEO/GEO-Optimierung für KI-Assistenten und strategisches KI-Marketing.",
    tag: "Metropolregion"
  }
];

export default function RegionalLocations() {
  return (
    <section id="standorte" className="scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
              Regionale Nähe &amp; Handschlagqualität
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
            >
              Deine Werbeagentur vor Ort – <br className="hidden sm:block" />
              <span className="text-[#1C1C1C]/75 italic font-normal">persönlich im Mostviertel &amp; darüber hinaus.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base leading-relaxed">
              Wir beraten dich persönlich bei dir vor Ort im Betrieb oder flexibel per Video-Call. Wähle deine Region für maßgeschneiderte Lösungen und lokale Google-Platzierungen:
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REGIONS.map((region, idx) => (
            <ScrollReveal
              key={region.href}
              animation="reveal-up"
              delay={idx * 40}
              className={region.isPrimary ? 'md:col-span-2 lg:col-span-3' : undefined}
            >
              <Link
                href={region.href}
                className={`group block p-6 rounded-2xl border transition-all duration-300 no-underline h-full flex flex-col justify-between ${
                  region.isPrimary
                    ? 'bg-[#F7C429] border-[#F7C429] shadow-[0_20px_40px_-15px_rgba(28,28,28,0.16)] hover:border-[#1C1C1C]/40 hover:shadow-[0_24px_48px_-16px_rgba(28,28,28,0.22)] sm:p-7'
                    : 'bg-white/80 border-[#1C1C1C]/10 hover:bg-white hover:border-[#1C1C1C]/25 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                      region.isPrimary
                        ? 'bg-[#1C1C1C]/10 text-[#1C1C1C]'
                        : 'text-[#1C1C1C]/75 bg-[#F5EFE6]'
                    }`}>
                      {region.tag}
                    </span>
                    {region.isPrimary && (
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#F7C429] bg-[#1C1C1C] px-2.5 py-1 rounded-md">
                        <Sparkles className="w-3 h-3 text-[#F7C429]" /> Fokus-Standort
                      </span>
                    )}
                  </div>
                  <h3 className={`font-[var(--font-vollkorn)] font-bold text-xl text-[#1C1C1C] group-hover:underline decoration-2 underline-offset-4 transition-colors mb-2 ${
                    region.isPrimary ? 'decoration-[#1C1C1C]' : 'decoration-[#F7C429]'
                  }`}>
                    {region.title}
                  </h3>
                  <p className={`font-[var(--font-inter)] text-[15px] leading-relaxed mb-4 ${
                    region.isPrimary ? 'text-[#1C1C1C]/85' : 'text-[#1C1C1C]/75'
                  }`}>
                    {region.desc}
                  </p>
                </div>
                {region.isPrimary ? (
                  <div className="pt-4 border-t border-[#1C1C1C]/15 flex items-center justify-start">
                    <span className="inline-flex items-center gap-2 bg-[#1C1C1C] text-white px-4 py-2.5 rounded-xl text-sm font-bold group-hover:bg-white group-hover:text-[#1C1C1C] border-2 border-[#1C1C1C] transition-colors">
                      <span>Webdesign, SEO &amp; Leistungen ansehen</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-[#1C1C1C]/10 flex items-center justify-between text-sm font-bold text-[#1C1C1C] transition-colors">
                    <span>Webdesign, SEO &amp; Leistungen ansehen</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
