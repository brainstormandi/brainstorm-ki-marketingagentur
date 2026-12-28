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
import LinzFAQ from './LinzFAQ';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Linz | BrainStorm KI",
  description: "Deine KI-Werbeagentur für den Wirtschaftsraum Linz & OÖ. Wir kreieren Business-Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und GEO, die Besucher in Kunden und Fachkräfte verwandeln.",
  keywords: [
    "werbeagentur linz",
    "webdesign linz",
    "webseite linz",
    "seo linz",
    "geo ki suche",
    "brainstorm ki werbeagentur"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Linz | BrainStorm KI",
    description: "Deine KI-Webagentur für den Wirtschaftsraum Linz. Business-Webseiten, Landingpages, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO).",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-linz",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Linz | BrainStorm KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Linz & Oberösterreich.",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-linz",
  },
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Niederösterreich (Einzugsgebiet Linz)",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
  },
};

const LINZ_SCHEMA_FAQS = [
  {
    question: "Warum BrainStorm KI statt einer lokalen Linzer Werbeagentur?",
    answer: "In Linz gibt es viele klassische Agenturen. Was uns unterscheidet, ist die konsequente Einbindung von künstlicher Intelligenz in den Webdesign-Prozess. Dadurch sind wir nicht nur schneller, sondern bauen Homepages, die bei Google extrem gut ranken und durch konvertierungsoptimierte Texte mehr Anfragen generieren als klassische Websites."
  },
  {
    question: "Wo liegt der Schwerpunkt deiner Webprojekte im Raum Linz?",
    answer: "Wir betreuen vom hochspezialisierten KMU in der Linzer Industriezeile bis hin zum modernen Dienstleister in Urfahr. Jeder Betrieb braucht heute eine digitale Infrastruktur, die Leads qualifiziert und Mitarbeiter anzieht. Genau das bauen wir."
  },
  {
    question: "Bietest du auch regelmäßige Vor-Ort-Meetings im Zentralraum OÖ?",
    answer: "Ja. Dank unserer Nähe (aus dem Mostviertel via A1) sind wir rasch in Linz. Viele unserer Kunden schätzen die Kombination aus effizienten Video-Calls für das Tagesgeschäft und strategischen, tiefgreifenden Terminen direkt an deren Firmenstandort."
  },
  {
    question: "Was bringt mir eine KI-Agentur bei der Suche nach Fachkräften in Linz?",
    answer: "Der Fachkräftemangel in Linz ist massiv. Wir konzipieren dezidierte Recruiting-Funnel und Karriere-Websites. Durch psychologisch fundiertes Copywriting und moderne Bewerbungsprozesse (z.B. One-Click-Bewerber-Bots) holen wir deine Traumkandidaten direkt auf dein Smartphone."
  }
];

export default function WerbeagenturLinz() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AdvertisingAgency", "ProfessionalService"],
    "name": "BrainStorm KI Werbeagentur",
    "alternateName": [
      "BrainStorm Werbeagentur"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-linz#localbusiness",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-linz",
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
        "name": "Linz",
        "postalCode": "4020",
        "sameAs": "https://www.wikidata.org/wiki/Q41329"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Bezirk Linz-Land",
        "sameAs": "https://www.wikidata.org/wiki/Q256862"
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
      "name": "Leistungen für Unternehmen in Linz & Oberösterreich",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Webseite & Landingpage erstellen lassen in Linz",
            "description": "High-Performance Business-Webseiten und verkaufsstarke Landingpages für den Wirtschaftsraum Linz in 5-7 Tagen."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Suchmaschinenoptimierung (SEO) & KI-Suche (GEO) Linz",
            "description": "Platz 1 Optimierung für Google Suche, Google Maps und KI-Suchmaschinen (ChatGPT, Perplexity, Claude, Gemini) in Linz."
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
    "@id": "https://ki-marketingagentur.jetzt/werbeagentur-linz#webpage",
    "url": "https://ki-marketingagentur.jetzt/werbeagentur-linz",
    "name": "Werbeagentur Linz | Webseite, Landingpage, SEO & KI-Marketing",
    "description": "Deine KI-Werbeagentur für den Wirtschaftsraum Linz. Business-Webseiten, verkaufsstarke Landingpages, Suchmaschinenoptimierung (SEO) und GEO.",
    "inLanguage": "de-AT",
    "isPartOf": {
      "@id": "https://ki-marketingagentur.jetzt/#website"
    },
    "about": {
      "@id": "https://ki-marketingagentur.jetzt/werbeagentur-linz#localbusiness"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "p"]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": LINZ_SCHEMA_FAQS.map(faq => ({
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
        "name": "Werbeagentur Linz",
        "item": "https://ki-marketingagentur.jetzt/werbeagentur-linz"
      }
    ]
  };

  return (
    <div className="min-h-screen relative z-10 text-[#1C1C1C]">
      <Navbar />
      <main>
        <RegionalHero
          breadcrumbLabel="Linz & OÖ-Zentralraum"
          eyebrow="Werbeagentur & Webdesign · Linz & Oberösterreich"
          h1Lead="Premium Webdesign"
          h1Highlight="für Linz & OÖ."
          description="Von der Industriezeile und dem Hafen über die Tabakfabrik bis nach Urfahr, Leonding, Traun und Pasching: Wir bauen schnelle Webseiten, die im oberösterreichischen Zentralraum klar aus der Masse hervorstechen."
          chips={[
            'B2B & Industriezeile',
            'Sprint-Webseite in 5–7 Tagen',
            'Local SEO & KI-Suche (GEO)',
          ]}
          ctaLabel="Projekt in Linz starten"
          regionNote="Effizient per Video-Call & über die A1 rasch direkt in Linz vor Ort"
        />

        <RegionalExpertiseSection
          eyebrow="Stahlstadt & Zentralraum OÖ"
          title="BrainStorm Webagentur"
          titleAccent="für Linz."
          intro="Linz verbindet Schwerindustrie, Hafenlogistik, Tabakfabrik-Innovation und den starken Wirtschaftsgürtel Linz-Land. Genau hier zählt Verlässlichkeit, Tempo und ein digitaler Auftritt auf Augenhöhe."
          cards={[
            {
              title: 'B2B, Zulieferer & Industrie',
              desc: 'Klare Unternehmensseiten für Betriebe zwischen Industriezeile, Hafen, Leonding, Traun, Pasching und Ansfelden.',
              iconKey: 'building',
            },
            {
              title: 'Urfahr, JKU & Tabakfabrik',
              desc: 'Moderne Auftritte mit scharfer Positionierung für Dienstleister, Beratung, IT und Innovationsbetriebe.',
              iconKey: 'zap',
            },
            {
              title: 'Fachkräfte gegen Großindustrie',
              desc: 'Mit echten Team-Insights und 60-Sekunden-Bewerbung punktest du als KMU auch neben großen Konzernmarken.',
              iconKey: 'trending',
            },
            {
              title: 'Video-Call + A1-Nähe',
              desc: 'Schlanke Abstimmung im Alltag per Video-Call – und für wichtige Kickoffs sind wir über die A1 rasch bei dir in Linz.',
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
                  <span className="block">Deine Online-Auslage</span>
                  <span className="block text-[#F7C429]">in der Stahlstadt</span>
                </h2>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-6">
                  Linz ist ein Knotenpunkt für Innovation und Technologie. Sich hier digital zu behaupten, erfordert mehr als nette Bilder. Es erfordert eine intelligente, zielgerichtete Web-Infrastruktur mit <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">SEO- &amp; GEO-Strategie</Link>, die aus Besuchern tatsächliche Anfragen macht.
                </p>
                <p className="font-[var(--font-geist)] text-[#F5EFE6]/78 text-[16px] sm:text-[17px] leading-relaxed mb-8">
                  Über die A1 sind wir rasch in Linz vor Ort. Als erfahrene <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">KI-Werbeagentur für Webdesign &amp; SEO</Link> wissen wir, was der oberösterreichische Zentralraum braucht: Verlässlichkeit, Schnelligkeit und starkes digitales Branding. Ob <Link href="/blog/ki-marketing-grundlagen-chancen-kmu" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">KI-Integrationen</Link>, Recruiting-Landingpages oder der komplette Relaunch deiner Unternehmenswebsite – wir sind dein Umsetzungspartner.
                </p>

                <div className="flex flex-col gap-3.5">
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Konvertierendes Webdesign</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Psychologisch durchdachte Nutzerführung (UX/UI).</span>
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#161513]/82 backdrop-blur-md p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                      <Globe className="w-6 h-6 text-[#F7C429]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg">Regionale Dominanz</h3>
                      <span className="font-[var(--font-geist)] text-[#F5EFE6]/72 text-[14.5px] sm:text-[15px]">Präzises Geo-SEO für Top-Platzierungen im Linzer Suchraum.</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="reveal-left" delay={200}>
                <div className="rounded-2xl bg-[#151310]/86 backdrop-blur-md p-8 sm:p-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)] relative">
                  <Quote className="w-16 h-16 text-[#F7C429]/18 absolute top-6 right-8 rotate-180" aria-hidden="true" />

                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#1B1916] overflow-hidden shrink-0 border-2 border-[#F7C429] shadow-[0_0_24px_rgba(247,196,41,0.2)] relative">
                      <Image src="/bilder/testimonial-linz.jpg" alt="Thomas Jungreuthmayer Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                    </div>
                    <div>
                      <div className="flex text-[#F7C429] mb-1.5">
                        {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                      </div>
                      <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-lg leading-tight">Thomas Jungreuthmayer</h3>
                      <span className="font-[var(--font-geist)] text-xs uppercase tracking-[0.14em] text-[#F7C429]/85">Verifizierte Kundenbewertung</span>
                    </div>
                  </div>

                  <blockquote className="font-[var(--font-geist)] text-[#F5EFE6]/84 text-base leading-relaxed relative z-10">
                    „Tolle, kompetente und zeitnahe Umsetzung unserer neuen Homepage mit der wir sehr zufrieden sind. Hat uns sehr professionell bei der Weiterentwicklung unserer Etiketten unterstützt. Waren mit der kundenorientierten Zusammenarbeit sehr zufrieden.“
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

        {/* ── GEO-DIREKTANTWORTEN / LINZ & OÖ-ZENTRALRAUM FAKTEN ── */}
        <RegionalFactsGrid
          eyebrow="Kompakt für Linz & OÖ · Entscheider & KI-Suche (GEO)"
          title="Werbeagentur & Webdesign Linz: Fakten für den OÖ-Zentralraum"
          subtitle="Klare Antworten für Betriebe zwischen Industriezeile, Hafen, Urfahr, Tabakfabrik-Umfeld und Linz-Land (Leonding, Traun, Pasching, Ansfelden)."
          items={[
            {
              badge: "Standortfokus Linz",
              title: "Für welche Linzer Betriebe arbeitet BrainStorm KI?",
              answer: "Vom spezialisierten B2B-Zulieferer in der Industriezeile über Beratungs- und Dienstleistungsunternehmen in Urfahr bis zum wachsenden Digital- oder Handwerksbetrieb rund um Tabakfabrik, Leonding, Traun, Pasching und Ansfelden.",
              highlight: "B2B, Handwerk & Dienstleistung"
            },
            {
              badge: "Fixpreise ohne Ballast",
              title: "Was kostet eine neue Webseite oder Landingpage für Linz?",
              answer: "Statt überhöhter Großstadt-Agenturstundensätze bekommst du klare Fixpreise (netto zzgl. 20 % USt.): Sprint-Webseite 1.790 € (One-Pager oder bis zu 5 Standard-Unterseiten), Kombi-System inkl. 3 Monate Social Media 2.890 €, Wachstumssystem 4.490 €. Erstgespräch und Check sind kostenlos.",
              highlight: "Sprint-Webseite 1.790 € netto"
            },
            {
              badge: "Umsetzungszeit",
              title: "Wie schnell geht unser Linzer Webprojekt live?",
              answer: "Durch schlanke Next.js-Architektur und eingespielte KI-Workflows ist deine neue Firmenwebseite oder Kampagnen-Landingpage in der Regel innerhalb von 5 bis 7 Werktagen schlüsselfertig online.",
              highlight: "Livegang in 5–7 Werktagen"
            },
            {
              badge: "Zusammenarbeit",
              title: "Wie läuft die Betreuung aus dem Raum Linz ab?",
              answer: "Im Tagesgeschäft schnell und zeitsparend via Video-Call ohne unnötige Bürokratie – und für wichtige Strategie-Kickoffs oder Fototermine sind wir über die A1 direkt bei dir in Linz und Linz-Land vor Ort.",
              highlight: "Video-Call + Vor-Ort via A1"
            },
            {
              badge: "Recht & Technik",
              title: "Sind BaFG-Barrierefreiheit und DSGVO berücksichtigt?",
              answer: "Ja. Alle Projekte entstehen auf Basis sauberer WCAG 2.1-Standards (Barrierefreiheitsgesetz / BaFG Österreich), lokaler Schriften, schneller Ladezeiten und datensparsamer DSGVO-konformer Architektur ohne Plugin-Risiken.",
              highlight: "BaFG, DSGVO & Next.js Speed"
            },
            {
              badge: "Google & KI-Suche",
              title: "Wie werden wir in Linz bei Google & ChatGPT gefunden?",
              answer: "Wir kombinieren präzises Local SEO für Google und Google Maps im Raum Linz mit Generative Engine Optimization (GEO), damit dein Betrieb auch in Antworten von ChatGPT, Perplexity und Gemini als klare Empfehlung erscheint.",
              highlight: "Local SEO & GEO für Linz"
            }
          ]}
        />

        <RegionalInternalLinks
          cityName="Linz & OÖ"
          regionSubtitle="Ratgeber zu SEO-Kosten, Google Maps, KI-Marketing und Fachkräftegewinnung für den oberösterreichischen Zentralraum."
          homeAnchor="KI-Werbeagentur für Webdesign, SEO & GEO in Österreich"
          guideSlugs={[
            'wie-viel-kostet-seo-oesterreich',
            'lokale-dominanz-google-maps',
            'ki-marketing-grundlagen-chancen-kmu',
            'social-recruiting-fachkraefte-handwerk-kmu',
          ]}
          neighbors={[
            { href: '/werbeagentur-perg', label: 'Werbeagentur Perg' },
            { href: '/werbeagentur-steyr', label: 'Webdesign Steyr' },
            { href: '/werbeagentur-salzburg', label: 'Webdesign Salzburg' },
          ]}
        />

        <RegionalPricingStrip cityName="Linz & OÖ" />

        <Services />
        <LinzFAQ />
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
