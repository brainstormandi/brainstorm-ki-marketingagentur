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
  { href: '/werbeagentur-niederoesterreich', label: 'Niederösterreich' },
  { href: '/werbeagentur-oberoesterreich', label: 'Oberösterreich' },
  { href: '/werbeagentur-amstetten', label: 'Amstetten & Mostviertel' },
  { href: '/seo-agentur-amstetten', label: 'SEO Agentur Amstetten' },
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
  const baseUrl = 'https://brainstorm-werbeagentur.at';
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
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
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
        {/* ── 1. HERO (AGENCY DARK) ── */}
        <section className="relative min-h-[calc(86svh-88px)] flex items-center bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_38%,rgba(247,196,41,0.18),transparent_50%),radial-gradient(circle_at_16%_86%,rgba(181,132,18,0.11),transparent_42%)]"
          />
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-geist)] text-[14px] font-medium text-[#F5EFE6]/68">
                <li>
                  <Link href="/" className="hover:text-[#F7C429] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/#branchen" className="hover:text-[#F7C429] transition-colors">
                    Branchen
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">
                  {data.industryName}
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                  />
                  <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
                    {data.eyebrow}
                  </span>
                </div>

                <h1
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-6"
                  style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
                >
                  {data.h1Lead}{' '}
                  <span className="text-[#F7C429]">{data.h1Highlight}</span>
                </h1>

                <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-[62ch]">
                  {data.heroSubcopy}
                </p>

                {/* 3 USP Chips */}
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {data.heroBadges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161513]/82 text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-sm backdrop-blur-sm"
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
                    className="inline-flex items-center justify-center gap-2.5 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] sm:text-base py-3.5 px-6 sm:px-7 rounded-2xl transition-colors no-underline shadow-[0_14px_34px_-12px_rgba(247,196,41,0.55)]"
                  >
                    <span>Kostenlosen Webseiten-Check sichern</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                  <Link
                    href="#kontakt"
                    className="inline-flex items-center justify-center gap-2 bg-[#161513]/86 border border-transparent hover:border-[#F7C429] text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[15px] sm:text-base py-3.5 px-6 rounded-2xl transition-colors no-underline"
                  >
                    <span>15-Min.-Erstgespräch</span>
                  </Link>
                </div>
              </div>

              {/* Right Trust & Proof Card */}
              <div className="lg:col-span-5">
                <div className="bg-[#151310]/86 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.72)]">
                  {/* Founder header */}
                  <div className="flex items-center gap-4 pb-5 mb-5">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F7C429] shrink-0 bg-[#1B1916]">
                      <Image
                        src="/bilder/andi-sturm.webp"
                        alt="Andi Sturm – Gründer BrainStorm KI Werbeagentur"
                        fill
                        className="object-cover object-top"
                        sizes="56px"
                      />
                    </div>
                    <div>
                      <p className="font-[var(--font-geist)] font-bold text-lg text-[#F5EFE6] leading-tight">
                        Andi Sturm
                      </p>
                      <p className="font-[var(--font-geist)] text-sm font-medium text-[#F5EFE6]/70 mt-0.5">
                        BrainStorm KI · Seitenstetten / Mostviertel
                      </p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <div className="flex text-[#F7C429] gap-0.5" aria-hidden="true">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429]" />
                          ))}
                        </div>
                        <span className="font-[var(--font-geist)] text-sm font-bold text-[#F5EFE6] tabular-nums">
                          5,0 Google
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini KPI Row */}
                  <div className="grid grid-cols-3 gap-3 pb-5 mb-3 text-center">
                    <div className="bg-[#1B1916] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-geist)] font-bold text-2xl text-[#F5EFE6] tabular-nums block leading-none">
                        492+
                      </span>
                      <span className="font-[var(--font-geist)] text-sm text-[#F5EFE6]/68 mt-1 block">
                        Kunden
                      </span>
                    </div>
                    <div className="bg-[#1B1916] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-geist)] font-bold text-2xl text-[#F5EFE6] tabular-nums block leading-none">
                        32
                      </span>
                      <span className="font-[var(--font-geist)] text-sm text-[#F5EFE6]/68 mt-1 block">
                        Jahre Praxis
                      </span>
                    </div>
                    <div className="bg-[#F7C429] rounded-xl py-3 px-2">
                      <span className="font-[var(--font-geist)] font-bold text-2xl text-[#11100E] tabular-nums block leading-none">
                        &lt; 7 T.
                      </span>
                      <span className="font-[var(--font-geist)] text-sm font-semibold text-[#11100E]/82 mt-1 block">
                        Go-Live
                      </span>
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="space-y-3">
                    {data.trustChecklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-[var(--font-geist)] text-[15px] text-[#F5EFE6]/86"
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

        {/* ── 2. KAUFPSYCHOLOGIE DER BRANCHE (ORVANTE DARK CARDS) ── */}
        <section className="py-20 sm:py-24 bg-[#11100E]/68 text-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#F7C429] mb-4 block">
                  {data.marketSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.marketSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#F5EFE6]/60">
                    {data.marketSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-base sm:text-[17px] leading-relaxed">
                  {data.marketSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
              {data.marketSection.insights.map((item) => (
                <div key={item.title} className="rounded-2xl bg-[#161513]/84 backdrop-blur-md p-7 sm:p-8 flex flex-col justify-between border border-transparent hover:border-[#F7C429]/70 transition-colors">
                  <div>
                    <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.18em] text-[#F7C429] tabular-nums block mb-3">
                      {item.eyebrow}
                    </span>
                    <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#F5EFE6] leading-snug tracking-[-0.02em] mb-3">
                      {item.title}
                    </h3>
                    <p className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#F5EFE6]/76 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ScrollReveal animation="reveal-up">
              <blockquote className="border-l-2 border-[#F7C429] pl-6 py-2 max-w-3xl">
                <p className="font-[var(--font-geist)] italic text-[#F5EFE6]/92 text-xl sm:text-2xl leading-snug">
                  {data.marketSection.quote}
                </p>
                <footer className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.18em] text-[#F7C429] mt-3">
                  — {data.marketSection.quoteAuthor}
                </footer>
              </blockquote>
            </ScrollReveal>
          </div>
        </section>

        {/* ── 3. DIE 6 PFLICHT-BAUSTEINE (ORVANTE 01–06 EDITORIAL INDEX) ── */}
        <section className="py-20 sm:py-24 bg-[#F5EFE6] text-[#1C1C1C]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 mb-2.5 block">
                  {data.mustHavesSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.mustHavesSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/58">
                    {data.mustHavesSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-geist)] text-[#1C1C1C]/78 text-base sm:text-[17px] leading-relaxed">
                  {data.mustHavesSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <div className="border-b border-[#1C1C1C]/15">
              {data.mustHavesSection.items.map((item, idx) => (
                <ScrollReveal key={item.number} animation="reveal-up" delay={idx * 40}>
                  <div className="group border-t border-[#1C1C1C]/15 px-4 sm:px-6 py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-start transition-colors duration-200 hover:bg-[#11100E] hover:text-[#F5EFE6]">
                    <div className="md:col-span-1">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-transparent bg-white text-[#1C1C1C] group-hover:border-[#F7C429]/55 group-hover:bg-[#F7C429] group-hover:text-[#11100E] font-[var(--font-geist)] text-[13px] font-bold tabular-nums transition-colors shrink-0 shadow-xs">
                        {item.number}
                      </span>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-[var(--font-geist)] text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] leading-snug text-[#1C1C1C] group-hover:text-[#F5EFE6] transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <div className="md:col-span-7">
                      <p className="font-[var(--font-geist)] text-[15px] sm:text-[15.5px] leading-relaxed text-[#1C1C1C]/76 group-hover:text-[#F5EFE6]/82 transition-colors">
                        {item.description}
                      </p>
                      {item.points && item.points.length > 0 && (
                        <ul className="mt-4 pt-3.5 border-t border-[#1C1C1C]/10 group-hover:border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[14px] sm:text-[14.5px] font-[var(--font-geist)] text-[#1C1C1C]/82 group-hover:text-[#F5EFE6]/86 transition-colors">
                          {item.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[#F7C429] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. SUCHANFRAGEN-MATRIX ── */}
        <section className="py-20 sm:py-24 bg-[#EDE7DB] text-[#1C1C1C] border-y border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 mb-3 block">
                  {data.searchIntentSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.searchIntentSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/60">
                    {data.searchIntentSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-geist)] text-[#1C1C1C]/78 text-base sm:text-[17px] leading-relaxed">
                  {data.searchIntentSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="reveal-up">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {data.searchIntentSection.columns.map((col) => (
                  <div key={col.category} className="rounded-2xl bg-white p-7 sm:p-8 flex flex-col shadow-xs">
                    <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/60 mb-2 block">
                      {col.subtitle}
                    </span>
                    <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#1C1C1C] pb-4 mb-5 border-b-2 border-[#F7C429]/65 tracking-[-0.02em]">
                      {col.category}
                    </h3>
                    <ul className="list-none space-y-3 font-[var(--font-geist)] text-[15px] sm:text-base text-[#1C1C1C]/84">
                      {col.queries.map((query) => (
                        <li key={query} className="leading-snug">
                          „{query}“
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
        <section className="py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(247,196,41,0.10),transparent_44%)]"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Pitch + KPIs */}
              <ScrollReveal animation="reveal-right" className="lg:col-span-5">
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#F7C429] mb-4 block">
                  {data.recruitingKiSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em] mb-5"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
                >
                  {data.recruitingKiSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#F5EFE6]/62">
                    {data.recruitingKiSection.titleAccent}
                  </span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-base sm:text-[17px] leading-relaxed mb-8">
                  {data.recruitingKiSection.intro}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.recruitingKiSection.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl bg-[#161513]/84 backdrop-blur-md p-5"
                    >
                      <span className="font-[var(--font-geist)] font-bold text-4xl text-[#F7C429] tabular-nums block leading-none mb-2 tracking-[-0.03em]">
                        {kpi.value}
                      </span>
                      <span className="font-[var(--font-geist)] text-[15px] font-semibold text-[#F5EFE6] block leading-snug">
                        {kpi.label}
                      </span>
                      <span className="font-[var(--font-geist)] text-sm text-[#F5EFE6]/68 block mt-1.5">
                        {kpi.source}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Right 2×2 Dark Glass Cards */}
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {data.recruitingKiSection.cells.map((cell) => (
                    <div key={cell.label} className="rounded-2xl bg-[#161513]/84 backdrop-blur-md p-7 border border-transparent hover:border-[#F7C429]/70 transition-colors">
                      <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-2 block">
                        {cell.label}
                      </span>
                      <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#F5EFE6] leading-snug tracking-[-0.02em] mb-2.5">
                        {cell.title}
                      </h3>
                      <p className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#F5EFE6]/78 leading-relaxed">
                        {cell.text}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── 6. ECHTE KUNDENSTIMMEN & REFERENZEN (ORVANTE DARK BAND) ── */}
        <section className="py-20 sm:py-24 bg-[#11100E]/70 text-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#F7C429] mb-4 block">
                  {data.referencesSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.referencesSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#F5EFE6]/60">
                    {data.referencesSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex flex-col gap-5">
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-base sm:text-[17px] leading-relaxed">
                  {data.referencesSection.intro}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex -space-x-3" aria-hidden="true">
                    {CUSTOMER_FACES.map((src) => (
                      <div
                        key={src}
                        className="w-9 h-9 rounded-full border-2 border-[#161513] overflow-hidden relative shrink-0"
                      >
                        <Image src={src} alt="" fill className="object-cover object-top" sizes="36px" />
                      </div>
                    ))}
                  </div>
                  <a
                    href={GOOGLE_REVIEW_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-transparent bg-[#161513]/88 hover:border-[#F7C429] text-[#F5EFE6] hover:text-[#F7C429] font-[var(--font-geist)] font-semibold text-[15px] py-2.5 px-5 transition-colors no-underline"
                  >
                    <span>Alle Google Rezensionen</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {data.referencesSection.cards.map((card, idx) => {
                const isHighlight = Boolean(card.highlight);
                return (
                  <ScrollReveal key={card.name} animation="reveal-up" delay={idx * 80} className="h-full">
                    <div
                      className={`relative h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${
                        isHighlight
                          ? 'bg-[#F7C429] border-[#F7C429] text-[#11100E]'
                          : 'bg-[#161513]/84 border-transparent text-[#F5EFE6] hover:border-[#F7C429]/70'
                      }`}
                    >
                      <Quote
                        className={`w-10 h-10 absolute top-6 right-6 rotate-180 pointer-events-none ${
                          isHighlight ? 'text-[#11100E]/12' : 'text-[#F7C429]/35'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <span
                          className={`inline-block text-[11px] font-[var(--font-geist)] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-lg mb-5 ${
                            isHighlight
                              ? 'bg-[#11100E] text-[#F7C429]'
                              : 'bg-white/10 text-[#F7C429]'
                          }`}
                        >
                          {card.tag}
                        </span>
                        <p
                          className={`font-[var(--font-geist)] text-[15px] sm:text-base leading-relaxed mb-6 relative z-10 ${
                            isHighlight ? 'text-[#11100E]' : 'text-[#F5EFE6]/84'
                          }`}
                        >
                          „{card.quote}“
                        </p>
                      </div>
                      <div
                        className={`pt-4 flex items-center justify-between gap-3 ${
                          isHighlight ? 'border-t border-[#11100E]/15' : ''
                        }`}
                      >
                        <div>
                          <p
                            className={`font-[var(--font-geist)] font-bold text-base leading-tight ${
                              isHighlight ? 'text-[#11100E]' : 'text-[#F5EFE6]'
                            }`}
                          >
                            {card.name}
                          </p>
                          <p
                            className={`font-[var(--font-geist)] text-sm mt-0.5 ${
                              isHighlight ? 'text-[#11100E]/75' : 'text-[#F5EFE6]/65'
                            }`}
                          >
                            {card.sourceLabel}
                          </p>
                        </div>
                        <div className="flex gap-0.5 shrink-0" aria-label="5 von 5 Sternen">
                          {[...Array(5)].map((_, s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                isHighlight
                                  ? 'fill-[#11100E] text-[#11100E]'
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
        <section className="py-20 sm:py-24 bg-[#EDE7DB] text-[#1C1C1C] border-t border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 mb-3 block">
                  {data.processSection.eyebrow}
                </span>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3.25rem)' }}
                >
                  {data.processSection.title}{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/60">
                    {data.processSection.titleAccent}
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
                <p className="font-[var(--font-geist)] text-[#1C1C1C]/78 text-base sm:text-[17px] leading-relaxed">
                  {data.processSection.intro}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="reveal-up">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {data.processSection.steps.map((step) => (
                  <div key={step.number} className="rounded-2xl bg-white p-7 flex flex-col shadow-xs">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#11100E] text-[#F7C429] font-[var(--font-geist)] text-sm font-bold tabular-nums">
                        {step.number}
                      </span>
                      <span className="font-[var(--font-geist)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#11100E] bg-[#F7C429]/25 px-2.5 py-1 rounded-lg">
                        {step.duration}
                      </span>
                    </div>
                    <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#1C1C1C] leading-snug tracking-[-0.02em] mb-2.5">
                      {step.title}
                    </h3>
                    <p className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#1C1C1C]/76 leading-relaxed">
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
        <section className="py-20 bg-[#F5EFE6] text-[#1C1C1C] border-t border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 block mb-2">
                  Wissen &amp; Praxis-Guides
                </span>
                <h2 className="font-[var(--font-geist)] text-3xl sm:text-4xl font-semibold text-[#1C1C1C] tracking-[-0.025em]">
                  Vertiefende Ratgeber für {data.industryName}
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-[var(--font-geist)] font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors shrink-0"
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
                  className="group bg-white rounded-2xl p-6 border border-transparent hover:border-[#F7C429] transition-all flex flex-col justify-between shadow-xs"
                >
                  <div>
                    {guide.category && (
                      <span className="inline-block text-xs font-[var(--font-geist)] font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/60 mb-3">
                        {guide.category}
                      </span>
                    )}
                    <h3 className="font-[var(--font-geist)] font-bold text-[#1C1C1C] text-lg sm:text-xl leading-snug mb-2 line-clamp-3">
                      {guide.title}
                    </h3>
                    <p className="font-[var(--font-geist)] text-[15px] text-[#1C1C1C]/75 leading-relaxed mb-4 line-clamp-3">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-[var(--font-geist)] font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 group-hover:decoration-[#1C1C1C] transition-colors mt-auto">
                    <span>Artikel lesen</span>
                    <ArrowRight className="w-4 h-4 text-[#F7C429]" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-[#1C1C1C]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/65 block mb-3">
                  Verwandte Branchen
                </span>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {relatedIndustries.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={ind.href}
                      className="px-4 py-2 rounded-xl bg-white border border-transparent text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors shadow-xs"
                    >
                      {ind.name}
                    </Link>
                  ))}
                  <Link
                    href="/#branchen"
                    className="px-4 py-2 rounded-xl bg-[#11100E] text-[#F5EFE6] text-[15px] font-semibold hover:bg-[#F7C429] hover:text-[#11100E] transition-colors"
                  >
                    Alle 12 Branchen
                  </Link>
                </div>
                <p className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#1C1C1C]/75 leading-relaxed">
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
                <div className="flex items-center gap-2 text-xs font-[var(--font-geist)] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/65 mb-3">
                  <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
                  <span>Persönlich vor Ort &amp; österreichweit</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {REGIONAL_LINKS.map((region) => (
                    <Link
                      key={region.href}
                      href={region.href}
                      className="px-4 py-2 rounded-xl bg-white border border-transparent text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors shadow-xs"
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
