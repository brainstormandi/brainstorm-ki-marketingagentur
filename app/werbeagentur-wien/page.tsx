import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Globe, Star, Quote, ExternalLink } from 'lucide-react';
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
import WienFAQ from './WienFAQ';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Wien | BrainStorm KI",
  description: "Webseiten und verkaufsstarke Landingpages auf Großstadtniveau für Wien & Umgebung. Innovative KI-Strategien, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO) in 5-7 Tagen!",
  keywords: [
    "werbeagentur wien",
    "webdesign wien",
    "webseite wien",
    "seo wien",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Wien | BrainStorm KI",
    description: "Webseiten und verkaufsstarke Landingpages auf Großstadtniveau für Wien & Umgebung. Suchmaschinenoptimierung (SEO) & KI-Sichtbarkeit (GEO).",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-wien",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Wien | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Wien & Umgebung.",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-wien",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Niederösterreich (Einzugsgebiet Wien)",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
  },
};

const WIEN_SCHEMA_FAQS = [
  {
    question: "Warum eine Werbeagentur aus Niederösterreich für ein Wiener Unternehmen?",
    answer: "Viele Webagenturen in Wien rufen hohe Großstadt-Stundensätze auf, bei gleichzeitig träger Projektbetreuung. Bei uns profitierst du vom perfekten Mix: Wir sind schnell, extrem innovativ durch KI-Technologien und bieten dir oberste Qualität zu fairen Konditionen."
  },
  {
    question: "Können Web-Projekte rein digital abgewickelt werden?",
    answer: "Absolut. Unsere Video-Calls und digitalen Abstimmungstools laufen derart reibungslos, dass viele unserer Kunden – sei es in der Inneren Stadt, in Floridsdorf oder im Speckgürtel Mödling – unsere Performance schätzen, ohne zeitraubende Jour-Fixe Termine vor Ort in Wien wahrnehmen zu müssen. Dennoch stehen wir auf Wunsch für Kick-Offs physisch bereit."
  },
  {
    question: "Wie optimierst du für den umkämpften Wiener Suchmaschinen-Markt?",
    answer: "In Wien reicht 'ein bisschen SEO' nicht. Wir konzipieren Webseiten mit perfekter technischer Performance, Schema.org Local Business Implementierungen und semantisch extrem starken Inhalten. deine Seite kommuniziert direkt mit KIs wie ChatGPT und den Google Algorithmen, um dich lokal sichtbar zu machen."
  },
  {
    question: "Bietest du auch die Erstellung von KI-Chatbots für Wiener KMUs an?",
    answer: "Ja, smarte Automatisierungen wie KI-Chatbots gehören zu unserer Kernkompetenz. Damit qualifizierst du Besucher deiner Homepage vor, beantworten Standardfragen automatisch und holen qualifizierte Leads für dein Unternehmen rein."
  }
];

export default function WerbeagenturWien() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur",
    "alternateName": [
      "BrainStorm Werbeagentur"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-wien#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-wien",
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
        "name": "Wien",
        "postalCode": "1010",
        "sameAs": "https://www.wikidata.org/wiki/Q1741"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Metropolregion Wien",
        "sameAs": "https://www.wikidata.org/wiki/Q1741"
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
      "name": "Leistungen für Unternehmen in Wien & Umgebung",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Wien",
            "description": "High-End Firmen-Webseiten und verkaufsstarke KI-Landingpages für den Wiener Markt in 5-7 Tagen."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Wien",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) in Wien."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-wien#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-wien",
    "name": "Werbeagentur & Webdesign Wien | BrainStorm KI",
    "description": "Webseiten und verkaufsstarke Landingpages auf Großstadtniveau für Wien & Umgebung. Innovative KI-Strategien, Suchmaschinenoptimierung (SEO) und GEO.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-wien#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": WIEN_SCHEMA_FAQS.map(faq => ({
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
        "name": "Werbeagentur Wien",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-wien"
      }
    ]
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Wien & Umgebung"
          eyebrow="Werbeagentur & Webdesign · Wien (23 Bezirke) & Wiener Becken"
          h1Lead="High-End Webdesign"
          h1Highlight="für Wien & Umgebung."
          description="Von Innerer Stadt, Neubau und Döbling bis Donaustadt, Liesing und ins IZ NÖ-Süd: In der Bundeshauptstadt entscheidet der erste Eindruck in Sekunden. Wir bauen Webseiten auf Metropol-Niveau – zu fairen Mostviertler Fixpreisen."
          chips={[
            '23 Bezirke & Speckgürtel',
            'Sprint-Webseite in 5–7 Tagen',
            'Bezirks-SEO & KI-Suche (GEO)',
          ]}
          ctaLabel="Projekt in Wien starten"
          regionNote="Kein Stau auf der Tangente · Effizient per Video-Call direkt mit Andi Sturm"
        />

        <RegionalExpertiseSection
          eyebrow="23 Bezirke & Wiener Becken"
          title="Dein Webdesign-Partner"
          titleAccent="für den Standort Wien."
          intro="Jeder Wiener Bezirk ist ein eigener Markt: 1010, Neubau und Hietzing ticken anders als Donaustadt, Floridsdorf, Liesing oder Mödling und Schwechat. Genau diese Unterschiede übersetzen wir in klare, konversionsstarke Webseiten."
          cards={[
            {
              title: 'Bezirks-Mikromärkte',
              desc: 'Zielgenaue Seiten für 23 Wiener Bezirke sowie den starken Speckgürtel (Mödling, Schwechat, Klosterneuburg, IZ NÖ-Süd).',
              iconKey: 'building',
            },
            {
              title: 'Mostviertler Fixpreis-Vorteil',
              desc: 'Qualität auf Metropol-Niveau ohne aufgeblähte Wiener Agenturmieten und unkalkulierbare Stundensätze.',
              iconKey: 'zap',
            },
            {
              title: 'U-Bahn-tauglicher Speed',
              desc: 'Über 80 % deiner Wiener Kunden surfen mobil in Öffis & unterwegs – unsere Next.js-Seiten laden in unter 1 Sekunde.',
              iconKey: 'brain',
            },
            {
              title: 'Ohne Tangenten-Stau',
              desc: 'Schlanke Abstimmung via Video-Call statt Parkplatzsuche und Meeting-Marathons – schnell, persönlich, verbindlich.',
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
                  <span className="block text-[#F7C429]">im Großraum Wien</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Egal ob in der Stadt selbst oder im vitalen Speckgürtel im Wiener Becken: Du konkurrierst digital um die besten Fachkräfte und die lukrativsten Kundenaufträge. Eine gewöhnliche Firmenwebseite ohne <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">SEO- und GEO-Strategie</Link> fällt hier sofort durchs Raster.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Als schlagkräftige <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">KI-Werbeagentur für Webdesign &amp; SEO</Link> haben wir unseren Service digitalisiert. Von der Planung in Videocalls bis zu <Link href="/blog/warum-ladezeit-wichtig-ist" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">blitzschnellen Landingpages</Link> – wir sorgen dafür, dass dein Unternehmen im Großraum Wien sofort gefunden wird und überzeugt.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Mitarbeitergewinnung</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Automatisierte Recruiting-Webseiten für den Wiener Arbeitsmarkt.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Lokales SEO</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Mach deinen Betrieb im passenden Wiener Bezirk online zum Platzhirsch.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-wien.jpg" alt="Susanne Wolfsohn Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Susanne Wolfsohn</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Andreas Sturm ist sehr kompetent, erledigt Aufträge zu meiner größten Zufriedenheit und rasch. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann bestens weiter empfehlen!“
                  </blockquote>
                </div>

                <div className="mt-6 flex justify-center w-full">
                  <a href="https://www.google.com/search?q=BrainStorm+KI+Werbeagentur" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center items-center gap-2 px-7 py-4 rounded-2xl border border-transparent bg-[#161513]/88 font-[var(--font-geist)] font-semibold text-[15px] text-[#F7C429] hover:border-[#F7C429] hover:bg-[#F7C429] hover:text-[#11100E] transition-all group">
                    Besuche unser Google Profil
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <RegionalFactsGrid
          eyebrow="Kompakt für Wien · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign Wien: Fakten für 23 Bezirke & Umland"
          subtitle="Großstadt-Qualität und KI-Performance zu transparenten Mostviertler Fixpreisen – für Unternehmen zwischen 1010, Neubau, Donaustadt, Liesing und IZ NÖ-Süd."
          items={[
            {
              badge: "Wiener Bezirke & Speckgürtel",
              title: "Für welche Wiener Unternehmen arbeitet BrainStorm KI?",
              answer: "Für Kanzleien, Praxen, Dienstleister, Handel und B2B-Betriebe von der Inneren Stadt (1010), Neubau (1070) und Döbling (1190) bis Donaustadt (1220), Floridsdorf, Liesing sowie Mödling, Schwechat & IZ NÖ-Süd.",
              highlight: "Alle 23 Bezirke & Wiener Becken"
            },
            {
              badge: "Mostviertler Fixpreise",
              title: "Was kostet eine neue Webseite statt teurer Wiener Stundensätze?",
              answer: "Transparente Fixpreise (netto zzgl. 20 % USt.) ohne Großstadt-Overhead: Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Fixpreise ab 1.790 € netto"
            },
            {
              badge: "Tempo im Hauptstadt-Markt",
              title: "Wie schnell geht unser Wiener Webprojekt live?",
              answer: "In ca. 5 bis 7 Tagen schlüsselfertig online – inkl. verkaufspsychologischer Texte, responsive Design, Anfrage-Setup und SSL. Während andere Agenturen noch Angebote schreiben, bist du schon sichtbar.",
              highlight: "Livegang in 5–7 Tagen"
            },
            {
              badge: "Ohne Tangenten-Stau",
              title: "Wie läuft die Abstimmung mit Wien ab?",
              answer: "Komplett schlank per Video-Call – keine Parkplatzsuche, kein Stau auf der A23 und direkter Draht zu Andi Sturm mit über 32 Jahren Marketing-Erfahrung statt wechselnder Junioren.",
              highlight: "Direkt & effizient per Video-Call"
            },
            {
              badge: "Mobile Speed & BFSG 2025",
              title: "Warum ist Ladezeit in Wien besonders entscheidend?",
              answer: "In U-Bahn, Bim und unterwegs vergleichen über 80 % der Wiener mobil. Unsere Next.js-Architektur lädt in unter 1 Sekunde, nutzt lokale Schriften und erfüllt DSGVO & BFSG 2025.",
              highlight: "Unter 1 Sek. Ladezeit & BFSG 2025"
            },
            {
              badge: "Bezirks-SEO & KI-Suche",
              title: "Wie werden wir bei „Leistung + Bezirk“ in Google & ChatGPT gefunden?",
              answer: "Durch saubere Bezirks- und Leistungssignale (z. B. „Steuerberater 1010“, „Installateur Liesing“, „Ordination Döbling“) kombiniert mit GEO (Schema.org & zitierfähige Antwortblöcke).",
              highlight: "Bezirks-SEO & GEO für Wien"
            }
          ]}
        />

        <RegionalInternalLinks
          cityName="Wien & Umgebung"
          regionSubtitle="Strategien zu SEO-Kosten, EU AI Act, KI-Automatisierung und Ladezeit für Unternehmen im Großraum Wien."
          homeAnchor="Webseite & Landingpage Agentur Österreich"
          guideSlugs={[
            'wie-viel-kostet-seo-oesterreich',
            'ai-act-eu-transparenzregeln-kmu',
            'ki-marketing-grundlagen-chancen-kmu',
            'warum-ladezeit-wichtig-ist',
          ]}
          neighbors={[
            { href: '/werbeagentur-st-poelten', label: 'SEO & Webdesign St. Pölten' },
            { href: '/werbeagentur-linz', label: 'SEO & Werbeagentur Linz' },
            { href: '/werbeagentur-salzburg', label: 'Webdesign Salzburg' },
          ]}
        />

        <RegionalPricingStrip cityName="Wien & Umgebung" />

        <Services />
        <WienFAQ />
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
