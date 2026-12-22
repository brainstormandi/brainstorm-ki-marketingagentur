import type { IndustryOverviewItem, IndustryPageData } from './industries/types';
import { BAU_HANDWERK_TECHNIK_PAGES } from './industries/bauHandwerkTechnik';
import { GESUNDHEIT_BERATUNG_PAGES } from './industries/gesundheitBeratung';
import { TOURISMUS_HANDEL_IT_PAGES } from './industries/tourismusHandelIt';

export * from './industries/types';

export const INDUSTRIES_OVERVIEW: IndustryOverviewItem[] = [
  {
    slug: 'bauunternehmen',
    name: 'Bauunternehmen & Bauträger',
    shortDesc: 'Digitale Projektpräsentation, lokale Google-Dominanz und 60-Sekunden-Recruiting für Baufirmen und Bauträger.',
    linkLabel: 'Webdesign für Bauunternehmen',
    href: '/webdesign-bauunternehmen',
    isLive: true,
  },
  {
    slug: 'handwerk',
    name: 'Handwerk & Gewerbe',
    shortDesc: 'Schlüsselfertige Webseiten für Tischler, Installateure, Elektriker & Dachdecker – anfragestark und mobil blitzschnell.',
    linkLabel: 'Webdesign für Handwerker',
    href: '/webdesign-handwerk',
    isLive: true,
  },
  {
    slug: 'architekten',
    name: 'Architekten & Planungsbüros',
    shortDesc: 'Ruhige, ästhetische Projektseiten, die deine Planungskompetenz zeigen und passende Bauherren anziehen.',
    linkLabel: 'Webdesign für Architekten',
    href: '/webdesign-architekten',
    isLive: true,
  },
  {
    slug: 'industrie',
    name: 'Industrie & Produktion',
    shortDesc: 'Klare Leistungsstruktur für B2B-Entscheider, starke KI-Sichtbarkeit und gezielte Fachkräftegewinnung.',
    linkLabel: 'Webdesign für Industrie',
    href: '/webdesign-industrie',
    isLive: true,
  },
  {
    slug: 'arztpraxen',
    name: 'Arztpraxen & Ordinationen',
    shortDesc: 'Vertrauensvoller Auftritt, barrierefrei nach BFSG 2025, mit klaren Ordinationszeiten und Online-Terminbuchung.',
    linkLabel: 'Webdesign für Arztpraxen',
    href: '/webdesign-arztpraxen',
    isLive: true,
  },
  {
    slug: 'physiotherapie',
    name: 'Physiotherapie & Gesundheit',
    shortDesc: 'Top-Platzierung bei lokalen Suchanfragen und einfache Terminvereinbarung – direkt vom Smartphone aus.',
    linkLabel: 'Webdesign für Physiotherapie',
    href: '/webdesign-physiotherapie',
    isLive: true,
  },
  {
    slug: 'steuerberater',
    name: 'Steuerberater & Kanzleien',
    shortDesc: 'Seriöse Positionierung für Wunschkunden und ein moderner Karrierebereich für Buchhaltung & Kanzlei-Nachwuchs.',
    linkLabel: 'Webdesign für Steuerberater',
    href: '/webdesign-steuerberater',
    isLive: true,
  },
  {
    slug: 'unternehmensberater',
    name: 'Berater & Dienstleister',
    shortDesc: 'Verkaufspsychologische Positionierung, die deine Expertise klar auf den Punkt bringt und Erstgespräche füllt.',
    linkLabel: 'Webdesign für Dienstleister',
    href: '/webdesign-unternehmensberater',
    isLive: true,
  },
  {
    slug: 'gastronomie',
    name: 'Gastronomie & Wirte',
    shortDesc: 'Speisekarte, Tischreservierung und Google-Maps-Power perfekt vereint – damit Gäste direkt bei dir landen.',
    linkLabel: 'Webdesign für Gastronomie',
    href: '/webdesign-gastronomie',
    isLive: true,
  },
  {
    slug: 'hotels',
    name: 'Hotels & Beherbergung',
    shortDesc: 'Mehr provisionsfreie Direktbuchungen durch emotionale Bildsprache, schnelle Ladezeit und starke Sichtbarkeit.',
    linkLabel: 'Webdesign für Hotels',
    href: '/webdesign-hotels',
    isLive: true,
  },
  {
    slug: 'handel',
    name: 'Handel & Gewerbe-Shops',
    shortDesc: 'Verkaufsstarke Produktpräsentation, lokales SEO und smarte Verknüpfung von Geschäft, Website und Social Media.',
    linkLabel: 'Webdesign für Handel',
    href: '/webdesign-handel',
    isLive: true,
  },
  {
    slug: 'it-dienstleister',
    name: 'IT-Dienstleister & Technik',
    shortDesc: 'Komplexe Technik verständlich erklärt – für planbare B2B-Anfragen, GEO-Empfehlungen und qualifizierte Bewerber.',
    linkLabel: 'Webdesign für IT-Betriebe',
    href: '/webdesign-it-dienstleister',
    isLive: true,
  },
];

export const INDUSTRY_PAGES: Record<string, IndustryPageData> = {
  ...BAU_HANDWERK_TECHNIK_PAGES,
  ...GESUNDHEIT_BERATUNG_PAGES,
  ...TOURISMUS_HANDEL_IT_PAGES,
};
