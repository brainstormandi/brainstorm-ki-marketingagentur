import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react';
import type { BlogPost } from '../data/blogData';
import { SERVICES_OVERVIEW } from '../data/servicesData';

interface BlogPostViewProps {
  post: BlogPost;
  isoDate: string;
  modifiedIsoDate: string;
  readingTimeMinutes: number;
  relatedPosts: BlogPost[];
}

const REGIONAL_LINKS = [
  { name: 'Werbeagentur Amstetten', href: '/werbeagentur-amstetten' },
  { name: 'Werbeagentur Linz', href: '/werbeagentur-linz' },
  { name: 'Werbeagentur Steyr', href: '/werbeagentur-steyr' },
  { name: 'Werbeagentur Perg', href: '/werbeagentur-perg' },
  { name: 'Werbeagentur St. Pölten', href: '/werbeagentur-st-poelten' },
  { name: 'Werbeagentur Salzburg', href: '/werbeagentur-salzburg' },
  { name: 'Werbeagentur Wien', href: '/werbeagentur-wien' },
];

export default function BlogPostView({
  post,
  isoDate,
  modifiedIsoDate,
  readingTimeMinutes,
  relatedPosts,
}: BlogPostViewProps) {
  return (
    <>
      {/* Hero Section (Startseite 1440px width, generous space below overhanging logo, crisp featured image) */}
      <section className="w-full bg-[#F5EFE6] pt-20 sm:pt-24 lg:pt-28 pb-12 md:pb-16 border-b border-[#1C1C1C]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Title, Excerpt & Meta */}
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-5">
                <ol className="flex flex-wrap items-center gap-2 font-[var(--font-inter)] text-[15px] font-medium text-[#1C1C1C]/65">
                  <li>
                    <Link href="/" className="hover:text-[#1C1C1C] transition-colors">
                      Startseite
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href="/blog" className="hover:text-[#1C1C1C] transition-colors">
                      Blog
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-[#1C1C1C] font-semibold" aria-current="page">
                    {post.category || 'Artikel'}
                  </li>
                </ol>
              </nav>

              <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-3 block">
                {post.category || 'Blog Artikel'}
              </span>

              <h1
                className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.1] tracking-[-0.03em] mb-5"
                style={{ fontSize: 'clamp(1.85rem, 3.4vw, 3.15rem)' }}
              >
                {post.title}
              </h1>

              <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[16px] md:text-[18px] lg:text-[19px] leading-relaxed mb-7 max-w-[62ch]">
                {post.excerpt}
              </p>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-[var(--font-inter)] text-[15px] font-semibold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors mb-7 group w-fit"
              >
                <ArrowLeft
                  className="w-4 h-4 text-[#F7C429] transform group-hover:-translate-x-1 transition-transform"
                  aria-hidden="true"
                />
                <span>Zurück zur Blog-Übersicht</span>
              </Link>

              {/* Meta Bar */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-[#1C1C1C]/12 font-[var(--font-inter)] text-sm xl:text-[15px] font-semibold text-[#1C1C1C]/80">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                  <time dateTime={isoDate}>{post.date}</time>
                </div>
                {post.updatedDate && (
                  <div className="text-[#1C1C1C]/70 font-medium">
                    Aktualisiert: <time dateTime={modifiedIsoDate}>{post.updatedDate}</time>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                  <span>Von {post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                  <span>ca. {readingTimeMinutes} Min. Lesezeit</span>
                </div>
              </div>
            </div>

            {/* Right: Crisp Featured Image with explicit responsive height */}
            <div className="lg:col-span-5">
              <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] xl:h-[430px] rounded-2xl overflow-hidden border border-[#1C1C1C]/12 shadow-[0_18px_40px_-20px_rgba(28,28,28,0.16)] bg-white">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/45 backdrop-blur-xs text-[10px] font-[var(--font-inter)] font-normal text-white/75 border border-white/10 tracking-wider select-none pointer-events-none">
                  KI-generiert
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content (full Startseite 1440px width & horizontal padding, no sidebar) */}
      <article className="max-w-[1440px] mx-auto px-6 md:px-12 pt-12 sm:pt-16 pb-12">
        <div
          className="prose prose-lg max-w-none font-[var(--font-inter)] text-[#1C1C1C]/90 leading-[1.7] prose-headings:font-[var(--font-vollkorn)] prose-headings:font-bold prose-headings:text-[#1C1C1C] prose-headings:tracking-[-0.025em] prose-headings:mt-12 prose-headings:mb-4 prose-a:text-[#1C1C1C] prose-a:font-semibold prose-a:underline prose-a:decoration-[#F7C429] prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:decoration-[#1C1C1C] prose-a:transition-colors prose-strong:text-[#1C1C1C] prose-strong:font-bold"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>

      {/* Author Box (E-E-A-T, Startseite 1440px width) */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-16">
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
            <span className="text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 block mb-1">
              Über den Autor
            </span>
            <h2 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] mb-2">
              Andi Sturm
            </h2>
            <p className="font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/80 leading-relaxed mb-3">
              Gründer &amp; Geschäftsführer der BrainStorm KI Werbeagentur in Seitenstetten mit über 32 Jahren Marketing-Erfahrung für KMU und Handwerksbetriebe in Österreich.
            </p>
            <a
              href="https://www.linkedin.com/in/brainstorm-andi/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
            >
              LinkedIn-Profil ansehen
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Articles & Regional Links */}
      <section className="bg-[#EDE7DB] border-t border-[#1C1C1C]/10 py-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-[var(--font-inter)] text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 block mb-2">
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
              <ArrowRight className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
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
                    <span className="text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-2 block">
                      {rel.category}
                    </span>
                  )}
                  <h3 className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] text-base leading-snug line-clamp-3 mb-3 group-hover:text-[#1C1C1C]/80 flex-grow">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#1C1C1C] group-hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors mt-auto">
                    Lesen
                    <ArrowRight className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Service Pillar Links */}
          <div className="mt-14 pt-10 border-t border-[#1C1C1C]/10">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-4">
              <Sparkles className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Passende Leistungen &amp; Lösungen
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_OVERVIEW.map((srv) => (
                <Link
                  key={srv.slug}
                  href={srv.href}
                  className="px-4 py-2 rounded-full bg-white border border-[#1C1C1C]/10 text-sm font-medium text-[#1C1C1C] hover:border-[#F7C429] hover:bg-[#F7C429]/15 transition-colors"
                >
                  {srv.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Regional Services Links */}
          <div className="mt-8 pt-8 border-t border-[#1C1C1C]/10">
            <div className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-widest text-[#1C1C1C]/70 mb-4">
              <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Unsere Leistungen in deiner Region
            </div>
            <div className="flex flex-wrap gap-2.5">
              {REGIONAL_LINKS.map((region) => (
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
    </>
  );
}
