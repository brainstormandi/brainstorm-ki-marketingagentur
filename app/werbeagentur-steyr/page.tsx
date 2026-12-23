import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Handshake, Monitor, Star, Quote, ExternalLink } from 'lucide-react';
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
import SteyrFAQ from './SteyrFAQ';
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Steyr | Webseite, Landingpage, SEO & KI",
  description: "Die Experten für Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Marketing in Steyr. Persönliche Vor-Ort-Betreuung & live in 5-7 Tagen. Jetzt Website anfragen!",
  keywords: [
    "werbeagentur steyr",
    "webseite steyr",
    "landingpage steyr",
    "landingpage erstellen lassen steyr",
    "webdesign steyr",
    "homepage steyr",
    "webseite erstellen lassen steyr",
    "homepage erstellen lassen steyr",
    "webagentur steyr",
    "seo agentur steyr",
    "suchmaschinenoptimierung steyr",
    "seo steyr",
    "geo steyr",
    "ki suche steyr",
    "ki werbeagentur steyr",
    "ki agentur steyr",
    "social recruiting steyr",
    "mitarbeitergewinnung steyr",
    "online marketing steyr",
    "werbeagentur steyr-land",
    "werbeagentur garsten"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Steyr | Webseite, Landingpage, SEO & KI",
    description: "Die Experten für Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Steyr. Persönliche Vor-Ort-Betreuung!",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-steyr",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Steyr | Webseite, Landingpage, SEO & KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Steyr & Steyr-Land.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-steyr",
  },
  other: {
    "geo.region": "AT-4",
    "geo.placename": "Steyr, Oberösterreich",
    "geo.position": "48.0427;14.4213",
    "ICBM": "48.0427, 14.4213",
  },
};

const STEYR_SCHEMA_FAQS = [
  {
    question: "Warum sollte ein Steyrer Unternehmen auf eine professionelle Homepage setzen?",
    answer: "Weil die Konkurrenz im Raum Steyr extrem stark ist. Von der Eisenstraße über Garsten bis zum Stadtplatz: Konsumenten suchen online. Nur wenn deine Webseite modern ist und sofort überzeugt, konvertierst du hier Suchanfragen in echte Laufkundschaft oder B2B-Aufträge."
  },
  {
    question: "Können wir uns für das Web-Projekt in Steyr persönlich treffen?",
    answer: "Selbstverständlich! Wir haben unseren Sitz im nahen Mostviertel und sind in nur knapp 25 Minuten in Steyr. Wir lieben den direkten, unkomplizierten Kontakt vor Ort."
  },
  {
    question: "Bietet ihr Landingpages oder vollumfängliche Firmen-Webseiten an?",
    answer: "Ob ein kompakter, verkaufsstarker One-Pager für ein Event am Steyrer Stadtplatz oder eine umfassende Homepage für einen Industriebetrieb – wir realisieren Webseiten-Projekte in jeder Größe, immer mit Fokus auf KI und maximale Conversion."
  },
  {
    question: "Wie läuft der Support nach Live-Gang der Website ab?",
    answer: "Mit uns hast du aus der nahen Region einen verlässlichen Ansprechpartner. Wir kümmern uns um alle Updates, DSGVO-Anpassungen (Google Fonts, Cookies) und sind bei Rückfragen per kurzen Wegen in Steyr für dich da."
  }
];

export default function WerbeagenturSteyr() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO Steyr",
    "alternateName": [
      "Werbeagentur Steyr",
      "Webagentur Steyr",
      "SEO Agentur Steyr",
      "KI Werbeagentur Steyr"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-steyr#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-steyr",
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
      "latitude": 48.0427,
      "longitude": 14.4213
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Steyr",
        "postalCode": "4400",
        "sameAs": "https://www.wikidata.org/wiki/Q131632"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Bezirk Steyr-Land",
        "sameAs": "https://www.wikidata.org/wiki/Q257029"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Oberösterreich",
        "sameAs": "https://www.wikidata.org/wiki/Q41967"
      }
    ],
    "knowsAbout": [
      "Werbeagentur Steyr",
      "Webseite Steyr",
      "Landingpage Steyr",
      "Webdesign Steyr",
      "Homepage erstellen Steyr",
      "Suchmaschinenoptimierung (SEO) Steyr",
      "Generative Engine Optimization (GEO) Steyr",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung Steyr",
      "Social Recruiting & Mitarbeitergewinnung Steyr"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Leistungen für Unternehmen in Steyr & Steyr-Land",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Steyr",
            "description": "Verkaufsstarke Firmen-Webseiten und High-Converting Landingpages in 5-7 Tagen inklusive persönlicher Vor-Ort-Beratung in Steyr."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Steyr",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) im Raum Steyr."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-steyr#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-steyr",
    "name": "Werbeagentur & Webdesign Steyr | Webseite, Landingpage, SEO & KI",
    "description": "Die Experten für Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit in Steyr.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-steyr#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": STEYR_SCHEMA_FAQS.map(faq => ({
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
        "name": "Werbeagentur Steyr",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-steyr"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Steyr & Ennstal"
          eyebrow="Werbeagentur & Webdesign · Eisenstadt Steyr & Ennstal"
          h1Lead="High-End Webdesign"
          h1Highlight="für Steyr & Region."
          description="Vom historischen Stadtplatz und dem Gewerbepark Stadtgut bis nach Garsten, Sierning und ins Ennstal: Wir bauen schnelle Webseiten, die traditionelle Stärke modern im Netz zeigen."
          chips={[
            'Vor-Ort in 25 Min.',
            'Sprint-Webseite in 5–7 Tagen',
            'Recruiting & Local SEO',
          ]}
          ctaLabel="Projekt in Steyr starten"
          regionNote="Aus dem benachbarten Seitenstetten · Persönlich in Steyr oder per Video-Call"
        />

        <RegionalExpertiseSection
          eyebrow="Eisenstadt & Ennstal"
          title="Dein Partner für"
          titleAccent="Webdesign in Steyr."
          intro="Automobil-, Metall- und Zuliefertradition trifft lebendiges Handwerk an Enns und Steyr. Wir sorgen dafür, dass dein Betrieb regional sichtbar bleibt und im Kampf um die besten Köpfe punktet."
          cards={[
            {
              title: 'Technik, Handwerk & Zulieferer',
              desc: 'Starke B2B- & Handwerker-Webseiten rund um Stadtgut, BMW-/SKF-Umfeld, Garsten, Sierning und Dietach.',
              iconKey: 'building',
            },
            {
              title: 'Persönlich in 25 Minuten da',
              desc: 'Von Seitenstetten sind wir in rund 25 Minuten am Stadtplatz, in Garsten oder direkt in deiner Werkstatt.',
              iconKey: 'map',
            },
            {
              title: 'Recruiting neben Großbetrieben',
              desc: 'Zeige Teamgeist und echte Handschlagqualität mit 60-Sekunden-Bewerbungen statt starrer Karriereportale.',
              iconKey: 'trending',
            },
            {
              title: 'Ehrliche Handschlagqualität',
              desc: 'Klare Fixpreise, ein fester Ansprechpartner und starke Google-Bewertungen aus dem gesamten Umkreis.',
              iconKey: 'handshake',
            },
          ]}
        />

        <section className="py-20 md:py-28 bg-[#F5EFE6] relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <ScrollReveal animation="reveal-right">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] tracking-tight leading-[1.1] py-1 mb-8">
<span className="font-sans block">Erfolg rund um</span>
<span className="font-sans block text-[#1C1C1C] pb-2">die Eisenstadt</span>
</h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     Steyr ist ein traditionsreiches Wirtschaftszentrum. Vom Stadtplatz bis nach Garsten spürt man die hohe Innovationskraft dieser Region. Als erfahrene <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Webdesign &amp; KI-Werbeagentur</Link> schreiben wir nicht nur schönen Code – wir kreieren Homepages, die Besucher anziehen und in Kunden sowie <Link href="/blog/die-webseite-als-recruiting-maschine" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">qualifizierte Bewerber</Link> verwandeln.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Wir setzen uns bei einem Video-Call, Web-Konferenz oder direkt bei dir im Raum Steyr zusammen. Ganz flexibel nach deinem Kalender besprechen wir, was eine professionell erstellte Firmenwebseite heute wirklich liefern muss: Sichtbarkeit in Google, <Link href="/blog/mobile-first-design-kmu" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Mobile-First Performance</Link> auf dem Smartphone und kristallklare Botschaften.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Monitor className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Einzigartiges Webdesign</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Präzise abgestimmt auf die Zielgruppen in der Region Steyr und Ennstal.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Handshake className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Nahe &amp; greifbar</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Persönliche Web-Meetings oder direkte Besuche vor Ort.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-steyr.jpg" alt="Christian Rohrhofer Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Christian Rohrhofer</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        „Da versteht jemand etwas von seinem Handwerk! Vor allem gibt es auch Dienstleistungen über die ‚normale‘ Website hinaus, wie beispielsweise eCommerce und Social Media sowie deren Verbindung. BrainStorm kann ich weiterempfehlen!“
                     </blockquote>
                  </div>

                  <div className="mt-8 flex justify-center w-full">
                     <a href="https://www.google.com/search?q=BrainStorm+KI+Werbeagentur" target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center items-center gap-2 px-8 py-4 bg-white border border-[#1C1C1C]/10 rounded-xl font-bold text-lg text-[#1C1C1C]/80 shadow-sm hover:bg-[#EDE7DB] hover:border-[#1C1C1C]/30 hover:text-[#1C1C1C] transition-all group scale-100 hover:scale-[1.02]">
                        Besuche unser Google Profil
                        <ExternalLink className="w-5 h-5 text-[#1C1C1C]/75 group-hover:text-[#1C1C1C] transition-transform group-hover:translate-x-1" />
                     </a>
                  </div>
               </ScrollReveal>
            </div>
          </div>
        </section>

        <RegionalFactsGrid
          eyebrow="Kompakt für Steyr & Ennstal · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign Steyr: Fakten für Eisenstadt & Ennstal"
          subtitle="Kompakte Antworten für Betriebe zwischen Stadtplatz, Gewerbepark Stadtgut, Garsten, Sierning, Dietach, Wolfern und dem Ennstal."
          items={[
            {
              badge: "Standortfokus Eisenstadt",
              title: "Für welche Betriebe in Steyr ist BrainStorm KI ideal?",
              answer: "Von Handwerks-, Metall- und Zulieferbetrieben rund um Stadtgut, BMW-Werk und SKF bis zu Dienstleistern am Stadtplatz und Familienbetrieben in Garsten, Sierning und dem Ennstal.",
              highlight: "Industrie-Umfeld, Handwerk & KMU"
            },
            {
              badge: "Fixpreise ohne Risiko",
              title: "Was kostet eine Firmen-Webseite in Steyr?",
              answer: "Klare Fixpreise (netto zzgl. 20 % USt.): Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Umsetzungszeit",
              title: "Wie schnell geht unser Projekt in Steyr live?",
              answer: "Durch moderne Next.js-Architektur und eingespielte KI-Workflows ist deine neue Webseite in ca. 5 bis 7 Tagen schlüsselfertig online – inkl. Texten, mobilem Design und SSL.",
              highlight: "Schlüsselfertig in 5–7 Tagen"
            },
            {
              badge: "Vor-Ort-Service",
              title: "Kommt ihr persönlich nach Steyr & Steyr-Land?",
              answer: "Ja, aus Seitenstetten sind wir in rund 25 Minuten direkt bei dir in Steyr, Garsten, Sierning oder Dietach. Für schnelle Abstimmungen im Alltag nutzen wir zeitsparend Video-Calls.",
              highlight: "25 Min. Anfahrt ab Seitenstetten"
            },
            {
              badge: "Recruiting gegen Konzerne",
              title: "Wie gewinnen KMU in Steyr heute gute Fachkräfte?",
              answer: "Wer in Steyr neben großen Industriebetrieben sucht, gewinnt über Persönlichkeit und Tempo: Unsere 60-Sekunden-Smartphone-Bewerbungen holen wechselbereite Profis aus der Region direkt ab.",
              highlight: "60-Sek.-Bewerbung für Steyr-Land"
            },
            {
              badge: "Google & KI-Suche",
              title: "Wie werden wir in Steyr bei Google & ChatGPT gefunden?",
              answer: "Wir verbinden regionales SEO und Google Maps für Steyr & das Ennstal mit strukturierter GEO-Optimierung (Schema.org & Antwortblöcke), damit auch KI-Antworten deinen Betrieb klar empfehlen.",
              highlight: "Local SEO & GEO für Eisenstadt & Ennstal"
            }
          ]}
        />

        <RegionalPricingStrip cityName="Steyr & Ennstal" />

        <RegionalInternalLinks
          cityName="Steyr & Ennstal"
          regionSubtitle="Ratgeber zu Mobile-First Webdesign, Karriereseiten, Fixpreisen und Local SEO für Betriebe in Steyr und Steyr-Land."
          homeAnchor="KI-Werbeagentur für Webseiten, Landingpages & SEO"
          guideSlugs={[
            'die-webseite-als-recruiting-maschine',
            'mobile-first-design-kmu',
            'mythos-billig-website-foerderung-kostenfalle-kmu',
            'lokale-dominanz-google-maps',
          ]}
          neighbors={[
            { href: '/werbeagentur-amstetten', label: 'Webdesign Amstetten' },
            { href: '/werbeagentur-linz', label: 'SEO & Werbeagentur Linz' },
            { href: '/werbeagentur-perg', label: 'Werbeagentur Perg' },
          ]}
        />

        <Services />
        <SteyrFAQ />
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
