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
import StPoeltenFAQ from './StPoeltenFAQ';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign St. Pölten | BrainStorm KI",
  description: "Deine KI-Werbeagentur für St. Pölten & Niederösterreich. Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO) für mehr Kunden & Fachkräfte.",
  keywords: [
    "werbeagentur st. pölten",
    "webdesign st. pölten",
    "webseite st. pölten",
    "seo st. pölten",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign St. Pölten | BrainStorm KI",
    description: "Deine KI-Werbeagentur für St. Pölten & Umgebung. Moderne Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO).",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign St. Pölten | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für St. Pölten & NÖ.",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Niederösterreich (Einzugsgebiet St. Pölten)",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
  },
};

const STPOELTEN_SCHEMA_FAQS = [
  {
    question: "Was bringt kleinen Unternehmen aus dem Raum St. Pölten eine KI-gestützte Website?",
    answer: "Künstliche Intelligenz kann teure Arbeitszeit sparen. Ob automatisierte Landingpages, die regionale Suchintentionen in St. Pölten abfangen, oder smarte Chatbots, die auf der Website als digitaler Verkäufer fungieren – wir rüsten dein KMU technisch an der obersten Liga aus."
  },
  {
    question: "Kennst du den Markt im Zentralraum Niederösterreich?",
    answer: "Ja, als Werbeagentur mit Basis an der Mostviertler Grenze sind wir geografisch optimal positioniert. Wir kennen die Strukturen – vom weiten Traisental bis direkt in das Regierungsviertel der Landeshauptstadt – und gestalten passgenaues Webdesign für deine Zielgruppen."
  },
  {
    question: "Bietest du neben der Website auch laufende Suchmaschinenoptimierung an?",
    answer: "Unbedingt. Eine schöne Seite bringt nichts, wenn sie auf Google nicht gefunden wird. Wir sichern deine Website technisch und redaktionell so ab, dass Firmen aus St. Pölten und Umgebung ideal für die passenden Dienstleistungssuchen ranken."
  },
  {
    question: "Wie finden Termine vor Ort in St. Pölten statt?",
    answer: "Wir arbeiten hybrid. Erste Touchpoints wickeln wir oft hoch-effizient per Zoom oder Teams ab. Für das Kick-Off des Website-Relaunches kommen wir selbstverständlich auch sehr gerne zu dir ins Unternehmen nach St. Pölten."
  }
];

export default function WerbeagenturStPoelten() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur",
    "alternateName": [
      "BrainStorm Werbeagentur"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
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
        "name": "St. Pölten",
        "postalCode": "3100",
        "sameAs": "https://www.wikidata.org/wiki/Q82500"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Bezirk St. Pölten-Land",
        "sameAs": "https://www.wikidata.org/wiki/Q256465"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Niederösterreich",
        "sameAs": "https://www.wikidata.org/wiki/Q42497"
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
      "name": "Leistungen für Unternehmen in St. Pölten & Niederösterreich",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in St. Pölten",
            "description": "Verkaufsstarke Firmen-Webseiten und High-Converting Landingpages für die Landeshauptstadt St. Pölten in 5-7 Tagen."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) St. Pölten",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) in St. Pölten."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
    "name": "Werbeagentur & Webdesign St. Pölten | Webseite, Landingpage, SEO & KI",
    "description": "Deine KI-Werbeagentur für St. Pölten & Umgebung. Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO).",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": STPOELTEN_SCHEMA_FAQS.map(faq => ({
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
        "name": "Werbeagentur St. Pölten",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten"
      }
    ]
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="St. Pölten & NÖ Mitte"
          eyebrow="Werbeagentur & Webdesign · Landeshauptstadt St. Pölten & Traisental"
          h1Lead="High-End Webdesign"
          h1Highlight="für St. Pölten & NÖ."
          description="Vom Regierungsviertel und Kulturbezirk über VAZ und Gewerbeparks bis ins Traisental und Pielachtal: Wir bauen schnelle Webseiten, die im niederösterreichischen Zentralraum klar überzeugen."
          chips={[
            'NÖ Landeshauptstadt',
            'Sprint-Webseite in 5–7 Tagen',
            'Local SEO & BFSG 2025',
          ]}
          ctaLabel="Projekt in St. Pölten starten"
          regionNote="Über Westbahn & A1 direkt verbunden · Video-Call oder Vor-Ort in NÖ Mitte"
        />

        <RegionalExpertiseSection
          eyebrow="NÖ Landeshauptstadt & Traisental"
          title="Dein Partner für"
          titleAccent="Webdesign in St. Pölten."
          intro="Als Verkehrs- und Wirtschaftsknotenpunkt zwischen Wien und dem Mostviertel wächst St. Pölten rasant. Wer hier Kanzleien, Praxen, Bau- oder Gewerbebetriebe führt, braucht online Klarheit statt Durchschnitt."
          cards={[
            {
              title: 'Zentralraum & Traisental',
              desc: 'Spezialisiert auf Betriebe in St. Pölten, Herzogenburg, Böheimkirchen, Wilhelmsburg und im Pielachtal.',
              iconKey: 'building',
            },
            {
              title: 'Kanzleien, Praxen & B2B',
              desc: 'Seriöse, barrierefreie Auftritte (BFSG 2025), die Vertrauen aufbauen und sofort zu Anfragen führen.',
              iconKey: 'monitor',
            },
            {
              title: 'A1- & S33-Recruiting-Reichweite',
              desc: 'Mit 60-Sekunden-Bewerbungen erreichst du Fachkräfte entlang der gesamten Achse bis Tulln und Krems.',
              iconKey: 'brain',
            },
            {
              title: 'Agil & ohne Bürokratie',
              desc: 'Direkter Draht zu Andi Sturm via Video-Call – und auf Wunsch in rund 40 Minuten über die A1 bei dir vor Ort.',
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
                  <span className="block">Digital in der</span>
                  <span className="block text-[#F7C429]">Landeshauptstadt</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  St. Pölten ist das vitale Zentrum Niederösterreichs. Vom Veranstaltungszentrum (VAZ) bis in die florierenden Gewerbeparks – wer als Unternehmen wachsen will, braucht hier einen makellosen, <Link href="/blog/web-barrierefreiheit-eaa-2025" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">barrierefreien Webauftritt</Link>. Wir bauen <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">Webseiten &amp; Landingpages</Link>, die sich wie professionelle Vertriebsmitarbeiter verhalten.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Von unserem nahegelegenen Agentur-Sitz aus betreuen wir dich hybrid: Schnelle, ressourcenschonende Absprache per Video-Call und persönliche Workshop-Sessions direkt bei dir in St. Pölten oder dem Traisental. So profitierst du von KI-gestütztem Marketing nach den aktuellen <Link href="/blog/ai-act-eu-transparenzregeln-kmu" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">EU AI Act Regeln</Link>, das deinem Unternehmen in NÖ einen klaren Vorsprung sichert.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Wettbewerbsvorteil</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Hebe dich im Großraum NÖ signifikant vom Durchschnitt ab.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Regionale SEO</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Werde in St. Pölten gefunden, wo immer nach dir gesucht wird.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-stpoelten.jpg" alt="Andreas Hofer Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Andreas Hofer</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Andreas Sturm ist sehr kompetent. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann bestens weiter empfehlen!“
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
          eyebrow="Kompakt für St. Pölten · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign St. Pölten: Fakten für NÖ Mitte"
          subtitle="Strukturierte Antworten für Unternehmen zwischen Regierungsviertel, Kulturbezirk, VAZ, Traisental, Pielachtal, Herzogenburg und Wilhelmsburg."
          items={[
            {
              badge: "Landeshauptstadt & Täler",
              title: "Für welche Betriebe in St. Pölten arbeitet ihr?",
              answer: "Von Kanzleien, Praxen und Dienstleistern rund um Regierungsviertel & Innenstadt bis zu Bau- und Gewerbebetrieben im Traisental, Pielachtal, Herzogenburg, Böheimkirchen und Wilhelmsburg.",
              highlight: "KMU, Kanzleien & Gewerbe in NÖ Mitte"
            },
            {
              badge: "Fixpreise ohne Ballast",
              title: "Was kostet eine neue Webseite für St. Pölten?",
              answer: "Verbindliche Fixpreise (netto zzgl. 20 % USt.): Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Umsetzungszeit",
              title: "Wie schnell geht unser Projekt live?",
              answer: "Mit moderner Next.js-Architektur und effizienten KI-Workflows ist deine Firmenwebseite oder Landingpage in ca. 5 bis 7 Tagen schlüsselfertig online.",
              highlight: "Livegang in 5–7 Tagen"
            },
            {
              badge: "A1 & Westbahn-Achse",
              title: "Wie läuft die Abstimmung mit St. Pölten ab?",
              answer: "Schlank und zeiteffizient per Video-Call direkt mit Andi Sturm – und für Workshops oder Kickoffs sind wir über die A1 in rund 40 Minuten direkt bei dir in St. Pölten.",
              highlight: "Video-Call + 40 Min. über die A1"
            },
            {
              badge: "Recht & Barrierefreiheit",
              title: "Sind BaFG/BFSG 2025 & EU AI Act berücksichtigt?",
              answer: "Ja. Alle Projekte erfüllen die gesetzliche Barrierefreiheits-Basis (WCAG 2.1 / BaFG), sind 100 % DSGVO-konform und berücksichtigen die Transparenzpflichten des EU AI Act.",
              highlight: "BaFG, DSGVO & AI-Act-ready"
            },
            {
              badge: "Google & KI-Suche",
              title: "Wie werden wir in St. Pölten bei Google & KI gefunden?",
              answer: "Durch gezieltes Local SEO für die Landeshauptstadt und das Traisental kombiniert mit GEO (Schema.org & Antwortblöcke) für Sichtbarkeit in ChatGPT, Perplexity und Google Gemini.",
              highlight: "Local SEO & GEO für St. Pölten"
            }
          ]}
        />

        <RegionalInternalLinks
          cityName="St. Pölten & NÖ Mitte"
          regionSubtitle="Leitfäden zu BaFG-Barrierefreiheit, EU AI Act, KMU-Webseiten und Recruiting für St. Pölten und das Traisental."
          homeAnchor="Suchmaschinenoptimierung (SEO) & Webdesign Agentur Österreich"
          guideSlugs={[
            'web-barrierefreiheit-eaa-2025',
            'ai-act-eu-transparenzregeln-kmu',
            'ultimativer-guide-kmu-webseiten-oesterreich',
            'die-webseite-als-recruiting-maschine',
          ]}
          neighbors={[
            { href: '/werbeagentur-amstetten', label: 'Webdesign Amstetten' },
            { href: '/werbeagentur-wien', label: 'Werbeagentur & SEO Wien' },
            { href: '/werbeagentur-linz', label: 'SEO & Werbeagentur Linz' },
          ]}
        />

        <RegionalPricingStrip cityName="St. Pölten & NÖ Mitte" />

        <Services />
        <StPoeltenFAQ />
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
