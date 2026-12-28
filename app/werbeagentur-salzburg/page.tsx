import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Globe, Star, Quote, ExternalLink, Brain } from 'lucide-react';
import Navbar from '../components/Navbar';
import Services from '../components/Services';
import RegionalHero from '../components/RegionalHero';
import RegionalExpertiseSection from '../components/RegionalExpertiseSection';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import RegionalPricingStrip from '../components/RegionalPricingStrip';
import RegionalFactsGrid from '../components/RegionalFactsGrid';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import IndustryMarquee from '../components/IndustryMarquee';
import { AIAssistant, Contact } from './DynamicComponents';
import SalzburgFAQ from './SalzburgFAQ';
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Salzburg | BrainStorm KI",
  description: "Deine Experten für Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Salzburg. Live in 5-7 Tagen. Jetzt anfragen!",
  keywords: [
    "werbeagentur salzburg",
    "webdesign salzburg",
    "webseite salzburg",
    "seo salzburg",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Salzburg | BrainStorm KI",
    description: "Deine Experten für Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Salzburg.",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Salzburg | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Salzburg & Region.",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Niederösterreich (Einzugsgebiet Salzburg)",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
  },
};

const SALZBURG_SCHEMA_FAQS = [
  {
    question: "Warum eine Webagentur für Salzburg aus der Ferne wählen?",
    answer: "In der digitalen Welt von heute zählt Kompetenz vor Postleitzahl. Wir kombinieren die Agilität und Innovationskraft einer KI-fokussierten Agentur mit der Zuverlässigkeit, die Salzburger Traditionsunternehmen schätzen. Durch effiziente Video-Calls sparst du Zeit und erhalten Ergebnisse auf Weltklasse-Niveau."
  },
  {
    question: "Ist Vor-Ort-Betreuung in Salzburg möglich?",
    answer: "Ja, für größere Projekte oder Strategie-Workshops kommen wir gerne in die Mozartstadt oder das Salzburger Umland. Die tägliche Abstimmung erfolgt jedoch hocheffizient digital, was die Projektdauer massiv verkürzt und die Kosten optimiert."
  },
  {
    question: "Wie hilft KI meinem Salzburger Unternehmen konkret?",
    answer: "Ob automatisierte Kundenanfragen, KI-generierte Fachartikel für dein SEO oder smarte Chatbots – wir implementieren Technologien, die deine Betriebskosten senken und gleichzeitig die Kundenerfahrung verbessern. Salzburg ist ein Innovations-Hub, und wir liefern die passenden Werkzeuge dazu."
  },
  {
    question: "Bietest du spezielles SEO für die Region Salzburg an?",
    answer: "Absolut. Wir optimieren deine Webseite gezielt auf lokale Suchanfragen (Local SEO), damit du in Salzburg und Umgebung von deiner Zielgruppe gefunden wirst, wenn diese nach deinen Dienstleistungen sucht. Dazu nutzen wir modernste Schema-Daten und KI-gestützte Content-Strategien."
  }
];

export default function WerbeagenturSalzburg() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur",
    "alternateName": [
      "BrainStorm Werbeagentur"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
    "telephone": "+43 660 520 3171",
    "email": "info@brainstorm-werbeagentur.at",
    "priceRange": "€€",
    "parentOrganization": {
      "@id": "https://ki-marketingagentur.jetzt/#organization"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Am Ziegelfeld 8",
      "addressLocality": "Seitenstetten",
      "postalCode": "3353",
      "addressRegion": "Niederösterreich",
      "addressCountry": "AT"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 48.0353,
      "longitude": 14.6534
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Salzburg",
        "postalCode": "5020",
        "sameAs": "https://www.wikidata.org/wiki/Q34713"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Salzburg-Umgebung (Flachgau)",
        "sameAs": "https://www.wikidata.org/wiki/Q255414"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Land Salzburg",
        "sameAs": "https://www.wikidata.org/wiki/Q43325"
      }
    ],
    "knowsAbout": [
      "Webdesign & Landingpages",
      "Suchmaschinenoptimierung (SEO)",
      "Generative Engine Optimization (GEO)",
      "Social Recruiting",
      "KI-Videoproduktion",
      "KI-Prozessautomatisierung"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Leistungen für Unternehmen in Salzburg & Region",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Salzburg",
            "description": "High-End Firmen-Webseiten und verkaufsstarke Landingpages für Salzburger Unternehmen in 5-7 Tagen."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Salzburg",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) in Salzburg."
          }
        }
      ]
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "5.0",
      "reviewCount": "50",
      "bestRating": "5",
      "worstRating": "1",
      "url": "https://share.google/8UoKWrgoWbfFIPX"
    }
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
    "name": "Werbeagentur Salzburg | Webseite, Landingpage, SEO & KI-Marketing",
    "description": "Deine Experten für Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Salzburg.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": SALZBURG_SCHEMA_FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Startseite",
        "item": "https://ki-marketingagentur.jetzt/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Werbeagentur Salzburg",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-salzburg"
      }
    ]
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Salzburg & Umgebung"
          eyebrow="Werbeagentur & Webdesign · Mozartstadt & Salzburger Land"
          h1Lead="High-End Webdesign"
          h1Highlight="für Salzburg & Region."
          description="Von Altstadt, Nonntal und Europark bis zur Science City Itzling, Flachgau, Hallein und dem bayerischen Grenzraum: Wir bauen elegante, schnelle Webseiten mit klarem Anfrage-Fokus."
          chips={[
            'Altstadt, Nonntal & Flachgau',
            'Sprint-Webseite in 5–7 Tagen',
            'Tourismus, B2B & GEO',
          ]}
          ctaLabel="Projekt in Salzburg starten"
          regionNote="Qualität auf Festspielstadt-Niveau · Zu transparenten Mostviertler Fixpreisen"
        />

        <RegionalExpertiseSection
          eyebrow="Festspielstadt & Grenzraum Bayern"
          title="Dein Partner für"
          titleAccent="Webdesign in Salzburg."
          intro="Salzburg verbindet internationalen Tourismus, hohen Designanspruch und einen kaufkräftigen Wirtschaftsraum bis nach Freilassing und ins Berchtesgadener Land. Genau darauf richten wir deinen Auftritt aus."
          cards={[
            {
              title: 'Hoher Qualitätsanspruch',
              desc: 'Aufgeräumtes, repräsentatives Webdesign, das zu Salzburger Traditionsbetrieben, Hotels und Kanzleien passt.',
              iconKey: 'monitor',
            },
            {
              title: 'Salzburg & Bayern im Blick',
              desc: 'Regionale SEO- & GEO-Struktur für Stadt Salzburg, Wals-Siezenheim, Hallein, Flachgau und den Grenzraum.',
              iconKey: 'map',
            },
            {
              title: 'Direktbuchungen & Anfragen',
              desc: 'Mehr eigene Anfragen statt hoher Plattform-Provisionen – mit verkaufspsychologischer Führung auf jedem Gerät.',
              iconKey: 'trending',
            },
            {
              title: 'Fairer Fixpreis statt Overhead',
              desc: 'Schlanke Abstimmung per Video-Call spart Reisekosten und liefert Top-Performance ohne Salzburger Agenturaufschläge.',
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
                  <span className="block">Digital erfolgreich</span>
                  <span className="block text-[#F7C429]">in der Festspielstadt</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Salzburg steht für Weltklasse – und genau diesen Anspruch sollte auch deine digitale Präsenz widerspiegeln. In einem Markt, der Tradition und Innovation so eng verknüpft wie kaum ein anderer, benötigst du eine Webseite mit <Link href="/blog/verkaufspsychologie-conversion-rate-optimierung" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">verkaufspsychologischer Conversion-Technik</Link> und klarem Vertrauensaufbau.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Ob KMU im Nonntal, innovative Startups in der Science City oder etablierte Betriebe im Umland – als <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">KI-Werbeagentur Österreich</Link> erstellen wir Inhalte mit echtem <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">SEO- &amp; GEO-Fokus</Link>, die nicht nur Google, sondern vor allem deine Kunden in Salzburg überzeugen.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Brain className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">KI-Vorsprung</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Nutze modernste Algorithmen für dein regionales Marketing in Salzburg.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Regionale Dominanz</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Targeting-Strategien, die deine Marke exakt in deiner Zielgruppe platzieren.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-salzbug.png" alt="Marion Bald Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Marion Bald</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Brainstorm KI Werbeagentur zählt zu den TOP Adressen wenn es um innovative Lösungen geht. 100% zuverlässig und 100% am neuesten Stand. Zudem äußerst serviceorientiert, was für mich den selben Stellenwert hat wie technisches Know how. Bei Brainstorm kann man sich entspannt zurücklehnen und sicher sein, dass die beste individuelle Lösung gefunden wird. 100 Prozent Weiterempfehlung :-)“
                  </blockquote>
                </div>

                <div className="mt-6 flex justify-center w-full">
                  <a href={GOOGLE_REVIEW_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center items-center gap-2 px-7 py-4 rounded-2xl border border-transparent bg-[#161513]/88 font-[var(--font-geist)] font-semibold text-[15px] text-[#F7C429] hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#11100E] transition-all group">
                    Besuche unser Google Profil
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <RegionalFactsGrid
          eyebrow="Kompakt für Salzburg · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign Salzburg: Fakten auf einen Blick"
          subtitle="Kompakte Antworten für Betriebe zwischen Altstadt, Nonntal, Europark, Science City Itzling, Flachgau, Hallein und bayerischem Grenzraum."
          items={[
            {
              badge: "Stadt & Grenzraum",
              title: "Welche Salzburger Betriebe passen zu BrainStorm KI?",
              answer: "Qualitätsbetriebe in Altstadt, Nonntal, Maxglan oder Gnigl, innovative Firmen in der Science City Itzling sowie Tourismus-, Handels- und B2B-Unternehmen in Flachgau, Hallein und Wals-Siezenheim.",
              highlight: "Tourismus, B2B & Qualitätshandwerk"
            },
            {
              badge: "Mostviertler Fixpreise",
              title: "Was kostet eine neue Webseite für Salzburg?",
              answer: "Klare Fixpreise (netto zzgl. 20 % USt.) ohne Salzburger Agentur-Overhead: Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Umsetzungszeit",
              title: "Wie schnell geht unser Salzburger Projekt online?",
              answer: "Durch unsere moderne Next.js-Architektur und eingespielte KI-Prozesse startet deine neue Webseite in ca. 5 bis 7 Tagen schlüsselfertig – inkl. Texten, SSL und mobilem Design.",
              highlight: "Livegang in 5–7 Tagen"
            },
            {
              badge: "Effiziente Zusammenarbeit",
              title: "Wie funktioniert die Betreuung zwischen Mostviertel & Salzburg?",
              answer: "Zeiteffizient und persönlich via Video-Call direkt mit Andi Sturm – das spart lange Abstimmungsschleifen. Für größere Strategie-Kickoffs kommen wir bei Bedarf auch nach Salzburg.",
              highlight: "Digital-First + Strategie-Kickoffs"
            },
            {
              badge: "Speed & Barrierefreiheit",
              title: "Sind internationale Gäste & BFSG 2025 berücksichtigt?",
              answer: "Ja. Gerade im Salzburger Tourismus & Handel zählt Tempo am Smartphone: Next.js-Ladezeiten unter 1 Sekunde, DSGVO-Basis und Barrierefreiheit nach WCAG 2.1 / BFSG 2025.",
              highlight: "Top-Speed, DSGVO & BFSG 2025"
            },
            {
              badge: "AT + DE Sichtbarkeit",
              title: "Wie werden wir in Salzburg & Bayern bei Google & KI empfohlen?",
              answer: "Durch präzises Local SEO für Stadt & Land Salzburg sowie das bayerische Grenzgebiet (z. B. Freilassing) – kombiniert mit GEO (Schema.org & Antwortblöcke) für ChatGPT, Perplexity & Gemini.",
              highlight: "Local SEO & GEO für AT & Grenzraum"
            }
          ]}
        />

        <RegionalInternalLinks
          cityName="Salzburg"
          regionSubtitle="Insights zu Verkaufspsychologie, KI-Positionierung, SEO-Kosten und Storytelling für Betriebe im Salzburger Land."
          homeAnchor="KI-Werbeagentur für Webdesign, SEO & Landingpages"
          guideSlugs={[
            'verkaufspsychologie-conversion-rate-optimierung',
            'warum-ki-im-marketing-dich-nicht-ersetzt',
            'wie-viel-kostet-seo-oesterreich',
            'emotionale-geschichten-schluessel-zu-mehr-kaeufen',
          ]}
          neighbors={[
            { href: '/werbeagentur-linz', label: 'SEO & Werbeagentur Linz' },
            { href: '/werbeagentur-wien', label: 'Werbeagentur & SEO Wien' },
            { href: '/werbeagentur-steyr', label: 'Webdesign Steyr' },
          ]}
        />

        <RegionalPricingStrip cityName="Salzburg" />

        <Services />
        <SalzburgFAQ />
        <Contact />
        <IndustryMarquee />
      </main>
      <Footer />
      <AIAssistant />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }} />
    </div>
  );
}
