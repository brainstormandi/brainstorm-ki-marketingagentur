import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  KeyRound,
  Minus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Video,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Process from '../components/Process';
import ProjectCalculator from '../components/ProjectCalculator';
import IndustryFAQ from '../components/IndustryFAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import {
  ADDON_MAINTENANCE,
  ADDON_SEO_GEO,
  ADDON_SHOP,
  ADDON_TURBO_CHECK,
  ADDON_VIDEO,
  COMPARISON_ROWS,
  PACKAGES,
  PRICING_FAQS,
  TRANSPARENCY_POINTS,
} from '../data/pricingData';

const BASE_URL = 'https://brainstorm-werbeagentur.at';

export const metadata: Metadata = {
  title: 'Preise & Fixpreis-Pakete: Webdesign & SEO | BrainStorm KI',
  description:
    'Transparente Fixpreise netto: Sprint-Webseite 1.790 €, Kombi-System 2.890 €, Wachstumssystem 4.490 €, Onlineshop 3.490 € & SEO/GEO ab 690 €.',
  keywords: [
    'webdesign preise österreich',
    'webseite kosten kmu fixpreis',
    'sprint webseite preis',
    'social media betreuung kosten',
    'onlineshop kosten österreich',
    'seo geo optimierung preise',
    'ki video kosten österreich',
    'produktvideo imagevideo preis kmu',
    'werbeagentur fixpreis niederösterreich',
  ],
  openGraph: {
    title: 'Preise & Fixpreis-Pakete | BrainStorm KI Werbeagentur',
    description:
      'Transparente Fixpreise ohne Stundensatz-Risiko: Sprint-Webseite (1.790 €), Kombi-System (2.890 €), Wachstumssystem (4.490 €), Onlineshop, Wartung & SEO/GEO.',
    url: `${BASE_URL}/preise`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: [`${BASE_URL}/bilder/og-image.jpg`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preise & Fixpreis-Pakete | BrainStorm KI',
    description:
      'Sprint-Webseite 1.790 €, Kombi-System 2.890 €, Wachstumssystem 4.490 € – plus Onlineshop, Wartung & SEO/GEO.',
    images: [`${BASE_URL}/bilder/og-image.jpg`],
  },
  alternates: {
    canonical: `${BASE_URL}/preise`,
  },
};

const WORKFLOW_STEPS = [
  {
    number: '01',
    duration: 'In 24 Stunden',
    title: 'Kostenloser Webseiten-Check',
    description:
      'Wir prüfen deinen aktuellen Auftritt und zeigen dir die 3 größten Hebel für mehr Anfragen.',
  },
  {
    number: '02',
    duration: '15–20 Minuten',
    title: 'Unverbindliches Erstgespräch',
    description:
      'Wir klären deine Ziele, empfehlen das wirtschaftlich stärkste System und fixieren den genauen Umfang und Preis.',
  },
  {
    number: '03',
    duration: 'Tag 1 bis 5',
    title: 'Umsetzung & 2 Korrekturschleifen',
    description:
      'Du siehst einen echten Entwurf von Texten, Design, Technik und Anfrage-Setup – und wir schärfen gemeinsam nach.',
  },
  {
    number: '04',
    duration: 'Tag 5 bis 7',
    title: 'Go-Live & volle Zugänge',
    description:
      'Deine Lösung geht schnell, rechtssicher und startklar online – alle Domains, Inhalte und Zugänge gehören dir.',
  },
];

const TRANSPARENCY_ICONS = {
  shield: <ShieldCheck className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
  key: <KeyRound className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
  refresh: <RefreshCw className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
};

export default function PreisePage() {
  const offerCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'BrainStorm KI Fixpreis-Systeme & Bausteine',
    url: `${BASE_URL}/preise`,
    itemListElement: [
      ...PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        price: pkg.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: pkg.priceNumeric,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: pkg.title,
          description: pkg.description,
        },
      })),
      {
        '@type': 'Offer',
        price: ADDON_TURBO_CHECK.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: ADDON_TURBO_CHECK.priceNumeric,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: ADDON_TURBO_CHECK.title,
          description: ADDON_TURBO_CHECK.subtitle,
        },
      },
      {
        '@type': 'Offer',
        price: ADDON_SHOP.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: ADDON_SHOP.priceNumeric,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: ADDON_SHOP.title,
          description: ADDON_SHOP.subtitle,
        },
      },
      {
        '@type': 'Offer',
        price: ADDON_MAINTENANCE.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: ADDON_MAINTENANCE.priceNumeric,
          priceCurrency: 'EUR',
          unitCode: ADDON_MAINTENANCE.unitCode,
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: ADDON_MAINTENANCE.title,
          description: ADDON_MAINTENANCE.subtitle,
        },
      },
      {
        '@type': 'Offer',
        price: ADDON_SEO_GEO.fundament.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: ADDON_SEO_GEO.fundament.priceNumeric,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: `${ADDON_SEO_GEO.title} – ${ADDON_SEO_GEO.fundament.title}`,
          description: ADDON_SEO_GEO.fundament.description,
        },
      },
      {
        '@type': 'Offer',
        price: ADDON_SEO_GEO.betreuung.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: ADDON_SEO_GEO.betreuung.priceNumeric,
          priceCurrency: 'EUR',
          unitCode: ADDON_SEO_GEO.betreuung.unitCode,
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: `${ADDON_SEO_GEO.title} – ${ADDON_SEO_GEO.betreuung.title}`,
          description: ADDON_SEO_GEO.betreuung.description,
        },
      },
      ...ADDON_VIDEO.tiers.map((tier) => ({
        '@type': 'Offer',
        price: tier.priceNumeric,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: tier.priceNumeric,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: `${ADDON_VIDEO.title} – ${tier.title} (${tier.duration})`,
          description: tier.description,
        },
      })),
      {
        '@type': 'Offer',
        price: 750,
        priceCurrency: 'EUR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: 750,
          priceCurrency: 'EUR',
          valueAddedTaxIncluded: false,
        },
        itemOffered: {
          '@type': 'Service',
          name: `${ADDON_VIDEO.title} – Social-Media-Video / Reel 3er-Paket (je 10–15 Sekunden)`,
          description: 'Drei kurze, aufmerksamkeitsstarke Hochformat-Clips für Instagram, Facebook, TikTok, Shorts & Ads.',
        },
      },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Preise & Pakete', item: `${BASE_URL}/preise` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const renderCell = (val: boolean | string, isMiddle = false) => {
    if (val === true) {
      return (
        <span
          className={`inline-flex items-center justify-center w-7 h-7 rounded-lg ${
            isMiddle ? 'bg-[#11100E] text-[#F7C429]' : 'bg-[#F7C429]/25 text-[#1C1C1C]'
          }`}
          aria-label="Enthalten"
        >
          <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
        </span>
      );
    }
    if (val === false) {
      return (
        <span
          className="inline-flex items-center justify-center text-[#1C1C1C]/30"
          aria-label="Nicht enthalten"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </span>
      );
    }
    return (
      <span
        className={`font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold leading-snug inline-block ${
          isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/80'
        }`}
      >
        {val}
      </span>
    );
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogSchema) }}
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
        {/* ── HERO (AGENCY DARK) ── */}
        <section className="relative min-h-[calc(86svh-88px)] flex items-center bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_38%,rgba(247,196,41,0.18),transparent_50%),radial-gradient(circle_at_16%_86%,rgba(181,132,18,0.11),transparent_42%)]"
          />
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-geist)] text-[14px] font-medium text-[#F5EFE6]/68">
                <li>
                  <Link href="/" className="hover:text-[#F7C429] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">
                  Preise &amp; Pakete
                </li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                />
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
                  Transparente Fixpreise · Kein Stundensatz-Risiko
                </span>
              </div>
              <h1
                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-6"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
              >
                Klare Pakete.{' '}
                <span className="text-[#F7C429]">Faire Fixpreise.</span>
              </h1>
              <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] md:text-[18px] leading-relaxed mb-8 max-w-[62ch]">
                Du weißt vor dem ersten Klick, was du bekommst und was es kostet – ohne versteckte Nebenkosten, ohne Knebelverträge und mit klaren Grenzen für beide Seiten.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {[
                  'Fixpreis vor Projektstart',
                  '50 % Start · 50 % erst bei Freigabe',
                  '2 Korrekturschleifen inklusive',
                  'Keine Knebelverträge · Volle Zugänge',
                  'Go-Live in ca. 5–7 Tagen',
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#161513]/82 text-[#F5EFE6] font-[var(--font-geist)] font-semibold text-[14px] sm:text-[15px] backdrop-blur-sm"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
              <p className="mt-5 font-[var(--font-geist)] text-sm sm:text-[15px] text-[#F5EFE6]/68">
                Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#kalkulator"
                  className="inline-flex items-center justify-center gap-2 bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold py-3 px-6 text-[15px] rounded-2xl transition-colors no-underline shadow-[0_14px_34px_-12px_rgba(247,196,41,0.55)]"
                >
                  <span>Projekt-Kalkulator öffnen</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="#bausteine"
                  className="inline-flex items-center justify-center bg-[#161513]/86 border border-transparent hover:border-[#F7C429] text-[#F5EFE6] font-[var(--font-geist)] font-semibold py-3 px-5 text-[15px] rounded-2xl transition-colors no-underline"
                >
                  <span>Alle Bausteine ansehen</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3 FIXPREIS-SYSTEME (VOLLSTÄNDIGE DETAILS) ── */}
        <Process
          variant="detailed"
          hideFooterLink
          eyebrow="Die 3 Kernsysteme"
          title="Drei klare Angebote –"
          titleAccent="transparent kalkuliert."
          subtitle="Wähle das System, das am besten zu deinen Kunden und deinen Wachstumszielen passt. Alle Leistungen sind sauber im Fixpreis enthalten."
        />

        {/* ── VERGLEICHSTABELLE ── */}
        <section id="vergleich" className="scroll-mt-20 py-20 md:py-24 bg-white border-y border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                Auf einen Blick
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                Alle drei Systeme im{' '}
                <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/62">
                  direkten Vergleich.
                </span>
              </h2>
            </ScrollReveal>

            {/* Mobile Comparison View (zero horizontal scroll) */}
            <div className="md:hidden">
              <div className="grid grid-cols-3 gap-2 mb-4">
                {PACKAGES.map((pkg) => {
                  const isMiddle = Boolean(pkg.highlight);
                  const shortLabel =
                    pkg.id === 'sprint'
                      ? 'Sprint'
                      : pkg.id === 'kombi'
                      ? 'Kombi'
                      : 'Wachstum';
                  return (
                    <div
                      key={pkg.id}
                      className={`rounded-xl border p-2.5 text-center ${
                        isMiddle
                          ? 'bg-[#F7C429] border-[#F7C429] text-[#1C1C1C]'
                          : 'bg-[#F5EFE6]/75 border-[#1C1C1C]/12 text-[#1C1C1C]'
                      }`}
                    >
                      <span className="font-[var(--font-vollkorn)] text-[15px] font-bold block leading-tight">
                        {shortLabel}
                      </span>
                      <span
                        className={`font-[var(--font-inter)] text-xs font-bold tabular-nums mt-0.5 block ${
                          isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/70'
                        }`}
                      >
                        {pkg.price}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3">
                {COMPARISON_ROWS.map((row) => {
                  const tiers = [
                    { key: 'sprint', label: 'Sprint', price: PACKAGES[0].price, val: row.sprint, isMiddle: false },
                    { key: 'kombi', label: 'Kombi', price: PACKAGES[1].price, val: row.kombi, isMiddle: true },
                    { key: 'wachstum', label: 'Wachstum', price: PACKAGES[2].price, val: row.wachstum, isMiddle: false },
                  ];
                  return (
                    <div
                      key={row.label}
                      className="rounded-2xl bg-[#F5EFE6]/45 overflow-hidden"
                    >
                      <div className="bg-[#F5EFE6]/75 px-4 py-3 border-b border-[#1C1C1C]/10 font-[var(--font-inter)] text-[14.5px] font-bold text-[#1C1C1C] leading-snug">
                        {row.label}
                      </div>
                      <div className="divide-y divide-[#1C1C1C]/8">
                        {tiers.map((tier) => (
                          <div
                            key={tier.key}
                            className={`px-4 py-3 flex items-center justify-between gap-4 ${
                              tier.isMiddle ? 'bg-[#F7C429]/15' : 'bg-white'
                            }`}
                          >
                            <div className="shrink-0">
                              <span className="font-[var(--font-inter)] text-[14px] font-bold text-[#1C1C1C] block leading-tight">
                                {tier.label}
                              </span>
                              <span className="font-[var(--font-inter)] text-[11.5px] font-medium text-[#1C1C1C]/60 tabular-nums block mt-0.5">
                                {tier.price} netto
                              </span>
                            </div>
                            <div className="text-right min-w-0">
                              {renderCell(tier.val, tier.isMiddle)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden md:block overflow-x-auto rounded-2xl bg-white shadow-[0_12px_32px_-20px_rgba(17,16,14,0.14)]">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#1C1C1C]/15">
                    <th className="py-5 px-6 font-[var(--font-inter)] text-[13px] font-bold uppercase tracking-wider text-[#1C1C1C]/70 bg-[#F5EFE6]/70 w-[34%]">
                      Leistungsumfang
                    </th>
                    {PACKAGES.map((pkg) => {
                      const isMiddle = Boolean(pkg.highlight);
                      return (
                        <th
                          key={pkg.id}
                          className={`py-5 px-4 text-center w-[22%] ${
                            isMiddle ? 'bg-[#F7C429]' : 'bg-[#F5EFE6]/70'
                          }`}
                        >
                          <span className="font-[var(--font-vollkorn)] text-lg sm:text-xl font-bold text-[#1C1C1C] block leading-tight">
                            {pkg.title}
                          </span>
                          <span
                            className={`font-[var(--font-inter)] text-sm sm:text-[15px] font-bold tabular-nums mt-1 block ${
                              isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/70'
                            }`}
                          >
                            {pkg.price} netto
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1C1C]/10 font-[var(--font-inter)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F5EFE6]/40 transition-colors">
                      <td className="py-4 px-6 text-[15px] sm:text-base font-medium text-[#1C1C1C]">
                        {row.label}
                      </td>
                      <td className="py-4 px-4 text-center">{renderCell(row.sprint)}</td>
                      <td className="py-4 px-4 text-center bg-[#F7C429]/15">
                        {renderCell(row.kombi, true)}
                      </td>
                      <td className="py-4 px-4 text-center">{renderCell(row.wachstum)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-[var(--font-inter)] text-base text-[#1C1C1C]/75">
                Unsicher, welches System zu deinem Betrieb passt? Wir empfehlen dir ehrlich die rentabelste Option.
              </p>
              <Link href="/kontakt" className="btn-primary py-3 px-6 text-[15px]">
                <span>Unverbindliche Empfehlung holen</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── 3. EIGENE BAUSTEINE & ADD-ONS ── */}
        <section id="bausteine" className="scroll-mt-20 py-20 md:py-24 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
              <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                  Modular erweiterbar
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
                >
                  Eigene Bausteine &amp;{' '}
                  <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/62">
                    Add-ons.
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="reveal-left" delay={80} className="lg:col-span-5">
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base leading-relaxed">
                  Starte genau mit dem, was du heute brauchst – und ergänze Online-Verkauf, laufenden Betrieb oder tiefgehende SEO-/KI-Optimierung jederzeit zum klaren Preis.
                </p>
              </ScrollReveal>
            </div>

            {/* Prominent Foot-in-the-Door Einstiegs-Angebot Card */}
            <ScrollReveal animation="reveal-up">
              <div className="mb-8 rounded-2xl bg-white border-2 border-[#F7C429] p-7 sm:p-10 shadow-[0_18px_40px_-20px_rgba(247,196,41,0.35)]">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                  <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#11100E] text-[#F7C429] text-xs font-bold uppercase tracking-wider mb-4">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      {ADDON_TURBO_CHECK.badge}
                    </span>
                    <h3
                      className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-tight mb-2"
                      style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)' }}
                    >
                      {ADDON_TURBO_CHECK.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed mb-5">
                      {ADDON_TURBO_CHECK.subtitle}
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 mb-5">
                      {ADDON_TURBO_CHECK.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[14.5px] sm:text-[15px] text-[#1C1C1C]/88 leading-snug"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    {ADDON_TURBO_CHECK.optionalNote && (
                      <div className="inline-flex items-start gap-2 rounded-xl bg-[#F7C429]/18 px-4 py-2.5 font-[var(--font-inter)] text-sm text-[#1C1C1C] leading-snug">
                        <ShieldCheck className="w-4 h-4 text-[#1C1C1C] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong>100 % Anrechnungs-Garantie:</strong>{' '}
                          {ADDON_TURBO_CHECK.optionalNote.replace(/^100 % Anrechnungs-Garantie:\s*/, '')}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-start lg:items-end gap-4 shrink-0 lg:min-w-[260px]">
                    <div className="lg:text-right">
                      <span className="font-[var(--font-vollkorn)] text-5xl font-bold text-[#1C1C1C] tabular-nums leading-none block">
                        {ADDON_TURBO_CHECK.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#1C1C1C]/65 mt-1 block">
                        {ADDON_TURBO_CHECK.priceNote} · ca. 2–3 Tage
                      </span>
                    </div>
                    <Link
                      href="/kontakt?paket=turbo#kontakt"
                      className="w-full lg:w-auto py-3.5 px-6 rounded-xl bg-[#F7C429] text-[#11100E] border-2 border-[#F7C429] hover:bg-[#11100E] hover:text-[#F7C429] hover:border-[#11100E] font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <span>{ADDON_TURBO_CHECK.ctaText}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Top 2 Cards: Onlineshop Kompakt & Wartung & Hosting */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 xl:gap-8 mb-8">
              {/* Onlineshop Kompakt */}
              <ScrollReveal animation="reveal-up" className="h-full">
                <div className="h-full bg-white rounded-2xl border border-transparent p-7 sm:p-9 flex flex-col justify-between hover:border-[#F7C429] transition-colors shadow-xs">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#1C1C1C] flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-[#1C1C1C]/8 text-[#1C1C1C]/80 text-xs font-bold uppercase tracking-wider">
                        {ADDON_SHOP.badge}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-vollkorn)] text-2xl sm:text-[28px] font-bold text-[#1C1C1C] leading-snug mb-2">
                      {ADDON_SHOP.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-base text-[#1C1C1C]/75 leading-relaxed mb-5">
                      {ADDON_SHOP.subtitle}
                    </p>

                    <div className="pb-5 mb-5 border-b border-[#1C1C1C]/10 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#1C1C1C] tabular-nums leading-none">
                        {ADDON_SHOP.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-[#1C1C1C]/65">
                        {ADDON_SHOP.priceNote}
                      </span>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {ADDON_SHOP.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {ADDON_SHOP.optionalNote && (
                      <div className="rounded-xl bg-[#F5EFE6] px-4 py-3 mb-7 font-[var(--font-inter)] text-sm sm:text-[15px] text-[#1C1C1C]/80 leading-relaxed">
                        <strong className="text-[#1C1C1C] font-bold">
                          {ADDON_SHOP.optionalNote.split(':')[0]}:
                        </strong>
                        {ADDON_SHOP.optionalNote.split(':').slice(1).join(':')}
                      </div>
                    )}
                  </div>

                  <Link
                    href="/kontakt?paket=onlineshop#kontakt"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{ADDON_SHOP.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>

              {/* Wartung & Hosting */}
              <ScrollReveal animation="reveal-up" delay={100} className="h-full">
                <div className="h-full bg-white rounded-2xl border border-transparent p-7 sm:p-9 flex flex-col justify-between hover:border-[#F7C429] transition-colors shadow-xs">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#1C1C1C] flex items-center justify-center shrink-0">
                        <Server className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-[#1C1C1C]/8 text-[#1C1C1C]/80 text-xs font-bold uppercase tracking-wider">
                        {ADDON_MAINTENANCE.badge}
                      </span>
                    </div>

                    <h3 className="font-[var(--font-vollkorn)] text-2xl sm:text-[28px] font-bold text-[#1C1C1C] leading-snug mb-2">
                      {ADDON_MAINTENANCE.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-base text-[#1C1C1C]/75 leading-relaxed mb-5">
                      {ADDON_MAINTENANCE.subtitle}
                    </p>

                    <div className="pb-5 mb-5 border-b border-[#1C1C1C]/10 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#1C1C1C] tabular-nums leading-none">
                        {ADDON_MAINTENANCE.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-[#1C1C1C]/65">
                        {ADDON_MAINTENANCE.priceNote}
                      </span>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {ADDON_MAINTENANCE.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/kontakt?paket=wartung#kontakt"
                    className="w-full py-3.5 px-4 rounded-xl bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{ADDON_MAINTENANCE.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Full-width Dark Feature Block: SEO & KI-Optimierung (GEO) */}
            <ScrollReveal animation="reveal-up">
              <div className="rounded-2xl bg-[#11100E] text-[#F5EFE6] p-7 sm:p-10 xl:p-12 relative overflow-hidden">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
                  <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#F7C429] text-[#11100E] text-xs font-bold uppercase tracking-wider mb-4">
                      <Search className="w-3.5 h-3.5" aria-hidden="true" />
                      {ADDON_SEO_GEO.badge}
                    </span>
                    <h3
                      className="font-[var(--font-vollkorn)] font-bold text-white leading-tight mb-3"
                      style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
                    >
                      {ADDON_SEO_GEO.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-white/80 text-base leading-relaxed">
                      {ADDON_SEO_GEO.subtitle}
                    </p>
                  </div>

                  <Link
                    href="/seo-geo-ki-suche"
                    className="inline-flex items-center gap-2 text-sm font-[var(--font-inter)] font-bold text-[#F7C429] hover:text-white underline underline-offset-4 transition-colors shrink-0"
                  >
                    <span>Mehr zu SEO &amp; GEO erfahren</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Einmaliges Fundament */}
                  <div className="rounded-2xl border border-transparent hover:border-[#F7C429]/75 bg-[#1B1916] p-6 sm:p-7 flex flex-col transition-colors">
                    <h4 className="font-[var(--font-vollkorn)] text-xl sm:text-2xl font-bold text-white mb-2">
                      {ADDON_SEO_GEO.fundament.title}
                    </h4>
                    <div className="flex flex-wrap items-baseline gap-2 pb-2 mb-3">
                      <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#F7C429] tabular-nums leading-none">
                        {ADDON_SEO_GEO.fundament.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-white/75">
                        {ADDON_SEO_GEO.fundament.priceNote}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {ADDON_SEO_GEO.fundament.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-white/90 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Laufende Betreuung */}
                  <div className="rounded-2xl border border-transparent hover:border-[#F7C429]/75 bg-[#161513] p-6 sm:p-7 flex flex-col transition-colors">
                    <h4 className="font-[var(--font-vollkorn)] text-xl sm:text-2xl font-bold text-white mb-2">
                      {ADDON_SEO_GEO.betreuung.title}
                    </h4>
                    <div className="flex flex-wrap items-baseline gap-2 pb-2 mb-3">
                      <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-white tabular-nums leading-none">
                        {ADDON_SEO_GEO.betreuung.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-white/75">
                        {ADDON_SEO_GEO.betreuung.priceNote}
                      </span>
                    </div>
                    <ul className="space-y-2.5">
                      {ADDON_SEO_GEO.betreuung.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-white/90 leading-relaxed"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="font-[var(--font-inter)] text-sm sm:text-[15px] text-white/75">
                    Alle Preise sind netto zzgl. 20 % USt. und auch unabhängig von einem Website-Neubau buchbar.
                  </p>
                  <Link href="/kontakt?paket=seo-geo#kontakt" className="btn-primary py-3 px-6 text-[15px] justify-center shrink-0">
                    <span>{ADDON_SEO_GEO.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Full-width White Feature Block: KI-Videoproduktion & Storytelling */}
            <ScrollReveal animation="reveal-up">
              <div className="mt-8 rounded-2xl bg-white text-[#1C1C1C] p-7 sm:p-10 xl:p-12 shadow-xs">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
                  <div className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#11100E] text-[#F7C429] text-xs font-bold uppercase tracking-wider mb-4">
                      <Video className="w-3.5 h-3.5" aria-hidden="true" />
                      {ADDON_VIDEO.badge}
                    </span>
                    <h3
                      className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-tight mb-3"
                      style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
                    >
                      {ADDON_VIDEO.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed">
                      {ADDON_VIDEO.subtitle}
                    </p>
                  </div>

                  <Link
                    href="/ki-videoproduktion"
                    className="inline-flex items-center gap-2 text-sm font-[var(--font-inter)] font-bold text-[#1C1C1C] hover:text-[#1C1C1C]/75 underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors shrink-0"
                  >
                    <span>Mehr zu KI-Videoproduktion erfahren</span>
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#F7C429]" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {ADDON_VIDEO.tiers.map((tier) => (
                    <div
                      key={tier.id}
                      className={`rounded-2xl p-6 sm:p-7 flex flex-col ${
                        tier.highlight
                          ? 'bg-[#F7C429]/18'
                          : 'bg-[#F5EFE6]/70'
                      }`}
                    >
                      <span
                        className={`inline-block self-start px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider mb-4 ${
                          tier.highlight
                            ? 'bg-[#F7C429] text-[#1C1C1C]'
                            : 'bg-white text-[#1C1C1C]/80'
                        }`}
                      >
                        {tier.duration}
                      </span>
                      <h4 className="font-[var(--font-vollkorn)] text-xl sm:text-2xl font-bold text-[#1C1C1C] mb-2">
                        {tier.title}
                      </h4>
                      <div className="flex flex-wrap items-baseline gap-2 pb-4 mb-4 border-b border-[#1C1C1C]/10">
                        <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#1C1C1C] tabular-nums leading-none">
                          {tier.price}
                        </span>
                        <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-[#1C1C1C]/65">
                          {tier.priceNote}
                        </span>
                      </div>
                      {tier.bundleNote && (
                        <p className="inline-block self-start px-3 py-1.5 rounded-lg bg-[#F7C429]/25 font-[var(--font-inter)] text-sm font-semibold text-[#1C1C1C] mb-4">
                          Optional: {tier.bundleNote.replace(/^Optional als /, '')}
                        </p>
                      )}
                      <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/80 leading-relaxed mb-4">
                        {tier.description}
                      </p>
                      <ul className="space-y-2.5 mt-auto">
                        {tier.points.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed"
                          >
                            <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#1C1C1C]/10">
                  <p className="font-[var(--font-inter)] text-sm sm:text-[15px] text-[#1C1C1C]/75 max-w-2xl">
                    {ADDON_VIDEO.transparencyNote}
                  </p>
                  <Link
                    href="/kontakt?paket=video#kontakt"
                    className="w-full sm:w-auto py-3 px-6 rounded-xl bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors shrink-0"
                  >
                    <span>{ADDON_VIDEO.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── INTERAKTIVER PROJEKT-KALKULATOR ── */}
        <ProjectCalculator compactHeader />

        {/* ── 4. TRANSPARENZ-BLOCK ── */}
        <section className="py-20 md:py-24 bg-[#F5EFE6] border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                Handschlagqualität
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                Was immer{' '}
                <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/62">
                  fair geregelt ist.
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TRANSPARENCY_POINTS.map((point, idx) => (
                <ScrollReveal key={point.title} animation="reveal-up" delay={idx * 80} className="h-full">
                  <div className="h-full bg-white rounded-2xl p-7 sm:p-8 flex flex-col shadow-xs">
                    <div className="w-12 h-12 rounded-xl bg-[#1C1C1C] flex items-center justify-center mb-5 shrink-0">
                      {TRANSPARENCY_ICONS[point.icon]}
                    </div>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-3">
                      {point.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-base text-[#1C1C1C]/80 leading-relaxed">
                      {point.text}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABLAUF IN 4 SCHRITTEN ── */}
        <section className="py-20 md:py-24 bg-white border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                So arbeiten wir zusammen
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                In 4 einfachen Schritten{' '}
                <span className="font-[var(--font-geist)] font-normal text-[#1C1C1C]/62">
                  zum Ergebnis.
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.number} className="rounded-2xl bg-[#F5EFE6]/75 p-7 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-[var(--font-vollkorn)] text-2xl font-bold text-[#1C1C1C] tabular-nums">
                      {step.number}
                    </span>
                    <span className="font-[var(--font-inter)] text-[13px] font-bold uppercase tracking-wider text-[#1C1C1C] bg-[#F7C429]/30 px-2.5 py-1 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-2.5">
                    {step.title}
                  </h3>
                  <p className="font-[var(--font-inter)] text-base text-[#1C1C1C]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. FAQ ── */}
        <IndustryFAQ
          eyebrow="Häufige Fragen zu Preisen & Ablauf"
          title="Ehrlich & transparent"
          titleAccent="beantwortet."
          subtitle="Alles, was du über Fixpreise, Leistungsumfang, SEO-/GEO-Bausteine, Netto/Brutto und Korrekturschleifen wissen willst."
          faqs={PRICING_FAQS}
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
