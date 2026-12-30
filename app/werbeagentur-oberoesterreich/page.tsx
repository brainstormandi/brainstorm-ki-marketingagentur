import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Building2, Star, Quote, ExternalLink, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import RegionalHero from '../components/RegionalHero';
import RegionalExpertiseSection from '../components/RegionalExpertiseSection';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import RegionalPricingStrip from '../components/RegionalPricingStrip';
import RegionalFactsGrid from '../components/RegionalFactsGrid';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { AIAssistant, Contact } from './DynamicComponents';
import OoeFAQ from './OoeFAQ';
import { OOE_FAQS } from './ooeData';
import { GOOGLE_REVIEW_LINK } from '../constants';

const PAGE_URL = 'https://brainstorm-werbeagentur.at/werbeagentur-oberoesterreich';

export const metadata: Metadata = {
  title: 'Werbeagentur Oberösterreich | Webdesign, SEO & GEO',
  description:
    'Werbeagentur für Oberösterreich: Moderne Webseiten, SEO, KI-Suche (GEO) & Recruiting für KMUs in Linz, Steyr, Wels, Perg & OÖ-Zentralraum. Live in 5–7 Tagen.',
  keywords: [
    'werbeagentur oberösterreich',
    'webdesign oberösterreich',
    'seo agentur oberösterreich',
    'webdesign agentur oberösterreich',
    'webagentur oberösterreich',
    'ki agentur oberösterreich',
  ],
  openGraph: {
    title: 'Werbeagentur Oberösterreich | Webdesign, SEO & GEO',
    description:
      'Verkaufsstarke Webseiten, SEO, GEO & Recruiting für Betriebe in Linz, Steyr, Wels, Perg und ganz Oberösterreich.',
    url: PAGE_URL,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Werbeagentur Oberösterreich | Webdesign, SEO & GEO',
    description:
      'Webdesign, SEO, KI-Suche (GEO) & Recruiting für KMUs in ganz Oberösterreich. Live in 5–7 Tagen.',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

export default function WerbeagenturOberoesterreich() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'Werbeagentur Oberösterreich',
    serviceType: 'Webdesign, Landingpages, SEO, GEO, Social Recruiting & KI-Automatisierung',
    url: PAGE_URL,
    provider: {
      '@id': 'https://brainstorm-werbeagentur.at/#organization',
    },
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Oberösterreich',
        sameAs: 'https://www.wikidata.org/wiki/Q41967',
      },
      {
        '@type': 'City',
        name: 'Linz',
        sameAs: 'https://www.wikidata.org/wiki/Q41329',
      },
      {
        '@type': 'City',
        name: 'Steyr',
        sameAs: 'https://www.wikidata.org/wiki/Q131632',
      },
      {
        '@type': 'City',
        name: 'Wels',
        sameAs: 'https://www.wikidata.org/wiki/Q178655',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Mühlviertel',
        sameAs: 'https://www.wikidata.org/wiki/Q255447',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Leistungen für Betriebe in Oberösterreich',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Webdesign & B2B-Webseiten Oberösterreich',
            description: 'Schnelle, barrierefreie Next.js-Webseiten und Landingpages für Industrie, Handwerk & KMUs in OÖ.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO & KI-Suche (GEO) Oberösterreich',
            description: 'Regionale Suchmaschinenoptimierung für Linz, Steyr, Wels, Perg & Sichtbarkeit in KI-Assistenten.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Social Recruiting Oberösterreich',
            description: 'Mitarbeitergewinnung mit 60-Sekunden-Smartphone-Bewerbung gegen den Fachkräftemangel im OÖ-Zentralraum.',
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
    name: 'Werbeagentur Oberösterreich | Webdesign, SEO & GEO',
    description:
      'Werbeagentur für Oberösterreich: Moderne Webseiten, SEO, KI-Suche (GEO) & Recruiting für KMUs in Linz, Steyr, Wels & Perg.',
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
    mainEntity: OOE_FAQS.map((faq) => ({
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
        name: 'Werbeagentur Oberösterreich',
        item: PAGE_URL,
      },
    ],
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />

      <main>
        <RegionalHero
          breadcrumbLabel="Oberösterreich"
          eyebrow="Werbeagentur & Webdesign · Ganz Oberösterreich"
          h1Lead="Werbeagentur Oberösterreich."
          h1Highlight="Webdesign, SEO & KI für OÖ-Betriebe."
          description="Von Linz, Steyr und Wels über Perg und das Mühlviertel bis ins Innviertel und Salzkammergut: Nur 15 Minuten von der Enns entfernt liefern wir schnelle Webseiten, starkes SEO/GEO und planbare Bewerbungen."
          chips={[
            '25 Min. Steyr · 45 Min. Linz',
            'Sprint-Webseite in 5–7 Tagen',
            'B2B, Handwerk & Recruiting',
          ]}
          ctaLabel="Projekt in OÖ starten"
          regionNote="Vor-Ort im OÖ-Zentralraum oder blitzschnell per Video-Call"
        />

        <RegionalExpertiseSection
          eyebrow="Wirtschaftsraum Oberösterreich"
          title="Gemacht für den"
          titleAccent="OÖ-Mittelstand."
          intro="Oberösterreich ist Österreichs stärkster Industrie- und Produktionsstandort. Zwischen Konzernmarken, Export-Zulieferern und Familienhandwerk gewinnt online der Betrieb, der klarer, schneller und sichtbarer auftritt."
          cards={[
            {
              title: 'Zentralraum Linz–Wels–Steyr',
              desc: 'Performance-Webseiten und B2B-Positionierung entlang der Hauptachse zwischen Industriezeile, Stadtgut Steyr und Welser Heide.',
              iconKey: 'building',
            },
            {
              title: 'Mühlviertel & Donauraum',
              desc: 'Handschlagqualität für Familienbetriebe in Perg, Mauthausen, Schwertberg, Freistadt und Grein – direkt über die Donau verbunden.',
              iconKey: 'map',
            },
            {
              title: 'Salzkammergut & Innviertel',
              desc: 'Tourismus, Direktbuchungen, Handwerk und Handel – effizient via Video-Call umgesetzt ohne Anreisekosten.',
              iconKey: 'trending',
            },
            {
              title: 'Recruiting neben Großbetrieben',
              desc: 'Mit echten Team-Botschaften und 60-Sekunden-Bewerbungen holen KMUs Fachkräfte ab, die Abwechslung statt Konzern-Hierarchie suchen.',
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
                  <span className="block">Starke Sichtbarkeit</span>
                  <span className="block text-[#F7C429]">für Industrie &amp; KMU in OÖ</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Zwischen Steyr, Enns, Perg und Linz arbeiten wir seit Jahrzehnten für oberösterreichische Unternehmerinnen und Unternehmer. Statt monatelanger Konzeptrunden erhältst du eine moderne Webseite mit Ladezeiten unter 1 Sekunde, sauberer Barrierefreiheit und klaren Handlungsaufforderungen.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Entdecke unsere regionalen Schwerpunkte für{' '}
                  <Link
                    href="/werbeagentur-linz"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Linz
                  </Link>
                  ,{' '}
                  <Link
                    href="/werbeagentur-steyr"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Steyr
                  </Link>{' '}
                  und{' '}
                  <Link
                    href="/werbeagentur-perg"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Perg
                  </Link>{' '}
                  oder starte direkt mit{' '}
                  <Link
                    href="/webdesign-industrie"
                    className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors"
                  >
                    Webdesign für Industrie &amp; Produktion
                  </Link>
                  .
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Building2 className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Direkt an der Enns-Grenze</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Schnelle Anbindung an Steyr (25 Min.), Perg (35 Min.) &amp; Linz (45 Min.).</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">SEO, GEO &amp; Recruiting</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Top-Rankings bei Google und mehr Bewerbungen aus deiner Region.</span>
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
                        src="/bilder/testimonial-linz.jpg"
                        alt="Thomas Jungreuthmayer Kundenstimme Oberösterreich"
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
                        Thomas Jungreuthmayer
                      </h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">
                        Verifizierte Kundenbewertung
                      </span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Tolle, kompetente und zeitnahe Umsetzung unserer neuen Homepage mit der wir sehr zufrieden sind. Hat uns sehr professionell bei der Weiterentwicklung unserer Etiketten unterstützt. Waren mit der kundenorientierten Zusammenarbeit sehr zufrieden.“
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
          eyebrow="Kompakt für Oberösterreich · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur Oberösterreich: Fakten für Industrie, Handwerk & KMU"
          subtitle="Kompakte Antworten für Betriebe zwischen Linz, Wels, Steyr, Perg, Mühlviertel, Innviertel und Salzkammergut."
          items={[
            {
              badge: 'Nähe zu OÖ',
              title: 'Wie weit ist euer Standort von Oberösterreich entfernt?',
              answer: 'Nur rund 15 Minuten bis zur OÖ-Grenze: Steyr ist ca. 25 Min., Perg ca. 35 Min. und Linz via A1 rund 45 Min. entfernt – ideal für persönliche Kickoffs und schlanke Video-Calls.',
              highlight: '15 Min. zur OÖ-Grenze',
            },
            {
              badge: 'Schwerpunkt-Branchen',
              title: 'Welche OÖ-Unternehmen begleitet ihr besonders oft?',
              answer: 'Produktionsbetriebe, Zulieferer, Bau- und Handwerksfirmen, Handel, Gastronomie/Hotellerie sowie Dienstleister, Praxen und Kanzleien in ganz Oberösterreich.',
              highlight: 'B2B, Handwerk, Handel & Praxen',
            },
            {
              badge: 'Transparente Fixpreise',
              title: 'Was kostet eine professionelle Webseite in OÖ?',
              answer: 'Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 € – jeweils netto zzgl. 20 % USt.',
              highlight: 'Fixpreise ab 1.790 € netto',
            },
            {
              badge: 'Tempo & Technik',
              title: 'Wie schnell geht unser OÖ-Projekt online?',
              answer: 'In der Regel in 5 bis 7 Tagen schlüsselfertig live – auf Basis schneller Next.js-Architektur mit Ladezeiten unter 1 Sekunde und lokaler Schriftart.',
              highlight: 'Schlüsselfertig in 5–7 Tagen',
            },
            {
              badge: 'SEO & KI-Suche (GEO)',
              title: 'Wie werden wir in OÖ bei Google & ChatGPT gefunden?',
              answer: 'Durch präzises Local SEO für deinen Bezirk, Google-Maps-Signale und strukturierte GEO-Daten für ChatGPT, Perplexity und Gemini – inklusive transparentem Fundament ab 690 € netto.',
              highlight: 'Google, Maps & KI-Suche (GEO)',
            },
            {
              badge: 'Recruiting & Recht',
              title: 'Sind Fachkräfte-Funnels, DSGVO & BaFG inklusive?',
              answer: 'Ja. Alle Seiten erfüllen die DSGVO- und BaFG-2025-Basis und lassen sich jederzeit um 60-Sekunden-Smartphone-Bewerbungen für deinen OÖ-Standort erweitern.',
              highlight: 'DSGVO, BaFG & Recruiting-ready',
            },
          ]}
        />

        <RegionalInternalLinks
          cityName="Oberösterreich"
          regionSubtitle="Insights zu B2B-Webdesign, Local SEO, Ladezeit und Fachkräftegewinnung für Betriebe in ganz OÖ."
          homeAnchor="KI-Werbeagentur für Österreich"
          guideSlugs={[
            'die-webseite-als-recruiting-maschine',
            'wie-viel-kostet-seo-oesterreich',
            'warum-ladezeit-wichtig-ist',
            'mythos-billig-website-foerderung-kostenfalle-kmu',
          ]}
          neighbors={[
            { href: '/werbeagentur-linz', label: 'Werbeagentur Linz' },
            { href: '/werbeagentur-steyr', label: 'Werbeagentur Steyr' },
            { href: '/werbeagentur-perg', label: 'Werbeagentur Perg' },
            { href: '/werbeagentur-niederoesterreich', label: 'Werbeagentur NÖ' },
            { href: '/werbeagentur-salzburg', label: 'Werbeagentur Salzburg' },
          ]}
        />

        <RegionalPricingStrip cityName="Oberösterreich" />

        <OoeFAQ />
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
