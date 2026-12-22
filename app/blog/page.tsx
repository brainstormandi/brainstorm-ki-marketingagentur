import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blogData';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog | BrainStorm KI Werbeagentur – Insights zu KI, Social Recruiting & Webdesign',
  description: 'Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing, AI Act Transparenzregeln und GEO (Generative Engine Optimization).',
  alternates: {
    canonical: 'https://ki-marketingagentur.jetzt/blog',
  },
  openGraph: {
    title: 'Blog | BrainStorm KI Werbeagentur',
    description: 'Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing und GEO.',
    url: 'https://ki-marketingagentur.jetzt/blog',
    type: 'website',
    images: ['https://ki-marketingagentur.jetzt/bilder/logo.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | BrainStorm KI Werbeagentur',
    description: 'Praxis-Leitfäden zu Social Recruiting, KI-Marketing, AI Act und Webdesign.',
    images: ['https://ki-marketingagentur.jetzt/bilder/logo.png'],
  }
};

export default function BlogIndex() {
  const breadcrumbSchema = {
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
        "name": "Blog",
        "item": "https://ki-marketingagentur.jetzt/blog"
      }
    ]
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "BrainStorm KI Blog & Insights",
    "description": "Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing, AI Act Transparenzregeln und GEO.",
    "url": "https://ki-marketingagentur.jetzt/blog",
    "hasPart": blogPosts.map(p => ({
      "@type": "BlogPosting",
      "headline": p.title,
      "url": `https://ki-marketingagentur.jetzt/blog/${p.slug}`
    }))
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] text-[#1C1C1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Navbar />
      
      <main className="flex-grow pt-24 sm:pt-28 lg:pt-32 pb-24 bg-[#F5EFE6]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-[68ch] mx-auto mb-16">
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-transparent text-[#1C1C1C]/70 font-bold text-xs mb-8 uppercase tracking-widest border border-[#1C1C1C]/20">
              Wissen & Insights
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] tracking-[-0.03em] leading-[1.08] py-1 mb-6 uppercase">
              <span className="block">BrainStorm</span>
              <span className="block text-[#1C1C1C] underline decoration-[#F7C429] decoration-4 underline-offset-8 pb-2 sm:pb-4">Blog.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#1C1C1C]/80 font-[var(--font-inter)] leading-relaxed">
              Praxiswissen zu{' '}
              <Link href="/" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">
                Webdesign, SEO &amp; KI-Marketing
              </Link>{' '}
              für deinen digitalen Vorsprung – oder starte direkt mit unserem{' '}
              <Link href="/#gratis-check" className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">
                kostenlosen Webseiten-Check
              </Link>
              .
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link 
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-[#1C1C1C]/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-60 w-full overflow-hidden">
                  <Image 
                    src={post.imageUrl} 
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-102"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/50 via-transparent to-transparent opacity-60"></div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1C1C]/70 mb-3 font-[var(--font-inter)] tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
                    <span>{post.date}</span>
                  </div>
                  
                  <h2 className="text-xl font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] mb-3 tracking-tight leading-snug group-hover:text-[#1C1C1C]/80 transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-[#1C1C1C]/75 text-sm font-[var(--font-inter)] mb-6 flex-grow line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="mt-auto flex items-center text-[#1C1C1C] text-sm font-bold uppercase tracking-wider group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors">
                    Artikel lesen
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform text-[#F7C429]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Interne Verlinkung zurück zur Startseite & allen 7 regionalen Landingpages */}
          <section className="mt-20 pt-12 border-t border-[#1C1C1C]/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-2">
                  <MapPin className="w-4 h-4 text-[#F7C429]" />
                  Regionale Standorte &amp; Leistungen
                </div>
                <h2 className="font-[var(--font-vollkorn)] text-2xl sm:text-3xl font-semibold text-[#1C1C1C]">
                  Webdesign, SEO &amp; KI-Marketing in deiner Region
                </h2>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] hover:text-[#F7C429] transition-colors shrink-0"
              >
                Zur Startseite (KI-Werbeagentur)
                <ArrowRight className="w-4 h-4 text-[#F7C429]" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: 'Webdesign Amstetten', href: '/werbeagentur-amstetten' },
                { label: 'SEO & Werbeagentur Linz', href: '/werbeagentur-linz' },
                { label: 'Webdesign Steyr', href: '/werbeagentur-steyr' },
                { label: 'Werbeagentur Perg', href: '/werbeagentur-perg' },
                { label: 'SEO & Webdesign St. Pölten', href: '/werbeagentur-st-poelten' },
                { label: 'Webdesign Salzburg', href: '/werbeagentur-salzburg' },
                { label: 'Werbeagentur & SEO Wien', href: '/werbeagentur-wien' },
              ].map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="px-4 py-2 rounded-full bg-white border border-[#1C1C1C]/10 text-sm font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
                >
                  {region.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
