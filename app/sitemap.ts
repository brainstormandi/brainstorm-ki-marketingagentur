import { MetadataRoute } from 'next';
import { blogPosts } from './data/blogData';
import { INDUSTRIES_OVERVIEW } from './data/industriesData';
import { SERVICES_OVERVIEW } from './data/servicesData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brainstorm-werbeagentur.at";

  // Differenzierte Daten für statische Seiten – nur echte Änderungsdaten verwenden
  const LAST_SEO_UPDATE = new Date('2026-12-30');
  const LAST_HOME_UPDATE = new Date('2026-12-30');
  const LAST_CONTENT_UPDATE = new Date('2026-12-30');
  const LEGAL_LAST_UPDATED = new Date('2026-12-30');

  // Core pages (llms.txt & llms-full.txt bewusst nicht in der XML-Sitemap, da Google reine Prompt-Textdateien nicht indexiert)
  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: LAST_HOME_UPDATE,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];

  // All Regional & Local SEO Landing Pages (High Priority for Local SEO & GEO)
  const regionalRoutes: MetadataRoute.Sitemap = [
    '/werbeagentur-niederoesterreich',
    '/werbeagentur-oberoesterreich',
    '/seo-agentur-amstetten',
    '/werbeagentur-amstetten',
    '/werbeagentur-steyr',
    '/werbeagentur-linz',
    '/werbeagentur-perg',
    '/werbeagentur-st-poelten',
    '/werbeagentur-wien',
    '/werbeagentur-salzburg',
  ].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: LAST_SEO_UPDATE,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const MONTH_MAP: Record<string, string> = {
    'Januar': '01', 'Jänner': '01', 'Februar': '02', 'März': '03',
    'April': '04', 'Mai': '05', 'Juni': '06', 'Juli': '07',
    'August': '08', 'September': '09', 'Oktober': '10', 'November': '11', 'Dezember': '12'
  };

  const parseGermanDate = (dateStr: string): Date => {
    try {
      const parts = dateStr.trim().replace('.', '').split(/\s+/);
      if (parts.length === 3) {
        const day = parts[0].padStart(2, '0');
        const month = MONTH_MAP[parts[1]] || '01';
        const year = parts[2];
        const parsed = new Date(`${year}-${month}-${day}T08:00:00Z`);
        if (!isNaN(parsed.getTime())) return parsed;
      }
    } catch {
      // fallback
    }
    return LAST_CONTENT_UPDATE;
  };

  // Core Agency & Trust Pages
  const hubRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/preise`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ueber-uns`,
      lastModified: LAST_SEO_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kontakt`,
      lastModified: LAST_HOME_UPDATE,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
  ];

  // 6 Service Pillar Pages (High SEO & GEO Priority)
  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_OVERVIEW.map(srv => ({
    url: `${baseUrl}${srv.href}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  // Industry Landing Pages (all 12 live)
  const industryRoutes: MetadataRoute.Sitemap = INDUSTRIES_OVERVIEW.filter(item => item.isLive).map(item => ({
    url: `${baseUrl}${item.href}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Dynamic Blog Posts from central data
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map(post => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: parseGermanDate(post.updatedDate || post.date),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // Legal & Privacy Pages
  const legalRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/impressum`,
      lastModified: LEGAL_LAST_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/datenschutz`,
      lastModified: LEGAL_LAST_UPDATED,
      changeFrequency: 'yearly',
      priority: 0.3,
    }
  ];

  return [...coreRoutes, ...hubRoutes, ...serviceRoutes, ...regionalRoutes, ...industryRoutes, ...blogRoutes, ...legalRoutes];
}
