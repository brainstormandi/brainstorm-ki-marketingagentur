import type { Metadata } from 'next';
import IndustryPageTemplate from '../components/IndustryPageTemplate';
import { INDUSTRY_PAGES } from '../data/industriesData';

const data = INDUSTRY_PAGES.unternehmensberater;

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: data.keywords,
  openGraph: {
    title: data.seoTitle,
    description: data.seoDescription,
    url: `https://brainstorm-werbeagentur.at/${data.slug}`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: data.seoTitle,
    description: data.seoDescription,
    images: ['https://brainstorm-werbeagentur.at/bilder/og-image.jpg'],
  },
  alternates: {
    canonical: `https://brainstorm-werbeagentur.at/${data.slug}`,
  },
};

export default function WebdesignUnternehmensberaterPage() {
  return <IndustryPageTemplate data={data} />;
}
