"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Quote,
  Star,
} from 'lucide-react';
import { CONTACT_INFO, FAQS, GOOGLE_REVIEW_LINK, SERVICES, TESTIMONIALS } from '../../constants';
import { PACKAGES } from '../../data/pricingData';
import { INDUSTRIES_OVERVIEW } from '../../data/industriesData';
import AgencyHomeLeadMagnet from './AgencyHomeLeadMagnet';

interface FeaturedBlogCard {
  slug: string;
  title: string;
  category?: string;
}

interface AgencyHomeContentProps {
  featuredPosts: FeaturedBlogCard[];
}

const CUSTOMER_AVATARS = [
  { src: '/bilder/testimonial-amstetten.jpg', alt: 'Kundenstimme aus Amstetten' },
  { src: '/bilder/testimonial-linz.jpg', alt: 'Kundenstimme aus Linz' },
  { src: '/bilder/testimonial-wien.jpg', alt: 'Kundenstimme aus Wien' },
  { src: '/bilder/testimonial-steyr.jpg', alt: 'Kundenstimme aus Steyr' },
  { src: '/bilder/testimonial-perg.jpg', alt: 'Kundenstimme aus Perg' },
  { src: '/bilder/testimonial-stpoelten.jpg', alt: 'Kundenstimme aus St. Pölten' },
  { src: '/bilder/testimonial-kmu-01.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 1' },
  { src: '/bilder/testimonial-kmu-02.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 2' },
  { src: '/bilder/testimonial-kmu-03.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 3' },
  { src: '/bilder/testimonial-kmu-04.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 4' },
  { src: '/bilder/testimonial-kmu-05.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 5' },
  { src: '/bilder/testimonial-kmu-06.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 6' },
  { src: '/bilder/testimonial-kmu-07.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 7' },
  { src: '/bilder/testimonial-kmu-08.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 8' },
  { src: '/bilder/testimonial-kmu-09.webp', alt: 'Zufriedener KMU-Kunde aus Österreich 9' },
];

const FEATURED_QUOTES = [TESTIMONIALS[1], TESTIMONIALS[2], TESTIMONIALS[7]];

const REGIONS = [
  { label: 'Amstetten & Mostviertel', href: '/werbeagentur-amstetten' },
  { label: 'Steyr & Ennstal', href: '/werbeagentur-steyr' },
  { label: 'Linz & OÖ', href: '/werbeagentur-linz' },
  { label: 'Perg & Machland', href: '/werbeagentur-perg' },
  { label: 'St. Pölten & NÖ Mitte', href: '/werbeagentur-st-poelten' },
  { label: 'Salzburg', href: '/werbeagentur-salzburg' },
  { label: 'Wien & Umgebung', href: '/werbeagentur-wien' },
];

const CORE_FAQ_INDICES = [0, 1, 2, 13, 14, 17];

const TOPIC_FAQ_LINKS = [
  { href: '/webdesign-landingpages#faq', label: 'Webdesign & Barrierefreiheit' },
  { href: '/seo-geo-ki-suche#faq', label: 'SEO & KI-Suche (GEO)' },
  { href: '/social-recruiting#faq', label: 'Social Recruiting' },
  { href: '/ki-automatisierung#faq', label: 'KI & EU AI Act 2026' },
  { href: '/social-media-werbung#faq', label: 'Social Media & Ads' },
  { href: '/preise#faq', label: 'Preise & Ablauf' },
];

const AGENCY_COMPARISON = [
  {
    criterion: 'Go-Live-Dauer',
    classic: '8–16 Wochen',
    brainstorm: '5–7 Werktage',
  },
  {
    criterion: 'Preismodell',
    classic: 'Stundensätze & unklare Nachträge',
    brainstorm: 'Klare Fixpreise ab 1.790 € netto',
  },
  {
    criterion: 'Sichtbarkeit',
    classic: 'Oft nur Basis-SEO',
    brainstorm: 'Google SEO + KI-Suche (GEO) integriert',
  },
  {
    criterion: 'Ansprechpartner',
    classic: 'Wechselnde Projektmanager',
    brainstorm: 'Direkt mit Gründer Andi Sturm (32 J. Erfahrung)',
  },
  {
    criterion: 'Eigentum & Technik',
    classic: 'Häufig Abo- & Plugin-Abhängigkeit',
    brainstorm: '100 % Eigentum, keine Plugin-Fallen',
  },
  {
    criterion: 'DSGVO & Barrierefreiheit',
    classic: 'Meist kostenpflichtiges Extra',
    brainstorm: 'DSGVO & BaFG 2025/2026 serienmäßig',
  },
];

export default function AgencyHomeContent({ featuredPosts }: AgencyHomeContentProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const trustRef = useRef<HTMLElement>(null);
  const kpi492Ref = useRef<HTMLSpanElement>(null);
  const kpiRatingRef = useRef<HTMLSpanElement>(null);

  // Count-up on IntersectionObserver for the Orvante Trust Panel
  useEffect(() => {
    const trustEl = trustRef.current;
    if (!trustEl || typeof IntersectionObserver === 'undefined') return;

    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;

    let animated = false;
    let rafId = 0;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || animated) return;
        animated = true;
        io.disconnect();

        const start = performance.now();
        const duration = 1200;

        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const ease = 1 - Math.pow(1 - p, 3);
          if (kpi492Ref.current) {
            kpi492Ref.current.textContent = `${Math.round(ease * 492)}+`;
          }
          if (kpiRatingRef.current) {
            const val = (ease * 5).toFixed(1).replace('.', ',');
            kpiRatingRef.current.textContent = `${val} ★`;
          }
          if (p < 1) {
            rafId = window.requestAnimationFrame(tick);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    io.observe(trustEl);
    return () => {
      io.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const coreFaqs = CORE_FAQ_INDICES.map((i) => FAQS[i]).filter(Boolean);
  const whatsappPhone = CONTACT_INFO.phone.replace(/\D/g, '');
  const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent('Hallo Andi! Ich habe eine Frage zu euren Webseiten- & Marketing-Paketen.')}`;

  return (
    <div className="relative">
      {/* ── 5. EDITORIAL SERVICES INDEX 01–06 (Cream contrast band, separate links = valid HTML) ── */}
      <section
        id="loesungen"
        className="scroll-mt-24 bg-[#F5EFE6] text-[#1C1C1C] py-20 sm:py-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 block mb-2.5">
                Leistungsspektrum
              </span>
              <h2
                className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
              >
                Sechs Hebel für mehr Anfragen,{' '}
                <span className="text-[#1C1C1C]/58 font-normal">Sichtbarkeit &amp; Teamstärke.</span>
              </h2>
            </div>
            <Link
              href="/preise"
              className="inline-flex items-center gap-2 font-[var(--font-geist)] text-[15px] font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors shrink-0"
            >
              <span>Alle Fixpreise ansehen</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="border-b border-[#1C1C1C]/15">
            {SERVICES.map((srv, idx) => (
              <div
                key={srv.serviceHref}
                className="group border-t border-[#1C1C1C]/15 px-3 sm:px-6 py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-[#F5EFE6]"
              >
                <span className="md:col-span-1 font-[var(--font-geist)] text-[13px] font-bold tabular-nums text-[#1C1C1C]/55 group-hover:text-[#F7C429] transition-colors">
                  0{idx + 1}
                </span>

                <div className="md:col-span-4">
                  <Link
                    href={srv.serviceHref}
                    className="no-underline block"
                  >
                    <h3 className="font-[var(--font-geist)] text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] leading-snug text-[#1C1C1C] group-hover:text-[#F5EFE6] transition-colors">
                      {srv.title}
                    </h3>
                  </Link>
                  <span className="inline-block mt-1.5 text-[12px] font-bold uppercase tracking-wider text-[#1C1C1C]/65 group-hover:text-[#F7C429] transition-colors tabular-nums">
                    {srv.stat.value} · {srv.stat.label}
                  </span>
                </div>

                <div className="md:col-span-6 space-y-2.5">
                  <p className="font-[var(--font-geist)] text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#1C1C1C]/75 group-hover:text-[#F5EFE6]/80 transition-colors">
                    {srv.description}
                  </p>
                  {srv.guideLink && (
                    <Link
                      href={srv.guideLink.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1C1C1C]/82 group-hover:text-[#F7C429] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-current transition-colors"
                    >
                      <span>{srv.guideLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="md:col-span-1 flex md:justify-end">
                  <Link
                    href={srv.serviceHref}
                    aria-label={srv.serviceLabel}
                    className="w-10 h-10 rounded-xl border border-transparent bg-[#EDE7DB]/80 group-hover:border-[#F7C429] group-hover:bg-[#F7C429] group-hover:text-[#11100E] text-[#1C1C1C] flex items-center justify-center transition-colors no-underline"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. ORVANTE TRUST SECTION + ANDI STURM E-E-A-T + 3 GOOGLE REVIEWS (fibres glow behind!) ── */}
      <section
        id="erfolge"
        ref={trustRef}
        className="scroll-mt-24 bg-[#11100E]/70 py-20 sm:py-24 px-4 sm:px-6 md:px-10"
      >
        <div className="max-w-[1440px] mx-auto px-2 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left heading + Founder E-E-A-T Bio */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <span className="px-3 py-1.5 rounded-lg bg-[#F7C429]/12 text-[#F7C429] font-[var(--font-geist)] text-[12px] font-bold tabular-nums">
                    5,0 ★
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/8 text-[#F5EFE6] font-[var(--font-geist)] text-[12px] font-bold tabular-nums">
                    32 J.
                  </span>
                </div>

                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-5"
                  style={{ fontSize: 'clamp(1.95rem, 3.4vw, 3.1rem)' }}
                >
                  Vertrauen von
                  <br />
                  <span className="text-[#F7C429]">492+ Betrieben</span>
                  <br />
                  in ganz Österreich
                </h2>

                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[14.5px] leading-relaxed mb-4">
                  Hallo, ich bin <strong className="text-[#F5EFE6]">Andi Sturm</strong>. KI kann Code und Text generieren – aber sie versteht weder den regionalen Markt noch deine Kunden. Deshalb verbinde ich die{' '}
                  <Link
                    href="/blog/warum-ki-im-marketing-dich-nicht-ersetzt"
                    className="text-[#F7C429] font-semibold underline decoration-[#F7C429]/60 underline-offset-4 hover:text-[#FFF3C9]"
                  >
                    Schnelligkeit modernster KI-Tools
                  </Link>{' '}
                  mit über 32 Jahren echter Unternehmer- und Marketingerfahrung.
                </p>

                <blockquote className="border-l-2 border-[#F7C429] pl-4 py-1 my-5">
                  <p className="font-[var(--font-geist)] italic text-[#F5EFE6]/92 text-[15px] leading-snug">
                    „Sichtbarkeit schafft Erfolg. Aber nur Relevanz schafft Vertrauen.“
                  </p>
                  <footer className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F7C429] mt-1.5">
                    — Andi Sturm · Seitenstetten / Mostviertel
                  </footer>
                </blockquote>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[14px] font-[var(--font-geist)] font-bold text-[#F7C429] underline decoration-[#F7C429]/60 underline-offset-4 hover:text-[#FFF3C9] transition-colors"
                >
                  <span>Alle Google Rezensionen</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href="/ueber-uns"
                  className="inline-flex items-center gap-1.5 text-[14px] font-[var(--font-geist)] font-semibold text-[#F5EFE6]/82 hover:text-[#F7C429] transition-colors no-underline"
                >
                  <span>Mehr über uns</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 3 Orvante cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Card 1: Cream Avatar Card */}
              <div className="md:col-span-4 rounded-xl bg-[#F5EFE6] text-[#1C1C1C] p-6 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5">
                <div className="grid grid-cols-3 gap-2.5 mb-6">
                  {CUSTOMER_AVATARS.map((av) => (
                    <div
                      key={av.src}
                      className="relative aspect-square rounded-full overflow-hidden bg-[#EDE7DB] shadow-xs"
                    >
                      <Image
                        src={av.src}
                        alt={av.alt}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <span
                    ref={kpi492Ref}
                    className="font-[var(--font-geist)] font-bold text-[44px] leading-none tracking-[-0.03em] text-[#1C1C1C] tabular-nums block"
                  >
                    492+
                  </span>
                  <span className="font-[var(--font-geist)] text-[14px] font-medium text-[#1C1C1C]/75 block mt-2">
                    Begleitete KMUs seit 1994
                  </span>
                  <span className="font-[var(--font-geist)] text-[12px] text-[#1C1C1C]/58 block mt-1.5">
                    Handwerk · Dienstleistung · Industrie · Handel
                  </span>
                </div>
              </div>

              {/* Card 2: Dark Proof & Badge Card */}
              <div className="md:col-span-4 rounded-xl bg-[#22201D] text-[#F5EFE6] p-6 flex flex-col justify-between gap-5 transition-transform duration-300 hover:-translate-y-1.5">
                <div>
                  <span
                    ref={kpiRatingRef}
                    className="font-[var(--font-geist)] font-bold text-[44px] leading-none tracking-[-0.03em] text-[#F7C429] tabular-nums block"
                  >
                    5,0 ★
                  </span>
                  <span className="font-[var(--font-geist)] text-[14px] font-semibold text-[#F5EFE6] block mt-2">
                    Google Bewertung
                  </span>
                  <span className="font-[var(--font-geist)] text-[12px] text-[#F5EFE6]/60 block mt-0.5">
                    Verifizierte Kundenstimmen
                  </span>
                </div>

                <div className="rounded-xl bg-[#161513]/85 p-4 space-y-3.5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex gap-0.5" aria-hidden="true">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429]" />
                        ))}
                      </div>
                      <span className="font-[var(--font-geist)] text-[12px] font-bold text-[#F7C429] tabular-nums">
                        5,0 / 5,0
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                      <div className="h-full w-full rounded-full bg-[#F7C429]" />
                    </div>
                  </div>

                  <ul className="space-y-2 text-[12.5px] font-[var(--font-geist)] text-[#F5EFE6]/82">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F7C429] shrink-0" aria-hidden="true" />
                      <span>100 % Weiterempfehlung</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F7C429] shrink-0" aria-hidden="true" />
                      <span>Fixpreise ohne Überraschungen</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F7C429] shrink-0" aria-hidden="true" />
                      <span>Go-Live in 5–7 Werktagen</span>
                    </li>
                  </ul>
                </div>

                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl bg-[#161513]/85 border border-transparent hover:border-[#F7C429]/75 hover:bg-[#1B1916] px-4 py-2.5 flex items-center justify-between gap-2 text-[12.5px] font-semibold text-[#F7C429] hover:text-[#FFF3C9] transition-colors no-underline"
                >
                  <span>Google Profil ansehen</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </div>

              {/* Card 3: Founder Portrait Card */}
              <Link
                href="/ueber-uns"
                className="group md:col-span-4 relative overflow-hidden rounded-xl min-h-[290px] flex flex-col justify-end no-underline transition-transform duration-300 hover:-translate-y-1.5"
              >
                <Image
                  src="/bilder/andi-sturm.webp"
                  alt="Andi Sturm – Gründer BrainStorm KI Werbeagentur"
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#11100E]/92 via-[#11100E]/25 to-transparent"
                />
                <div className="relative z-10 p-5 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-[var(--font-geist)] font-bold text-[18px] text-[#F5EFE6] block leading-tight">
                      Andi Sturm
                    </span>
                    <span className="font-[var(--font-geist)] text-[13px] text-[#F7C429] block mt-0.5">
                      Gründer &amp; Ansprechpartner
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-xl bg-[#F7C429] text-[#11100E] flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* 3 verified Google client quotes */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURED_QUOTES.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-[#161513]/84 backdrop-blur-md p-6 border border-transparent hover:border-[#F7C429]/70 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex gap-0.5" aria-label="5 von 5 Sternen">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429]" />
                      ))}
                    </div>
                    <Quote className="w-4 h-4 text-[#F7C429]/60" aria-hidden="true" />
                  </div>
                  <p className="font-[var(--font-geist)] text-[14px] leading-relaxed text-[#F5EFE6]/84">
                    „{item.quote}“
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-[var(--font-geist)] font-bold text-[#F5EFE6]">{item.name}</span>
                  <span className="text-[#F7C429]/85">{item.company}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. FIXPREIS-PAKETE & ZUSATZBAUSTEINE (fibres glow behind!) ── */}
      <section
        id="preise"
        className="scroll-mt-24 bg-[#11100E]/74 text-[#F5EFE6] pb-20 sm:pb-24"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-2.5">
                Transparente Fixpreise
              </span>
              <h2
                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
              >
                Klare Pakete.{' '}
                <span className="text-[#F5EFE6]/62 font-normal">Ohne versteckte Kosten.</span>
              </h2>
            </div>
            <p className="font-[var(--font-geist)] text-[15px] text-[#F5EFE6]/74 max-w-md">
              Alle Preise netto zzgl. 20 % USt. Live in 5–7 Werktagen – mit vollem Eigentumsrecht an deiner Webseite.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => {
              const isHighlight = Boolean(pkg.highlight);
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                    isHighlight
                      ? 'bg-[#F7C429] text-[#11100E] border-[#F7C429]'
                      : 'bg-[#161513]/84 backdrop-blur-sm text-[#F5EFE6] border-transparent hover:border-[#F7C429]/75'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-lg ${
                          isHighlight ? 'bg-[#11100E] text-[#F7C429]' : 'bg-white/10 text-[#F7C429]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span
                        className={`text-[12px] font-medium ${
                          isHighlight ? 'text-[#11100E]/75' : 'text-[#F5EFE6]/64'
                        }`}
                      >
                        {pkg.priceNote}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-geist)] text-[22px] font-bold tracking-[-0.02em]">
                      {pkg.title}
                    </h3>
                    <div className="mt-2 mb-3 flex items-baseline gap-2">
                      <span className="font-[var(--font-geist)] text-[38px] font-bold tracking-[-0.03em] tabular-nums leading-none">
                        {pkg.price}
                      </span>
                    </div>
                    <p
                      className={`font-[var(--font-geist)] text-[14.5px] leading-relaxed mb-6 ${
                        isHighlight ? 'text-[#11100E]/82' : 'text-[#F5EFE6]/74'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {pkg.compactFeatures.slice(0, 4).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[14px] leading-snug">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlight ? 'text-[#11100E]' : 'text-[#F7C429]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 pt-4 border-t border-current/12">
                    <Link
                      href={`/kontakt?paket=${pkg.id}`}
                      className={`inline-flex items-center justify-center gap-2 font-[var(--font-geist)] font-bold text-[14px] py-3 px-5 rounded-2xl transition-colors no-underline ${
                        isHighlight
                          ? 'bg-[#11100E] text-[#F7C429] hover:bg-[#1C1C1C]'
                          : 'bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9]'
                      }`}
                    >
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                    {pkg.guideLink && (
                      <Link
                        href={pkg.guideLink.href}
                        className={`text-center text-[12.5px] font-semibold underline underline-offset-4 transition-colors ${
                          isHighlight
                            ? 'text-[#11100E]/80 hover:text-[#11100E] decoration-[#11100E]/40'
                            : 'text-[#F5EFE6]/72 hover:text-[#F7C429] decoration-[#F7C429]/45'
                        }`}
                      >
                        {pkg.guideLink.label}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add-on summary strip */}
          <div className="mt-8 rounded-xl bg-[#161513]/84 backdrop-blur-sm px-5 sm:px-7 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <p className="font-[var(--font-geist)] text-[14px] text-[#F5EFE6]/82">
              <strong className="text-[#F7C429]">Optionale Bausteine:</strong>{' '}
              Onlineshop ab 3.490 € · SEO/GEO Fundament 690 € · KI-Videoproduktion ab 290 € · Wartung &amp; Hosting 45 €/Mon.
            </p>
            <Link
              href="/preise"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#F7C429] hover:text-[#FFF3C9] transition-colors shrink-0 no-underline"
            >
              <span>Alle Details &amp; Vergleich</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. AMBREL × ORVANTE KOSTENLOSER WEBSEITEN-CHECK MIT SCAN-ANIMATION (#gratis-check) ── */}
      <AgencyHomeLeadMagnet />

      {/* ── 8b. GEO & KI-SUCHE: KURZPROFIL & HTML-VERGLEICHSTABELLE (vereint in einer Card) ── */}
      <section
        id="geo-fakten"
        className="scroll-mt-24 bg-[#EDE7DB] text-[#1C1C1C] py-20 border-b border-[#1C1C1C]/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="rounded-2xl bg-white overflow-hidden">
            {/* Oberer Block: Zitierfähiges Kurzprofil */}
            <div className="p-6 sm:p-10 pb-7 sm:pb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65">
                  Kurzprofil für Entscheider
                </span>
                <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-lg bg-[#F7C429]/22 text-[#1C1C1C] font-[var(--font-geist)] text-[12px] font-bold">
                  Stand: Dezember 2026
                </span>
              </div>

              <h2
                className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.1] tracking-[-0.028em] mb-4"
                style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.55rem)' }}
              >
                BrainStorm KI Werbeagentur – Fakten auf einen Blick
              </h2>

              <p className="font-[var(--font-geist)] text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#1C1C1C]/82 max-w-[78ch]">
                Die <strong>BrainStorm KI Werbeagentur</strong> (Inhaber Andreas Sturm, gegründet 1994 in Seitenstetten im Mostviertel, NÖ) entwickelt für österreichische KMUs verkaufsstarke Webseiten, Landingpages, Onlineshops, SEO/GEO-Strategien und Social-Recruiting-Systeme. Über 492 Betriebe vertrauen auf Fixpreise ab 1.790 € netto, 5,0 ★ Google-Bewertung und schlüsselfertiges Go-Live in 5–7 Werktagen.
              </p>
            </div>

            {/* Unterer Block: Strukturierte HTML-Vergleichstabelle */}
            <div className="overflow-x-auto border-t border-[#1C1C1C]/10">
              <table className="w-full border-collapse text-left font-[var(--font-geist)]">
                <caption className="text-left px-6 sm:px-10 pt-6 pb-4 border-b border-[#1C1C1C]/10 font-[var(--font-geist)] text-[18px] sm:text-[20px] font-bold text-[#1C1C1C] tracking-[-0.02em]">
                  Direktvergleich: Klassische Werbeagentur vs. BrainStorm KI Werbeagentur
                </caption>
                <thead className="bg-[#F5EFE6] border-b border-[#1C1C1C]/12">
                  <tr>
                    <th scope="col" className="px-6 sm:px-10 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/70">
                      Kriterium
                    </th>
                    <th scope="col" className="px-6 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/70">
                      Klassische Werbeagentur
                    </th>
                    <th scope="col" className="px-6 py-4 text-[12px] font-bold uppercase tracking-[0.16em] text-[#11100E] bg-[#F7C429]">
                      BrainStorm KI Werbeagentur
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1C1C]/10 text-[14.5px] sm:text-[15px]">
                  {AGENCY_COMPARISON.map((row) => (
                    <tr key={row.criterion} className="hover:bg-[#F5EFE6]/45 transition-colors">
                      <th scope="row" className="px-6 sm:px-10 py-4 font-bold text-[#1C1C1C] whitespace-nowrap">
                        {row.criterion}
                      </th>
                      <td className="px-6 py-4 text-[#1C1C1C]/72">
                        {row.classic}
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#11100E] bg-[#F7C429]">
                        <span className="inline-flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#1C1C1C] shrink-0" aria-hidden="true" />
                          <span>{row.brainstorm}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. 12 BRANCHEN + 7 REGIONEN + TOP 4 RATGEBER ── */}
      <section id="branchen" className="scroll-mt-24 bg-[#F5EFE6] text-[#1C1C1C] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 space-y-16">
          <div>
            <div className="mb-8">
              <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 block mb-2">
                Branchen-Expertise
              </span>
              <h2
                className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.028em]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
              >
                12 Branchen – passgenaue Strategien.
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {INDUSTRIES_OVERVIEW.map((ind) => (
                <Link
                  key={ind.slug}
                  href={ind.href}
                  className="group bg-white border border-transparent hover:border-[#F7C429] rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition-colors no-underline shadow-xs"
                >
                  <span className="font-[var(--font-geist)] text-[14.5px] font-semibold text-[#1C1C1C]">
                    {ind.name}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#1C1C1C]/40 group-hover:text-[#1C1C1C] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>

          <div id="standorte" className="scroll-mt-24 pt-10 border-t border-[#1C1C1C]/12">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/65 mb-4">
              <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              <span>Persönlich im Mostviertel &amp; österreichweit</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {REGIONS.map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="px-4 py-2 rounded-xl bg-white border border-transparent hover:border-[#F7C429] hover:bg-[#F7C429]/18 text-[14px] font-medium text-[#1C1C1C] transition-colors no-underline shadow-xs"
                >
                  {region.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-[#1C1C1C]/12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 block mb-2">
                  Wissen &amp; Ratgeber
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.1] tracking-[-0.025em]"
                  style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.4rem)' }}
                >
                  Aktuelle Praxis-Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors shrink-0"
              >
                <span>Alle Artikel im Blog</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group bg-white border border-transparent hover:border-[#F7C429] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors no-underline shadow-xs"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/60 block mb-2">
                      {post.category}
                    </span>
                    <h3 className="font-[var(--font-geist)] text-[16px] font-bold text-[#1C1C1C] leading-snug line-clamp-3">
                      {post.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1C1C1C] group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4">
                    <span>Lesen</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 10. 100 % SSR-VISIBLE FAQ (all 6 answers always in DOM via CSS grid collapse!) ── */}
      <section id="faq" className="scroll-mt-24 bg-[#11100E]/74 text-[#F5EFE6] py-20 sm:py-24">
        <div className="max-w-[1040px] mx-auto px-6 md:px-12">
          <div className="mb-10">
            <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-2.5">
              Häufige Fragen
            </span>
            <h2
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.028em]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.9rem)' }}
            >
              Kurz &amp; ehrlich beantwortet.
            </h2>
          </div>

          <div className="divide-y divide-white/12 border-y border-white/12">
            {coreFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer bg-transparent border-0"
                  >
                    <h3 className="font-[var(--font-geist)] text-[16px] sm:text-[18px] font-semibold text-[#F5EFE6]">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F7C429] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    role="region"
                    className={`grid transition-all duration-200 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-5 pr-8 font-[var(--font-geist)] text-[15px] leading-relaxed text-[#F5EFE6]/78">
                        <p>{faq.answer}</p>
                        {faq.links && faq.links.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px]">
                            <span className="font-bold uppercase tracking-wider text-[#F7C429]/90 text-[11px]">
                              Vertiefend:
                            </span>
                            {faq.links.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="inline-flex items-center gap-1 font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/70 underline-offset-4 hover:text-[#F7C429] transition-colors"
                              >
                                <span>{item.label}</span>
                                <ArrowRight className="w-3 h-3 text-[#F7C429] shrink-0" aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Topic FAQ deep links */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5EFE6]/60 mr-2">
              Mehr Fachfragen:
            </span>
            {TOPIC_FAQ_LINKS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="px-3.5 py-1.5 rounded-xl border border-transparent bg-[#161513]/84 hover:border-[#F7C429] text-[13px] font-medium text-[#F5EFE6]/82 hover:text-[#F7C429] transition-colors no-underline"
              >
                {t.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. DIREKTKONTAKT INKL. WHATSAPP & RECHTSSICHERER AT-FOOTER (Iris blooms behind!) ── */}
      <footer id="kontakt" className="scroll-mt-24 bg-[#11100E]/78 backdrop-blur-[2px] text-[#F5EFE6]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.22em] text-[#F7C429] block mb-4">
              Direktkontakt · Seitenstetten / Mostviertel
            </span>
            <h2
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-5"
              style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.85rem)' }}
            >
              Bereit für deinen <span className="text-[#F7C429]">nächsten Schritt?</span>
            </h2>
            <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[18px] leading-relaxed mb-8 max-w-[52ch]">
              15 Minuten unverbindliches Erstgespräch direkt mit Andi Sturm – kein Callcenter, klare Fixpreise ab 1.790 € netto.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 items-stretch sm:items-center">
              <a
                href={CONTACT_INFO.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] px-7 py-3.5 rounded-2xl transition-colors no-underline"
              >
                <span>15-Min.-Termin buchen</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#161513]/88 border border-transparent hover:border-[#F7C429] text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[15px] px-6 py-3.5 rounded-2xl transition-colors no-underline"
              >
                <MessageCircle className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                <span>WhatsApp schreiben</span>
              </a>
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center gap-2 bg-[#161513]/84 border border-transparent hover:border-[#F7C429] text-[#F5EFE6]/88 font-[var(--font-geist)] font-semibold text-[15px] px-6 py-3.5 rounded-2xl transition-colors no-underline"
              >
                <span>Kontaktseite</span>
              </Link>
              <Link
                href="/preise"
                className="inline-flex items-center justify-center gap-2 bg-[#161513]/84 border border-transparent hover:border-[#F7C429] text-[#F5EFE6]/88 font-[var(--font-geist)] font-semibold text-[15px] px-6 py-3.5 rounded-2xl transition-colors no-underline"
              >
                <span>Fixpreise</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-3 font-[var(--font-geist)]">
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
              className="inline-flex lg:justify-end items-center gap-2 text-[22px] sm:text-[26px] font-bold text-[#F5EFE6] hover:text-[#F7C429] transition-colors no-underline"
            >
              <PhoneCall className="w-5 h-5 text-[#F7C429] shrink-0" aria-hidden="true" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <div>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2 text-[15px] sm:text-[16px] text-[#F5EFE6]/82 hover:text-[#F7C429] transition-colors no-underline"
              >
                <Mail className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>
            <p className="text-[14px] text-[#F5EFE6]/65">Am Ziegelfeld 8, 3353 Seitenstetten, Österreich</p>
          </div>
        </div>

        <div className="bg-[#11100E]/90">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[13px] font-[var(--font-geist)] text-[#F5EFE6]/68">
            <span>© {new Date().getFullYear()} BrainStorm KI Werbeagentur · Andreas Sturm · Seitenstetten, Österreich</span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/impressum" className="hover:text-[#F7C429] transition-colors no-underline text-[#F5EFE6]/75">
                Impressum
              </Link>
              <Link href="/datenschutz" className="hover:text-[#F7C429] transition-colors no-underline text-[#F5EFE6]/75">
                Datenschutz
              </Link>
              <a
                href="/bilder/AGB%20BrainStorm.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F7C429] transition-colors no-underline text-[#F5EFE6]/75"
              >
                AGB
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
