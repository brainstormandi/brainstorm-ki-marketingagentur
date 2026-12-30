export interface DetailedFeature {
  label: string;
  text: string;
}

export interface PricingPackage {
  id: 'sprint' | 'kombi' | 'wachstum';
  title: string;
  badge: string;
  subtitle: string;
  price: string;
  priceNumeric: number;
  priceNote: string;
  description: string;
  highlight?: boolean;
  formatBanner?: string;
  formatDetailNote?: string;
  compactFeatures: string[];
  detailedFeatures: DetailedFeature[];
  features: string[];
  finePrint?: string;
  ctaText: string;
  guideLink: {
    href: string;
    label: string;
  };
}

export interface AddonOffer {
  id: string;
  title: string;
  badge?: string;
  subtitle: string;
  price: string;
  priceNumeric: number;
  priceNote: string;
  unitCode?: 'MON';
  features: string[];
  optionalNote?: string;
  ctaText: string;
}

export interface SeoGeoAddon {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  fundament: {
    title: string;
    price: string;
    priceNumeric: number;
    priceNote: string;
    description: string;
    points: string[];
  };
  betreuung: {
    title: string;
    price: string;
    priceNumeric: number;
    priceNote: string;
    unitCode: 'MON';
    description: string;
    points: string[];
  };
  ctaText: string;
}

export interface VideoAddonTier {
  id: 'social' | 'produkt' | 'image';
  title: string;
  duration: string;
  price: string;
  priceNumeric: number;
  priceNote: string;
  bundleNote?: string;
  bundlePriceNumeric?: number;
  highlight?: boolean;
  description: string;
  points: string[];
}

export interface VideoAddon {
  id: string;
  title: string;
  badge: string;
  subtitle: string;
  tiers: VideoAddonTier[];
  transparencyNote: string;
  ctaText: string;
}

export interface ComparisonRow {
  label: string;
  sprint: boolean | string;
  kombi: boolean | string;
  wachstum: boolean | string;
}

export interface TransparencyPoint {
  icon: 'shield' | 'key' | 'refresh';
  title: string;
  text: string;
}

export interface PricingFAQItem {
  question: string;
  answer: string;
}

export const PACKAGES: PricingPackage[] = [
  {
    id: 'sprint',
    title: 'Sprint-Webseite',
    badge: 'Schnellstart',
    subtitle: 'Der schnelle, conversion-starke Start – live in ca. 5–7 Tagen.',
    price: '1.790 €',
    priceNumeric: 1790,
    priceNote: 'einmalig, netto',
    description:
      'Der schnelle, conversion-starke Start für Betriebe, die rasch anfragestark online gehen wollen – live in ca. 5–7 Tagen. Egal ob One-Pager oder bis zu 5 Standard-Unterseiten zum selben Fixpreis.',
    formatBanner:
      'One-Pager oder bis zu 5 Standard-Unterseiten – gleicher Fixpreis.',
    formatDetailNote:
      'Du wählst, was zu deinen Kunden passt – z. B. Start, Leistungen, Über uns, Referenzen/FAQ & Kontakt.',
    compactFeatures: [
      'One-Pager oder bis zu 5 Standard-Unterseiten zum selben Fixpreis',
      'KI-unterstützte Texte & Struktur nach Verkaufspsychologie',
      'Responsives Design, schnelle Ladezeiten & SSL',
      'Anfrageformular, Telefon-, WhatsApp-, Mail-Buttons & Google Maps',
      'SEO & KI-Suche, DSGVO/BaFG-2025, 2 Korrekturschleifen & volle Zugänge',
    ],
    detailedFeatures: [
      {
        label: 'Text & Verkaufspsychologie',
        text: 'KI-unterstützte Texte und klare Struktur nach Anfrage-Logik',
      },
      {
        label: 'Design & Technik',
        text: 'Responsives Layout, schnelle Ladezeiten, moderne Architektur & SSL',
      },
      {
        label: 'Anfrage-Setup',
        text: 'Kontakt-/Anfrageformular, Telefon-, WhatsApp-, E-Mail-Buttons & Google Maps',
      },
      {
        label: 'Suchmaschinen (SEO) & KI-Suche',
        text: 'Saubere Semantik, Überschriften-Hierarchie, Meta-Daten, Indexierbarkeit & Ladezeiten',
      },
      {
        label: 'Rechtliches & Barrierefreiheit',
        text: 'DSGVO- & BaFG-2025-Basis von Grund auf sauber umgesetzt',
      },
      {
        label: 'Service & Eigentum',
        text: '2 Korrekturschleifen, persönliche Übergabe & volle Zugänge',
      },
    ],
    features: [
      'One-Pager oder bis zu 5 Standard-Unterseiten zum selben Fixpreis',
      'KI-unterstützte Texte & Struktur nach Verkaufspsychologie',
      'Responsives Design, schnelle Ladezeiten & SSL',
      'Anfrageformular, Telefon-, WhatsApp-, Mail-Buttons & Google Maps',
      'SEO & KI-Suche, DSGVO/BaFG-2025, 2 Korrekturschleifen & volle Zugänge',
    ],
    finePrint: 'Live in ca. 5–7 Tagen · Keine versteckten Folgekosten.',
    ctaText: 'Sprint-Webseite anfragen',
    guideLink: {
      href: '/blog/mythos-billig-website-foerderung-kostenfalle-kmu',
      label: 'Webdesign-Fixpreise vs. Förderung',
    },
  },
  {
    id: 'kombi',
    title: 'Kombi-System',
    badge: 'Beliebt',
    highlight: true,
    subtitle: 'Website plus 3 Monate aktive Social-Media-Betreuung.',
    price: '2.890 €',
    priceNumeric: 2890,
    priceNote: 'einmalig, netto',
    description:
      'Komplette Sprint-Webseite plus 3 Monate aktive Social-Media-Betreuung, Suchmaschinen- (SEO) & KI-Suche-Optimierung mit Google-Unternehmensprofil und Schema.org – für spürbare regionale Sichtbarkeit.',
    formatBanner: 'Website + 3 Monate regionale Präsenz aus einem Guss.',
    formatDetailNote:
      'Ideal für Betriebe, die sofort professionell starten und in der Region dauerhaft im Kopf bleiben wollen.',
    compactFeatures: [
      'Komplette Sprint-Webseite (One-Pager oder bis zu 5 Unterseiten) inklusive',
      '3 Monate aktive Social-Media-Betreuung inkl. Redaktionsplan & Beiträge',
      'SEO & KI-Suche (Google-Profil, Verlinkung & Schema.org)',
      'Wiederkehrende Markennennungen & einheitliches Design über 3 Monate',
      'DSGVO/BaFG-2025, Erstgespräch, 2 Korrekturschleifen, Einschulung & volle Zugänge',
    ],
    detailedFeatures: [
      {
        label: 'Webseite inklusive',
        text: 'Komplette Sprint-Webseite (One-Pager oder bis zu 5 Standard-Unterseiten) mit Conversion-Fokus',
      },
      {
        label: '3 Monate Social Media aktiv',
        text: 'Kanal-Setup/-Optimierung, abgestimmter Redaktionsplan & laufende Beiträge im einheitlichen Design',
      },
      {
        label: 'Content- & Bild-Entlastung',
        text: 'Wir nutzen deine Betriebsfotos oder erstellen passende Visuals – minimaler Zeitaufwand für dich',
      },
      {
        label: 'Suchmaschinen (SEO) & KI-Suche',
        text: 'Google-Unternehmensprofil, interne Verlinkung & strukturierte Daten (Schema.org)',
      },
      {
        label: 'Wiedererkennung & Überblick',
        text: 'Wiederkehrende Markennennungen, konsistente Themenstränge & kompakter Rückblick über 3 Monate',
      },
      {
        label: 'Rechtliches & Service',
        text: 'DSGVO- & BaFG-2025-Basis, Erstgespräch, 2 Korrekturschleifen, Einschulung & volle Zugänge',
      },
    ],
    features: [
      'Komplette Sprint-Webseite (One-Pager oder bis zu 5 Unterseiten) inklusive',
      '3 Monate aktive Social-Media-Betreuung inkl. Redaktionsplan & Beiträge',
      'SEO & KI-Suche (Google-Profil, Verlinkung & Schema.org)',
      'Wiederkehrende Markennennungen & einheitliches Design über 3 Monate',
      'DSGVO/BaFG-2025, Erstgespräch, 2 Korrekturschleifen, Einschulung & volle Zugänge',
    ],
    finePrint: 'Werbebudget (Ads) und Sonder-Shootings vor Ort werden separat vereinbart.',
    ctaText: 'Kombi-System anfragen',
    guideLink: {
      href: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen',
      label: 'Storytelling & Social Media Marketing',
    },
  },
  {
    id: 'wachstum',
    title: 'Wachstumssystem',
    badge: 'Regionale Dominanz',
    subtitle: 'Für etablierte Betriebe mit Fokus auf planbare Anfragen & regionale Dominanz.',
    price: '4.490 €',
    priceNumeric: 4490,
    priceNote: 'einmalig, netto',
    description:
      'Für etablierte Betriebe mit Fokus auf planbare Anfragen & regionale Dominanz: 8–10+ Seiten, Conversion-System inkl. optionalem Recruiting-Funnel, SEO-/KI-Architektur & Workflow-Basis.',
    formatBanner: 'Das Komplett-System für planbare Anfragen & Fachkräfte.',
    formatDetailNote:
      'Gebaut für etablierte Betriebe mit Fokus auf mehrere Leistungen, Regionen und eigene Arbeitgebermarke.',
    compactFeatures: [
      '8–10+ Seiten (Leistungs-, Branchen-, Ortsseiten & optionaler Recruiting-Funnel)',
      'Conversion-System mit Landing-Strukturen, Case Studies & 60-Sek.-Bewerbung',
      'Erweiterte SEO- & KI-Architektur (Schema-/Entity-Auszeichnung & Tracking)',
      'Workflow-Basis: E-Mail-/Newsletter-/CRM-Anbindung & Automatisierungs-Vorbereitung',
      'Strategie-Call, 2 Korrekturschleifen, Übergabe-Einschulung & volle Zugänge',
    ],
    detailedFeatures: [
      {
        label: 'Erweiterte Architektur',
        text: '8–10+ Seiten (Leistungs-, Branchen-, Ortsseiten & optionaler Recruiting-Funnel)',
      },
      {
        label: 'Conversion-System',
        text: 'Gezielte Landing-Strukturen, Case Studies, Referenzen & 60-Sekunden-Bewerbungswege',
      },
      {
        label: 'Suchmaschinen (SEO) & KI-Suche (Architektur)',
        text: 'Erweiterte Themen-/Verlinkungsstruktur, Schema-/Entity-Auszeichnung & Conversion-Tracking',
      },
      {
        label: 'Workflow-Basis',
        text: 'E-Mail-/Newsletter-/CRM-Basisanbindung & Vorbereitung für Automatisierungen',
      },
      {
        label: 'Rechtliches & Performance',
        text: 'DSGVO- & BaFG-2025-Basis, blitzschnelle Ladezeiten & saubere Tracking-Grundlage',
      },
      {
        label: 'Service & Eigentum',
        text: 'Strategie-Call, 2 Korrekturschleifen, Übergabe-Einschulung & volle Zugänge',
      },
    ],
    features: [
      '8–10+ Seiten (Leistungs-, Branchen-, Ortsseiten & optionaler Recruiting-Funnel)',
      'Conversion-System mit Landing-Strukturen, Case Studies & 60-Sek.-Bewerbung',
      'Erweiterte SEO- & KI-Architektur (Schema-/Entity-Auszeichnung & Tracking)',
      'Workflow-Basis: E-Mail-/Newsletter-/CRM-Anbindung & Automatisierungs-Vorbereitung',
      'Strategie-Call, 2 Korrekturschleifen, Übergabe-Einschulung & volle Zugänge',
    ],
    finePrint: 'Sonder-APIs & ERP-/WaWi-Anbindungen werden vorab transparent angeboten.',
    ctaText: 'Wachstumssystem anfragen',
    guideLink: {
      href: '/blog/ki-marketing-grundlagen-chancen-kmu',
      label: 'KI-Marketing & Automatisierung',
    },
  },
];

export const ADDON_TURBO_CHECK: AddonOffer = {
  id: 'sichtbarkeits-turbo',
  title: 'Google-Maps & Sichtbarkeits-Turbo',
  badge: 'Einstiegs-Paket · 100 % anrechenbar',
  subtitle:
    'Der risikofreie Einstieg für mehr lokale Sichtbarkeit – ohne sofort die ganze Website neu zu bauen.',
  price: '390 €',
  priceNumeric: 390,
  priceNote: 'einmalig, netto',
  features: [
    'Komplettes Tuning deines Google-Unternehmensprofils (Kategorien, Leistungen, Texte & Q&A)',
    'Einheitliche NAP-Eintragung & Prüfung in 5 wichtigen Österreich- & KI-Verzeichnissen (u. a. Bing Places für ChatGPT, Apple Maps, WKO/Herold)',
    'Optimierung von Meta-Title, Description & H1 auf deinen 3 wichtigsten Seiten',
    'Persönliches Kurz-Audit zu Ladezeit, BaFG-Barrierefreiheit & den 3 schnellsten Anfrage-Hebeln',
  ],
  optionalNote:
    '100 % Anrechnungs-Garantie: Buchst du innerhalb von 60 Tagen ein Webseiten-Paket, rechnen wir dir die 390 € voll auf den Projektpreis an.',
  ctaText: 'Sichtbarkeits-Turbo anfragen',
};

export const ADDON_SHOP: AddonOffer = {
  id: 'onlineshop-kompakt',
  title: 'Onlineshop Kompakt',
  badge: 'E-Commerce',
  subtitle: 'Der schlüsselfertige Einstieg in den Online-Verkauf.',
  price: '3.490 €',
  priceNumeric: 3490,
  priceNote: 'einmalig, netto',
  features: [
    'Anlage von bis zu 20 Produkten inkl. einfacher Varianten & Kategorien',
    'Gängige Zahlungsarten, Versandzonen & Click & Collect',
    'Optimierter Checkout, Bestellbestätigungen & rechtliche Pflichtseiten',
    'Suchmaschinen (SEO) & KI-Suche (Produkt-Struktur): Saubere URL-/Kategorien-Logik, Produkt-Metadaten & strukturierte Produktdaten',
    'Kurze Praxis-Einschulung & 2 Korrekturschleifen',
  ],
  optionalNote: 'Optional zubuchbar: B2B-Login/Staffelpreise, Kassen-/WaWi-Anbindung, weitere Produkte',
  ctaText: 'Onlineshop anfragen',
};

export const ADDON_MAINTENANCE: AddonOffer = {
  id: 'wartung-hosting',
  title: 'Wartung & Hosting',
  badge: 'Laufender Betrieb',
  subtitle: 'Sicherer, schneller und aktueller Betrieb ohne Aufwand.',
  price: '45 €',
  priceNumeric: 45,
  priceNote: '/ Monat, netto',
  unitCode: 'MON',
  features: [
    'Zuverlässiges Hosting, SSL-Verschlüsselung, regelmäßige Backups & Basis-Uptime-Monitoring',
    'Laufende System-, Sicherheits- und Plugin-Updates inkl. Funktionsprüfung',
    'Voraussetzung für SEO & KI-Sichtbarkeit: Hohe Erreichbarkeit und Stabilität für nachhaltige Sichtbarkeit',
    'Direkter Ansprechpartner bei technischen Fragen oder Störungen',
  ],
  ctaText: 'Wartung & Hosting anfragen',
};

export const ADDON_SEO_GEO: SeoGeoAddon = {
  id: 'seo-geo-optimierung',
  title: 'Suchmaschinen- (SEO) & KI-Optimierung (GEO)',
  badge: 'Separates Extra',
  subtitle:
    'Für nachhaltige Sichtbarkeit in klassischen Suchmaschinen (Google, Bing & Co.) und modernen KI-Antworten (ChatGPT, Gemini, Perplexity & Co.).',
  fundament: {
    title: 'Einmaliges Fundament',
    price: '690 €',
    priceNumeric: 690,
    priceNote: 'einmalig, netto',
    description:
      'Die tiefgehende technische, strukturelle und inhaltliche Basis für Top-Sichtbarkeit in Suchmaschinen und KI-Antworten.',
    points: [
      'Technische Prüfung & Korrektur',
      'Aufbau von Schema.org / JSON-LD',
      'Vollständige Optimierung des Google-Unternehmensprofils',
      'KI-Lesbarkeit (klare Entitäten & zitierfähige Antwortblöcke)',
    ],
  },
  betreuung: {
    title: 'Laufende Betreuung (optional)',
    price: '290 €',
    priceNumeric: 290,
    priceNote: '/ Monat, netto',
    unitCode: 'MON',
    description:
      'Kontinuierliche Weiterentwicklung deiner Rankings, Vertrauenssignale und KI-Zitierungen.',
    points: [
      'Kontinuierliche Pflege der Sichtbarkeits- und Vertrauenssignale',
      'Laufende Anpassung von Inhalten & Schema-Daten',
      'Gezielte Erweiterungen im vereinbarten Monatsrahmen',
    ],
  },
  ctaText: 'SEO- & KI-Optimierung anfragen',
};

export const ADDON_VIDEO: VideoAddon = {
  id: 'ki-videoproduktion',
  title: 'KI-Videoproduktion & Storytelling',
  badge: 'Bewegtbild & KI',
  subtitle:
    'Produktvideos, Imagefilme, Storytelling & Social-Media-Clips mit KI – ohne tagelangen Dreh, zum fairen Fixpreis.',
  tiers: [
    {
      id: 'social',
      title: 'Social-Media-Video / Reel',
      duration: '10–15 Sekunden',
      price: 'ab 290 €',
      priceNumeric: 290,
      priceNote: 'einmalig, netto',
      bundleNote: 'Optional als 3er-Paket ab 750 € (netto)',
      bundlePriceNumeric: 750,
      description:
        'Kurze, aufmerksamkeitsstarke Hochformat-Clips für Instagram, Facebook, TikTok, Shorts & Ads.',
      points: [
        '9:16 Hochformat inkl. starker 2-Sekunden-Hook',
        'Untertitel, passende Musik & sauberer Schnitt',
        '2 Korrekturschleifen & EU-AI-Act-Kennzeichnung',
      ],
    },
    {
      id: 'produkt',
      title: 'Produkt- & Erklärvideo',
      duration: '30–45 Sekunden',
      price: 'ab 690 €',
      priceNumeric: 690,
      priceNote: 'einmalig, netto',
      highlight: true,
      description:
        'Produkte, Leistungen oder Abläufe klar inszeniert für Startseite, Onlineshop & Messe.',
      points: [
        '16:9 & 9:16 Formate für Website, Shop & Social',
        'Verkaufspsychologisches Skript & Voiceover (AT/DE)',
        'Echte Produktfotos & Logo nahtlos integrierbar',
        '2 Korrekturschleifen & volle Nutzungsrechte',
      ],
    },
    {
      id: 'image',
      title: 'Image- & Storytelling-Video',
      duration: '45–60 Sekunden',
      price: 'ab 990 €',
      priceNumeric: 990,
      priceNote: 'einmalig, netto',
      description:
        'Hochwertiger Marken- und Storytelling-Film, der Vertrauen weckt und deinen Betrieb unverwechselbar macht.',
      points: [
        'Komplettes Storytelling-Konzept im Marken-Look',
        'Profi-Voiceover (AT/DE), Musik & dynamischer Schnitt',
        'Export in 16:9, 9:16 & 1:1 inkl. EU-AI-Act-Hinweis',
        '2 Korrekturschleifen & volle Nutzungsrechte',
      ],
    },
  ],
  transparencyNote:
    'Alle Preise sind Ab-Preise netto zzgl. 20 % USt. und gelten für KI-gestützte Produktion inkl. 2 Korrekturschleifen. Aufwendige Vor-Ort-Drehtage oder Sonder-Lizenzen bieten wir vorab transparent als Fixpreis an.',
  ctaText: 'KI-Video anfragen',
};

export const TRANSPARENCY_POINTS: TransparencyPoint[] = [
  {
    icon: 'shield',
    title: 'Faire 50/50-Zahlungssicherheit',
    text: '50 % bei Projektstart, die zweiten 50 % zahlst du erst nach deiner Freigabe beim Go-Live. Auf Wunsch auch unkompliziert in 3 Raten möglich.',
  },
  {
    icon: 'refresh',
    title: 'Entwurfs-Zufriedenheitsgarantie',
    text: 'Du siehst vor dem Go-Live einen echten, klickbaren Entwurf inkl. 2 Korrekturschleifen – wir gehen erst online, wenn du 100 % zufrieden bist.',
  },
  {
    icon: 'key',
    title: 'Keine Knebelverträge & volles Eigentum',
    text: 'Domains, Inhalte, Code und alle Zugänge gehören ab Tag 1 dir – Sonderwünsche bieten wir vorab fix an.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: 'Seitenumfang & Format-Freiheit',
    sprint: 'One-Pager oder bis zu 5 Standard-Seiten',
    kombi: 'One-Pager oder bis zu 5 Standard-Seiten',
    wachstum: '8–10+ Seiten (inkl. Orts-/Branchenseiten)',
  },
  {
    label: 'Text & Verkaufspsychologie',
    sprint: true,
    kombi: true,
    wachstum: true,
  },
  {
    label: 'Responsives Design, Ladezeiten & SSL',
    sprint: true,
    kombi: true,
    wachstum: true,
  },
  {
    label: 'Anfrage-Setup (Formular, Telefon, WhatsApp, Mail & Maps)',
    sprint: true,
    kombi: true,
    wachstum: true,
  },
  {
    label: 'Suchmaschinen (SEO) & KI-Suche (GEO)',
    sprint: 'Semantik, Meta-Daten & Speed',
    kombi: 'Google-Profil, Verlinkung & Schema',
    wachstum: 'Architektur (Entity & Tracking)',
  },
  {
    label: '3 Monate aktive Social-Media-Betreuung',
    sprint: false,
    kombi: true,
    wachstum: 'Optional zubuchbar',
  },
  {
    label: 'Conversion-System & optionaler Recruiting-Funnel',
    sprint: false,
    kombi: false,
    wachstum: true,
  },
  {
    label: 'Workflow-Basis (E-Mail, Newsletter, CRM)',
    sprint: false,
    kombi: false,
    wachstum: true,
  },
  {
    label: 'DSGVO- & BaFG-2025-Basis',
    sprint: true,
    kombi: true,
    wachstum: true,
  },
  {
    label: '2 Korrekturschleifen & volle Zugänge',
    sprint: true,
    kombi: true,
    wachstum: true,
  },
  {
    label: 'Strategie-Call & Übergabe-Einschulung',
    sprint: 'Übergabe & Zugänge',
    kombi: 'Erstgespräch & Einschulung',
    wachstum: 'Strategie-Call & Einschulung',
  },
  {
    label: 'Typische Umsetzung',
    sprint: 'ca. 5–7 Tage',
    kombi: 'Website ca. 5–7 Tage + 3 Mon. Social',
    wachstum: 'Individueller Fixplan',
  },
];

export const PRICING_FAQS: PricingFAQItem[] = [
  {
    question:
      'Warum sind die Preise bei der Sprint-Webseite für One-Pager und 5 Unterseiten gleich?',
    answer:
      'Weil der Aufwand bei sauberer Struktur, Textaufbau und Conversion-Logik im selben Rahmen liegt. Ob wir deine Inhalte auf einer langen, klar gegliederten Seite oder auf bis zu 5 Standard-Unterseiten (z. B. Start, Leistungen, Über uns, Referenzen/FAQ, Kontakt) verteilen, macht für dich keinen Preisunterschied – du wählst einfach das Format, das am besten zu deinen Kunden passt.',
  },
  {
    question:
      'Reicht die SEO- & KI-Optimierung in den Web-Paketen aus – oder brauche ich das 690-€-Fundament?',
    answer:
      'Die Web-Pakete liefern eine saubere technische und strukturelle Basis (beim Kombi- und Wachstumssystem inklusive Schema und Google-Unternehmensprofil). Wenn du gezielt für Suchmaschinen-Trefferlisten und KI-Antworten sichtbar werden willst, ergänzt das SEO-/GEO-Fundament (690 €) die tiefgehende Entitäts-, Schema- und Antwort-Optimierung.',
  },
  {
    question: 'Sind die Preise netto oder brutto?',
    answer: 'Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.',
  },
  {
    question: 'Was passiert, wenn mir später noch etwas einfällt?',
    answer:
      'Kleinigkeiten klären wir unkompliziert im Rahmen der 2 Korrekturschleifen. Bei neuen Funktionen oder zusätzlichen Seiten bekommst du vorab einen klaren Fixpreis – ohne Überraschungsrechnungen.',
  },
  {
    question:
      'Kann ich später von der Sprint-Webseite auf das Kombi- oder Wachstumssystem aufsteigen?',
    answer:
      'Ja, jederzeit. Alle Pakete bauen sauber auf demselben technischen Fundament auf – Social Media, Recruiting-Seiten, der Onlineshop Kompakt oder KI-Workflows lassen sich später nahtlos ergänzen.',
  },
  {
    question: 'Sind Hosting, Wartung und laufende Aktualisierungen auch möglich?',
    answer:
      'Ja. Mit unserem Paket Wartung & Hosting um 45 € / Monat (netto) übernehmen wir zuverlässiges Hosting, SSL-Verschlüsselung, regelmäßige Backups, Basis-Uptime-Monitoring sowie laufende System-, Sicherheits- und Plugin-Updates inklusive Funktionsprüfung.',
  },
  {
    question: 'Wie sind die Zahlungskonditionen geregelt?',
    answer:
      'Fair und mit minimalem Risiko für dich: 50 % bei Projektstart, die zweiten 50 % erst nach deiner Freigabe beim Go-Live. Auf Wunsch ist auch eine unkomplizierte Zahlung in 3 Monatsraten möglich. Außerdem: Wenn du mit dem Google-Maps & Sichtbarkeits-Turbo (390 € netto) startest und innerhalb von 60 Tagen ein Webseiten-Paket buchst, rechnen wir dir die 390 € zu 100 % voll an.',
  },
  {
    question: 'Lohnen sich geförderte Website-Projekte oder ein direkter Fixpreis?',
    answer:
      'Viele Förderprojekte sind durch Bürokratie, lange Wartezeiten und hohe Stundensätze am Ende teurer als eine schlanke Fixpreis-Umsetzung in 5–7 Tagen. Wir schätzen ehrlich ein, was sich für deinen Betrieb wirklich rechnet.',
  },
  {
    question: 'Wie läuft das kostenlose Erstgespräch ab?',
    answer:
      'Ganz unkompliziert: In 15–20 Minuten analysieren wir gemeinsam deine aktuelle Webseite, deinen Markt und deine Engpässe. Du erfährst sofort und unverbindlich die 3 größten Hebel, mit denen du schnell mehr Kunden oder Mitarbeiter gewinnen kannst.',
  },
  {
    question: 'Was kostet eine KI-Videoproduktion für Social Media, Produkte oder Imagefilme?',
    answer:
      'Unsere Ab-Preise netto (zzgl. 20 % USt.) starten bewusst KMU-freundlich: Social-Media-Videos / Reels (10–15 Sek.) gibt es ab 290 € (optional im 3er-Paket ab 750 €), Produkt- & Erklärvideos (30–45 Sek.) ab 690 € und Image- & Storytelling-Videos (45–60 Sek.) ab 990 €. Echte Produktfotos, dein Logo oder kurze Smartphone-Clips aus dem Betrieb können jederzeit nahtlos integriert werden – inklusive 2 Korrekturschleifen und sauberer EU-AI-Act-Kennzeichnung.',
  },
];

export const INQUIRY_PACKAGES: Record<string, string> = {
  turbo: 'Google-Maps & Sichtbarkeits-Turbo (390 € einmalig, netto – 100 % anrechenbar)',
  sprint: 'Sprint-Webseite (1.790 € einmalig, netto)',
  kombi: 'Kombi-System (2.890 € einmalig, netto)',
  wachstum: 'Wachstumssystem (4.490 € einmalig, netto)',
  onlineshop: 'Onlineshop Kompakt (3.490 € einmalig, netto)',
  wartung: 'Wartung & Hosting (45 € / Monat, netto)',
  'seo-geo': 'SEO- & KI-Optimierung (ab 690 € netto)',
  video: 'KI-Videoproduktion & Storytelling (ab 290 € netto)',
};
