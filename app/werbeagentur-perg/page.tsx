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

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Perg | BrainStorm KI",
  description: "Deine KI-Werbeagentur für Perg, das Machland und das Mühlviertel! Moderne Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit (GEO). Jetzt anfragen!",
  keywords: [
    "werbeagentur perg",
    "webdesign perg",
    "webseite perg",
    "seo perg",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Perg | BrainStorm KI",
    description: "Deine KI-Werbeagentur für das Machland und Perg! Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Sichtbarkeit.",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-perg",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Perg | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Perg & das Machland.",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-perg",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Niederösterreich (Einzugsgebiet Perg)",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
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
    "name": "BrainStorm KI Werbeagentur",
    "alternateName": [
      "BrainStorm Werbeagentur"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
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
      "latitude": 48.0353,
      "longitude": 14.6534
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
      "Webdesign & Landingpages",
      "Suchmaschinenoptimierung (SEO)",
      "Generative Engine Optimization (GEO)",
      "Social Recruiting",
      "KI-Videoproduktion",
      "KI-Prozessautomatisierung"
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
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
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
                  <span className="block text-[#F7C429]">Bezirkshauptstadt</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Der Bezirk Perg ist wirtschaftlich florierend und enorm wettbewerbsintensiv. Egal ob du Handwerker aus Schwertberg, Dienstleister am Perger Hauptplatz oder ein Industriezulieferer aus Grein bist – deine <Link href="/blog/warum-ladezeit-wichtig-ist" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">blitzschnelle, DSGVO-sichere Webseite</Link> muss makellos sitzen.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Ob bei einem Vor-Ort-Termin direkt im Raum Perg oder völlig flexibel via Video-Call – als spezialisierte <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">KI-Werbeagentur für Webdesign &amp; SEO</Link> sorgen wir dafür, dass dein Webauftritt nicht nur ästhetisch glänzt, sondern durch <Link href="/blog/lokale-dominanz-google-maps" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">Google Maps &amp; Local SEO</Link> Kunden und Bewerber generiert.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Wettbewerbsvorteil</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Überflügle deine Konkurrenz mit klarem, modernem UX/UI Design.</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Regionale SEO</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Werde exakt dort gefunden, wo deine Zielgruppe nach dir sucht.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-perg.jpg" alt="Thomas Hinterreiter Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Thomas Hinterreiter</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Die Jobpage und die dazugehörigen Bewerbungen funktionieren perfekt! Immer schnell und professionell!“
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

        <RegionalPricingStrip cityName="Perg & Machland" />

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
