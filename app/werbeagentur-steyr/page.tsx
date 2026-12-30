import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Handshake, Monitor, Star, Quote, ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import RegionalHero from '../components/RegionalHero';
import RegionalExpertiseSection from '../components/RegionalExpertiseSection';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import RegionalPricingStrip from '../components/RegionalPricingStrip';
import RegionalFactsGrid from '../components/RegionalFactsGrid';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { AIAssistant, Contact } from './DynamicComponents';
import SteyrFAQ from './SteyrFAQ';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Steyr | BrainStorm KI",
  description: "Werbeagentur für Steyr & Ennstal: Webdesign, SEO, GEO & Recruiting mit persönlicher Betreuung in 25 Min. ab Seitenstetten. Live in 5–7 Tagen.",
  keywords: [
    "werbeagentur steyr",
    "webdesign steyr",
    "webseite steyr",
    "seo steyr",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Steyr | BrainStorm KI",
    description: "Die Experten für Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Steyr. Persönliche Vor-Ort-Betreuung!",
    url: "https://brainstorm-werbeagentur.at/werbeagentur-steyr",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://brainstorm-werbeagentur.at/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Steyr | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Steyr & Steyr-Land.",
    images: ["https://brainstorm-werbeagentur.at/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://brainstorm-werbeagentur.at/werbeagentur-steyr",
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
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://brainstorm-werbeagentur.at/werbeagentur-steyr#service",
    "name": "Werbeagentur & Webdesign Steyr",
    "serviceType": "Webdesign, Landingpages, SEO, GEO, Social Recruiting & KI-Marketing",
    "url": "https://brainstorm-werbeagentur.at/werbeagentur-steyr",
    "provider": {
      "@id": "https://brainstorm-werbeagentur.at/#organization"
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
    }
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://brainstorm-werbeagentur.at/werbeagentur-steyr#webpage",
    "url": "https://brainstorm-werbeagentur.at/werbeagentur-steyr",
    "name": "Werbeagentur & Webdesign Steyr | Webseite, Landingpage, SEO & KI",
    "description": "Werbeagentur für Steyr & Ennstal: Webdesign, SEO, GEO & Recruiting mit persönlicher Betreuung.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://brainstorm-werbeagentur.at/#website"
    },
    "about": {
      "@id": "https://brainstorm-werbeagentur.at/werbeagentur-steyr#service"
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
        "item": "https://brainstorm-werbeagentur.at/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Werbeagentur Steyr",
        "item": "https://brainstorm-werbeagentur.at/werbeagentur-steyr"
      }
    ]
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Steyr & Ennstal"
          eyebrow="Werbeagentur & Webdesign · Eisenstadt Steyr & Ennstal"
          h1Lead="Werbeagentur Steyr."
          h1Highlight="Webdesign & SEO mit Heimvorteil."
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
                  <span className="block">Erfolg rund um</span>
                  <span className="block text-[#F7C429]">die Eisenstadt</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Steyr ist ein traditionsreiches Wirtschaftszentrum. Vom Stadtplatz bis nach Garsten spürt man die hohe Innovationskraft dieser Region. Als erfahrene <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">Webdesign &amp; KI-Werbeagentur</Link> schreiben wir nicht nur schönen Code – wir kreieren Homepages, die Besucher anziehen und in Kunden sowie <Link href="/blog/die-webseite-als-recruiting-maschine" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">qualifizierte Bewerber</Link> verwandeln.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Wir setzen uns bei einem Video-Call, Web-Konferenz oder direkt bei dir im Raum Steyr zusammen. Ganz flexibel nach deinem Kalender besprechen wir, was eine professionell erstellte Firmenwebseite heute wirklich liefern muss: Sichtbarkeit in Google, <Link href="/blog/mobile-first-design-kmu" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">Mobile-First Performance</Link> auf dem Smartphone und kristallklare Botschaften.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Monitor className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Einzigartiges Webdesign</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Präzise abgestimmt auf die Zielgruppen in der Region Steyr und Ennstal.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Handshake className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Nahe &amp; greifbar</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Persönliche Web-Meetings oder direkte Besuche vor Ort.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-steyr.jpg" alt="Christian Rohrhofer Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Christian Rohrhofer</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Da versteht jemand etwas von seinem Handwerk! Vor allem gibt es auch Dienstleistungen über die ‚normale‘ Website hinaus, wie beispielsweise eCommerce und Social Media sowie deren Verbindung. BrainStorm kann ich weiterempfehlen!“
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
            { href: '/werbeagentur-oberoesterreich', label: 'Werbeagentur OÖ' },
            { href: '/werbeagentur-amstetten', label: 'Werbeagentur Amstetten' },
            { href: '/werbeagentur-linz', label: 'Werbeagentur Linz' },
            { href: '/werbeagentur-perg', label: 'Werbeagentur Perg' },
          ]}
        />

        <RegionalPricingStrip cityName="Steyr & Ennstal" />

        <SteyrFAQ />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }} />
    </div>
  );
}
