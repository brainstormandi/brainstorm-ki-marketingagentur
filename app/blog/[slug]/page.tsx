import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata, ResolvingMetadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { blogPosts } from '../../data/blogData';
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, MapPin, User } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

const MONTH_MAP: Record<string, string> = {
  'Januar': '01', 'Jänner': '01', 'Februar': '02', 'März': '03',
  'April': '04', 'Mai': '05', 'Juni': '06', 'Juli': '07',
  'August': '08', 'September': '09', 'Oktober': '10', 'November': '11', 'Dezember': '12'
};

function parseGermanDateToISO(germanDate: string): string {
  try {
    const parts = germanDate.trim().replace('.', '').split(/\s+/);
    if (parts.length === 3) {
      const day = parts[0].padStart(2, '0');
      const month = MONTH_MAP[parts[1]] || '01';
      const year = parts[2];
      return `${year}-${month}-${day}T08:00:00+02:00`;
    }
  } catch {
    // fallback
  }
  return '2026-06-01T08:00:00+02:00';
}

function getAbsoluteImageUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `https://ki-marketingagentur.jetzt${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function generateMetadata(props: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const params = await props.params;
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return { title: 'Blog Post Not Found' };
  }

  const absoluteImageUrl = getAbsoluteImageUrl(post.imageUrl);
  const isoDate = parseGermanDateToISO(post.date);
  const modifiedIsoDate = parseGermanDateToISO(post.updatedDate || post.date);

  return {
    title: `${post.title} | BrainStorm KI Werbeagentur`,
    description: post.excerpt,
    alternates: {
      canonical: `https://ki-marketingagentur.jetzt/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [
        {
          url: absoluteImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ],
      type: 'article',
      authors: [post.author],
      publishedTime: isoDate,
      modifiedTime: modifiedIsoDate,
      locale: 'de_AT',
      siteName: 'BrainStorm Werbeagentur',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [absoluteImageUrl],
    }
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage(props: Props) {
  const params = await props.params;
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const absoluteImageUrl = getAbsoluteImageUrl(post.imageUrl);
  const isoDate = parseGermanDateToISO(post.date);
  const modifiedIsoDate = parseGermanDateToISO(post.updatedDate || post.date);
  const plainText = post.content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;

  const relatedBySlug = (post.relatedSlugs || [])
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== post.slug);

  const fallbackPosts = blogPosts.filter(
    (p) => p.slug !== post.slug && !relatedBySlug.some((r) => r.slug === p.slug)
  );
  const relatedPosts = [...relatedBySlug, ...fallbackPosts].slice(0, 4);

  const regionalLinks = [
    { name: 'Werbeagentur Amstetten', href: '/werbeagentur-amstetten' },
    { name: 'Werbeagentur Linz', href: '/werbeagentur-linz' },
    { name: 'Werbeagentur Steyr', href: '/werbeagentur-steyr' },
    { name: 'Werbeagentur Perg', href: '/werbeagentur-perg' },
    { name: 'Werbeagentur St. Pölten', href: '/werbeagentur-st-poelten' },
    { name: 'Werbeagentur Salzburg', href: '/werbeagentur-salzburg' },
    { name: 'Werbeagentur Wien', href: '/werbeagentur-wien' },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://ki-marketingagentur.jetzt/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://ki-marketingagentur.jetzt/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://ki-marketingagentur.jetzt/blog/${post.slug}`
      }
    ]
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": [absoluteImageUrl],
    "datePublished": isoDate,
    "dateModified": modifiedIsoDate,
    "inLanguage": "de-AT",
    "articleSection": post.category || "Online-Marketing & KI",
    "wordCount": wordCount,
    "author": {
      "@type": "Person",
      "@id": "https://ki-marketingagentur.jetzt/#andi-sturm",
      "name": post.author,
      "jobTitle": "Gründer & Geschäftsführer",
      "url": "https://www.linkedin.com/in/brainstorm-andi/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://ki-marketingagentur.jetzt/#organization",
      "name": "BrainStorm Werbeagentur",
      "url": "https://ki-marketingagentur.jetzt",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ki-marketingagentur.jetzt/bilder/logo.png"
      }
    },
    "description": post.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://ki-marketingagentur.jetzt/blog/${post.slug}`
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] text-[#1C1C1C]">
      <script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id="blog-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar theme="dark" />

      <main className="flex-grow">
        {/* Article Header & Hero Image */}
        <div className="relative w-full h-[50vh] min-h-[420px] sm:h-[60vh]">
          <Image 
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#1C1C1C]/80 mix-blend-multiply"></div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F5EFE6] to-transparent"></div>
          <span className="absolute top-4 right-4 sm:top-6 sm:right-8 px-2 py-0.5 rounded bg-black/35 backdrop-blur-xs text-[10px] font-[var(--font-inter)] font-normal text-white/65 border border-white/10 tracking-wider select-none z-20 pointer-events-none">
            KI-generiert
          </span>
          
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full translate-y-8 sm:translate-y-12">
              <div className="inline-flex items-center px-6 py-2 rounded-full bg-transparent text-white/70 font-bold text-xs uppercase tracking-widest border border-white/20 mb-8">
                Blog Artikel
              </div>

              <Link 
                href="/blog" 
                className="flex items-center text-[#F7C429] hover:text-white font-bold uppercase tracking-widest text-[11px] transition-colors mb-6 group w-fit"
              >
                <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
                Zurück zur Übersicht
              </Link>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-[var(--font-vollkorn)] font-semibold text-white mb-6 leading-[1.1] py-1 drop-shadow-md uppercase tracking-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm sm:text-base font-semibold uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#F7C429]" />
                  <time dateTime={isoDate}>{post.date}</time>
                </div>
                {post.updatedDate && (
                  <>
                    <div className="hidden sm:block text-white/20">|</div>
                    <div className="text-white/75 text-xs sm:text-sm font-medium normal-case tracking-normal">
                      Aktualisiert: <time dateTime={modifiedIsoDate}>{post.updatedDate}</time>
                    </div>
                  </>
                )}
                <div className="hidden sm:block text-white/20">|</div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#F7C429]" />
                  <span>Von {post.author}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <article className="max-w-[70ch] mx-auto px-6 sm:px-8 pt-16 sm:pt-20 pb-12">
          <div 
            className="prose prose-lg max-w-none font-[var(--font-inter)] text-[#1C1C1C]/90 leading-[1.7]
                       prose-headings:font-[var(--font-vollkorn)] prose-headings:font-bold prose-headings:text-[#1C1C1C] prose-headings:tracking-[-0.025em] prose-headings:mt-12 prose-headings:mb-4
                       prose-a:text-[#1C1C1C] prose-a:font-semibold prose-a:underline prose-a:decoration-[#F7C429] prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:decoration-[#1C1C1C] prose-a:transition-colors
                       prose-strong:text-[#1C1C1C] prose-strong:font-bold"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Author Box (E-E-A-T) */}
        <section className="max-w-[70ch] mx-auto px-6 sm:px-8 pb-16">
          <div className="bg-white border border-[#1C1C1C]/12 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center shadow-[0_8px_24px_-12px_rgba(28,28,28,0.12)]">
            <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 border-4 border-[#F5EFE6] shadow-sm">
              <Image
                src="/bilder/andreas-sturm-profil.jpg"
                alt="Andreas Sturm – Gründer & Geschäftsführer der BrainStorm KI Werbeagentur"
                fill
                className="object-cover object-top"
                sizes="80px"
              />
            </div>
            <div className="flex-grow">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-1">
                Über den Autor
              </span>
              <h2 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] mb-2">
                Andi Sturm
              </h2>
              <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/80 leading-relaxed mb-3">
                Gründer &amp; Geschäftsführer der BrainStorm KI Werbeagentur in Seitenstetten mit über 32 Jahren Marketing-Erfahrung für KMU und Handwerksbetriebe in Österreich.
              </p>
              <a
                href="https://www.linkedin.com/in/brainstorm-andi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                LinkedIn-Profil ansehen
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Related Articles */}
        <section className="bg-[#EDE7DB] border-t border-[#1C1C1C]/10 py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-2">
                  Weiterlesen
                </span>
                <h2 className="font-[var(--font-vollkorn)] text-3xl sm:text-4xl font-semibold text-[#1C1C1C]">
                  Weitere Praxis-Artikel
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
              >
                Alle 15 Artikel ansehen
                <ArrowRight className="w-4 h-4 text-[#F7C429]" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-[#1C1C1C]/10 hover:border-[#F7C429] transition-all duration-200 flex flex-col shadow-sm"
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <Image
                      src={rel.imageUrl}
                      alt={rel.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    {rel.category && (
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-2 block">
                        {rel.category}
                      </span>
                    )}
                    <h3 className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] text-base leading-snug line-clamp-3 mb-3 group-hover:text-[#1C1C1C]/80 flex-grow">
                      {rel.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1C1C] group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors mt-auto">
                      Lesen
                      <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Regional Services Links */}
            <div className="mt-14 pt-10 border-t border-[#1C1C1C]/10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-4">
                <MapPin className="w-4 h-4 text-[#F7C429]" />
                Unsere Leistungen in deiner Region
              </div>
              <div className="flex flex-wrap gap-2.5">
                {regionalLinks.map((region) => (
                  <Link
                    key={region.href}
                    href={region.href}
                    className="px-4 py-2 rounded-full bg-white border border-[#1C1C1C]/10 text-sm font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
                  >
                    {region.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
