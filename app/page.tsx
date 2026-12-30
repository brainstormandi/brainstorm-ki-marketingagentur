import type { Metadata } from 'next';
import { HomeSchema } from './components/Schema';
import AgencyHomeNavbar from './components/agency-home/AgencyHomeNavbar';
import AgencyHomeHero from './components/agency-home/AgencyHomeHero';
import AgencyHomeContent from './components/agency-home/AgencyHomeContent';
import { blogPosts } from './data/blogData';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://brainstorm-werbeagentur.at',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function Home() {
  const featuredPosts = blogPosts.slice(0, 4).map(({ slug, title, category }) => ({
    slug,
    title,
    category,
  }));

  return (
    <div className="min-h-screen relative text-[#F5EFE6]">
      <HomeSchema />
      <AgencyHomeNavbar />
      <main id="main-content" className="relative z-10">
        <AgencyHomeHero />
        <AgencyHomeContent featuredPosts={featuredPosts} />
      </main>
    </div>
  );
}
