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
  title: "Werbeagentur Salzburg | Webseite, Landingpage, SEO & KI-Marketing",
  description: "Deine Experten für Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Salzburg. Live in 5-7 Tagen. Jetzt anfragen!",
  keywords: [
    "werbeagentur salzburg",
    "webseite salzburg",
    "landingpage salzburg",
    "landingpage erstellen lassen salzburg",
    "webdesign salzburg",
    "homepage salzburg",
    "webseite erstellen lassen salzburg",
    "homepage erstellen lassen salzburg",
    "webagentur salzburg",
    "seo agentur salzburg",
    "suchmaschinenoptimierung salzburg",
    "seo salzburg",
    "geo salzburg",
    "ki suche salzburg",
    "ki werbeagentur salzburg",
    "ki agentur salzburg",
    "social recruiting salzburg",
    "mitarbeitergewinnung salzburg",
    "online marketing salzburg",
    "werbeagentur flachgau",
    "werbeagentur hallein"
  ],
  openGraph: {
    title: "Werbeagentur Salzburg | Webseite, Landingpage, SEO & KI-Marketing",
    description: "Deine Experten für Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO) in Salzburg.",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur Salzburg | Webseite, Landingpage, SEO & KI-Marketing",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Salzburg & Region.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-salzburg",
  },
  other: {
    "geo.region": "AT-5",
    "geo.placename": "Salzburg, Österreich",
    "geo.position": "47.8095;13.0550",
    "ICBM": "47.8095, 13.0550",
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
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO Salzburg",
    "alternateName": [
      "Werbeagentur Salzburg",
      "Webagentur Salzburg",
      "SEO Agentur Salzburg",
      "KI Werbeagentur Salzburg"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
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
      "latitude": 47.8095,
      "longitude": 13.0550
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
      "Werbeagentur Salzburg",
      "Webseite Salzburg",
      "Landingpage Salzburg",
      "Webdesign Salzburg",
      "Homepage erstellen Salzburg",
      "Suchmaschinenoptimierung (SEO) Salzburg",
      "Generative Engine Optimization (GEO) Salzburg",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung Salzburg",
      "Social Recruiting & Mitarbeitergewinnung Salzburg"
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
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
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

        <section className="py-20 md:py-28 bg-[#F5EFE6] relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <ScrollReveal animation="reveal-right">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] tracking-tight leading-[1.1] py-1 mb-8">
<span className="font-sans block">Digital erfolgreich</span>
<span className="font-sans block text-[#1C1C1C] pb-2">in der Festspielstadt</span>
</h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     Salzburg steht für Weltklasse – und genau diesen Anspruch sollte auch deine digitale Präsenz widerspiegeln. In einem Markt, der Tradition und Innovation so eng verknüpft wie kaum ein anderer, benötigst du eine Webseite mit <Link href="/blog/verkaufspsychologie-conversion-rate-optimierung" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">verkaufspsychologischer Conversion-Technik</Link> und klarem Vertrauensaufbau.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Ob KMU im Nonntal, innovative Startups in der Science City oder etablierte Betriebe im Umland – als <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">KI-Werbeagentur Österreich</Link> erstellen wir Inhalte mit echtem <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">SEO- &amp; GEO-Fokus</Link>, die nicht nur Google, sondern vor allem deine Kunden in Salzburg überzeugen.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Brain className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">KI-Vorsprung</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Nutze modernste Algorithmen für dein regionales Marketing in Salzburg.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Regionale Dominanz</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Targeting-Strategien, die deine Marke exakt in deiner Zielgruppe platzieren.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-salzbug.png" alt="Marion Bald Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Marion Bald</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        „Brainstorm KI Werbeagentur zählt zu den TOP Adressen wenn es um innovative Lösungen geht. 100% zuverlässig und 100% am neuesten Stand. Zudem äußerst serviceorientiert, was für mich den selben Stellenwert hat wie technisches Know how. Bei Brainstorm kann man sich entspannt zurücklehnen und sicher sein, dass die beste individuelle Lösung gefunden wird. 100 Prozent Weiterempfehlung :-)“
                     </blockquote>
                  </div>

                  <div className="mt-8 flex justify-center w-full">
                     <a href={GOOGLE_REVIEW_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex w-full justify-center items-center gap-2 px-8 py-4 bg-white border border-[#1C1C1C]/10 rounded-xl font-bold text-lg text-[#1C1C1C]/80 shadow-sm hover:bg-[#EDE7DB] hover:border-[#1C1C1C]/30 hover:text-[#1C1C1C] transition-all group scale-100 hover:scale-[1.02]">
                        Besuche unser Google Profil
                        <ExternalLink className="w-5 h-5 text-[#1C1C1C]/75 group-hover:text-[#1C1C1C] transition-transform group-hover:translate-x-1" />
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

        <RegionalPricingStrip cityName="Salzburg" />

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
