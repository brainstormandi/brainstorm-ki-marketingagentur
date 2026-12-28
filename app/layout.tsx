import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { GlobalSchema } from "./components/Schema";
import GlobalAmbrelBackdrop from "./components/agency-home/GlobalAmbrelBackdrop";
import StickyCTA from "./components/StickyCTA";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ki-marketingagentur.jetzt"),
  title: "BrainStorm KI Werbeagentur | Webdesign, SEO & GEO",
  description: "Moderne Webseiten, verkaufsstarke Landingpages, Social Recruiting, Suchmaschinenoptimierung (SEO), GEO & KI-Automatisierung für KMUs in Amstetten, Steyr, Linz, Perg, St. Pölten, Salzburg & Wien. Live in 5-7 Tagen!",
  keywords: [
    "BrainStorm KI Werbeagentur",
    "Webdesign Österreich",
    "Sprint-Webseite",
    "SEO & GEO Optimierung",
    "KI-Suche Optimierung",
    "Social Recruiting",
    "KI-Videoproduktion",
    "KI-Prozessautomatisierung",
    "Werbeagentur Mostviertel",
    "Werbeagentur Amstetten",
  ],
  authors: [{ name: "Andreas Sturm" }],
  creator: "Andreas Sturm",
  publisher: "BrainStorm KI Werbeagentur",
  openGraph: {
    title: "BrainStorm KI Werbeagentur | Webdesign, SEO & GEO",
    description: "Moderne Webseiten, verkaufsstarke Landingpages, Social Recruiting, SEO/GEO & KI-Automatisierung für KMUs im Mostviertel, NÖ, OÖ, Salzburg & Wien. Live in 5-7 Tagen.",
    url: "https://ki-marketingagentur.jetzt",
    siteName: "BrainStorm KI Werbeagentur",
    locale: "de_AT",
    type: "website",
    images: [
      {
        url: "https://ki-marketingagentur.jetzt/bilder/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BrainStorm KI Werbeagentur – Webdesign, SEO & KI-Suche (GEO)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrainStorm KI Werbeagentur | Webdesign, SEO & GEO",
    description: "Moderne Webseiten, Landingpages, Social Recruiting, SEO/GEO & KI-Automatisierung für KMUs. Live in 5-7 Tagen.",
    creator: "@andi_sturm",
    images: ["https://ki-marketingagentur.jetzt/bilder/og-image.jpg"],
  },
  icons: {
    icon: "/bilder/logo.png",
    shortcut: "/bilder/logo.png",
    apple: "/bilder/logo.png",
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
  other: {
    "geo.region": "AT-3",
    "geo.placename": "Seitenstetten, Mostviertel, Niederösterreich",
    "geo.position": "48.0353;14.6534",
    "ICBM": "48.0353, 14.6534",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geist.variable} scroll-smooth`} suppressHydrationWarning={true}>

      <body
        className={`${geist.className} ${geist.variable} font-sans antialiased text-[#1C1C1C] bg-[#F5EFE6]`}
        suppressHydrationWarning={true}
      >
        {/* #23: Skip Navigation für Barrierefreiheit (BFSG / WCAG 2.1) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-[#F7C429] focus:text-[#1C1C1C] focus:font-bold focus:rounded-lg focus:shadow-lg"
        >
          Zum Hauptinhalt springen
        </a>
        <GlobalSchema />
        <GlobalAmbrelBackdrop />
        {children}
        <StickyCTA />
      </body>
    </html>
  );
}
