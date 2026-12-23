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
import PergFAQ from './PergFAQ';
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur Perg | Webseite, Landingpage, SEO & KI für das Mühlviertel",
  description: "Deine KI-Werbeagentur für Perg, das Machland und das Mühlviertel! Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO). Jetzt anfragen!",
  keywords: [
    "werbeagentur perg",
    "webseite perg",
    "landingpage perg",
    "landingpage erstellen lassen perg",
    "webdesign perg",
    "homepage perg",
    "webseite erstellen lassen perg",
    "homepage erstellen lassen perg",
    "webagentur perg",
    "seo agentur perg",
    "suchmaschinenoptimierung perg",
    "seo perg",
    "geo perg",
    "ki suche perg",
    "ki werbeagentur perg",
    "ki agentur perg",
    "social recruiting perg",
    "mitarbeitergewinnung perg",
    "werbeagentur mühlviertel",
    "werbeagentur machland",
    "werbeagentur schwertberg",
    "werbeagentur mauthausen"
  ],
  openGraph: {
    title: "Werbeagentur Perg | Webseite, Landingpage, SEO & KI für das Mühlviertel",
    description: "Deine KI-Werbeagentur für das Machland und Perg! Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit.",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-perg",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur Perg | Webseite, Landingpage, SEO & KI für das Mühlviertel",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Perg & das Machland.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-perg",
  },
  other: {
    "geo.region": "AT-4",
    "geo.placename": "Perg, Mühlviertel, Oberösterreich",
    "geo.position": "48.2505;14.6353",
    "ICBM": "48.2505, 14.6353",
  },
};

const PERG_SCHEMA_FAQS = [
  {
    question: "Warum reicht eine günstige Baukasten-Homepage in der Region Perg heute oft nicht mehr?",
    answer: "Weil der Markt im Machland und Mühlviertel hart umkämpft ist. Potenzielle Kunden oder neue Mitarbeiter entscheiden online in Millisekunden. Wenn deine Webseite langsam lädt, auf Smartphones schlecht funktioniert oder unprofessionell wirkt, wechseln Besucher im Raum Perg sofort und unwiederbringlich zu deinen Mitbewerbern."
  },
  {
    question: "Arbeitest du als Online Agentur auch persönlich mit Betrieben im Bezirk?",
    answer: "Ja! Virtuelle Effizienz ist gut, echte Nähe ist besser. Unser Außendienst ist im Gebiet Machland, Perg und bis nach Grein flexibel unterwegs. Wir lieben es, Webdesign-Ziele bei einem Kaffee direkt mit dir am Tisch zu skizzieren oder effizient via Video-Call abzuklären."
  },
  {
    question: "Müssen wir die Texte für die neue Homepage selbst schreiben?",
    answer: "Nein, ganz im Gegenteil. Als KI-Vorreiter nutzen wir als Werbeagentur modernste Technologien, um verkaufspsychologisch optimierte und branchenspezifische Inhalte für deine Region zu kreieren. Wir nehmen dir also die lästige Textarbeit vollständig ab."
  },
  {
    question: "Ich haben bereits eine in die Jahre gekommene Webseite. Bietest du Relaunches an?",
    answer: "Selbstverständlich. Wir analysieren deine alte Homepage, retten was für Google wichtig ist (Rankings), und verpacken den Rest in ein extrem schnelles, völlig neues und vor allem konvertierendes Web-Gewand."
  }
];

export default function WerbeagenturPerg() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO Perg",
    "alternateName": [
      "Werbeagentur Perg",
      "Webagentur Perg",
      "SEO Agentur Perg",
      "KI Werbeagentur Perg"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-perg#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-perg",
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
      "latitude": 48.2505,
      "longitude": 14.6353
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Perg",
        "postalCode": "4320",
        "sameAs": "https://www.wikidata.org/wiki/Q256901"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Bezirk Perg",
        "sameAs": "https://www.wikidata.org/wiki/Q256895"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Mühlviertel",
        "sameAs": "https://www.wikidata.org/wiki/Q255447"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Oberösterreich",
        "sameAs": "https://www.wikidata.org/wiki/Q41967"
      }
    ],
    "knowsAbout": [
      "Werbeagentur Perg",
      "Webseite Perg",
      "Landingpage Perg",
      "Webdesign Perg",
      "Homepage erstellen Perg",
      "Suchmaschinenoptimierung (SEO) Perg",
      "Generative Engine Optimization (GEO) Perg",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung Perg",
      "Social Recruiting & Mitarbeitergewinnung Perg"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Leistungen für Unternehmen im Bezirk Perg & Mühlviertel",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Perg",
            "description": "Verkaufsstarke Firmen-Webseiten und High-Converting Landingpages für Betriebe in Perg, Schwertberg, Mauthausen und Grein in 5-7 Tagen."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Perg",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) im Bezirk Perg."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-perg#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-perg",
    "name": "Werbeagentur Perg | Webseite, Landingpage, SEO & KI für das Mühlviertel",
    "description": "Deine KI-Werbeagentur für das Machland und Perg! Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-perg#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": PERG_SCHEMA_FAQS.map(faq => ({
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
        "name": "Werbeagentur Perg",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-perg"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Perg & Machland"
          eyebrow="Werbeagentur & Webdesign · Perg, Machland & Mühlviertel"
          h1Lead="High-End Webdesign"
          h1Highlight="für Perg & Machland."
          description="Vom Perger Hauptplatz über Schwertberg und Mauthausen bis nach Grein und in den Strudengau: Wir bauen schnelle Webseiten für starke Familienbetriebe zwischen Donau und Mühlviertel."
          chips={[
            'Machland & Strudengau',
            'Sprint-Webseite in 5–7 Tagen',
            'Local SEO & Recruiting',
          ]}
          ctaLabel="Projekt in Perg starten"
          regionNote="Über die Donaubrücke rasch verbunden · Video-Call oder Vor-Ort nach Wunsch"
        />

        <RegionalExpertiseSection
          eyebrow="Machland & Unteres Mühlviertel"
          title="Dein Partner für"
          titleAccent="Webseiten im Machland."
          intro="Starke Bau-, Handwerks- und Steinbetriebe prägen den Bezirk Perg. Wir sorgen dafür, dass deine Handschlagqualität auch online sichtbar wird – und gute Leute in der Region bleiben."
          cards={[
            {
              title: 'Bau, Handwerk & Mittelstand',
              desc: 'Verkaufsstarke Webseiten für Familienbetriebe in Perg, Schwertberg, Mauthausen, Naarn und Baumgartenberg.',
              iconKey: 'building',
            },
            {
              title: 'Donauraum & Strudengau',
              desc: 'Regionales SEO für das gesamte untere Mühlviertel – damit dich Kunden diesseits und jenseits der Donau finden.',
              iconKey: 'map',
            },
            {
              title: 'Pendler in der Region halten',
              desc: 'Mit klaren Arbeitgeber-Seiten und 60-Sekunden-Bewerbung holst du Fachkräfte, die nicht nach Linz pendeln wollen.',
              iconKey: 'trending',
            },
            {
              title: 'Persönlich statt Callcenter',
              desc: 'Ein fester Ansprechpartner auf Augenhöhe, klare Fixpreise und schnelle Umsetzung über Video-Call oder vor Ort.',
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
<span className="font-sans block text-[#1C1C1C] pb-2">Bezirkshauptstadt</span>
</h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     Der Bezirk Perg ist wirtschaftlich florierend und enorm wettbewerbsintensiv. Egal ob du Handwerker aus Schwertberg, Dienstleister am Perger Hauptplatz oder ein Industriezulieferer aus Grein bist – deine <Link href="/blog/warum-ladezeit-wichtig-ist" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">blitzschnelle, DSGVO-sichere Webseite</Link> muss makellos sitzen.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Ob bei einem Vor-Ort-Termin direkt im Raum Perg oder völlig flexibel via Video-Call – als spezialisierte <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">KI-Werbeagentur für Webdesign &amp; SEO</Link> sorgen wir dafür, dass dein Webauftritt nicht nur ästhetisch glänzt, sondern durch <Link href="/blog/lokale-dominanz-google-maps" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Google Maps &amp; Local SEO</Link> Kunden und Bewerber generiert.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <TrendingUp className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Wettbewerbsvorteil</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Überflügle deine Konkurrenz mit klarem, modernem UX/UI Design.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Regionale SEO</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Werde exakt dort gefunden, wo deine Zielgruppe nach dir sucht.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-perg.jpg" alt="Thomas Hinterreiter Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Thomas Hinterreiter</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        „Die Jobpage und die dazugehörigen Bewerbungen funktionieren perfekt! Immer schnell und professionell!“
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
          eyebrow="Kompakt für Perg & Machland · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign Perg: Fakten für Machland & Mühlviertel"
          subtitle="Klare Antworten für Betriebe zwischen Perger Hauptplatz, Schwertberg, Mauthausen, Naarn, Grein und Strudengau."
          items={[
            {
              badge: "Bezirk Perg & Donau",
              title: "Welche Betriebe im Bezirk Perg betreut ihr?",
              answer: "Wir unterstützen Handwerk, Bau-, Stein-, Handels- und Dienstleistungsbetriebe in Perg, Schwertberg, Mauthausen, Naarn, Baumgartenberg und Grein – von der Firmenwebseite bis zur Bewerbergewinnung.",
              highlight: "Familienbetriebe & Mittelstand"
            },
            {
              badge: "Fixpreise ohne Risiko",
              title: "Was kostet eine Webseite für den Raum Perg?",
              answer: "Transparente Fixpreise (netto zzgl. 20 % USt.): Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Umsetzungszeit",
              title: "Wie schnell geht unsere neue Webseite online?",
              answer: "Mit Next.js und schlanken KI-Workflows geht dein neuer Auftritt in ca. 5 bis 7 Tagen schlüsselfertig live – inklusive Texten, mobilem Layout und Anfrage-Setup.",
              highlight: "Livegang in 5–7 Tagen"
            },
            {
              badge: "Nähe über die Donau",
              title: "Wie läuft die Betreuung für Perg & Strudengau ab?",
              answer: "Schnell und direkt via Video-Call – und über die Donaubrücken Mauthausen oder Grein sind wir von Seitenstetten in rund 35 Minuten auch persönlich für Kickoffs bei dir im Betrieb.",
              highlight: "Video-Call + 35 Min. über die Donau"
            },
            {
              badge: "Pendler & Recruiting",
              title: "Wie halten Betriebe im Machland ihre Fachkräfte?",
              answer: "Viele gute Leute aus dem Bezirk Perg pendeln nach Linz. Mit starken Arbeitgeber-Seiten und 60-Sekunden-Bewerbungen erreichst du genau jene Fachkräfte, die lieber wohnortnah arbeiten möchten.",
              highlight: "Wohnortnahe Fachkräfte gewinnen"
            },
            {
              badge: "Google & KI-Suche",
              title: "Wie werden wir im Machland bei Google & KI gefunden?",
              answer: "Durch starkes Local SEO, Google-Maps-Optimierung für Perg bis Grein, BFSG-2025-Basis sowie GEO (Schema.org & Antwortblöcke) für ChatGPT, Perplexity und Gemini.",
              highlight: "Local SEO & GEO fürs Mühlviertel"
            }
          ]}
        />

        <RegionalPricingStrip cityName="Perg & Machland" />

        <RegionalInternalLinks
          cityName="Perg & Machland"
          regionSubtitle="Praxiswissen zu Ladezeit, Datenschutz, Storytelling und lokaler Sichtbarkeit für den Bezirk Perg."
          homeAnchor="BrainStorm KI Werbeagentur für Webdesign & SEO"
          guideSlugs={[
            'warum-ladezeit-wichtig-ist',
            'schluss-mit-abmahn-angst-datenschutz-kmu',
            'emotionale-geschichten-schluessel-zu-mehr-kaeufen',
            'lokale-dominanz-google-maps',
          ]}
          neighbors={[
            { href: '/werbeagentur-linz', label: 'SEO & Werbeagentur Linz' },
            { href: '/werbeagentur-amstetten', label: 'Webdesign Amstetten' },
            { href: '/werbeagentur-steyr', label: 'Webdesign Steyr' },
          ]}
        />

        <Services />
        <PergFAQ />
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
