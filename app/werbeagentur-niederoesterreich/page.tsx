import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Star, Quote, ExternalLink, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import RegionalHero from '../components/RegionalHero';
import RegionalExpertiseSection from '../components/RegionalExpertiseSection';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import RegionalPricingStrip from '../components/RegionalPricingStrip';
import RegionalFactsGrid from '../components/RegionalFactsGrid';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { AIAssistant, Contact } from './DynamicComponents';
import NoeFAQ from './NoeFAQ';
import { NOE_FAQS } from './noeData';
import { GOOGLE_REVIEW_LINK } from '../constants';

const PAGE_URL = 'https://brainstorm-werbeagentur.at/werbeagentur-niederoesterreich';

export const metadata: Metadata = {
  title: 'Werbeagentur Niederösterreich | Webdesign, SEO & GEO',
  description:
    'Deine Werbeagentur in Niederösterreich aus Seitenstetten: Webdesign, SEO, KI-Suche (GEO) & Recruiting für KMUs im Mostviertel, NÖ Mitte & Industrieviertel.',
  keywords: [
    'werbeagentur niederösterreich',
    'webdesign niederösterreich',
    'seo agentur niederösterreich',
    'online marketing agentur niederösterreich',
    'ki agentur niederösterreich',
    'brainstorm ki werbeagentur',
  ],
  openGraph: {
    title: 'Werbeagentur Niederösterreich | Webdesign, SEO & GEO',
    description:
      'Verkaufsstarke Webseiten, SEO, GEO & Social Recruiting für Betriebe in ganz Niederösterreich – direkt aus Seitenstetten im Mostviertel.',
    url: PAGE_URL,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Werbeagentur Niederösterreich | Webdesign, SEO & GEO',
    description:
      'Webdesign, SEO, KI-Suche (GEO) & Recruiting für KMUs in ganz Niederösterreich. Fixpreis & live in 5–7 Tagen.',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
  other: {
    'geo.region': 'AT-3',
    'geo.placename': 'Seitenstetten, Niederösterreich',
    'geo.position': '48.0353;14.6534',
    ICBM: '48.0353, 14.6534',
  },
};

export default function WerbeagenturNiederoesterreich() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'Werbeagentur Niederösterreich',
    serviceType: 'Webdesign, Landingpages, SEO, GEO, Social Recruiting & KI-Automatisierung',
    url: PAGE_URL,
    provider: {
      '@id': 'https://brainstorm-werbeagentur.at/#organization',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Niederösterreich',
        sameAs: 'https://www.wikidata.org/wiki/Q42497',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Mostviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q266193',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Industrieviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q266190',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Waldviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q266188',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Weinviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q266186',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Leistungen für Betriebe in Niederösterreich',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Webdesign & Landingpages Niederösterreich',
            description: 'Schlüsselfertige Next.js-Webseiten in 5–7 Tagen, barrierefrei nach BaFG/BFSG & DSGVO-konform.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO & KI-Suche (GEO) Niederösterreich',
            description: 'Lokale Sichtbarkeit bei Google, Google Maps und KI-Assistenten für Betriebe in allen vier Vierteln.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Social Recruiting & KI-Workflows NÖ',
            description: '60-Sekunden-Smartphone-Bewerbungen und automatisierte Anfrageprozesse für niederösterreichische KMUs.',
          },
        },
      ],
    },
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: 'Werbeagentur Niederösterreich | Webdesign, SEO & GEO',
    description:
      'Deine Werbeagentur in Niederösterreich aus Seitenstetten: Webdesign, SEO, KI-Suche (GEO) & Recruiting für KMUs.',
    inLanguage: 'de-AT',
    isPartOf: {
      '@id': 'https://brainstorm-werbeagentur.at/#website',
    },
    about: {
      '@id': `${PAGE_URL}#service`,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '#geo-fakten h3', '#geo-fakten p'],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: NOE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://brainstorm-werbeagentur.at/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Werbeagentur Niederösterreich',
        item: PAGE_URL,
      },
    ],
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />

      <main>
        <RegionalHero
          breadcrumbLabel="Niederösterreich"
          eyebrow="Werbeagentur & Online Marketing · Ganz Niederösterreich"
          h1Lead="Werbeagentur Niederösterreich."
          h1Highlight="Webdesign, SEO & KI aus dem Mostviertel."
          description="Vom Mostviertel und dem Zentralraum St. Pölten über Krems und das Waldviertel bis Mödling, Baden und Wiener Neustadt: Wir bauen schnelle Webseiten mit klarer Anfragen-Wirkung für niederösterreichische KMUs."
          chips={[
            'Heimsitz in Seitenstetten (NÖ)',
            'Live in 5–7 Tagen zum Fixpreis',
            'Google SEO & KI-Suche (GEO)',
          ]}
          ctaLabel="Projekt in NÖ starten"
          regionNote="32 Jahre NÖ-Marktpraxis · Persönlich entlang der A1 oder per Video-Call"
        />

        <RegionalExpertiseSection
          eyebrow="Alle vier Viertel · Ein starker Partner"
          title="Verwurzelt in NÖ."
          titleAccent="Digital einen Schritt voraus."
          intro="Jedes Viertel in Niederösterreich hat eigene Märkte und Kundenerwartungen – vom starken Handwerk im Mostviertel bis zu Dienstleistern im Speckgürtel. Wir übersetzen genau das in Websites, die lokal ranken und Vertrauen aufbauen."
          cards={[
            {
              title: 'Mostviertel & Ybbstal',
              desc: 'Direkt daheim zwischen Amstetten, Seitenstetten, Waidhofen/Ybbs, Scheibbs und Melk – auf Wunsch persönlich in 15–30 Min.',
              iconKey: 'map',
            },
            {
              title: 'Zentralraum St. Pölten',
              desc: 'Kanzleien, Praxen, Bau- und B2B-Betriebe entlang der Westbahn-Achse von St. Pölten über Herzogenburg bis Tulln.',
              iconKey: 'building',
            },
            {
              title: 'Industrieviertel & Wiener Umland',
              desc: 'Wettbewerbsstarke Seiten für Betriebe in Mödling, Baden, Schwechat, IZ NÖ-Süd und Wiener Neustadt ohne Großstadt-Stundensätze.',
              iconKey: 'trending',
            },
            {
              title: 'Wald- & Weinviertel',
              desc: 'Schlanke Video-Call-Umsetzung für Tourismus, Winzer, Handwerk und Handel rund um Krems, Zwettl, Hollabrunn und Mistelbach.',
              iconKey: 'handshake',
            },
          ]}
        />

        <section className="relative py-20 md:py-28 bg-[#11100E]/72 text-[#F5EFE6] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_22%,rgba(247,196,41,0.11),transparent_48%),radial-gradient(circle_at_12%_86%,rgba(181,132,18,0.08),transparent_42%)]"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <ScrollReveal animation="reveal-right">
                <h2
                  className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.03em] leading-[1.08] mb-7"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.1rem)' }}
                >
                  <span className="block">Warum NÖ-Betriebe</span>
                  <span className="block text-[#F7C429]">auf BrainStorm KI setzen</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  In Niederösterreich zählt Handschlagqualität – und Ergebnisse, die man am Ende des Monats bei Anfragen und Bewerbungen spürt. Viele Betriebe suchen vergeblich zwischen überteuerten Agenturen in Wien und unzuverlässigen Freelancern. Als inhabergeführte Werbeagentur in Seitenstetten schließen wir genau diese Lücke.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Kombiniere starke regionale Hubs wie{' '}
                  <Link
                    href="/werbeagentur-amstetten"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Amstetten
                  </Link>
                  ,{' '}
                  <Link
                    href="/seo-agentur-amstetten"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    SEO Amstetten
                  </Link>{' '}
                  und{' '}
                  <Link
                    href="/werbeagentur-st-poelten"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    St. Pölten
                  </Link>{' '}
                  mit blitzschneller Next.js-Technik, klarem Local SEO und zukunftssicherer{' '}
                  <Link
                    href="/seo-geo-ki-suche"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    KI-Suche-Optimierung (GEO)
                  </Link>
                  .
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">NÖ-Standortvorteil</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Am Ziegelfeld 8, 3353 Seitenstetten – direkt an der Westachse.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Planbares Online Marketing</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Webseite, Google Maps, Social Recruiting &amp; Ads greifen ineinander.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={180}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image
                        src="/bilder/testimonial-stpoelten.jpg"
                        alt="Petra Jetzinger Kundenstimme Niederösterreich"
                        fill
                        className="object-cover object-top"
                        sizes="80px"
                      />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-[#F7C429]" />
                        ))}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">
                        Petra Jetzinger
                      </h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">
                        Verifizierte Kundenbewertung
                      </span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Kompetente Beratung und kreative Köpfe. Wer in Niederösterreich eine moderne Agentur sucht, kommt an Brainstorm nicht vorbei.“
                  </blockquote>
                </div>

                <div className="mt-6 flex justify-center w-full">
                  <a
                    href={GOOGLE_REVIEW_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full justify-center items-center gap-2 px-7 py-4 rounded-2xl border border-transparent bg-[#161513]/88 font-[var(--font-geist)] font-semibold text-[15px] text-[#F7C429] hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#11100E] transition-all group"
                  >
                    Besuche unser Google Profil
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <RegionalFactsGrid
          eyebrow="Kompakt für Niederösterreich · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur Niederösterreich: Die wichtigsten Fakten im Überblick"
          subtitle="Klare Antworten für Betriebe im Mostviertel, Zentralraum St. Pölten, Industrieviertel, Waldviertel und Weinviertel."
          items={[
            {
              badge: 'Echter NÖ-Standort',
              title: 'Wo sitzt die BrainStorm KI Werbeagentur?',
              answer: 'Unser Agentursitz ist Am Ziegelfeld 8, 3353 Seitenstetten im Mostviertel (Bezirk Amstetten, NÖ) – geführt von Gründer Andreas Sturm mit über 32 Jahren Marketing-Erfahrung.',
              highlight: 'Seitenstetten · Bezirk Amstetten (NÖ)',
            },
            {
              badge: 'Einsatzgebiet NÖ',
              title: 'Welche Bezirke in Niederösterreich betreut ihr?',
              answer: 'Alle vier Viertel: vom Mostviertel (Amstetten, Scheibbs, Melk, Waidhofen/Ybbs) über St. Pölten, Tulln und Krems bis Mödling, Baden, Schwechat, Wiener Neustadt, Hollabrunn und Mistelbach.',
              highlight: 'Persönlich & per Video-Call in ganz NÖ',
            },
            {
              badge: 'Klare Fixpreise',
              title: 'Was kostet eine Firmen-Webseite in NÖ?',
              answer: 'Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 € – jeweils netto zzgl. 20 % USt.',
              highlight: 'Fixpreise ab 1.790 € netto',
            },
            {
              badge: 'Tempo',
              title: 'Wie schnell ist unsere Webseite einsatzbereit?',
              answer: 'Von der Freigabe bis zum Go-Live vergehen in der Regel nur 5 bis 7 Tage – inklusive Textkonzept, Mobile-First-Layout, SSL und Anfrage-Setup.',
              highlight: 'Live in 5–7 Tagen',
            },
            {
              badge: 'SEO & GEO für NÖ',
              title: 'Wie ranken wir bei Google & in KI-Antworten?',
              answer: 'Wir kombinieren bezirksspezifisches Local SEO, Google-Maps-Signale und strukturierte GEO-Daten (Schema.org), damit Kunden aus Niederösterreich dich in Google und ChatGPT finden.',
              highlight: 'Google Suche, Maps & ChatGPT',
            },
            {
              badge: 'Recht & Fachkräfte',
              title: 'Sind DSGVO, BaFG & Recruiting mitgedacht?',
              answer: 'Ja. Alle Webseiten entstehen mit lokalen Schriften, Barrierefreiheits-Basis nach BFSG/BaFG 2025 und optionalen 60-Sekunden-Bewerberfunnels gegen den Fachkräftemangel.',
              highlight: 'DSGVO, BaFG & 60-Sek.-Recruiting',
            },
          ]}
        />

        <RegionalInternalLinks
          cityName="Niederösterreich"
          regionSubtitle="Praxisleitfäden zu Webdesign, SEO-Kosten, Google Maps und Recruiting für Betriebe in ganz NÖ."
          homeAnchor="KI-Werbeagentur für Österreich"
          guideSlugs={[
            'ultimativer-guide-kmu-webseiten-oesterreich',
            'wie-viel-kostet-seo-oesterreich',
            'lokale-dominanz-google-maps',
            'social-recruiting-fachkraefte-handwerk-kmu',
          ]}
          neighbors={[
            { href: '/werbeagentur-amstetten', label: 'Werbeagentur Amstetten' },
            { href: '/seo-agentur-amstetten', label: 'SEO Agentur Amstetten' },
            { href: '/werbeagentur-st-poelten', label: 'Werbeagentur St. Pölten' },
            { href: '/werbeagentur-wien', label: 'Werbeagentur Wien' },
            { href: '/werbeagentur-oberoesterreich', label: 'Werbeagentur OÖ' },
          ]}
        />

        <RegionalPricingStrip cityName="Niederösterreich" />

        <NoeFAQ />
        <Contact />
      </main>

      <Footer />
      <AIAssistant />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
    </div>
  );
}
