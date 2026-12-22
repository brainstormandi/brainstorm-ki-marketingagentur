import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Minus, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Process from '../components/Process';
import IndustryFAQ from '../components/IndustryFAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { FAQS, PACKAGES } from '../constants';

const BASE_URL = 'https://ki-marketingagentur.jetzt';

export const metadata: Metadata = {
  title: 'Preise & Fixpreis-Pakete | Webdesign, Social Media & KI | BrainStorm KI',
  description:
    'Transparente Fixpreise ohne Stundensatz-Risiko: Sprint-Webseite in 7 Tagen, Kombi-System (Webseite + 3 Monate Social Media) & Wachstums-System mit KI & Recruiting.',
  keywords: [
    'webdesign preise österreich',
    'webseite kosten kmu fixpreis',
    'sprint webseite preis',
    'social media betreuung kosten',
    'ki marketing paket preise',
    'werbeagentur fixpreis niederösterreich',
  ],
  openGraph: {
    title: 'Preise & Fixpreis-Pakete | BrainStorm KI Werbeagentur',
    description:
      'Transparente Fixpreise ohne Stundensatz-Dschungel. Vergleiche Sprint-Webseite, Kombi-System und Wachstums-System im Detail.',
    url: `${BASE_URL}/preise`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preise & Fixpreis-Pakete | BrainStorm KI',
    description: 'Sprint-Webseite, Kombi-System und Wachstums-System zum klaren Fixpreis.',
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  alternates: {
    canonical: `${BASE_URL}/preise`,
  },
};

const COMPARISON_ROWS: {
  label: string;
  sprint: boolean | string;
  kombi: boolean | string;
  wachstum: boolean | string;
}[] = [
  { label: 'Verkaufspsychologische Sprint-Webseite', sprint: true, kombi: true, wachstum: true },
  { label: 'Mobile-First Design & Ladezeit < 1 Sek.', sprint: true, kombi: true, wachstum: true },
  { label: '100 % DSGVO-konform & BFSG 2025 Basis', sprint: true, kombi: true, wachstum: true },
  { label: 'SEO- & GEO-Grundstruktur (Google & KI-Suche)', sprint: true, kombi: true, wachstum: true },
  { label: 'Go-Live in maximal 7 Tagen', sprint: true, kombi: true, wachstum: true },
  { label: '3 Monate Social-Media-Betreuung (FB, IG, LI)', sprint: false, kombi: true, wachstum: 'Optional erweiterbar' },
  { label: 'Content-Erstellung & regionales Reporting', sprint: false, kombi: true, wachstum: true },
  { label: 'Automatisierte Neukunden- & Recruiting-Funnels', sprint: false, kombi: false, wachstum: true },
  { label: 'KI-Workflows für Anfragen & Terminbuchung', sprint: false, kombi: false, wachstum: true },
  { label: 'Laufende Optimierung & persönliche Begleitung', sprint: 'Optional', kombi: '3 Monate inkl.', wachstum: true },
];

const WORKFLOW_STEPS = [
  {
    number: '01',
    duration: 'In 24 Stunden',
    title: 'Kostenloser Webseiten-Check',
    description: 'Wir prüfen deinen aktuellen Auftritt und zeigen dir die 3 größten Hebel für mehr Anfragen.',
  },
  {
    number: '02',
    duration: '15–20 Minuten',
    title: 'Unverbindliches Erstgespräch',
    description: 'Wir klären deine Ziele, empfehlen das wirtschaftlich stärkste Paket und nennen dir einen festen Preis.',
  },
  {
    number: '03',
    duration: 'Tag 1 bis 5',
    title: 'Umsetzung & Feinschliff',
    description: 'Wir erstellen Texte, Design, Technik, SEO/GEO und auf Wunsch Social Media oder KI-Workflows.',
  },
  {
    number: '04',
    duration: 'Tag 5 bis 7',
    title: 'Go-Live & Übergabe',
    description: 'Deine Lösung geht schnell, rechtssicher und startklar online – ohne Technik-Chaos.',
  },
];

const PRICING_FAQS = [
  { question: FAQS[0].question, answer: FAQS[0].answer },
  { question: FAQS[1].question, answer: FAQS[1].answer },
  { question: FAQS[17].question, answer: FAQS[17].answer },
  {
    question: 'Gibt es versteckte Zusatzkosten oder unerwartete Stundensätze?',
    answer:
      'Nein. Du erhältst vor dem Start ein klares, verbindliches Fixpreis-Angebot mit exakt definiertem Leistungsumfang. Zusatzwünsche werden niemals ungefragt verrechnet, sondern immer vorher sauber abgestimmt.',
  },
  {
    question: 'Kann ich später vom Sprint-Paket auf das Kombi- oder Wachstums-System aufsteigen?',
    answer:
      'Ja, jederzeit. Alle Pakete bauen sauber auf demselben technischen Fundament auf – Social Media, Recruiting-Seiten oder KI-Automatisierungen lassen sich später nahtlos ergänzen.',
  },
  {
    question: 'Wie sind die Zahlungskonditionen geregelt?',
    answer:
      'Fair, planbar und transparent. Alle Details zur Aufteilung zwischen Projektstart und Fertigstellung besprechen wir direkt im unverbindlichen Erstgespräch.',
  },
  {
    question: 'Lohnen sich geförderte Website-Projekte oder ein direkter Fixpreis?',
    answer:
      'Viele Förderprojekte sind durch Bürokratie, lange Wartezeiten und hohe Stundensätze am Ende teurer als eine schlanke Fixpreis-Umsetzung in 7 Tagen. Wir schätzen ehrlich ein, was sich für deinen Betrieb wirklich rechnet.',
  },
  {
    question: 'Sind Betreuung, Hosting und laufende Aktualisierungen auch möglich?',
    answer:
      'Ja. Wenn du dich um nichts kümmern möchtest, übernehmen wir Hosting, technische Pflege, Sicherheit und schnelle Text- oder Projektänderungen laufend im Hintergrund.',
  },
];

export default function PreisePage() {
  const offerCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'BrainStorm KI Fixpreis-Systeme',
    url: `${BASE_URL}/preise`,
    itemListElement: PACKAGES.map((pkg) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: `${pkg.title} (${pkg.subtitle})`,
        description: pkg.description,
      },
    })),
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
          className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${
            isMiddle ? 'bg-[#1C1C1C] text-[#F7C429]' : 'bg-[#F7C429]/25 text-[#1C1C1C]'
          }`}
          aria-label="Enthalten"
        >
          <Check className="w-4 h-4" strokeWidth={2.5} />
        </span>
      );
    }
    if (val === false) {
      return (
        <span className="inline-flex items-center justify-center text-[#1C1C1C]/30" aria-label="Nicht enthalten">
          <Minus className="w-4 h-4" />
        </span>
      );
    }
    return (
      <span className={`font-[var(--font-inter)] text-xs sm:text-sm font-semibold ${isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/75'}`}>
        {val}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main id="main-content">
        {/* ── HERO ── */}
        <section className="bg-[#F5EFE6] pt-24 sm:pt-28 lg:pt-32 pb-16 md:pb-20 border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-sm font-medium text-[#1C1C1C]/65">
                <li>
                  <Link href="/" className="hover:text-[#1C1C1C] transition-colors">Startseite</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">Preise &amp; Pakete</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                Transparente Fixpreise · Kein Stundensatz-Dschungel
              </span>
              <h1
                className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em] mb-6"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
              >
                Klare Pakete.{' '}
                <span className="text-underline-yellow">Faire Fixpreise.</span>
              </h1>
              <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] lg:text-[19px] leading-relaxed mb-8 max-w-[62ch]">
                Du weißt vor dem ersten Klick, was du bekommst und was es kostet – ohne versteckte Nebenkosten, ohne lange Agentur-Bindungen und mit garantiertem Go-Live in wenigen Tagen.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {['Fixpreis vor Projektstart', 'Go-Live in 5–7 Tagen', 'Handschlagqualität seit 32 Jahren'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#1C1C1C]/10 text-[#1C1C1C] font-[var(--font-inter)] font-semibold text-sm shadow-xs"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3 FIXPREIS-SYSTEME (INKL. GELBER KOMBI-BOX) ── */}
        <Process />

        {/* ── VERGLEICHSTABELLE ── */}
        <section className="py-20 md:py-24 bg-white border-y border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                Auf einen Blick
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                Alle drei Systeme im{' '}
                <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                  direkten Vergleich.
                </span>
              </h2>
            </ScrollReveal>

            <div className="overflow-x-auto rounded-2xl border border-[#1C1C1C]/15 shadow-xs">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#1C1C1C]/12">
                    <th className="py-5 px-6 font-[var(--font-inter)] text-xs font-bold uppercase tracking-wider text-[#1C1C1C]/70 bg-[#F5EFE6]/60 w-[40%]">
                      Leistungsumfang
                    </th>
                    <th className="py-5 px-4 text-center font-[var(--font-vollkorn)] text-base sm:text-lg font-bold text-[#1C1C1C] bg-[#F5EFE6]/60 w-[20%]">
                      Sprint-Webseite
                    </th>
                    <th className="py-5 px-4 text-center font-[var(--font-vollkorn)] text-base sm:text-lg font-bold text-[#1C1C1C] bg-[#F7C429] w-[20%]">
                      Kombi-System
                    </th>
                    <th className="py-5 px-4 text-center font-[var(--font-vollkorn)] text-base sm:text-lg font-bold text-[#1C1C1C] bg-[#F5EFE6]/60 w-[20%]">
                      Wachstums-System
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1C1C1C]/10 font-[var(--font-inter)]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F5EFE6]/40 transition-colors">
                      <td className="py-4 px-6 text-[15px] font-medium text-[#1C1C1C]">{row.label}</td>
                      <td className="py-4 px-4 text-center">{renderCell(row.sprint)}</td>
                      <td className="py-4 px-4 text-center bg-[#F7C429]/15">{renderCell(row.kombi, true)}</td>
                      <td className="py-4 px-4 text-center">{renderCell(row.wachstum)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75">
                Unsicher, welches Paket zu deinem Betrieb passt? Wir empfehlen dir ehrlich die rentabelste Option.
              </p>
              <Link href="/kontakt" className="btn-primary py-3 px-6 text-[15px]">
                <span>Unverbindliche Empfehlung holen</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── ABLAUF IN 4 SCHRITTEN ── */}
        <section className="py-20 md:py-24 bg-[#EDE7DB]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                So arbeiten wir zusammen
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                In 4 einfachen Schritten{' '}
                <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                  zum Ergebnis.
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#1C1C1C]/15 bg-[#1C1C1C]/12 gap-px overflow-hidden shadow-xs">
              {WORKFLOW_STEPS.map((step) => (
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
                  <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <IndustryFAQ
          eyebrow="Häufige Fragen zu Preisen & Ablauf"
          title="Ehrlich & transparent"
          titleAccent="beantwortet."
          subtitle="Alles, was du über Fixpreise, Leistungsumfang, Zahlung und Erweiterbarkeit wissen willst."
          faqs={PRICING_FAQS}
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
