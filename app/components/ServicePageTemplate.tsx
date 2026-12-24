import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  Quote,
} from 'lucide-react';
import Navbar from './Navbar';
import Process from './Process';
import ServiceLoopPreview from './ServiceLoopPreview';
import AISearchSimulator from './AISearchSimulator';
import SubpagePricingSpotlight, { type SpotlightVariant } from './SubpagePricingSpotlight';
import IndustryFAQ from './IndustryFAQ';
import Contact from './Contact';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';
import { GOOGLE_REVIEW_LINK } from '../constants';
import { blogPosts } from '../data/blogData';
import { INDUSTRIES_OVERVIEW } from '../data/industriesData';
import { SERVICES_OVERVIEW, type ServicePageData } from '../data/servicesData';

const CUSTOMER_FACES = [
  '/bilder/testimonial-salzbug.png',
  '/bilder/testimonial-linz.jpg',
  '/bilder/testimonial-wien.jpg',
  '/bilder/testimonial-steyr.jpg',
  '/bilder/testimonial-amstetten.jpg',
  '/bilder/testimonial-perg.jpg',
];

const REGIONAL_LINKS = [
  { href: '/werbeagentur-amstetten', label: 'Amstetten & Mostviertel' },
  { href: '/werbeagentur-steyr', label: 'Steyr & Ennstal' },
  { href: '/werbeagentur-linz', label: 'Linz & OÖ' },
  { href: '/werbeagentur-perg', label: 'Perg & Machland' },
  { href: '/werbeagentur-st-poelten', label: 'St. Pölten & NÖ Mitte' },
  { href: '/werbeagentur-salzburg', label: 'Salzburg' },
  { href: '/werbeagentur-wien', label: 'Wien & Umgebung' },
];

interface ServicePageTemplateProps {
  data: ServicePageData;
}

export default function ServicePageTemplate({ data }: ServicePageTemplateProps) {
  const baseUrl = 'https://ki-marketingagentur.jetzt';
  const pageUrl = `${baseUrl}/${data.slug}`;

  const relatedBlogs = data.relatedBlogSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherServices = SERVICES_OVERVIEW.filter((s) => s.slug !== data.slug);

  const relatedIndustries = data.relatedIndustrySlugs
    .map((slug) => INDUSTRIES_OVERVIEW.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: data.serviceName,
    description: data.seoDescription,
    url: pageUrl,
    serviceType: data.serviceName,
    provider: {
      '@id': `${baseUrl}/#organization`,
    },
    areaServed: [
      { '@type': 'Country', name: 'Österreich' },
      { '@type': 'AdministrativeArea', name: 'Niederösterreich' },
      { '@type': 'AdministrativeArea', name: 'Oberösterreich' },
      { '@type': 'AdministrativeArea', name: 'Wien' },
      { '@type': 'AdministrativeArea', name: 'Salzburg' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Leistungen', item: `${baseUrl}/#loesungen` },
      { '@type': 'ListItem', position: 3, name: data.serviceName, item: pageUrl },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqSection.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const spotlightMap: Record<string, SpotlightVariant> = {
    'seo-geo-ki-suche': 'seo-geo',
    'social-media-werbung': 'social-media',
    'social-recruiting': 'recruiting',
    'ki-automatisierung': 'automation',
    'ki-videoproduktion': 'video',
    'webdesign-landingpages': 'webdesign',
  };
  const spotlightVariant = spotlightMap[data.slug];

  const serviceMediaMap: Record<
    string,
    { video: string; poster: string; alt: string }
  > = {
    'webdesign-landingpages': {
      video: '/video/services/webdesign.mp4',
      poster: '/video/services/webdesign-poster.webp',
      alt: 'Animierte Vorschau: Verkaufsstarke Webseite & Landingpage mit +80% mehr Conversion',
    },
    'social-recruiting': {
      video: '/video/services/recruiting.mp4',
      poster: '/video/services/recruiting-poster.webp',
      alt: 'Animierte Vorschau: 60-Sekunden-Bewerbung im Social Recruiting mit +300% mehr Bewerbungen',
    },
    'seo-geo-ki-suche': {
      video: '/video/services/seo-geo.mp4',
      poster: '/video/services/seo-geo-poster.webp',
      alt: 'Animierte Vorschau: Top-3-Platzierung bei Google sowie Empfehlung in ChatGPT und Perplexity',
    },
    'social-media-werbung': {
      video: '/video/services/social-ads.mp4',
      poster: '/video/services/social-ads-poster.webp',
      alt: 'Animierte Vorschau: Lokale Zielgruppen-Ads mit +120% Reichweite und ROI',
    },
    'ki-videoproduktion': {
      video: '/video/services/ki-video.mp4',
      poster: '/video/services/ki-video-poster.webp',
      alt: 'Animierte Vorschau: KI-Videoproduktion mit Timeline, Untertiteln und EU-AI-Act-Konformität',
    },
    'ki-automatisierung': {
      video: '/video/services/ki-automatisierung.mp4',
      poster: '/video/services/ki-automatisierung-poster.webp',
      alt: 'Animierte Vorschau: Automatisierter KI-Workflow von Anfrage bis Kalender-Termin mit 15h Zeitersparnis',
    },
  };
  const serviceMedia = serviceMediaMap[data.slug];

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navbar />

      <main id="main-content">
        {/* ── 1. HERO ── */}
        <section className="relative bg-[#F5EFE6] pt-24 sm:pt-28 lg:pt-32 pb-20 md:pb-24 border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/65">
                <li>
                  <Link href="/" className="hover:text-[#1C1C1C] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#loesungen" className="hover:text-[#1C1C1C] transition-colors">
                    Leistungen
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">
                  {data.serviceName}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.eyebrow}
                </span>

                <h1
                  className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em] mb-6"
                  style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
                >
                  {data.h1Lead}{' '}
                  <span className="text-underline-yellow">{data.h1Highlight}</span>
                </h1>

                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] lg:text-[19px] leading-relaxed mb-8 max-w-[62ch]">
                  {data.heroSubcopy}
                </p>

                <div className="flex flex-wrap gap-2.5 mb-8">
                  {data.heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#1C1C1C]/10 text-[#1C1C1C] font-[var(--font-inter)] font-semibold text-sm shadow-xs"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                      <span>{badge}</span>
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Link
                    href="/#gratis-check"
                    className="btn-primary py-3.5 px-6 sm:px-7 text-[15px] sm:text-base justify-center"
                  >
                    <span>Kostenlosen Webseiten-Check sichern</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="/kontakt"
                    className="btn-secondary py-3.5 px-6 text-[15px] sm:text-base justify-center"
                  >
                    <span>15-Min.-Erstgespräch</span>
                  </Link>
                </div>
              </div>

              {/* Right Trust Card */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl border border-[#D6CFC5] p-6 sm:p-8 shadow-[0_18px_40px_-20px_rgba(28,28,28,0.12)]">
                  <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[#1C1C1C]/10">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F7C429] shrink-0 bg-[#EDE7DB]">
                      <Image
                        src="/bilder/andi-sturm.png"
                        alt="Andi Sturm – Gründer BrainStorm KI Werbeagentur"
                        fill
                        className="object-cover object-top"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <p className="font-[var(--font-vollkorn)] font-bold text-lg text-[#1C1C1C] leading-tight">
                        Andi Sturm
                      </p>
                      <p className="font-[var(--font-inter)] text-sm font-medium text-[#1C1C1C]/70 mt-0.5">
                        BrainStorm KI · Seitenstetten / Mostviertel
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <div className="flex text-[#F7C429] gap-0.5" aria-hidden="true">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429]" />
                          ))}
                        </div>
                        <span className="font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C] tabular-nums">
                          5,0 Google
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 pb-5 mb-5 border-b border-[#1C1C1C]/10 text-center">
                    <div className="bg-[#F5EFE6] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-vollkorn)] font-bold text-2xl text-[#1C1C1C] tabular-nums block leading-none">
                        492+
                      </span>
                      <span className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/70 mt-1 block">
                        Kunden
                      </span>
                    </div>
                    <div className="bg-[#F5EFE6] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-vollkorn)] font-bold text-2xl text-[#1C1C1C] tabular-nums block leading-none">
                        32
                      </span>
                      <span className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/70 mt-1 block">
                        Jahre Praxis
                      </span>
                    </div>
                    <div className="bg-[#F7C429] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-vollkorn)] font-bold text-2xl text-[#1C1C1C] tabular-nums block leading-none">
                        &lt; 7 T.
                      </span>
                      <span className="font-[var(--font-inter)] text-sm font-semibold text-[#1C1C1C]/85 mt-1 block">
                        Go-Live
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {data.trustChecklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. ANSATZ & PROBLEMVERSTÄNDNIS ── */}
        <section className="py-20 md:py-28 bg-[#EDE7DB] border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.approachSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.approachSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.approachSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base sm:text-[17px] leading-relaxed">
                  {data.approachSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {data.approachSection.cards.map((card, idx) => (
                <ScrollReveal key={card.title} animation="reveal-up" delay={idx * 80} className="h-full">
                  <div className="h-full bg-white rounded-2xl border border-[#1C1C1C]/10 p-7 flex flex-col shadow-xs">
                    <span className="font-[var(--font-inter)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/65 tabular-nums block mb-3">
                      {card.eyebrow}
                    </span>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-3">
                      {card.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal animation="reveal-up">
              <blockquote className="border-l-[3px] border-[#F7C429] pl-6 py-2 max-w-3xl">
                <p className="font-[var(--font-vollkorn)] italic text-[#1C1C1C] text-xl sm:text-2xl leading-snug">
                  {data.approachSection.quote}
                </p>
                <footer className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-widest text-[#1C1C1C]/70 mt-3">
                  — {data.approachSection.quoteAuthor}
                </footer>
              </blockquote>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 3. DIE 6 LEISTUNGSBAUSTEINE ── */}
        <section className="py-20 md:py-28 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.deliverablesSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.deliverablesSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.deliverablesSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base sm:text-[17px] leading-relaxed">
                  {data.deliverablesSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.deliverablesSection.items.map((item, idx) => (
                <ScrollReveal key={item.number} animation="reveal-up" delay={idx * 60} className="h-full">
                  <div className="h-full bg-white rounded-2xl border border-[#D6CFC5] p-7 hover:border-[#F7C429] transition-colors flex flex-col">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#1C1C1C] text-[#F7C429] font-[var(--font-inter)] text-sm font-bold tabular-nums mb-5 shrink-0">
                      {item.number}
                    </span>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                      {item.description}
                    </p>
                    {item.points && item.points.length > 0 && (
                      <ul className="mt-4 pt-4 border-t border-[#1C1C1C]/10 space-y-2 font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/85">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F7C429] shrink-0 mt-2" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── LIVE-SIMULATOR (nur auf /seo-geo-ki-suche) ── */}
        {data.slug === 'seo-geo-ki-suche' && <AISearchSimulator showServiceLink={false} />}

        {/* ── 4. WIRKUNG & VORTEILE (DUNKEL) ── */}
        <section className="py-20 md:py-28 bg-[#1C1C1C] text-white">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <ScrollReveal animation="reveal-right" className="lg:col-span-5">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-4 block">
                  {data.impactSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-white leading-tight mb-5"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
                >
                  {data.impactSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-white/75">
                    {data.impactSection.titleAccent}
                  </span>
                </h2>
                <p className="font-[var(--font-inter)] text-white/80 text-base sm:text-[17px] leading-relaxed mb-8">
                  {data.impactSection.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.impactSection.kpis.map((kpi) => (
                    <div key={kpi.label} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                      <span className="font-[var(--font-vollkorn)] font-bold text-4xl text-[#F7C429] tabular-nums block leading-none mb-2">
                        {kpi.value}
                      </span>
                      <span className="font-[var(--font-inter)] text-[15px] font-semibold text-white block leading-snug">
                        {kpi.label}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm text-white/70 block mt-1.5">
                        {kpi.source}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-7">
                {serviceMedia && (
                  <ServiceLoopPreview
                    videoSrc={serviceMedia.video}
                    posterSrc={serviceMedia.poster}
                    alt={serviceMedia.alt}
                    autoPlayInView
                    className="mb-6"
                  />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl border border-white/15 bg-white/15 gap-px overflow-hidden">
                  {data.impactSection.cells.map((cell) => (
                    <div key={cell.label} className="bg-[#1C1C1C] p-7">
                      <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.16em] text-[#F7C429] mb-2 block">
                        {cell.label}
                      </span>
                      <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-white leading-snug mb-2.5">
                        {cell.title}
                      </h3>
                      <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/80 leading-relaxed">
                        {cell.text}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 5. ECHTE KUNDENSTIMMEN ── */}
        <section className="py-20 md:py-24 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.referencesSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.referencesSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.referencesSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex flex-col gap-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
                  {data.referencesSection.intro}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex -space-x-3" aria-hidden="true">
                    {CUSTOMER_FACES.map((src) => (
                      <div
                        key={src}
                        className="w-9 h-9 rounded-full border-2 border-[#F5EFE6] overflow-hidden relative shrink-0"
                      >
                        <Image src={src} alt="" fill className="object-cover object-top" sizes="36px" />
                      </div>
                    ))}
                  </div>
                  <a
                    href={GOOGLE_REVIEW_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-[15px] xl:text-[17px] py-2.5 px-5"
                  >
                    <span>Alle Google Rezensionen</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.referencesSection.cards.map((card, idx) => {
                const isHighlight = Boolean(card.highlight);
                return (
                  <ScrollReveal key={card.name} animation="reveal-up" delay={idx * 80} className="h-full">
                    <div
                      className={`relative h-full rounded-2xl border p-7 flex flex-col justify-between ${
                        isHighlight
                          ? 'bg-[#F7C429] border-[#F7C429] text-[#1C1C1C] shadow-[0_20px_40px_-15px_rgba(28,28,28,0.16)]'
                          : 'bg-white border-[#D6CFC5] text-[#1C1C1C] shadow-xs'
                      }`}
                    >
                      <Quote
                        className={`w-10 h-10 absolute top-6 right-6 rotate-180 pointer-events-none ${
                          isHighlight ? 'text-[#1C1C1C]/10' : 'text-[#F7C429]/25'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <span
                          className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-5 ${
                            isHighlight
                              ? 'bg-[#1C1C1C] text-[#F7C429]'
                              : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/75'
                          }`}
                        >
                          {card.tag}
                        </span>
                        <p className="font-[var(--font-inter)] text-[15px] sm:text-base leading-relaxed text-[#1C1C1C] mb-6 relative z-10">
                          „{card.quote}“
                        </p>
                      </div>
                      <div
                        className={`pt-4 border-t flex items-center justify-between gap-3 ${
                          isHighlight ? 'border-[#1C1C1C]/15' : 'border-[#1C1C1C]/10'
                        }`}
                      >
                        <div>
                          <p className="font-[var(--font-vollkorn)] font-bold text-base text-[#1C1C1C] leading-tight">
                            {card.name}
                          </p>
                          <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/70 mt-0.5">
                            {card.sourceLabel}
                          </p>
                        </div>
                        <div className="flex gap-0.5 shrink-0" aria-label="5 von 5 Sternen">
                          {[...Array(5)].map((_, s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                isHighlight
                                  ? 'fill-[#1C1C1C] text-[#1C1C1C]'
                                  : 'fill-[#F7C429] text-[#F7C429]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. FIXPREIS-SYSTEME & PASSENDE BAUSTEINE ── */}
        {spotlightVariant && spotlightVariant !== 'webdesign' && (
          <SubpagePricingSpotlight variant={spotlightVariant} />
        )}
        <div className="border-t border-[#1C1C1C]/10">
          <Process />
        </div>
        {spotlightVariant === 'webdesign' && (
          <SubpagePricingSpotlight variant="webdesign" />
        )}

        {/* ── 7. LEISTUNGS-FAQ ── */}
        <IndustryFAQ
          eyebrow={data.faqSection.eyebrow}
          title={data.faqSection.title}
          titleAccent={data.faqSection.titleAccent}
          subtitle={data.faqSection.subtitle}
          faqs={data.faqSection.faqs}
        />

        {/* ── 8. INTERNE VERNETZUNG (BLOG, WEITERE LEISTUNGEN, BRANCHEN, REGIONEN) ── */}
        <section className="py-20 bg-white border-t border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-2">
                  Wissen &amp; Praxis-Guides
                </span>
                <h2 className="font-[var(--font-vollkorn)] text-3xl sm:text-4xl font-semibold text-[#1C1C1C]">
                  Vertiefende Ratgeber zu {data.serviceName}
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors shrink-0"
              >
                <span>Zum gesamten Blog</span>
                <ArrowRight className="w-4 h-4 text-[#F7C429]" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedBlogs.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  className="group bg-[#F5EFE6]/60 rounded-2xl p-6 border border-[#1C1C1C]/10 hover:border-[#F7C429] hover:bg-[#F5EFE6] transition-all flex flex-col justify-between"
                >
                  <div>
                    {guide.category && (
                      <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/65 mb-3">
                        {guide.category}
                      </span>
                    )}
                    <h3 className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] text-xl leading-snug mb-2 line-clamp-3">
                      {guide.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75 leading-relaxed mb-4 line-clamp-3">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 group-hover:decoration-[#1C1C1C] transition-colors mt-auto">
                    <span>Artikel lesen</span>
                    <ArrowRight className="w-4 h-4 text-[#F7C429]" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-[#1C1C1C]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-3">
                  Weitere Leistungen
                </span>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {otherServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={srv.href}
                      className="px-4 py-2 rounded-full bg-[#F5EFE6] border border-[#1C1C1C]/10 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/20 transition-colors"
                    >
                      {srv.name}
                    </Link>
                  ))}
                  <Link
                    href="/preise"
                    className="px-4 py-2 rounded-full bg-[#1C1C1C] text-white text-[15px] font-semibold hover:bg-[#F7C429] hover:text-[#1C1C1C] transition-colors"
                  >
                    Preise &amp; Pakete
                  </Link>
                </div>

                <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-3">
                  Besonders gefragt in diesen Branchen
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {relatedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={ind.href}
                      className="px-4 py-2 rounded-full bg-white border border-[#1C1C1C]/12 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
                    >
                      {ind.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-3">
                  <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
                  <span>Regional persönlich &amp; österreichweit</span>
                </div>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {REGIONAL_LINKS.map((region) => (
                    <Link
                      key={region.href}
                      href={region.href}
                      className="px-4 py-2 rounded-full bg-[#F5EFE6] border border-[#1C1C1C]/10 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/20 transition-colors"
                    >
                      {region.label}
                    </Link>
                  ))}
                </div>
                <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                  Zurück zur{' '}
                  <Link
                    href="/"
                    className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429] underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                  >
                    Startseite unserer KI-Werbeagentur
                  </Link>{' '}
                  oder mehr über{' '}
                  <Link
                    href="/ueber-uns"
                    className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429] underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                  >
                    Andi Sturm &amp; BrainStorm KI
                  </Link>{' '}
                  erfahren.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. KONTAKT ── */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
