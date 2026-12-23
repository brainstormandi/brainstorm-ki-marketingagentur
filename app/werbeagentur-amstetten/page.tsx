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
import AmstettenFAQ from './AmstettenFAQ';
import { AMSTETTEN_FAQS } from './amstettenData';
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur Amstetten | Webseite, Landingpage, SEO & KI | BrainStorm",
  description: "Professionelle Webseite & verkaufsstarke Landingpage in Amstetten erstellen lassen. BrainStorm KI Werbeagentur: Dein lokaler Partner für Webdesign, Suchmaschinenoptimierung (SEO), GEO & KI-Marketing im Mostviertel. Live in 5-7 Tagen!",
  keywords: [
    "werbeagentur amstetten",
    "webseite amstetten",
    "landingpage amstetten",
    "landingpage erstellen lassen amstetten",
    "webdesign amstetten",
    "homepage amstetten",
    "webseite erstellen lassen amstetten",
    "homepage erstellen lassen amstetten",
    "webdesigner amstetten",
    "webagentur amstetten",
    "seo agentur amstetten",
    "suchmaschinenoptimierung amstetten",
    "seo amstetten",
    "geo amstetten",
    "ki suche amstetten",
    "ki werbeagentur amstetten",
    "ki agentur amstetten",
    "social recruiting amstetten",
    "mitarbeitergewinnung amstetten",
    "online marketing amstetten",
    "werbeagentur mostviertel",
    "werbeagentur seitenstetten",
    "werbeagentur niederösterreich"
  ],
  openGraph: {
    title: "Werbeagentur Amstetten | Webseite, Landingpage, SEO & KI | BrainStorm",
    description: "Professionelle Webseite & verkaufsstarke Landingpage in Amstetten erstellen lassen. Webdesign, Suchmaschinenoptimierung (SEO), GEO & KI-Marketing im Mostviertel.",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-amstetten",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur Amstetten | Webseite, Landingpage, SEO & KI | BrainStorm",
    description: "Webseite & Landingpage in Amstetten erstellen lassen. SEO, GEO & KI-Marketing in 5-7 Tagen.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-amstetten",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Amstetten, Mostviertel, Niederösterreich",
    "geo.position": "48.1219;14.8721",
    "ICBM": "48.1219, 14.8721",
  },
};

export default function WerbeagenturAmstetten() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO Amstetten",
    "alternateName": [
      "Werbeagentur Amstetten",
      "Webagentur Amstetten",
      "SEO Agentur Amstetten",
      "KI Werbeagentur Amstetten"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten",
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
      "latitude": 48.1219,
      "longitude": 14.8721
    },
    "areaServed": [
      {
        "@type": "City",
        "name": "Amstetten",
        "sameAs": "https://www.wikidata.org/wiki/Q251016",
        "postalCode": "3300"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Bezirk Amstetten",
        "sameAs": "https://www.wikidata.org/wiki/Q132997"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Mostviertel",
        "sameAs": "https://www.wikidata.org/wiki/Q266193"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Niederösterreich",
        "sameAs": "https://www.wikidata.org/wiki/Q42497"
      }
    ],
    "knowsAbout": [
      "Werbeagentur Amstetten",
      "Webseite Amstetten",
      "Landingpage Amstetten",
      "Webdesign Amstetten",
      "Homepage erstellen Amstetten",
      "Suchmaschinenoptimierung (SEO) Amstetten",
      "Generative Engine Optimization (GEO) Amstetten",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung Amstetten",
      "Social Recruiting & Mitarbeitergewinnung Mostviertel",
      "Barrierefreie Webseiten BFSG 2025"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Leistungen für Unternehmen in Amstetten & Mostviertel",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Amstetten",
            "description": "Verkaufsstarke Firmen-Webseiten und High-Converting Landingpages in 5-7 Tagen (Next.js, Mobile-First, BFSG-barrierefrei)."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Amstetten",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) im Raum Amstetten."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "KI-Automatisierung & Social Recruiting Amstetten",
            "description": "Automatisierte Kundenanfragen und 60-Sekunden-Smartphone-Bewerbungsprozesse für Betriebe im Bezirk Amstetten."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten",
    "name": "Werbeagentur Amstetten | Webseite, Landingpage, SEO, GEO & KI | BrainStorm",
    "description": "Professionelle Webseite & verkaufsstarke Landingpage in Amstetten erstellen lassen. Dein lokaler Partner für Webdesign, Suchmaschinenoptimierung (SEO), GEO & KI-Marketing im Mostviertel.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "#geo-fakten h3", "#geo-fakten p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": AMSTETTEN_FAQS.map(faq => ({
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
        "name": "Werbeagentur Amstetten",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-amstetten"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <RegionalHero
          breadcrumbLabel="Amstetten & Mostviertel"
          eyebrow="Werbeagentur & Webdesign · Amstetten & Mostviertel"
          h1Lead="Werbeagentur Amstetten."
          h1Highlight="Webdesign mit Heimvorteil."
          description="Vom Wirtschaftspark Amstetten und CCA bis ins Ybbstal: Wir bauen schlüsselfertige Webseiten für Betriebe im Mostviertel – live in ca. 5–7 Tagen, optimiert für Google, KI-Suche und planbare Anfragen."
          chips={[
            'Vor-Ort in 15 Min.',
            'Sprint-Webseite in 5–7 Tagen',
            'Google & KI-Suche (GEO)',
          ]}
          ctaLabel="Projekt in Amstetten starten"
          regionNote="Direkt aus Seitenstetten · Persönlich bei dir im Betrieb oder per Video-Call"
        />

        {/* MOSTVIERTEL HUB HIGHLIGHTS */}
        <RegionalExpertiseSection
          eyebrow="Mostviertel Hub Amstetten"
          title="Deine Werbeagentur für"
          titleAccent="Amstetten & Region."
          intro="Starke Industrie, ehrliches Handwerk und die Westbahn-Achse zwischen Wien und Linz: Wir kennen die Betriebe zwischen Amstetten, Waidhofen/Ybbs, Hausmening und Mauer – und bauen Auftritte, die wirklich verkaufen."
          cards={[
            {
              title: 'Wirtschafts-Fokus Amstetten',
              desc: 'Webseiten für Handwerk, Bau, Handel & Industrie rund um Wirtschaftspark Amstetten, CCA und Ybbstal.',
              iconKey: 'building',
            },
            {
              title: 'Direkte Vor-Ort-Nähe',
              desc: 'Unser Sitz liegt in Seitenstetten – in nur 15 Minuten sitzen wir persönlich bei dir am Betriebstisch.',
              iconKey: 'map',
            },
            {
              title: 'Westbahn-Achse & Recruiting',
              desc: 'Mit 60-Sekunden-Bewerbungen erreichst du Pendler und Fachkräfte aus dem gesamten Bezirk Amstetten.',
              iconKey: 'trending',
            },
            {
              title: 'SEO & KI-Suche (GEO)',
              desc: 'Sichtbar auf Google Maps im Mostviertel und als klare Empfehlung bei ChatGPT, Perplexity & Gemini.',
              iconKey: 'brain',
            },
          ]}
        />

        {/* SEKTION B: LOKALER BEZUG WEBSEITE & HOMEPAGE MIT CASE STUDY */}
        <section className="py-20 md:py-28 bg-[#F5EFE6] relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <ScrollReveal animation="reveal-right">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] tracking-tight leading-[1.1] py-1 mb-8">
                     <span className="font-sans block">Webseite in Amstetten erstellen lassen:</span>
                     <span className="font-sans block text-[#1C1C1C] pb-2">Dein Partner im Mostviertel</span>
                  </h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     Amstetten ist mit dem Wirtschaftspark, dem CCA und seiner starken Industrie der pulsierende Knotenpunkt im Herzen des Mostviertels. Für erfolgreiche Unternehmen vor Ort reicht eine einfache Visitenkarte im Netz schon lange nicht mehr aus. Es bedarf einer <Link href="/blog/ultimativer-guide-kmu-webseiten-oesterreich" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">hochkonvertierenden Webseite</Link> und starken Homepage-Infrastruktur, um <Link href="/blog/social-recruiting-fachkraefte-handwerk-kmu" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Mitarbeiter zu gewinnen</Link> und Kunden zu überzeugen.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Als deine regionale <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Webdesign &amp; KI-Werbeagentur</Link> sitzen wir direkt nebenan in Seitenstetten im Bezirk Amstetten. Ob bei einem strategischen Vor-Ort-Termin rund um Amstetten, das Ybbstal und Mauthausen oder zeitsparend und unkompliziert per Video-Call – wir richten uns flexibel nach deinem Kalender, um deine neue Website gemeinsam zu planen und erfolgreich umzusetzen.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Monitor className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Individuelles Webdesign</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Perfekte Darstellung auf allen Geräten im Mostviertel.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Handshake className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Persönliche KI-Betreuung</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base">Andreas Sturm berät dich persönlich bei dir vor Ort.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  {/* Real Case Study / Social Proof Block */}
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-amstetten.jpg" alt="Kundenstimme zur Webseite" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Karin Metz</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        &quot;Bei der Brainstorm Werbeagentur ist man in besten Händen was Webseite und Social Media betrifft.
                        Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner. Er weiß mit KI umzugehen, kennt stets die aktuell notwendigen Anpassungen und setzt diese verlässlich um. - und ich kann mich um die Aufträge kümmern, die aufgrund meines guten Außenauftritts hereintrudeln ;-) Danke!&quot;
                     </blockquote>
                  </div>

                  {/* Google Business Link */}
                  <div className="mt-8 flex justify-center w-full">
                     <a 
                       href={GOOGLE_REVIEW_LINK}
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="inline-flex w-full justify-center items-center gap-2 px-8 py-4 bg-white border border-[#1C1C1C]/10 rounded-xl font-bold text-lg text-[#1C1C1C]/80 shadow-sm hover:bg-[#EDE7DB] hover:border-[#1C1C1C]/30 hover:text-[#1C1C1C] transition-all group scale-100 hover:scale-[1.02]"
                     >
                        Besuche unser Google Profil
                        <ExternalLink className="w-5 h-5 text-[#1C1C1C]/75 group-hover:text-[#1C1C1C] transition-transform group-hover:translate-x-1" />
                     </a>
                  </div>
               </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ── GEO-DIREKTANTWORTEN / KI-ZITIERBLOCK (Generative Engine Optimization) ── */}
        <RegionalFactsGrid
          eyebrow="Kompakt für Amstetten · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webseite Amstetten: Die wichtigsten Fakten auf einen Blick"
          subtitle="Strukturierte Antworten für Betriebe zwischen Wirtschaftspark Amstetten, CCA, Ybbstal, Waidhofen/Ybbs, Hausmening und Oed-Oehling."
          items={[
            {
              badge: "Anbieter & Mostviertel",
              title: "Wer erstellt professionelle Webseiten in Amstetten?",
              answer: "Die BrainStorm KI Werbeagentur unter Andreas Sturm mit über 32 Jahren Marketing-Praxis – direkt aus dem Nachbarort Seitenstetten. Spezialisiert auf verkaufsstarke Webseiten, SEO & Social Recruiting für das Mostviertel.",
              highlight: "32 Jahre Praxis · Seitenstetten / Amstetten"
            },
            {
              badge: "Kosten & Fixpreis",
              title: "Was kostet eine Firmen-Webseite in Amstetten?",
              answer: "Transparente Fixpreise (netto zzgl. 20 % USt.) ohne Stundensatz-Risiko: Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Projektdauer",
              title: "Wie schnell ist unsere Amstettner Webseite online?",
              answer: "Dank moderner Next.js-Architektur und eingespielter KI-Workflows geht dein neuer Auftritt in ca. 5 bis 7 Tagen schlüsselfertig live – inklusive Texten, mobilem Design und Anfrage-Setup.",
              highlight: "Schlüsselfertig in 5–7 Tagen"
            },
            {
              badge: "Vor-Ort & Westbahn-Achse",
              title: "Kommt ihr persönlich bei uns in Amstetten vorbei?",
              answer: "Ja. Aus Seitenstetten sind wir in rund 15 Minuten direkt bei dir im Wirtschaftspark Amstetten, im CCA, in Hausmening, Mauer oder Richtung Waidhofen/Ybbs. Zwischenabstimmungen laufen auf Wunsch blitzschnell per Video-Call.",
              highlight: "15 Min. Anfahrt ab Seitenstetten"
            },
            {
              badge: "Recruiting im Bezirk",
              title: "Wie gewinnen Betriebe im Mostviertel heute Fachkräfte?",
              answer: "Über regionale Social-Recruiting-Kampagnen mit 60-Sekunden-Smartphone-Bewerbung erreichen wir auch Pendler entlang der A1- und Westbahn-Achse – ohne Lebenslauf-Hürde und mit spürbar mehr Bewerbungen.",
              highlight: "Pendler entlang A1 & Westbahn erreichen"
            },
            {
              badge: "Google Maps & KI-Suche",
              title: "Wie werden wir in Amstetten bei Google & ChatGPT gefunden?",
              answer: "Durch starkes Local SEO für den Bezirk Amstetten & das Ybbstal, gepflegtes Google-Unternehmensprofil, BFSG-2025-Basis sowie GEO (Schema.org & Antwortblöcke) für direkte Empfehlungen in ChatGPT, Perplexity und Gemini.",
              highlight: "Local SEO & GEO fürs Mostviertel"
            }
          ]}
        />

        <RegionalPricingStrip cityName="Amstetten & Mostviertel" />

        <RegionalInternalLinks
          cityName="Amstetten & Mostviertel"
          regionSubtitle="Tipps zu Webdesign, Fixpreisen, Local SEO und Fachkräftegewinnung für Betriebe im Bezirk Amstetten."
          homeAnchor="KI-Werbeagentur für Webdesign, SEO & GEO in Österreich"
          guideSlugs={[
            'ultimativer-guide-kmu-webseiten-oesterreich',
            'social-recruiting-fachkraefte-handwerk-kmu',
            'mythos-billig-website-foerderung-kostenfalle-kmu',
            'lokale-dominanz-google-maps',
          ]}
          neighbors={[
            { href: '/werbeagentur-steyr', label: 'Webdesign Steyr' },
            { href: '/werbeagentur-perg', label: 'Werbeagentur Perg' },
            { href: '/werbeagentur-st-poelten', label: 'SEO & Webdesign St. Pölten' },
          ]}
        />

        {/* SERVICES & LEISTUNGEN */}
        <Services />

        {/* DETAIL-FAQ ACCORDION */}
        <AmstettenFAQ />

        {/* KONTAKT */}
        <Contact />

        {/* MARQUEE */}
        <IndustryMarquee />
      </main>

      <Footer />
      <AIAssistant />

      <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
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
