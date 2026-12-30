import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { blogPosts } from '../data/blogData';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Blog: Webdesign, SEO, GEO & KI für KMU | BrainStorm KI',
  description: 'Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing, AI Act Transparenzregeln und GEO (Generative Engine Optimization).',
  alternates: {
    canonical: 'https://brainstorm-werbeagentur.at/blog',
  },
  openGraph: {
    title: 'Blog | BrainStorm KI Werbeagentur',
    description: 'Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing und GEO.',
    url: 'https://brainstorm-werbeagentur.at/blog',
    type: 'website',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog | BrainStorm KI Werbeagentur',
    description: 'Praxis-Leitfäden zu Social Recruiting, KI-Marketing, AI Act und Webdesign.',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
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
        "item": "https://brainstorm-werbeagentur.at/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://brainstorm-werbeagentur.at/blog"
      }
    ]
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "BrainStorm KI Blog & Insights",
    "description": "Praxis-Leitfäden & Strategien zu Social Recruiting für Handwerker & KMU, KI-Marketing, AI Act Transparenzregeln und GEO.",
    "url": "https://brainstorm-werbeagentur.at/blog",
    "hasPart": blogPosts.map(p => ({
      "@type": "BlogPosting",
      "headline": p.title,
      "url": `https://brainstorm-werbeagentur.at/blog/${p.slug}`
    }))
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10 text-[#1C1C1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Navbar />
      
      <main className="flex-grow">
        {/* Dark Agency Hero */}
        <section className="relative min-h-[calc(86svh-88px)] flex items-center bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_35%,rgba(247,196,41,0.18),transparent_50%),radial-gradient(circle_at_15%_85%,rgba(181,132,18,0.11),transparent_42%)]"
          />
          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-geist)] text-[14px] font-medium text-[#F5EFE6]/68">
                <li>
                  <Link href="/" className="hover:text-[#F7C429] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">
                  Blog
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2.5 mb-5">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                />
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/84">
                  Wissen &amp; Insights
                </span>
              </div>
              <h1
                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.035em] leading-[1.04] mb-6"
                style={{ fontSize: 'clamp(2.3rem, 5vw, 4.2rem)' }}
              >
                <span className="block">BrainStorm</span>
                <span className="block text-[#F7C429]">Blog.</span>
              </h1>
              <p className="text-[17px] md:text-[19px] text-[#F5EFE6]/82 font-[var(--font-geist)] leading-relaxed max-w-[64ch]">
                Praxiswissen zu{' '}
                <Link href="/" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">
                  Webdesign, SEO &amp; KI-Marketing
                </Link>{' '}
                für deinen digitalen Vorsprung – oder starte direkt mit unserem{' '}
                <Link href="/#gratis-check" className="font-semibold text-[#F5EFE6] underline decoration-[#F7C429]/75 underline-offset-4 hover:text-[#F7C429] transition-colors">
                  kostenlosen Webseiten-Check
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Dark Translucent Agency Blog Grid over Ambrel Fibres */}
        <section className="relative bg-[#11100E]/74 text-[#F5EFE6] py-20 sm:py-24 overflow-hidden">
          <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col h-full rounded-2xl overflow-hidden border border-transparent bg-[#161513]/84 backdrop-blur-md transition-all duration-300 hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:-translate-y-1 shadow-[0_20px_45px_-28px_rgba(0,0,0,0.7)]"
                >
                  <div className="relative h-60 w-full overflow-hidden bg-[#11100E]">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161513]/80 via-[#161513]/15 to-transparent" />
                    {post.category && (
                      <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-[#11100E]/85 backdrop-blur-xs font-[var(--font-geist)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7C429]">
                        {post.category}
                      </span>
                    )}
                  </div>

                  <div className="p-7 sm:p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 font-[var(--font-geist)] text-xs font-semibold uppercase tracking-[0.16em] text-[#F5EFE6]/62 mb-3 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
                      <span>{post.date}</span>
                    </div>

                    <h2 className="text-xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] mb-3 tracking-[-0.02em] leading-snug group-hover:text-[#F7C429] transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-[#F5EFE6]/74 text-[14.5px] font-[var(--font-geist)] mb-6 flex-grow line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto pt-2 flex items-center text-[#F7C429] font-[var(--font-geist)] text-[13px] font-semibold uppercase tracking-[0.14em]">
                      Artikel lesen
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform text-[#F7C429]" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Seamless Dark Agency Band: Interne Verlinkung zurück zur Startseite & allen 7 regionalen Landingpages */}
        <section className="relative bg-[#11100E]/74 text-[#F5EFE6] pt-4 pb-16 sm:pb-20">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE6]/72 mb-2">
                  <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
                  Regionale Standorte &amp; Leistungen
                </div>
                <h2 className="font-[var(--font-geist)] text-2xl sm:text-3xl font-semibold tracking-[-0.028em] text-[#F5EFE6]">
                  Webdesign, SEO &amp; KI-Marketing in deiner Region
                </h2>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.12em] text-[#F7C429] hover:text-[#FFF3C9] transition-colors shrink-0"
              >
                Zur Startseite (KI-Werbeagentur)
                <ArrowRight className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: 'Werbeagentur Niederösterreich', href: '/werbeagentur-niederoesterreich' },
                { label: 'Werbeagentur Oberösterreich', href: '/werbeagentur-oberoesterreich' },
                { label: 'SEO Agentur Amstetten', href: '/seo-agentur-amstetten' },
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
                  className="px-4 py-2.5 rounded-xl bg-[#161513]/84 backdrop-blur-md border border-transparent font-[var(--font-geist)] text-sm font-medium text-[#F5EFE6]/88 hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:text-[#F7C429] transition-colors"
                >
                  {region.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
