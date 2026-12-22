export interface IndustryOverviewItem {
  slug: string;
  name: string;
  shortDesc: string;
  linkLabel: string;
  href: string;
  isLive: boolean;
}

export interface IndustryInsight {
  eyebrow: string;
  title: string;
  description: string;
}

export interface IndustryMustHave {
  number: string;
  title: string;
  description: string;
  points?: string[];
}

export interface IndustrySearchIntentColumn {
  category: string;
  subtitle: string;
  queries: string[];
}

export interface IndustryRecruitingCell {
  label: string;
  title: string;
  text: string;
}

export interface IndustryReferenceCard {
  name: string;
  tag: string;
  quote: string;
  sourceLabel: string;
  highlight?: boolean;
}

export interface IndustryProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export interface IndustryFAQItem {
  question: string;
  answer: string;
}

export interface IndustryPageData {
  slug: string;
  industryName: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  heroSubcopy: string;
  heroBadges: string[];
  trustChecklist: string[];
  marketSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    insights: IndustryInsight[];
    quote: string;
    quoteAuthor: string;
  };
  mustHavesSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    items: IndustryMustHave[];
  };
  searchIntentSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    columns: IndustrySearchIntentColumn[];
  };
  recruitingKiSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    kpis: { value: string; label: string; source: string }[];
    cells: IndustryRecruitingCell[];
  };
  referencesSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    cards: IndustryReferenceCard[];
  };
  processSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    steps: IndustryProcessStep[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    faqs: IndustryFAQItem[];
  };
  relatedBlogSlugs: string[];
  relatedIndustrySlugs: string[];
}
