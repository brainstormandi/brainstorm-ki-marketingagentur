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
                        Webdesign & KI-Marketing für St. Pölten
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-[var(--font-vollkorn)] font-medium text-[#1C1C1C] tracking-tight leading-[1.05] mb-6 animate-reveal-up">
                       High-End Webdesign <br />
                       <span className="text-[#1C1C1C] relative inline-block">
                           für St. Pölten & NÖ
                           <span className="absolute bottom-[10%] left-0 right-0 h-[25%] bg-[#F7C429]/20 -z-10 skew-x-[-15deg]" />
                       </span>
                    </h1>

                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed max-w-lg mb-8 animate-reveal-up reveal-delay-200">
                       Als intelligente Werbeagentur bauen wir für Firmen in der Landeshauptstadt Webseiten, die messerscharf positionieren und den Umsatz steigern.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10 animate-reveal-up reveal-delay-300">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Globe className="w-5 h-5 text-[#F7C429]" />
                            <span>Konvertierende Websites</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Monitor className="w-5 h-5 text-[#F7C429]" />
                            <span>Business Webseiten</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Rocket className="w-5 h-5 text-[#F7C429]" />
                            <span>Recruiting & Sichtbarkeit</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 animate-reveal-up reveal-delay-500">
                         <a href="#contact" className="btn-primary py-4 px-8 group">
                             Projekt in St. Pölten starten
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
                            NÖ Landeshauptstadt
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] tracking-tight leading-tight mb-6">
                            Dein Partner für <br className="hidden sm:block" />
                            <span className="text-[#1C1C1C]">Webdesign in St. Pölten</span>
                        </h2>
                        <p className="text-[#1C1C1C]/70 text-lg leading-relaxed mb-8 font-[var(--font-inter)]">
                            Wir bringen Metropol-Qualität direkt ins Herz von Niederösterreich. Premium Webdesign, psychologisch optimiert für deine Zielgruppe in St. Pölten.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "Regionale Stärke", desc: "Fokussiert auf den Zentralraum St. Pölten und das Traisental.", icon: <Building2 className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Premium UI", desc: "Webdesign, das auf allen Endgeräten atemberaubend aussieht.", icon: <Monitor className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Smart Copy", desc: "Verkaufsstarke Websitetexte dank KI-Unterstützung.", icon: <Brain className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Agiler Service", desc: "Ohne Bürokratie, schnelle Umsetzung und absolute Verlässlichkeit.", icon: <Handshake className="w-5 h-5 text-[#F7C429]" /> },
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
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Hebe dich im Großraum NÖ signifikant vom Durchschnitt ab.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Regionale SEO</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Werde in St. Pölten gefunden, wo immer nach dir gesucht wird.</span>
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
                        "Andreas Sturm ist sehr kompetent. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann bestens weiter empfehlen!"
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
