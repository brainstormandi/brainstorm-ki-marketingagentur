import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Handshake, Zap, Target } from 'lucide-react';
import Navbar from '../components/Navbar';
import Founder from '../components/Founder';
import TestimonialSlider from '../components/TestimonialSlider';
import RegionalLocations from '../components/RegionalLocations';
import IndustryFAQ from '../components/IndustryFAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { FAQS, GOOGLE_REVIEW_LINK } from '../constants';

const BASE_URL = 'https://ki-marketingagentur.jetzt';

export const metadata: Metadata = {
  title: 'Über uns | Andi Sturm & BrainStorm KI Werbeagentur',
  description:
    'Lerne Andi Sturm und die BrainStorm KI Werbeagentur kennen: 32 Jahre Marketing-Handwerk, über 492 erfolgreiche Kunden, 5,0 ★ Google-Bewertungen und echte Handschlagqualität aus dem Mostviertel.',
  keywords: [
    'andi sturm brainstorm',
    'brainstorm ki werbeagentur über uns',
    'werbeagentur seitenstetten',
    'werbeagentur mostviertel',
    'marketing agentur niederösterreich erfahrung',
  ],
  openGraph: {
    title: 'Über uns | Andi Sturm & BrainStorm KI Werbeagentur',
    description:
      '32 Jahre Marketing-Erfahrung kombiniert mit modernster KI – persönlich aus Seitenstetten im Mostviertel.',
    url: `${BASE_URL}/ueber-uns`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Über uns | Andi Sturm & BrainStorm KI',
    description: '32 Jahre Marketing-Handwerk, modernste KI & echte Handschlagqualität.',
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  alternates: {
    canonical: `${BASE_URL}/ueber-uns`,
  },
};

const VALUES = [
  {
    icon: <Handshake className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
    title: 'Echte Handschlagqualität',
    text: 'Ein Wort zählt. Keine anonymen Callcenter, keine wechselnden Junioren – du sprichst direkt mit dem Inhaber und bekommst ehrliche Empfehlungen.',
  },
  {
    icon: <Zap className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
    title: 'KI als Tempo-Hebel',
    text: 'Wir setzen KI genau dort ein, wo sie Routine abnimmt und Ergebnisse beschleunigt – nicht, um Kreativität oder echtes Marktverständnis zu ersetzen.',
  },
  {
    icon: <Target className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
    title: 'Ergebnis vor Selbstzweck',
    text: 'Uns interessiert nicht, ob ein Design irgendeinen Preis gewinnt, sondern ob dein Telefon klingelt, passende Kunden anfragen und gute Bewerber schreiben.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />,
    title: 'Rechtssicher & zukunftsfähig',
    text: 'DSGVO, Barrierefreiheit nach BFSG 2025, lokal gehostete Schriften und bewusster Umgang mit dem EU AI Act 2026 gehören bei uns zum Standard.',
  },
];

const STATS = [
  { value: '492+', label: 'erfolgreiche Kunden' },
  { value: '32', label: 'Jahre Marketing-Erfahrung' },
  { value: '5,0', label: 'Google Rating' },
  { value: '< 7', label: 'Tage bis zum Go-Live' },
];

const ABOUT_FAQS = [
  { question: FAQS[13].question, answer: FAQS[13].answer },
  {
    question: 'Wer ist mein direkter Ansprechpartner während eines Projekts?',
    answer:
      'Andi Sturm persönlich. Von der ersten Analyse bis zur Freigabe und laufenden Betreuung hast du einen festen Ansprechpartner, der deinen Betrieb kennt.',
  },
  {
    question: 'Wo befindet sich euer Standort – und arbeitet ihr auch österreichweit?',
    answer:
      'Unser Sitz liegt in Am Ziegelfeld 8, 3353 Seitenstetten im Mostviertel (Bezirk Amstetten). In der Region kommen wir gerne persönlich vorbei – dank eingespielter Video-Calls betreuen wir ebenso viele Betriebe in Linz, Salzburg, St. Pölten, Wien und ganz Österreich.',
  },
  {
    question: 'Mit welchen Unternehmensgrößen arbeitet ihr am liebsten?',
    answer:
      'Unser Fokus liegt klar auf kleinen und mittleren Betrieben (KMUs), Handwerk, Bau, Gesundheitsberufen, Kanzleien, Gastronomie, Hotellerie, Handel und B2B-Dienstleistern.',
  },
  {
    question: 'Warum kombiniert ihr 32 Jahre klassisches Marketing mit moderner KI?',
    answer:
      'Weil KI ohne Marktverständnis nur generische Ergebnisse liefert. Erst die Verbindung aus jahrzehntelanger Verkaufspsychologie und modernster Technologie schafft Websites, SEO/GEO und Automatisierungen, die im Alltag wirklich funktionieren.',
  },
  {
    question: 'Wie schnell bekomme ich ein unverbindliches Kennenlerngespräch?',
    answer:
      'Meist innerhalb weniger Tage. Du wählst dir deinen Wunschtermin einfach direkt online aus – oder rufst kurz durch.',
  },
];

export default function UeberUnsPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Über BrainStorm KI Werbeagentur & Andi Sturm',
    url: `${BASE_URL}/ueber-uns`,
    mainEntity: {
      '@id': `${BASE_URL}/#organization`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Über uns', item: `${BASE_URL}/ueber-uns` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main id="main-content">
        {/* ── HERO ── */}
        <section className="bg-[#F5EFE6] pt-24 sm:pt-28 lg:pt-32 pb-16 md:pb-20">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/65">
                <li>
                  <Link href="/" className="hover:text-[#1C1C1C] transition-colors">Startseite</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">Über uns</li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                Über BrainStorm KI · Seitenstetten / Mostviertel
              </span>
              <h1
                className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em] mb-6"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
              >
                32 Jahre Marketing-Handwerk.{' '}
                <span className="text-underline-yellow">Modernste KI.</span>{' '}
                Echte Handschlagqualität.
              </h1>
              <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] lg:text-[19px] leading-relaxed max-w-[64ch]">
                Seit über drei Jahrzehnten unterstützen wir österreichische Unternehmen dabei, klarer aufzutreten, besser gefunden zu werden und verlässlich Kunden sowie Mitarbeiter zu gewinnen – direkt, ehrlich und ohne Agentur-Blabla.
              </p>
            </div>
          </div>
        </section>

        {/* ── FOUNDER (GELBE SIGNATUR-SEKTION) ── */}
        <Founder />

        {/* ── GRUNDWERTE ── */}
        <section className="py-20 md:py-24 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <ScrollReveal className="mb-12 max-w-2xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                Wofür wir stehen
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                Vier Grundsätze, auf die du dich{' '}
                <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                  verlassen kannst.
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {VALUES.map((val, idx) => (
                <ScrollReveal key={val.title} animation="reveal-up" delay={idx * 70} className="h-full">
                  <div className="h-full bg-white rounded-2xl border border-[#D6CFC5] p-7 flex flex-col">
                    <div className="w-12 h-12 rounded-xl bg-[#1C1C1C] flex items-center justify-center mb-5 shrink-0">
                      {val.icon}
                    </div>
                    <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-3">
                      {val.title}
                    </h3>
                    <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75 leading-relaxed">
                      {val.text}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── KENNZAHLEN ── */}
        <section className="py-16 md:py-20 bg-[#1C1C1C] text-white">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <span
                  className="font-[var(--font-vollkorn)] font-bold text-[#F7C429] tabular-nums block leading-none mb-3"
                  style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.25rem)' }}
                >
                  {s.value}
                </span>
                <span className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/80">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── KUNDENSTIMMEN ── */}
        <section className="py-20 md:py-24 bg-[#F5EFE6]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                  Verifizierte Stimmen
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
                >
                  Was unsere Kunden{' '}
                  <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                    über uns sagen.
                  </span>
                </h2>
              </div>
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-[15px] py-2.5 px-5 shrink-0"
              >
                <span>Google Rezensionen</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
            <TestimonialSlider />
          </div>
        </section>

        {/* ── REGIONALE STANDORTE ── */}
        <RegionalLocations />

        {/* ── FAQ ── */}
        <IndustryFAQ
          eyebrow="Häufige Fragen zur Agentur"
          title="Kurz vorgestellt &"
          titleAccent="ehrlich beantwortet."
          subtitle="Wichtige Antworten zu Zusammenarbeit, Standort, Ansprechpartner und Arbeitsweise."
          faqs={ABOUT_FAQS}
        />

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
