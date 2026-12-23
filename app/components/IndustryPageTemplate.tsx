import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Quote,
} from 'lucide-react';
import Navbar from './Navbar';
import Process from './Process';
import SubpagePricingSpotlight from './SubpagePricingSpotlight';
import IndustryFAQ from './IndustryFAQ';
import Contact from './Contact';
import Footer from './Footer';
import ScrollReveal from './ScrollReveal';
import { GOOGLE_REVIEW_LINK } from '../constants';
import { blogPosts } from '../data/blogData';
import {
  INDUSTRIES_OVERVIEW,
  type IndustryPageData,
} from '../data/industriesData';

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

interface IndustryPageTemplateProps {
  data: IndustryPageData;
}

export default function IndustryPageTemplate({ data }: IndustryPageTemplateProps) {
  const baseUrl = 'https://ki-marketingagentur.jetzt';
  const pageUrl = `${baseUrl}/${data.slug}`;

  const relatedBlogs = data.relatedBlogSlugs
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const relatedIndustries = data.relatedIndustrySlugs
    .map((slug) => INDUSTRIES_OVERVIEW.find((i) => i.slug === slug))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: `Webdesign, SEO, GEO & KI-Marketing für ${data.industryName}`,
    description: data.seoDescription,
    url: pageUrl,
    serviceType: `Webdesign & KI-Marketing für ${data.industryName}`,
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
      { '@type': 'ListItem', position: 2, name: 'Branchen', item: `${baseUrl}/#branchen` },
      { '@type': 'ListItem', position: 3, name: data.industryName, item: pageUrl },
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
                  <Link href="/#branchen" className="hover:text-[#1C1C1C] transition-colors">
                    Branchen
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">
                  {data.industryName}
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

                {/* 3 USP Chips */}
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

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Link
                    href="/#gratis-check"
                    className="btn-primary py-3.5 px-6 sm:px-7 text-[15px] sm:text-base justify-center"
                  >
                    <span>Kostenlosen Webseiten-Check sichern</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="#kontakt"
                    className="btn-secondary py-3.5 px-6 text-[15px] sm:text-base justify-center"
                  >
                    <span>15-Min.-Erstgespräch</span>
                  </Link>
                </div>
              </div>

              {/* Right Trust & Proof Card */}
              <div className="lg:col-span-5">
                <div className="bg-white rounded-2xl border border-[#D6CFC5] p-6 sm:p-8 shadow-[0_18px_40px_-20px_rgba(28,28,28,0.12)]">
                  {/* Founder header */}
                  <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[#1C1C1C]/10">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F7C429] shrink-0 bg-[#EDE7DB]">
                      <Image
                        src="/bilder/andi-sturm.png"
                        alt="Andi Sturm – Gründer BrainStorm KI Werbeagentur"
                        fill
                        className="object-cover object-top"
                        sizes="56px"
                        priority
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

                  {/* Mini KPI Row */}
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

                  {/* Checklist */}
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

        {/* ── 2. KAUFPSYCHOLOGIE DER BRANCHE ── */}
        <section className="py-20 md:py-28 bg-[#EDE7DB] border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.marketSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.marketSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.marketSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base sm:text-[17px] leading-relaxed">
                  {data.marketSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {data.marketSection.insights.map((item, idx) => (
                <ScrollReveal key={item.title} animation="reveal-up" delay={idx * 80} className="h-full">
                  <div className="h-full bg-white rounded-2xl border border-[#1C1C1C]/10 p-7 flex flex-col justify-between shadow-xs">
                    <div>
                      <span className="font-[var(--font-inter)] text-[13px] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/65 tabular-nums block mb-3">
                        {item.eyebrow}
                      </span>
                      <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-3">
                        {item.title}
                      </h3>
                      <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal animation="reveal-up">
              <blockquote className="border-l-[3px] border-[#F7C429] pl-6 py-2 max-w-3xl">
                <p className="font-[var(--font-vollkorn)] italic text-[#1C1C1C] text-xl sm:text-2xl leading-snug">
                  {data.marketSection.quote}
                </p>
                <footer className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-widest text-[#1C1C1C]/70 mt-3">
                  — {data.marketSection.quoteAuthor}
                </footer>
              </blockquote>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 3. DIE 6 PFLICHT-BAUSTEINE ── */}
        <section className="py-20 md:py-28 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.mustHavesSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.mustHavesSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.mustHavesSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base sm:text-[17px] leading-relaxed">
                  {data.mustHavesSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.mustHavesSection.items.map((item, idx) => (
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

        {/* ── 4. SUCHANFRAGEN-MATRIX ── */}
        <section className="py-20 md:py-28 bg-white border-y border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.searchIntentSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.searchIntentSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.searchIntentSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
                  {data.searchIntentSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="reveal-up">
              <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-[#1C1C1C]/15 bg-[#1C1C1C]/12 gap-px overflow-hidden shadow-xs">
                {data.searchIntentSection.columns.map((col) => (
                  <div key={col.category} className="bg-[#F5EFE6]/60 p-7 sm:p-8 flex flex-col">
                    <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/65 mb-2 block">
                      {col.subtitle}
                    </span>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] pb-4 mb-5 border-b border-[#1C1C1C]/12">
                      {col.category}
                    </h3>
                    <ul className="space-y-3 font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85">
                      {col.queries.map((query) => (
                        <li key={query} className="flex items-start gap-2.5 leading-snug">
                          <Sparkles className="w-3.5 h-3.5 text-[#F7C429] shrink-0 mt-1" aria-hidden="true" />
                          <span>„{query}“</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 5. RECRUITING & KI-AUTOMATISIERUNG (DUNKEL) ── */}
        <section className="py-20 md:py-28 bg-[#1C1C1C] text-white">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Pitch + KPIs */}
              <ScrollReveal animation="reveal-right" className="lg:col-span-5">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-4 block">
                  {data.recruitingKiSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-white leading-tight mb-5"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
                >
                  {data.recruitingKiSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-white/75">
                    {data.recruitingKiSection.titleAccent}
                  </span>
                </h2>
                <p className="font-[var(--font-inter)] text-white/80 text-base sm:text-[17px] leading-relaxed mb-8">
                  {data.recruitingKiSection.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.recruitingKiSection.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-white/15 bg-white/5 p-5"
                    >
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

              {/* Right 2×2 Dark Hairline Matrix */}
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl border border-white/15 bg-white/15 gap-px overflow-hidden">
                  {data.recruitingKiSection.cells.map((cell) => (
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

        {/* ── 6. ECHTE KUNDENSTIMMEN & REFERENZEN ── */}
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

        {/* ── 7. FIXPREIS-SYSTEME (WIEDERVERWENDET INKL. GELBER KOMBI-BOX) ── */}
        {data.slug === 'webdesign-handel' && <SubpagePricingSpotlight variant="shop" />}
        <div className="border-t border-[#1C1C1C]/10">
          <Process />
        </div>

        {/* ── 8. ABLAUF IN 4 SCHRITTEN ── */}
        <section className="py-20 md:py-28 bg-[#EDE7DB] border-t border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                  {data.processSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.processSection.title}{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    {data.processSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
                  {data.processSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="reveal-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#1C1C1C]/15 bg-[#1C1C1C]/12 gap-px overflow-hidden shadow-xs">
                {data.processSection.steps.map((step) => (
                  <div key={step.number} className="bg-white p-7 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-[var(--font-vollkorn)] text-2xl font-bold text-[#1C1C1C] tabular-nums">
                        {step.number}
                      </span>
                      <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-wider text-[#1C1C1C] bg-[#F7C429]/30 px-2.5 py-1 rounded-full">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-2.5">
                      {step.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 9. BRANCHEN-FAQ ── */}
        <IndustryFAQ
          eyebrow={data.faqSection.eyebrow}
          title={data.faqSection.title}
          titleAccent={data.faqSection.titleAccent}
          subtitle={data.faqSection.subtitle}
          faqs={data.faqSection.faqs}
        />

        {/* ── 10. INTERNE VERNETZUNG (BLOG, BRANCHEN, REGIONEN) ── */}
        <section className="py-20 bg-white border-t border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-2">
                  Wissen &amp; Praxis-Guides
                </span>
                <h2 className="font-[var(--font-vollkorn)] text-3xl sm:text-4xl font-semibold text-[#1C1C1C]">
                  Vertiefende Ratgeber für {data.industryName}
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
              <div className="lg:col-span-5">
                <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-3">
                  Verwandte Branchen
                </span>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {relatedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={ind.href}
                      className="px-4 py-2 rounded-full bg-[#F5EFE6] border border-[#1C1C1C]/10 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/20 transition-colors"
                    >
                      {ind.name}
                    </Link>
                  ))}
                  <Link
                    href="/#branchen"
                    className="px-4 py-2 rounded-full bg-[#1C1C1C] text-white text-[15px] font-semibold hover:bg-[#F7C429] hover:text-[#1C1C1C] transition-colors"
                  >
                    Alle 12 Branchen
                  </Link>
                </div>
                <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
                  Zurück zur Übersicht unserer{' '}
                  <Link
                    href="/"
                    className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429] underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                  >
                    KI-Werbeagentur für Webseiten, SEO &amp; GEO
                  </Link>{' '}
                  oder direkt zum{' '}
                  <Link
                    href="/#gratis-check"
                    className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429] underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                  >
                    kostenlosen Webseiten-Check
                  </Link>
                  .
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-3">
                  <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
                  <span>Persönlich vor Ort &amp; österreichweit</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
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
              </div>
            </div>
          </div>
        </section>

        {/* ── 11. KONTAKT ── */}
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
