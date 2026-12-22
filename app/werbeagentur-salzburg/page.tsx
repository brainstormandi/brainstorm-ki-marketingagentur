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
                        Webdesign & KI-Marketing für Salzburg
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-[var(--font-vollkorn)] font-medium text-[#1C1C1C] tracking-tight leading-[1.05] mb-6 animate-reveal-up">
                       High-End Webdesign <br />
                       <span className="text-[#1C1C1C] relative inline-block">
                           für Salzburg & Region
                           <span className="absolute bottom-[10%] left-0 right-0 h-[25%] bg-[#F7C429]/20 -z-10 skew-x-[-15deg]" />
                       </span>
                    </h1>

                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-lg leading-relaxed max-w-lg mb-8 animate-reveal-up reveal-delay-200">
                       Vom Europark bis in die historische Altstadt: Wir bauen intelligente Webseiten, die Salzburger Unternehmen digital an die Spitze bringen.
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10 animate-reveal-up reveal-delay-300">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Globe className="w-5 h-5 text-[#F7C429]" />
                            <span>Konvertierende Websites</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Monitor className="w-5 h-5 text-[#F7C429]" />
                            <span>Business Homepages</span>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-white/60 shadow-sm text-[#1C1C1C]/80 font-bold text-[13px] sm:text-sm">
                            <Rocket className="w-5 h-5 text-[#F7C429]" />
                            <span>SEO & KI-Sichtbarkeit</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 animate-reveal-up reveal-delay-500">
                         <a href="#contact" className="btn-primary py-4 px-8 group">
                             Projekt in Salzburg starten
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
                            Innovationsstandort Salzburg
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] tracking-tight leading-tight mb-6">
                            Dein Partner für <br className="hidden sm:block" />
                            <span className="text-[#1C1C1C]">Webdesign in Salzburg</span>
                        </h2>
                        <p className="text-[#1C1C1C]/70 text-lg leading-relaxed mb-8 font-[var(--font-inter)]">
                            Wir bringen moderne Werbeagentur-Expertise direkt in die Mozartstadt. Premium Webdesign, psychologisch optimiert für deinen Unternehmenserfolg in Salzburg.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "Zukunftssicher", desc: "Webseiten, die dank KI-Technologie heute schon die Standards von morgen setzen.", icon: <Zap className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Design-Exzellenz", desc: "Ästhetik auf höchstem Niveau, passend zum Salzburger Qualitätsanspruch.", icon: <Monitor className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Smart SEO", desc: "KI-gestützte Optimierung für messbare regionale Sichtbarkeit.", icon: <TrendingUp className="w-5 h-5 text-[#F7C429]" /> },
                            { title: "Partnerschaft", desc: "Persönliche Betreuung und nahtlose Kommunikation via Video-Call.", icon: <Handshake className="w-5 h-5 text-[#F7C429]" /> },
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
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Nutze modernste Algorithmen für dein regionales Marketing in Salzburg.</span>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-[#F7C429]/20 border border-[#F7C429]/40 flex items-center justify-center shrink-0">
                           <Globe className="w-7 h-7 text-[#1C1C1C]" />
                        </div>
                        <div>
                           <h3 className="font-bold text-[#1C1C1C] text-lg font-sans">Regionale Dominanz</h3>
                           <span className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-sm">Targeting-Strategien, die du exakt in deiner Zielgruppe platzieren.</span>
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
                        "Brainstorm KI Werbeagentur zählt zu den TOP Adressen wenn es um innovative Lösungen geht. 100% zuverlässig und 100% am neuesten Stand. Zudem äußerst serviceorientiert, was für mich den selben Stellenwert hat wie technisches Know how. Bei Brainstorm kann man sich entspannt zurücklehnen und sicher sein, dass die beste individuelle Lösung gefunden wird. 100 Prozent Weiterempfehlung :-)"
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
