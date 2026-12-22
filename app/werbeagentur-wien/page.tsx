import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin, Building2, TrendingUp, Handshake, Globe, Monitor, Rocket, Star, CheckCircle2, Quote, ExternalLink, ShieldCheck, Trophy, Brain, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Services from '../components/Services';
import RegionalInternalLinks from '../components/RegionalInternalLinks';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import IndustryMarquee from '../components/IndustryMarquee';
import { AIAssistant, Contact } from './DynamicComponents';
import WienFAQ from './WienFAQ';
import { GOOGLE_REVIEW_LINK } from '../constants';

export const metadata: Metadata = {
  title: "Werbeagentur & Webdesign Wien | Webseite, Landingpage, SEO & KI",
  description: "Webseiten und verkaufsstarke Landingpages auf Großstadtniveau für Wien & Umgebung. Innovative KI-Strategien, Suchmaschinenoptimierung (SEO) und KI-Suche (GEO) in 5-7 Tagen!",
  keywords: [
    "werbeagentur wien",
    "webseite wien",
    "landingpage wien",
    "landingpage erstellen lassen wien",
    "webdesign wien",
    "homepage wien",
    "webseite erstellen lassen wien",
    "homepage erstellen lassen wien",
    "webagentur wien",
    "seo agentur wien",
    "suchmaschinenoptimierung wien",
    "seo wien",
    "geo wien",
    "ki suche wien",
    "ki werbeagentur wien",
    "ki agentur wien",
    "social recruiting wien",
    "mitarbeitergewinnung wien",
    "online marketing wien",
    "werbeagentur mödling",
    "werbeagentur schwechat"
  ],
  openGraph: {
    title: "Werbeagentur & Webdesign Wien | Webseite, Landingpage, SEO & KI",
    description: "Webseiten und verkaufsstarke Landingpages auf Großstadtniveau für Wien & Umgebung. Suchmaschinenoptimierung (SEO) & KI-Sichtbarkeit (GEO).",
    url: "https://ki-marketingagentur.jetzt/werbeagentur-wien",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Werbeagentur & Webdesign Wien | Webseite, Landingpage, SEO & KI",
    description: "Webseiten, Landingpages, SEO, GEO & KI-Marketing für Wien & Umgebung.",
    images: ["https://ki-marketingagentur.jetzt/bilder/logo.png"],
  },
  alternates: {
    canonical: "https://ki-marketingagentur.jetzt/werbeagentur-wien",
  },
  other: {
    "geo.region": "AT-9",
    "geo.placename": "Wien, Österreich",
    "geo.position": "48.2082;16.3738",
    "ICBM": "48.2082, 16.3738",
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
    "name": "BrainStorm KI Werbeagentur, Webdesign & SEO Wien",
    "alternateName": [
      "Werbeagentur Wien",
      "Webagentur Wien",
      "SEO Agentur Wien",
      "KI Werbeagentur Wien"
    ],
    "image": "https://ki-marketingagentur.jetzt/bilder/logo.png",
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
      "latitude": 48.2082,
      "longitude": 16.3738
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
      "Werbeagentur Wien",
      "Webseite Wien",
      "Landingpage Wien",
      "Webdesign Wien",
      "Homepage erstellen Wien",
      "Suchmaschinenoptimierung (SEO) Wien",
      "Generative Engine Optimization (GEO) Wien",
      "KI-Suche Optimierung (ChatGPT, Perplexity, Gemini)",
      "KI-Marketing & Prozessautomatisierung Wien",
      "Social Recruiting & Mitarbeitergewinnung Wien"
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
    "name": "Werbeagentur & Webdesign Wien | Webseite, Landingpage, SEO & KI",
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
    <div className="min-h-screen bg-[#F5EFE6] text-[#1C1C1C]">
      <Navbar />
      <main>
        <section className="relative min-h-screen flex items-center overflow-hidden pt-36 sm:pt-36 lg:pt-40 pb-20">
            <div className="absolute inset-0 z-0 overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-hidden="true"
                    className="w-full h-full object-cover scale-[1.25] object-[30%_center] md:object-[0%_center]"
                >
                    <source src="/video/ki-werbeagentur-brainstorm-hero-video.mp4" type="video/mp4" />
                </video>
                {/* Clean Horizontal Blending Gradient */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #F5EFE6 0%, #F5EFE6 30%, rgba(245, 239, 230, 0.95) 45%, rgba(245, 239, 230, 0.6) 70%, transparent 100%)' }} />
                {/* Gentle Bottom Fade */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(245, 239, 230, 0.6) 0%, rgba(245, 239, 230, 0) 15%, rgba(245, 239, 230, 0) 75%, #F5EFE6 100%)' }} />
            </div>

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 w-full">
                <div className="max-w-2xl xl:max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/80 backdrop-blur-sm text-[#1C1C1C] font-bold text-xs mb-6 sm:mb-8 uppercase tracking-widest border border-[#1C1C1C]/10 shadow-sm animate-reveal-down">
                        <MapPin className="w-4 h-4 text-[#F7C429]" />
                        Webdesign & KI-Marketing für Wien
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-[var(--font-vollkorn)] font-medium text-[#1C1C1C] tracking-tight leading-[1.05] mb-6 animate-reveal-up">
                       High-End Webdesign <br />
                       <span className="text-[#1C1C1C] relative inline-block">
                           für Wien & Umgebung
                           <span className="absolute bottom-[10%] left-0 right-0 h-[25%] bg-[#F7C429]/20 -z-10 skew-x-[-15deg]" />
                       </span>
                    </h1>

                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed max-w-lg mb-8 animate-reveal-up reveal-delay-200">
                       Der Markt in der Hauptstadt verzeiht keine Fehler. Beeindrucke deine Wiener Zielgruppe mit Webseiten, die messbar besser performen.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10 animate-reveal-up reveal-delay-300">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Globe className="w-5 h-5 text-[#F7C429]" />
                            <span>KI-Landingpages</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Monitor className="w-5 h-5 text-[#F7C429]" />
                            <span>Business Webseiten</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Rocket className="w-5 h-5 text-[#F7C429]" />
                            <span>Digitale Sichtbarkeit</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 animate-reveal-up reveal-delay-500">
                         <a href="#contact" className="btn-primary py-4 px-8 group">
                             Projekt in Wien starten
                             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                         </a>
                    </div>

                    <div className="mt-14 flex flex-wrap items-center gap-6 sm:gap-10 animate-reveal-up reveal-delay-600">
                        <a href={GOOGLE_REVIEW_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 group">
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, s) => (
                                    <Star key={s} className="w-4 h-4 fill-[#F7C429] text-[#F7C429]" />
                                ))}
                            </div>
                            <span className="text-sm font-bold text-[#1C1C1C] group-hover:text-[#1C1C1C] transition-colors">
                                <strong className="tabular-nums">5.0</strong> Google-Rating
                            </span>
                        </a>
                        <div className="w-px h-4 bg-[#1C1C1C]/20 hidden sm:block"></div>
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1C1C1C]/90">
                            <ShieldCheck className="w-4 h-4 text-[#F7C429]" />
                            100% DSGVO
                        </div>
                        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1C1C1C]/90">
                            <Trophy className="w-4 h-4 text-[#F7C429]" />
                            32 Jahre Erfahrung
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="py-20 bg-[#EDE7DB] border-y border-[#1C1C1C]/10">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F7C429]/20 text-[#1C1C1C] font-bold text-[10px] uppercase tracking-widest mb-4 border border-[#F7C429]/40">
                            Local Expertise
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] tracking-tight leading-tight mb-6">
                            Dein Webdesign-Partner <br className="hidden sm:block" />
                            <span className="text-[#1C1C1C]">für den Standort Wien</span>
                        </h2>
                        <p className="text-[#1C1C1C]/70 text-lg leading-relaxed mb-8 font-[var(--font-inter)]">
                            Wir kombinieren Agentur-Expertise auf Metropol-Niveau mit der Effizienz moderner KI-Prozesse. Das Ergebnis: Webseiten, die in Wien wirklich herausstechen.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "Wiener Markt", desc: "Konvertierende Landingpages für das hart umkämpfte Umfeld.", icon: <Building2 className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "KI-Power", desc: "Smarte Chatbots und automatisierte Marketing-Funnels.", icon: <Brain className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Effizienz", desc: "Premium-Qualität zu fairen, regionalen Business-Preisen.", icon: <Zap className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Digital-First", desc: "Nahtlose Abstimmung via Video-Call ohne Zeitverlust.", icon: <Handshake className="w-5 h-5 text-[#F7C429]" /> },
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-white rounded-2xl border border-[#1C1C1C]/10 shadow-sm hover:border-[#F7C429]/40 transition-colors group">
                                <div className="w-10 h-10 rounded-xl bg-[#F5EFE6] flex items-center justify-center mb-4 group-hover:bg-[#F7C429]/10 transition-colors">
                                    {item.icon}
                                </div>
                                <h3 className="font-bold text-[#1C1C1C] mb-2">{item.title}</h3>
                                <p className="text-sm text-[#1C1C1C]/75 leading-relaxed font-[var(--font-inter)]">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <section className="py-20 md:py-28 bg-[#F5EFE6] relative">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <ScrollReveal animation="reveal-right">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1C1C] tracking-tight leading-[1.1] py-1 mb-8">
<span className="font-sans block">Digital erfolgreich</span>
<span className="font-sans block text-[#1C1C1C] pb-2">im Großraum Wien</span>
</h2>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-6">
                     Egal ob in der Stadt selbst oder im vitalen Speckgürtel im Wiener Becken: Du konkurrierst digital um die besten Fachkräfte und die lukrativsten Kundenaufträge. Eine gewöhnliche Firmenwebseite ohne <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">SEO- und GEO-Strategie</Link> fällt hier sofort durchs Raster.
                  </p>
                  <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed mb-8">
                     Als schlagkräftige <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">KI-Werbeagentur für Webdesign &amp; SEO</Link> haben wir unseren Service digitalisiert. Von der Planung in Videocalls bis zu <Link href="/blog/warum-ladezeit-wichtig-ist" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">blitzschnellen Landingpages</Link> – wir sorgen dafür, dass dein Unternehmen im Großraum Wien sofort gefunden wird und überzeugt.
                  </p>
                  
                  <div className="flex flex-col gap-4 mb-10">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <TrendingUp className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Mitarbeitergewinnung</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Automatisierte Recruiting-Webseiten für den Wiener Arbeitsmarkt.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Lokales SEO</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Mach deinen Betrieb im passenden Wiener Bezirk online zum Platzhirsch.</span>
                        </div>
                     </div>
                  </div>
               </ScrollReveal>

               <ScrollReveal animation="reveal-left" delay={200}>
                  <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#1C1C1C]/10 shadow-sm relative">
                     <Quote className="w-16 h-16 text-[#F7C429]/20 absolute top-6 right-8 rotate-180" />
                     
                     <div className="flex items-center gap-4 mb-6">
                         <div className="w-20 h-20 rounded-full bg-[#EDE7DB] overflow-hidden shrink-0 border-4 border-white shadow-md relative">
                             <Image src="/bilder/testimonial-wien.jpg" alt="Susanne Wolfsohn Kundenstimme" fill className="object-cover object-top" sizes="80px" />
                         </div>
                         <div>
                             <div className="flex text-[#F7C429] mb-1">
                                 {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-[#F7C429]" />)}
                             </div>
                             <h3 className="font-bold text-[#1C1C1C] leading-tight">Susanne Wolfsohn</h3>
                             <span className="text-sm text-[#1C1C1C]/75">Verifizierte Kundenbewertung</span>
                         </div>
                     </div>

                     <blockquote className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed relative z-10">
                        "Andreas Sturm ist sehr kompetent, erledigt Aufträge zu meiner größten Zufriedenheit und rasch. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann bestens weiter empfehlen!"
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
