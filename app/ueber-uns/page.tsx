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
    images: [`${BASE_URL}/bilder/og-image.jpg`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Über uns | Andi Sturm & BrainStorm KI',
    description: '32 Jahre Marketing-Handwerk, modernste KI & echte Handschlagqualität.',
    images: [`${BASE_URL}/bilder/og-image.jpg`],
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
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
                  <Link href="/" className="hover:text-[#F7C429] transition-colors">Startseite</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">Über uns</li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                />
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
                  Über BrainStorm KI · Seitenstetten / Mostviertel
                </span>
              </div>
              <h1
                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-6"
                style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.8rem)' }}
              >
                32 Jahre Marketing-Handwerk.{' '}
                <span className="text-[#F7C429]">Modernste KI.</span>{' '}
                Echte Handschlagqualität.
              </h1>
              <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] md:text-[18px] leading-relaxed max-w-[64ch]">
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
              <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1C1C1C]/62 mb-3 block">
                Wofür wir stehen
              </span>
              <h2
                className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em]"
                style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
              >
                Vier Grundsätze, auf die du dich{' '}
                <span className="font-normal text-[#1C1C1C]/58">
                  verlassen kannst.
                </span>
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUES.map((val, idx) => (
                <ScrollReveal key={val.title} animation="reveal-up" delay={idx * 70} className="h-full">
                  <div className="group h-full rounded-2xl bg-white p-7 sm:p-8 flex flex-col justify-between border border-transparent hover:border-[#11100E] hover:bg-[#11100E] hover:text-[#F5EFE6] transition-all duration-300 shadow-[0_12px_32px_-20px_rgba(17,16,14,0.12)]">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-7">
                        <span className="font-[var(--font-geist)] text-xs font-bold tracking-[0.22em] text-[#B58412] group-hover:text-[#F7C429] tabular-nums transition-colors">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="w-11 h-11 rounded-xl bg-[#11100E] group-hover:bg-[#F7C429]/14 group-hover:border group-hover:border-[#F7C429]/35 flex items-center justify-center shrink-0 transition-colors">
                          {val.icon}
                        </div>
                      </div>
                      <h3 className="font-[var(--font-geist)] text-xl font-semibold text-[#1C1C1C] group-hover:text-[#F5EFE6] tracking-[-0.02em] leading-snug mb-3 transition-colors">
                        {val.title}
                      </h3>
                      <p className="font-[var(--font-geist)] text-[15px] text-[#1C1C1C]/74 group-hover:text-[#F5EFE6]/78 leading-relaxed transition-colors">
                        {val.text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── KENNZAHLEN ── */}
        <section className="py-16 md:py-20 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(247,196,41,0.09),transparent_55%)]"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl bg-[#161513]/82 backdrop-blur-md px-5 py-7">
                <span
                  className="font-[var(--font-geist)] font-bold text-[#F7C429] tabular-nums block leading-none mb-3 tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(2.25rem, 5.2vw, 4rem)' }}
                >
                  {s.value}
                </span>
                <span className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#F5EFE6]/78">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ── KUNDENSTIMMEN (ORVANTE DARK BAND) ── */}
        <section className="relative py-20 md:py-24 bg-[#11100E]/72 text-[#F5EFE6] overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(247,196,41,0.12),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(181,132,18,0.08),transparent_42%)]"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                  />
                  <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F7C429]">
                    Verifizierte Stimmen
                  </span>
                </div>
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
                  style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
                >
                  Was unsere Kunden{' '}
                  <span className="font-normal text-[#F5EFE6]/58">
                    über uns sagen.
                  </span>
                </h2>
              </div>
              <a
                href={GOOGLE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent bg-[#161513]/88 px-5 py-3 font-[var(--font-geist)] text-[15px] font-semibold text-[#F7C429] hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#11100E] transition-all shrink-0"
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
