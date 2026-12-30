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
  totalPosts: number;
}

const REGIONAL_LINKS = [
  { name: 'Werbeagentur Niederösterreich', href: '/werbeagentur-niederoesterreich' },
  { name: 'Werbeagentur Oberösterreich', href: '/werbeagentur-oberoesterreich' },
  { name: 'SEO Agentur Amstetten', href: '/seo-agentur-amstetten' },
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
  totalPosts,
}: BlogPostViewProps) {
  return (
    <>
      {/* Hero Section (Compact editorial Agency Dark Header so readers reach article content faster) */}
      <section className="relative flex items-center w-full bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-24 sm:pt-28 pb-14 sm:pb-16 lg:pb-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_35%,rgba(247,196,41,0.16),transparent_50%),radial-gradient(circle_at_15%_85%,rgba(181,132,18,0.10),transparent_42%)]"
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 font-[var(--font-geist)] text-[14px] font-medium text-[#F5EFE6]/68">
                <li>
                  <Link href="/" className="hover:text-[#F7C429] transition-colors">
                    Startseite
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-[#F7C429] transition-colors">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#F5EFE6] font-semibold" aria-current="page">
                  {post.category || 'Artikel'}
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
              />
              <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F7C429]">
                {post.category || 'Blog Artikel'}
              </span>
            </div>

            <h1
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.6rem)' }}
            >
              {post.title}
            </h1>

            <p className="font-[var(--font-geist)] text-[#F5EFE6]/80 text-[16px] md:text-[18px] leading-relaxed mb-7 max-w-[66ch]">
              {post.excerpt}
            </p>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-[var(--font-geist)] text-[15px] font-semibold text-[#F5EFE6] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:text-[#F7C429] transition-colors mb-7 group w-fit"
            >
              <ArrowLeft
                className="w-4 h-4 text-[#F7C429] transform group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
              <span>Zurück zur Blog-Übersicht</span>
            </Link>

            {/* Meta Bar */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 font-[var(--font-geist)] text-sm xl:text-[15px] font-semibold text-[#F5EFE6]/82">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                <time dateTime={isoDate}>{post.date}</time>
              </div>
              {post.updatedDate && (
                <div className="text-[#F5EFE6]/68 font-medium">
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
        </div>
      </section>

      {/* Article Content (Warm Cream for optimal long-form readability & inline HTML compatibility) */}
      <div className="bg-[#F5EFE6] text-[#1C1C1C]">
        <article className="max-w-[1440px] mx-auto px-6 md:px-12 py-14 sm:py-20">
          <figure className="relative w-full h-[240px] sm:h-[360px] lg:h-[460px] rounded-2xl overflow-hidden bg-[#151310] mb-10 sm:mb-14">
            <Image
              src={post.imageUrl}
              alt={post.title}
              fill
              sizes="(max-width: 1440px) 100vw, 1344px"
              className="object-cover object-center"
            />
            <figcaption className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-lg bg-black/55 backdrop-blur-xs text-[10px] font-[var(--font-geist)] font-normal text-white/75 tracking-wider select-none pointer-events-none">
              KI-generiert
            </figcaption>
          </figure>
          <div
            className="prose prose-lg max-w-none font-[var(--font-geist)] text-[#1C1C1C]/88 leading-[1.75] prose-headings:font-[var(--font-geist)] prose-headings:font-semibold prose-headings:text-[#1C1C1C] prose-headings:tracking-[-0.028em] prose-headings:mt-12 prose-headings:mb-4 prose-a:text-[#1C1C1C] prose-a:font-semibold prose-a:underline prose-a:decoration-[#F7C429] prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:decoration-[#1C1C1C] prose-a:transition-colors prose-strong:text-[#1C1C1C] prose-strong:font-semibold"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* End-of-Article Lead-Funnel Box */}
          <div className="bg-[#11100E] text-[#F5EFE6] rounded-2xl p-7 sm:p-10 mt-14 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(247,196,41,0.16),transparent_48%)]"
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="max-w-2xl">
                <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.2em] text-[#F7C429] block mb-2.5">
                  Nächster Schritt · 100 % unverbindlich
                </span>
                <h2 className="font-[var(--font-geist)] text-2xl sm:text-3xl font-semibold text-[#F5EFE6] leading-tight tracking-[-0.025em] mb-3">
                  Willst du wissen, wo deine Website heute Kunden verliert?
                </h2>
                <p className="font-[var(--font-geist)] text-[15.5px] sm:text-base text-[#F5EFE6]/78 leading-relaxed">
                  Andi Sturm prüft deinen Auftritt persönlich in 24 Stunden auf Ladezeit, Google- &amp; KI-Sichtbarkeit (GEO) sowie Anfrage-Hebel – kostenlos und ohne Verkaufsdruck.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/#gratis-check"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] py-3.5 px-6 transition-colors whitespace-nowrap no-underline"
                >
                  <span>Kostenlosen Webseiten-Check sichern</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/preise#kalkulator"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1B1916] border border-white/15 hover:border-[#F7C429] text-[#F5EFE6] hover:text-[#F7C429] font-[var(--font-geist)] font-semibold text-[15px] py-3.5 px-6 transition-colors whitespace-nowrap no-underline"
                >
                  <span>Projekt-Fixpreis kalkulieren</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Unified Dark Translucent Agency Band: Author Box + Related 4 Articles over Ambrel Fibres */}
      <section className="relative bg-[#11100E]/74 text-[#F5EFE6] py-20 sm:py-24 overflow-hidden">
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
          {/* Author Box (E-E-A-T Orvante Dark Panel) */}
          <div className="mb-16 sm:mb-20 rounded-2xl bg-[#161513]/84 backdrop-blur-md p-6 sm:p-9 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden shrink-0">
              <Image
                src="/bilder/andreas-sturm-profil.jpg"
                alt="Andreas Sturm – Gründer & Geschäftsführer der BrainStorm KI Werbeagentur"
                fill
                className="object-cover object-top"
                sizes="80px"
              />
            </div>
            <div className="flex-grow">
              <span className="font-[var(--font-geist)] text-xs font-semibold uppercase tracking-[0.2em] text-[#F7C429] block mb-1.5">
                Über den Autor
              </span>
              <h2 className="font-[var(--font-geist)] text-xl sm:text-2xl font-semibold text-[#F5EFE6] tracking-[-0.02em] mb-2">
                Andi Sturm
              </h2>
              <p className="font-[var(--font-geist)] text-[15px] text-[#F5EFE6]/78 leading-relaxed mb-3.5 max-w-[68ch]">
                Gründer &amp; Geschäftsführer der BrainStorm KI Werbeagentur in Seitenstetten mit über 32 Jahren Marketing-Erfahrung für KMU und Handwerksbetriebe in Österreich.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center gap-1.5 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.14em] text-[#F7C429] underline decoration-[#F7C429]/60 decoration-2 underline-offset-4 hover:text-[#FFF3C9] hover:decoration-[#FFF3C9] transition-colors"
                >
                  Direkt mit Andi sprechen
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/ueber-uns"
                  className="inline-flex items-center gap-1.5 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.14em] text-[#F5EFE6]/82 underline decoration-white/35 decoration-2 underline-offset-4 hover:text-[#F7C429] hover:decoration-[#F7C429] transition-colors"
                >
                  Mehr über Andi Sturm
                </Link>
                <a
                  href="https://www.linkedin.com/in/brainstorm-andi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.14em] text-[#F5EFE6]/72 underline decoration-white/30 decoration-2 underline-offset-4 hover:text-[#F7C429] hover:decoration-[#F7C429] transition-colors"
                >
                  LinkedIn-Profil ansehen
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Related 4 Articles */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full border-2 border-[#F7C429] shadow-[0_0_8px_rgba(247,196,41,0.6)] shrink-0"
                />
                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F5EFE6]/76">
                  Weiterlesen
                </span>
              </div>
              <h2 className="font-[var(--font-geist)] text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#F5EFE6]">
                Weitere Praxis-Artikel
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-[var(--font-geist)] text-sm font-semibold uppercase tracking-[0.14em] text-[#F7C429] underline decoration-[#F7C429]/60 decoration-2 underline-offset-4 hover:text-[#FFF3C9] hover:decoration-[#FFF3C9] transition-colors"
            >
              Alle {totalPosts} Artikel ansehen
              <ArrowRight className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group rounded-2xl overflow-hidden border border-transparent bg-[#161513]/84 backdrop-blur-md hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#11100E]">
                  <Image
                    src={rel.imageUrl}
                    alt={rel.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161513]/80 via-[#161513]/15 to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  {rel.category && (
                    <span className="font-[var(--font-geist)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7C429] mb-2 block">
                      {rel.category}
                    </span>
                  )}
                  <h3 className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] text-[15.5px] tracking-[-0.015em] leading-snug line-clamp-3 mb-4 group-hover:text-[#F7C429] transition-colors flex-grow">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-[var(--font-geist)] text-xs font-semibold uppercase tracking-[0.14em] text-[#F7C429] mt-auto pt-2">
                    Lesen
                    <ArrowRight className="w-3.5 h-3.5 text-[#F7C429] transform group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Service Pillar Links (same unified bg-[#11100E]/74 section as Weiterlesen & Footer) */}
          <div className="mt-16 sm:mt-20">
            <div className="flex items-center gap-2 font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE6]/72 mb-4">
              <Sparkles className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Passende Leistungen &amp; Lösungen
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_OVERVIEW.map((srv) => (
                <Link
                  key={srv.slug}
                  href={srv.href}
                  className="px-4 py-2.5 rounded-xl bg-[#161513]/84 backdrop-blur-md border border-transparent font-[var(--font-geist)] text-sm font-medium text-[#F5EFE6]/88 hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:text-[#F7C429] transition-colors"
                >
                  {srv.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Regional Services Links */}
          <div className="mt-10">
            <div className="flex items-center gap-2 font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F5EFE6]/72 mb-4">
              <MapPin className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Unsere Leistungen in deiner Region
            </div>
            <div className="flex flex-wrap gap-2.5">
              {REGIONAL_LINKS.map((region) => (
                <Link
                  key={region.href}
                  href={region.href}
                  className="px-4 py-2.5 rounded-xl bg-[#161513]/84 backdrop-blur-md border border-transparent font-[var(--font-geist)] text-sm font-medium text-[#F5EFE6]/88 hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:text-[#F7C429] transition-colors"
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
