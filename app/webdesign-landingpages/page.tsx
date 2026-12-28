import type { Metadata } from 'next';
import ServicePageTemplate from '../components/ServicePageTemplate';
import { SERVICE_PAGES } from '../data/servicesData';

const data = SERVICE_PAGES['webdesign-landingpages'];

export const metadata: Metadata = {
  title: data.seoTitle,
  description: data.seoDescription,
  keywords: data.keywords,
  openGraph: {
    title: data.seoTitle,
    description: data.seoDescription,
    url: `https://ki-marketingagentur.jetzt/${data.slug}`,
    siteName: 'BrainStorm KI Werbeagentur',
    locale: 'de_AT',
    type: 'website',
    images: ['https://ki-marketingagentur.jetzt/bilder/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: data.seoTitle,
    description: data.seoDescription,
    images: ['https://ki-marketingagentur.jetzt/bilder/og-image.jpg'],
  },
  alternates: {
    canonical: `https://ki-marketingagentur.jetzt/${data.slug}`,
  },
};

export default function WebdesignLandingpagesPage() {
  return <ServicePageTemplate data={data} />;
}
