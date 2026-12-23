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
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign St. Pölten | Webseite, Landingpage, SEO & KI",
  description: "Deine KI-Werbeagentur für St. Pölten & Niederösterreich. Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO) für mehr Kunden & Fachkräfte.",
  keywords: [
    "werbeagentur st. pölten",
    "werbeagentur st pölten",
    "webseite st. pölten",
    "webseite st pölten",
    "landingpage st. pölten",
    "landingpage st pölten",
    "landingpage erstellen lassen st. pölten",
    "webdesign st. pölten",
    "homepage st. pölten",
    "webseite erstellen lassen st. pölten",
    "webagentur st. pölten",
    "seo agentur st. pölten",
    "suchmaschinenoptimierung st. pölten",
    "suchmaschinenoptimierung st pölten",
    "seo st. pölten",
    "geo st. pölten",
    "ki suche st. pölten",
    "ki werbeagentur st. pölten",
    "ki agentur st. pölten",
    "social recruiting st. pölten",
    "mitarbeitergewinnung st. pölten",
    "werbeagentur niederösterreich"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign St. Pölten | Webseite, Landingpage, SEO & KI",
    description: "Deine KI-Werbeagentur für St. Pölten & Umgebung. Moderne Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO).",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign St. Pölten | Webseite, Landingpage, SEO & KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für St. Pölten & NÖ.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-st-poelten",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "St. Pölten, Niederösterreich",
    "geo.position": "48.2047;15.6256",
    "ICBM": "48.2047, 15.6256",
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
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO St. Pölten",
    "alternateName": [
      "Werbeagentur St. Pölten",
      "Webagentur St. Pölten",
      "SEO Agentur St. Pölten",
      "KI Werbeagentur St. Pölten"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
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
      "latitude": 48.2047,
      "longitude": 15.6256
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
      "Werbeagentur St. Pölten",
      "Webseite St. Pölten",
      "Landingpage St. Pölten",
      "Webdesign St. Pölten",
      "Homepage erstellen St. Pölten",
      "Suchmaschinenoptimierung (SEO) St. Pölten",
      "Generative Engine Optimization (GEO) St. Pölten",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung St. Pölten",
      "Social Recruiting & Mitarbeitergewinnung St. Pölten"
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
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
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

        <section className="py-20 md:py-28 bg-[#F5EFE6] relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <ScrollReveal animation="reveal-right">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] tracking-tight leading-[1.1] py-1 mb-8">
<span className="font-sans block">Digital in der </span>
<span className="font-sans block text-[#1C1C1C] pb-2">Landeshauptstadt</span>
</h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     St. Pölten ist das vitale Zentrum Niederösterreichs. Vom Veranstaltungszentrum (VAZ) bis in die florierenden Gewerbeparks – wer als Unternehmen wachsen will, braucht hier einen makellosen, <Link href="/blog/web-barrierefreiheit-eaa-2025" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">barrierefreien Webauftritt</Link>. Wir bauen <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Webseiten &amp; Landingpages</Link>, die sich wie professionelle Vertriebsmitarbeiter verhalten.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Von unserem nahegelegenen Agentur-Sitz aus betreuen wir dich hybrid: Schnelle, ressourcenschonende Absprache per Video-Call und persönliche Workshop-Sessions direkt bei dir in St. Pölten oder dem Traisental. So profitierst du von KI-gestütztem Marketing nach den aktuellen <Link href="/blog/ai-act-eu-transparenzregeln-kmu" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">EU AI Act Regeln</Link>, das deinem Unternehmen in NÖ einen klaren Vorsprung sichert.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <TrendingUp className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Wettbewerbsvorteil</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Hebe dich im Großraum NÖ signifikant vom Durchschnitt ab.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Regionale SEO</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Werde in St. Pölten gefunden, wo immer nach dir gesucht wird.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-stpoelten.jpg" alt="Andreas Hofer Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Andreas Hofer</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        „Andreas Sturm ist sehr kompetent. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann bestens weiter empfehlen!“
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

        <RegionalPricingStrip cityName="St. Pölten & NÖ Mitte" />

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
