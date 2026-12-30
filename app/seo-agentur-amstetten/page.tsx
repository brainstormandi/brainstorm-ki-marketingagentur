import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Star, Quote, ExternalLink, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import RegionalHero from '../components/RegionalHero';
import RegionalExpertiseSection from '../components/RegionalExpertiseSection';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import RegionalPricingStrip from '../components/RegionalPricingStrip';
import RegionalFactsGrid from '../components/RegionalFactsGrid';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { AIAssistant, Contact } from './DynamicComponents';
import SeoAmstettenFAQ from './SeoAmstettenFAQ';
import { SEO_AMSTETTEN_FAQS } from './seoAmstettenData';
import { GOOGLE_REVIEW_LINK } from '../constants';

const PAGE_URL = 'https://brainstorm-werbeagentur.at/seo-agentur-amstetten';

export const metadata: Metadata = {
  title: 'SEO Agentur Amstetten | Google, Maps & KI-Suche (GEO)',
  description:
    'SEO & GEO Agentur für Amstetten & Mostviertel: Top-Rankings bei Google, Google Maps & ChatGPT plus Google Ads (SEA) aus Seitenstetten. Jetzt Check sichern!',
  keywords: [
    'seo agentur amstetten',
    'seo amstetten',
    'suchmaschinenoptimierung amstetten',
    'geo agentur amstetten',
    'sea agentur amstetten',
    'google ads agentur amstetten',
    'online marketing agentur amstetten',
  ],
  openGraph: {
    title: 'SEO Agentur Amstetten | Google, Maps & KI-Suche (GEO)',
    description:
      'Lokale Suchmaschinenoptimierung (SEO), Google Maps, KI-Suche (GEO) und Google Ads (SEA) für Betriebe im Bezirk Amstetten & Mostviertel.',
    url: PAGE_URL,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Agentur Amstetten | Google, Maps & KI-Suche (GEO)',
    description:
      'Mehr Anfragen über Google, Maps, ChatGPT (GEO) & Google Ads im Raum Amstetten & Mostviertel.',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
  other: {
    'geo.region': 'AT-3',
    'geo.placename': 'Seitenstetten, Bezirk Amstetten, Mostviertel',
    'geo.position': '48.0353;14.6534',
    ICBM: '48.0353, 14.6534',
  },
};

export default function SeoAgenturAmstetten() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'SEO Agentur Amstetten – Suchmaschinenoptimierung, Maps & GEO',
    serviceType: 'Suchmaschinenoptimierung (SEO), Local SEO, GEO (KI-Suche) & Google Ads (SEA)',
    url: PAGE_URL,
    provider: {
      '@id': 'https://brainstorm-werbeagentur.at/#organization',
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Amstetten',
        postalCode: '3300',
        sameAs: 'https://www.wikidata.org/wiki/Q251016',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Bezirk Amstetten',
        sameAs: 'https://www.wikidata.org/wiki/Q132997',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Mostviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q266193',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'SEO, GEO & Online-Marketing-Leistungen in Amstetten',
      itemListElement: [
        {
          '@type': 'Offer',
          price: 690,
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'PriceSpecification',
            price: 690,
            priceCurrency: 'EUR',
            valueAddedTaxIncluded: false,
          },
          itemOffered: {
            '@type': 'Service',
            name: 'SEO-/GEO-Fundament Amstetten (einmalig)',
            description: 'Technik-Prüfung, Schema.org / JSON-LD, Google-Unternehmensprofil-Optimierung und KI-Lesbarkeit.',
          },
        },
        {
          '@type': 'Offer',
          price: 290,
          priceCurrency: 'EUR',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: 290,
            priceCurrency: 'EUR',
            unitCode: 'MON',
            valueAddedTaxIncluded: false,
          },
          itemOffered: {
            '@type': 'Service',
            name: 'Laufende SEO-/GEO-Betreuung Amstetten',
            description: 'Kontinuierlicher Ranking-Aufbau, lokale Inhalte, Google-Maps-Signale und Monitoring im Bezirk Amstetten.',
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
    name: 'SEO Agentur Amstetten | Google, Maps & KI-Suche (GEO)',
    description:
      'SEO & GEO Agentur für Amstetten & Mostviertel: Top-Rankings bei Google, Google Maps & ChatGPT plus Google Ads (SEA).',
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
    mainEntity: SEO_AMSTETTEN_FAQS.map((faq) => ({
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
        name: 'Werbeagentur Amstetten',
        item: 'https://brainstorm-werbeagentur.at/werbeagentur-amstetten',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'SEO Agentur Amstetten',
        item: PAGE_URL,
      },
    ],
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />

      <main>
        <RegionalHero
          breadcrumbLabel="SEO Agentur Amstetten"
          eyebrow="SEO, Google Maps, GEO & SEA · Bezirk Amstetten & Mostviertel"
          h1Lead="SEO Agentur Amstetten."
          h1Highlight="Platz 1 bei Google, Maps & KI-Suche."
          description="Wenn Kunden in Amstetten, Waidhofen/Ybbs, Hausmening oder Mauer nach deiner Leistung suchen, kassieren die ersten drei Treffer die Anfragen. Wir bringen deinen Betrieb mit Local SEO, Google Ads (SEA) und KI-Suche-Optimierung (GEO) planbar nach vorn."
          chips={[
            'SEO-/GEO-Fundament ab 690 €',
            'Google Maps Local Pack',
            'ChatGPT, Perplexity & AI Overviews',
          ]}
          ctaLabel="Gratis SEO-Check anfordern"
          regionNote="Direkt aus Seitenstetten · In 15 Min. bei dir im Betrieb in Amstetten"
        />

        <RegionalExpertiseSection
          eyebrow="Vier Säulen für lokale Dominanz"
          title="Gefunden werden,"
          titleAccent="wenn Kaufabsicht da ist."
          intro="Suchmaschinenoptimierung im Mostviertel funktioniert nur im Zusammenspiel: Saubere Technik, echte regionale Relevanz, starke Google-Bewertungen und klare Strukturen für KI-Antwortmaschinen."
          cards={[
            {
              title: 'Local SEO & Google Maps',
              desc: 'Optimiertes Unternehmensprofil, saubere Kategorien, NAP-Konsistenz und regionale Leistungsseiten für den Bezirk Amstetten.',
              iconKey: 'map',
            },
            {
              title: 'Technisches SEO & Speed',
              desc: 'Core Web Vitals unter 1 Sekunde, saubere H1-/Meta-Struktur, fehlerfreie Indexierung und interne Verlinkung ohne Ballast.',
              iconKey: 'zap',
            },
            {
              title: 'GEO / KI-Suche Optimierung',
              desc: 'Schema.org-Entitäten, klare Antwortblöcke und Verzeichnis-Signale für ChatGPT, Perplexity, Gemini und Google AI Overviews.',
              iconKey: 'brain',
            },
            {
              title: 'Google Ads (SEA) Synergie',
              desc: 'Gezielte Suchanzeigen für sofortige Anfragen in Amstetten & Ybbstal, während deine organischen SEO-Positionen weiter wachsen.',
              iconKey: 'trending',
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
                  <span className="block">Suchmaschinenoptimierung</span>
                  <span className="block text-[#F7C429]">mit Klartext &amp; System</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Kein undurchsichtiges Fachchinesisch, keine leeren „Platz-1-Garantien“: Wir zeigen dir schwarz auf weiß in der Google Search Console, bei welchen Begriffen in Amstetten du heute Anfragen an Mitbewerber verlierst – und schließen genau diese Lücken Schritt für Schritt.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Du brauchst zusätzlich eine neue, blitzschnelle Webseite als Basis? Dann schau dir unsere{' '}
                  <Link
                    href="/werbeagentur-amstetten"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Werbeagentur Amstetten
                  </Link>{' '}
                  sowie unser österreichweites{' '}
                  <Link
                    href="/seo-geo-ki-suche"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    SEO &amp; GEO Leistungsangebot
                  </Link>{' '}
                  an.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Search className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">SEO-/GEO-Fundament: 690 € netto</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Einmalige Technik-, Schema-, Google-Profil- &amp; KI-Optimierung.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Laufende Betreuung: 290 € / Monat</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Optional, ohne Knebelvertrag – Fokus auf messbare Anfragen.</span>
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
                        src="/bilder/testimonial-amstetten.jpg"
                        alt="Karin Metz Kundenstimme Amstetten"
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
                        Karin Metz
                      </h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">
                        Verifizierte Kundenbewertung
                      </span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner. Er weiß mit KI umzugehen, kennt stets die aktuell notwendigen Anpassungen und setzt diese verlässlich um.“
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
          eyebrow="Kompakt für Amstetten · SEO, GEO & SEA Fakten"
          title="SEO Agentur Amstetten: Transparente Leistungen & Preise"
          subtitle="Alle wichtigen Antworten für Unternehmer im Bezirk Amstetten, Ybbstal und Mostviertel."
          items={[
            {
              badge: 'Einstiegspreis',
              title: 'Was kostet das SEO-/GEO-Fundament für Amstetten?',
              answer: 'Einmalig 690 € netto (zzgl. 20 % USt.) für Technik-Audit, Schema.org / JSON-LD, Google-Unternehmensprofil-Optimierung und klare Keyword-/KI-Struktur.',
              highlight: '690 € netto einmalig',
            },
            {
              badge: 'Laufendes Wachstum',
              title: 'Gibt es eine laufende SEO-Betreuung ohne Knebelvertrag?',
              answer: 'Ja. Optional ab 290 € / Monat netto kümmern wir uns um Content-Ausbau, lokale Signale, Rankings in Google Maps und laufende Anpassung an Google- und KI-Updates.',
              highlight: 'Ab 290 € / Monat netto',
            },
            {
              badge: 'Online Marketing Mix',
              title: 'Betreut ihr auch Google Ads (SEA) in Amstetten?',
              answer: 'Ja. Für sofortige Nachfrage kombinieren wir organisches SEO mit schlanken Google-Search-Kampagnen im Umkreis Amstetten, Ybbstal und Mostviertel.',
              highlight: 'SEO + Google Ads (SEA)',
            },
            {
              badge: 'Google Maps',
              title: 'Wie kommen wir ins lokale Top-3-Paket in Amstetten?',
              answer: 'Durch die richtige Haupt- und Nebenkategorie, einheitliche NAP-Daten (Name, Adresse, Telefon), kontinuierliche echte Kundenbewertungen und passende Zielseiten.',
              highlight: 'Local-Pack-Optimierung',
            },
            {
              badge: 'KI-Suche (GEO)',
              title: 'Werden wir damit auch in ChatGPT & Perplexity genannt?',
              answer: 'GEO baut auf sauberer Entitäten-Struktur, klaren Antwortblöcken, zitierfähigen Fakten und konsistenten Einträgen auf WKO, FirmenABC, Bing Places und Co. auf.',
              highlight: 'KI-Empfehlungen aufbauen',
            },
            {
              badge: 'Vor-Ort-Check',
              title: 'Wie starten wir am besten?',
              answer: 'Mit unserem kostenlosen Webseiten- & SEO-Check: In 24 Stunden erhältst du die 3 größten Hebel für mehr Anfragen aus dem Bezirk Amstetten – 100 % unverbindlich.',
              highlight: 'Gratis-Check in 24 Stunden',
            },
          ]}
        />

        <RegionalInternalLinks
          cityName="Amstetten & Mostviertel"
          regionSubtitle="Vertiefende Ratgeber zu SEO-Kosten, Google Maps, Ladezeit und Konversions-Optimierung."
          homeAnchor="KI-Werbeagentur für Webdesign, SEO & GEO"
          guideSlugs={[
            'wie-viel-kostet-seo-oesterreich',
            'lokale-dominanz-google-maps',
            'warum-ladezeit-wichtig-ist',
            'verkaufspsychologie-conversion-rate-optimierung',
          ]}
          neighbors={[
            { href: '/werbeagentur-amstetten', label: 'Werbeagentur Amstetten' },
            { href: '/seo-geo-ki-suche', label: 'SEO & GEO Österreich' },
            { href: '/werbeagentur-niederoesterreich', label: 'Werbeagentur NÖ' },
            { href: '/werbeagentur-steyr', label: 'Werbeagentur Steyr' },
          ]}
        />

        <RegionalPricingStrip cityName="SEO & GEO Amstetten" />

        <SeoAmstettenFAQ />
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
