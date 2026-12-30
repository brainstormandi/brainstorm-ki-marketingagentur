import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import AgencyHomeLeadMagnet from '../components/agency-home/AgencyHomeLeadMagnet';
import IndustryFAQ from '../components/IndustryFAQ';
import Footer from '../components/Footer';
import { FAQS } from '../constants';

const BASE_URL = 'https://brainstorm-werbeagentur.at';

export const metadata: Metadata = {
  title: 'Kontakt & Erstgespräch | BrainStorm KI Werbeagentur',
  description:
    'Nimm jetzt unverbindlich Kontakt mit Andi Sturm auf: 15-Minuten-Erstgespräch buchen, anrufen, schreiben oder den kostenlosen Webseiten-Check sichern.',
  keywords: [
    'kontakt brainstorm werbeagentur',
    'erstgespräch webdesign österreich',
    'kostenloser webseiten check',
    'werbeagentur amstetten kontakt',
    'andi sturm kontakt',
  ],
  openGraph: {
    title: 'Kontakt & Erstgespräch | BrainStorm KI Werbeagentur',
    description: '15 Minuten, die deinem Betrieb Zeit und Kunden bringen – direkt & unverbindlich.',
    url: `${BASE_URL}/kontakt`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: [`${BASE_URL}/bilder/og-image.jpg`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kontakt | BrainStorm KI Werbeagentur',
    description: 'Direkt telefonisch, per Mail oder online einen 15-Minuten-Termin buchen.',
    images: [`${BASE_URL}/bilder/og-image.jpg`],
  },
  alternates: {
    canonical: `${BASE_URL}/kontakt`,
  },
};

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

const CONTACT_FAQS = [
  { question: FAQS[17].question, answer: FAQS[17].answer },
  {
    question: 'Wie schnell erhalte ich eine Antwort auf meine Nachricht?',
    answer:
      'In der Regel innerhalb eines Werktages – oft sogar deutlich schneller. Für akute Fragen kannst du uns natürlich auch direkt telefonisch erreichen.',
  },
  {
    question: 'Kommst du auch persönlich zu uns in den Betrieb?',
    answer:
      'Ja. Rund um Seitenstetten, Amstetten, Steyr, Linz, Perg und St. Pölten besuche ich dich sehr gerne vor Ort. Für weiter entfernte Regionen spart ein kurzer Video-Call beiden Seiten wertvolle Zeit.',
  },
  {
    question: 'Muss ich vor dem Gespräch irgendetwas vorbereiten?',
    answer:
      'Nein, absolut nicht. Wenn du schon eine bestehende Webseite hast, genügt uns die URL – alles Weitere klären wir entspannt im Gespräch.',
  },
  {
    question: 'Was kostet der Webseiten-Check oder das Erstgespräch?',
    answer:
      'Beides ist zu 100 % kostenlos und unverbindlich. Du gehst danach mit klaren Empfehlungen raus – ganz ohne Verkaufsdruck.',
  },
];

export default function KontaktPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Kontakt – BrainStorm KI Werbeagentur',
    url: `${BASE_URL}/kontakt`,
    mainEntity: {
      '@id': `${BASE_URL}/#organization`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${BASE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Kontakt', item: `${BASE_URL}/kontakt` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONTACT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main id="main-content">
        {/* ── KOMPAKTES HERO (AGENCY DARK) ── */}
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
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">Kontakt</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                />
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
                  Kontakt &amp; Erstgespräch
                </span>
              </div>
              <h1
                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
              >
                Lass uns kurz reden –{' '}
                <span className="text-[#F7C429]">persönlich &amp; unverbindlich.</span>
              </h1>
              <p className="font-[var(--font-geist)] text-[#F5EFE6]/82 text-[16px] md:text-[18px] leading-relaxed max-w-[60ch]">
                Kein Verkaufsdruck, kein Callcenter – du sprichst direkt mit{' '}
                <Link
                  href="/ueber-uns"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Andi Sturm
                </Link>{' '}
                aus Seitenstetten (Bezirk Amstetten). Ob{' '}
                <Link
                  href="/webdesign-landingpages"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  neue Firmen-Webseite
                </Link>
                ,{' '}
                <Link
                  href="/preise"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Webdesign zum Fixpreis
                </Link>
                ,{' '}
                <Link
                  href="/seo-geo-ki-suche"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Suchmaschinenoptimierung (SEO &amp; GEO für Google und KI-Suche)
                </Link>
                ,{' '}
                <Link
                  href="/social-recruiting"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Social Recruiting
                </Link>{' '}
                oder{' '}
                <Link
                  href="/ki-automatisierung"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  KI-Automatisierung
                </Link>{' '}
                für Betriebe in{' '}
                <Link
                  href="/werbeagentur-niederoesterreich"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Niederösterreich
                </Link>
                ,{' '}
                <Link
                  href="/werbeagentur-oberoesterreich"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  Oberösterreich
                </Link>{' '}
                und ganz Österreich: Wähle deinen 15-Minuten-Termin im Kalender, ruf kurz durch oder sichere dir den{' '}
                <a
                  href="#gratis-check"
                  className="text-[#F5EFE6] font-medium underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                >
                  kostenlosen Webseiten-Check
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ── DIREKTKONTAKT & KALENDER ── */}
        <Contact />

        {/* ── GRATIS WEBSEITEN-CHECK ── */}
        <AgencyHomeLeadMagnet />

        {/* ── FAQ ── */}
        <IndustryFAQ
          eyebrow="Häufige Fragen zum Kontakt"
          title="Bevor wir miteinander"
          titleAccent="telefonieren."
          subtitle="Alles Wichtige zu Reaktionszeit, Ablauf, Vor-Ort-Terminen und Vorbereitung."
          faqs={CONTACT_FAQS}
        />

        {/* ── REGIONEN (ORVANTE DARK BAND) ── */}
        <section className="relative bg-[#11100E]/72 text-[#F5EFE6] py-16 sm:py-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_20%,rgba(247,196,41,0.10),transparent_48%)]"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex items-center gap-2.5 mb-7">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
              />
              <MapPin className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
              <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F7C429]">
                Persönlich im Mostviertel &amp; digital in ganz Österreich
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {REGIONAL_LINKS.map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-transparent bg-[#161513]/84 backdrop-blur-md px-4 py-3.5 font-[var(--font-geist)] text-[14.5px] font-medium text-[#F5EFE6] hover:border-[#F7C429]/80 hover:bg-[#1B1916] hover:text-[#F7C429] transition-all duration-200"
                >
                  <span>{region.label}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#F5EFE6]/45 group-hover:text-[#F7C429] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer hideContactCta />
    </div>
  );
}
