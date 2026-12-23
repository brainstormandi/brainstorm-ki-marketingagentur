import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Contact from '../components/Contact';
import LeadMagnet from '../components/LeadMagnet';
import IndustryFAQ from '../components/IndustryFAQ';
import Footer from '../components/Footer';
import { FAQS } from '../constants';

const BASE_URL = 'https://ki-marketingagentur.jetzt';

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
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kontakt | BrainStorm KI Werbeagentur',
    description: 'Direkt telefonisch, per Mail oder online einen 15-Minuten-Termin buchen.',
    images: [`${BASE_URL}/bilder/logo.png`],
  },
  alternates: {
    canonical: `${BASE_URL}/kontakt`,
  },
};

const REGIONAL_LINKS = [
  { href: '/werbeagentur-amstetten', label: 'Amstetten & Mostviertel' },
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
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main id="main-content">
        {/* ── KOMPAKTES HERO ── */}
        <section className="bg-[#F5EFE6] pt-24 sm:pt-28 lg:pt-32 pb-12 md:pb-16">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/65">
                <li>
                  <Link href="/" className="hover:text-[#1C1C1C] transition-colors">Startseite</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#1C1C1C] font-semibold" aria-current="page">Kontakt</li>
              </ol>
            </nav>

            <div className="max-w-3xl">
              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                Kontakt &amp; Erstgespräch
              </span>
              <h1
                className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.08] tracking-[-0.03em] mb-5"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
              >
                Lass uns kurz sprechen –{' '}
                <span className="text-underline-yellow">auf Augenhöhe.</span>
              </h1>
              <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] leading-relaxed max-w-[60ch]">
                Kein Verkaufsdruck, kein Callcenter. Wähle direkt deinen Termin im Online-Kalender, ruf kurz durch oder nutze unseren kostenlosen Webseiten-Check.
              </p>
            </div>
          </div>
        </section>

        {/* ── DIREKTKONTAKT & KALENDER ── */}
        <Contact />

        {/* ── GRATIS WEBSEITEN-CHECK ── */}
        <LeadMagnet />

        {/* ── REGIONEN ── */}
        <section className="py-16 bg-white border-b border-[#1C1C1C]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-4">
              <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              <span>Persönlich im Mostviertel &amp; digital in ganz Österreich</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {REGIONAL_LINKS.map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="px-4 py-2.5 rounded-full bg-[#F5EFE6] border border-[#1C1C1C]/10 text-[15px] font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/20 transition-colors"
                >
                  {region.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <IndustryFAQ
          eyebrow="Häufige Fragen zum Kontakt"
          title="Bevor wir miteinander"
          titleAccent="telefonieren."
          subtitle="Alles Wichtige zu Reaktionszeit, Ablauf, Vor-Ort-Terminen und Vorbereitung."
          faqs={CONTACT_FAQS}
        />
      </main>

      <Footer />
    </div>
  );
}
