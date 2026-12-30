import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import BlogPostView from '../../components/BlogPostView';
import { blogPosts } from '../../data/blogData';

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
  return `https://brainstorm-werbeagentur.at${url.startsWith('/') ? '' : '/'}${url}`;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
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
      canonical: `https://brainstorm-werbeagentur.at/blog/${post.slug}`,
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
      siteName: 'BrainStorm KI Werbeagentur',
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
  const readingTimeMinutes = Math.max(2, Math.round(wordCount / 220));

  const relatedBySlug = (post.relatedSlugs || [])
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p) && p!.slug !== post.slug);

  const fallbackPosts = blogPosts.filter(
    (p) => p.slug !== post.slug && !relatedBySlug.some((r) => r.slug === p.slug)
  );
  const relatedPosts = [...relatedBySlug, ...fallbackPosts].slice(0, 4);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://brainstorm-werbeagentur.at/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://brainstorm-werbeagentur.at/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://brainstorm-werbeagentur.at/blog/${post.slug}`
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
      "@id": "https://brainstorm-werbeagentur.at/#andi-sturm",
      "name": post.author,
      "jobTitle": "Gründer & Geschäftsführer",
      "url": "https://www.linkedin.com/in/brainstorm-andi/"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://brainstorm-werbeagentur.at/#organization",
      "name": "BrainStorm KI Werbeagentur",
      "url": "https://brainstorm-werbeagentur.at",
      "logo": {
        "@type": "ImageObject",
        "url": "https://brainstorm-werbeagentur.at/bilder/logo.png"
      }
    },
    "description": post.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://brainstorm-werbeagentur.at/blog/${post.slug}`
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative z-10 text-[#1C1C1C]">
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
      <Navbar />

      <main className="flex-grow">
        <BlogPostView
          post={post}
          isoDate={isoDate}
          modifiedIsoDate={modifiedIsoDate}
          readingTimeMinutes={readingTimeMinutes}
          relatedPosts={relatedPosts}
          totalPosts={blogPosts.length}
        />
      </main>

      <Footer />
    </div>
  );
}
