import type { NextConfig } from "next";

const cspHeader = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data: https://images.unsplash.com https://brainstorm-werbeagentur.at",
  "font-src 'self' data:",
  "media-src 'self' blob: data:",
  "connect-src 'self' https://generativelanguage.googleapis.com wss://generativelanguage.googleapis.com",
  "frame-src 'self' https://calendly.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests"
].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      // Umlaut-URLs -> ASCII-Slugs
      {
        source: '/werbeagentur-oberösterreich',
        destination: '/werbeagentur-oberoesterreich',
        permanent: true,
      },
      {
        source: '/werbeagentur-ober%C3%B6sterreich',
        destination: '/werbeagentur-oberoesterreich',
        permanent: true,
      },
      {
        source: '/werbeagentur-niederösterreich',
        destination: '/werbeagentur-niederoesterreich',
        permanent: true,
      },
      {
        source: '/werbeagentur-nieder%C3%B6sterreich',
        destination: '/werbeagentur-niederoesterreich',
        permanent: true,
      },
      {
        source: '/werbeagentur-st-pölten',
        destination: '/werbeagentur-st-poelten',
        permanent: true,
      },
      {
        source: '/werbeagentur-st-p%C3%B6lten',
        destination: '/werbeagentur-st-poelten',
        permanent: true,
      },

      // Alte WordPress-URLs (brainstorm-werbeagentur.at) -> neue Next.js-Routen
      {
        source: '/webagentur-impressum-kontakt-amstetten-noe',
        destination: '/impressum',
        permanent: true,
      },
      {
        source: '/wp-content/uploads/2024/12/AGB-BrainStorm.pdf',
        destination: '/bilder/AGB%20BrainStorm.pdf',
        permanent: true,
      },
      {
        source: '/blog-marketing-webseite-steyr-amstetten-noe',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/webseite-landingpage-socialmedia-seo/:path*',
        destination: '/webdesign-landingpages',
        permanent: true,
      },
      {
        source: '/warum-storytelling-ihre-kunden-emotional-bindet-und-verkaeufe-steigert',
        destination: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen',
        permanent: true,
      },

      // Alte /blog-onlinemarketing/* Kategorien (spezifisch vor Catch-all)
      {
        source: '/blog-onlinemarketing/chatgpt',
        destination: '/seo-geo-ki-suche',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/ki-tools',
        destination: '/blog/ki-marketing-grundlagen-chancen-kmu',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/storytelling',
        destination: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/online-sichtbarkeit',
        destination: '/seo-geo-ki-suche',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/social-media-marketing',
        destination: '/social-media-werbung',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/allgemein',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog-onlinemarketing/:path*',
        destination: '/blog',
        permanent: true,
      },

      // Alte /keywords/* Tag-Archive: Regionen
      {
        source: '/keywords/niederoesterreich',
        destination: '/werbeagentur-niederoesterreich',
        permanent: true,
      },
      {
        source: '/keywords/amstetten',
        destination: '/werbeagentur-amstetten',
        permanent: true,
      },
      {
        source: '/keywords/wien',
        destination: '/werbeagentur-wien',
        permanent: true,
      },
      {
        source: '/keywords/steyr',
        destination: '/werbeagentur-steyr',
        permanent: true,
      },
      {
        source: '/keywords/linz',
        destination: '/werbeagentur-linz',
        permanent: true,
      },
      {
        source: '/keywords/oesterreich',
        destination: '/',
        permanent: true,
      },

      // Alte /keywords/* Tag-Archive: Leistungen & Themen
      {
        source: '/keywords/ki',
        destination: '/ki-automatisierung',
        permanent: true,
      },
      {
        source: '/keywords/prozessautomatisierung',
        destination: '/ki-automatisierung',
        permanent: true,
      },
      {
        source: '/keywords/homepage',
        destination: '/webdesign-landingpages',
        permanent: true,
      },
      {
        source: '/keywords/webseite',
        destination: '/webdesign-landingpages',
        permanent: true,
      },
      {
        source: '/keywords/webseiten',
        destination: '/webdesign-landingpages',
        permanent: true,
      },
      {
        source: '/keywords/landingpage',
        destination: '/webdesign-landingpages',
        permanent: true,
      },
      {
        source: '/keywords/online-sichtbarkeit',
        destination: '/seo-geo-ki-suche',
        permanent: true,
      },
      {
        source: '/keywords/online-marketing',
        destination: '/seo-geo-ki-suche',
        permanent: true,
      },
      {
        source: '/keywords/onlinemarketing',
        destination: '/seo-geo-ki-suche',
        permanent: true,
      },
      {
        source: '/keywords/social-media',
        destination: '/social-media-werbung',
        permanent: true,
      },
      {
        source: '/keywords/linkedin',
        destination: '/social-media-werbung',
        permanent: true,
      },
      {
        source: '/keywords/marketing',
        destination: '/',
        permanent: true,
      },
      {
        source: '/keywords/storytelling',
        destination: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen',
        permanent: true,
      },
      {
        source: '/keywords/emotionen',
        destination: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen',
        permanent: true,
      },
      {
        source: '/keywords/vertrauen',
        destination: '/blog/verkaufspsychologie-conversion-rate-optimierung',
        permanent: true,
      },
      {
        source: '/keywords/kaufentscheidung',
        destination: '/blog/verkaufspsychologie-conversion-rate-optimierung',
        permanent: true,
      },
      {
        source: '/keywords/zielgruppe',
        destination: '/blog/verkaufspsychologie-conversion-rate-optimierung',
        permanent: true,
      },
      {
        source: '/keywords/markenidentitaet',
        destination: '/ueber-uns',
        permanent: true,
      },
      {
        source: '/keywords/unternehmen',
        destination: '/ueber-uns',
        permanent: true,
      },

      // Catch-all für Off-Topic-/Feed-Tags (/keywords/e-auto, /keywords/*/feed/, etc.)
      {
        source: '/keywords/:path*',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=(), interest-cohort=(), payment=(), usb=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin-allow-popups',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Permitted-Cross-Domain-Policies',
            value: 'none',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'googlebot: noindex',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'googlebot: noindex',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/video/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/logo/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/bilder/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
