import { FAQS } from '../constants';

export interface ServiceOverviewItem {
  slug: string;
  name: string;
  shortDesc: string;
  href: string;
}

export interface ServiceCardItem {
  eyebrow: string;
  title: string;
  description: string;
}

export interface ServiceDeliverable {
  number: string;
  title: string;
  description: string;
  points?: string[];
}

export interface ServiceMatrixCell {
  label: string;
  title: string;
  text: string;
}

export interface ServiceReference {
  name: string;
  tag: string;
  quote: string;
  sourceLabel: string;
  highlight?: boolean;
}

export interface ServiceFAQItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  serviceName: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  eyebrow: string;
  h1Lead: string;
  h1Highlight: string;
  heroSubcopy: string;
  heroBadges: string[];
  trustChecklist: string[];
  approachSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    cards: ServiceCardItem[];
    quote: string;
    quoteAuthor: string;
  };
  deliverablesSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    items: ServiceDeliverable[];
  };
  impactSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    kpis: { value: string; label: string; source: string }[];
    cells: ServiceMatrixCell[];
  };
  referencesSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    cards: ServiceReference[];
  };
  faqSection: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    faqs: ServiceFAQItem[];
  };
  relatedBlogSlugs: string[];
  relatedIndustrySlugs: string[];
}

const origFaq = (index: number): ServiceFAQItem => ({
  question: FAQS[index].question,
  answer: FAQS[index].answer,
});

export const SERVICES_OVERVIEW: ServiceOverviewItem[] = [
  {
    slug: 'webdesign-landingpages',
    name: 'Webdesign & Landingpages',
    shortDesc: 'Verkaufsstarke Firmen-Webseiten & Sprint-Landingpages in 5–7 Tagen – mobil blitzschnell & BFSG-konform.',
    href: '/webdesign-landingpages',
  },
  {
    slug: 'seo-geo-ki-suche',
    name: 'SEO, Maps & KI-Suche (GEO)',
    shortDesc: 'Sichtbar bei Google, Google Maps & in KI-Assistenten wie ChatGPT, Perplexity und Gemini.',
    href: '/seo-geo-ki-suche',
  },
  {
    slug: 'social-recruiting',
    name: 'Social Recruiting & Fachkräfte',
    shortDesc: 'Wechselbereite Profis & Lehrlinge aus deiner Region in 60 Sekunden per Smartphone gewinnen.',
    href: '/social-recruiting',
  },
  {
    slug: 'ki-automatisierung',
    name: 'KI-Automatisierung & Workflows',
    shortDesc: 'Anfragen vorqualifizieren, Termine buchen & Routinearbeiten sparen – DSGVO- & AI-Act-konform.',
    href: '/ki-automatisierung',
  },
  {
    slug: 'social-media-werbung',
    name: 'Social Media & Werbekampagnen',
    shortDesc: 'Instagram, Facebook, LinkedIn & regionale Google/Meta Ads mit klarem ROI-Fokus.',
    href: '/social-media-werbung',
  },
  {
    slug: 'ki-videoproduktion',
    name: 'KI-Videoproduktion & Storytelling',
    shortDesc: 'Produktvideos (ab 690 €), Imagefilme (ab 990 €) & Social-Media-Clips (ab 290 €) mit KI.',
    href: '/ki-videoproduktion',
  },
];

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'webdesign-landingpages': {
    slug: 'webdesign-landingpages',
    serviceName: 'Webdesign & Landingpages',
    seoTitle: 'Webdesign & Landingpages für KMU in Österreich | Live in 5–7 Tagen | BrainStorm',
    seoDescription:
      'Verkaufsstarke Webseite oder Landingpage erstellen lassen: schlüsselfertig in 5–7 Tagen, Mobile-First, 100 % DSGVO-konform & barrierefrei nach BFSG 2025. Zum transparenten Fixpreis.',
    keywords: [
      'webdesign österreich kmu',
      'webseite erstellen lassen niederösterreich',
      'landingpage erstellen lassen österreich',
      'sprint webseite 7 tage',
      'verkaufsstarke landingpage',
      'barrierefreie website bfsg 2025',
      'mobile first webdesign',
      'homepage erstellen lassen fixpreis',
    ],
    eyebrow: 'Webdesign & Landingpages · Live in 5–7 Tagen',
    h1Lead: 'Webseiten, die nicht nur gut aussehen –',
    h1Highlight: 'sondern verkaufen.',
    heroSubcopy:
      'Die meisten Firmen-Webseiten sind teure Online-Visitenkarten: hübsch verpackt, langsam auf dem Smartphone und ohne klare Kundenführung. Wir verbinden 32 Jahre Marketing-Erfahrung, Verkaufspsychologie und modernste Next.js-Technologie zu deiner stärksten digitalen Vertriebsmaschine – schlüsselfertig in 5 bis 7 Tagen, DSGVO-konform und barrierefrei nach BFSG 2025.',
    heroBadges: [
      'Go-Live in 5–7 Tagen',
      '80 % mehr Conversion-Potenzial',
      'DSGVO & BFSG 2025 inklusive',
    ],
    trustChecklist: [
      '100 % Fixpreis ohne versteckte Stundensätze',
      'Texte, Design, Technik & Mobil-Optimierung aus einer Hand',
      'Blitzschnelle Ladezeit unter 1 Sekunde (Next.js)',
      'Persönliche Betreuung mit echter Handschlagqualität',
    ],
    approachSection: {
      eyebrow: 'Warum die meisten Webseiten Geld verbrennen',
      title: 'Schöne Optik allein bringt',
      titleAccent: 'keine einzige Anfrage.',
      intro:
        'Besucher entscheiden in wenigen Sekunden, ob sie dir vertrauen oder zur Konkurrenz weiterklicken. Unsere Seiten sind genau auf diese kurze Entscheidungsspanne gebaut.',
      cards: [
        {
          eyebrow: '01 · Verkaufspsychologie',
          title: 'Klare Führung statt Textwüste',
          description:
            'Wir beantworten zuerst die echte Kundenfrage: „Was habe ich davon, warum seid ihr verlässlich und was ist mein nächster Schritt?“ Kein Fachchinesisch, keine Sackgassen, sondern logische Wege direkt zur Anfrage.',
        },
        {
          eyebrow: '02 · Ladezeit & Mobile-First',
          title: 'Über 80 % deiner Besucher sind am Smartphone',
          description:
            'Lädt eine Seite länger als drei Sekunden, verlierst du mehr als die Hälfte deiner Interessenten. Durch schlanke Next.js-Entwicklung und lokal gehostete Schriften reagieren unsere Seiten ohne Verzögerung.',
        },
        {
          eyebrow: '03 · Tempo & Rechtssicherheit',
          title: 'In einer Woche statt sechs Monaten online',
          description:
            'Durch klare Strukturen und effiziente KI-Workflows überspringen wir endlose Agenturschleifen. Du erhältst sofort eine zeitgemäße, barrierefreie (BFSG/BaFG 2025) und DSGVO-saubere Plattform.',
        },
      ],
      quote:
        '„Eine moderne Webseite ist kein digitales Schaufenster, sondern dein bester Verkäufer – sie arbeitet rund um die Uhr, auch wenn du auf der Baustelle oder beim Kunden bist.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Was in deinem Webprojekt steckt',
      title: 'Die 6 Säulen einer',
      titleAccent: 'anfragestarken Firmen-Webseite.',
      intro:
        'Egal ob fokussierte Sprint-Webseite, Kampagnen-Landingpage oder umfangreiches Firmenportal – auf dieses Fundament kannst du dich verlassen.',
      items: [
        {
          number: '01',
          title: 'Verkaufspsychologische Seitenarchitektur',
          description:
            'Wir strukturieren jede Sektion nach bewährten Entscheidungsprinzipien: Problem erkennen, Vertrauen durch echte Beweise aufbauen, Einwände entkräften und den Kontakt so leicht wie möglich machen.',
        },
        {
          number: '02',
          title: 'Kundenstarke Texte direkt für dich geschrieben',
          description:
            'Du musst keinen einzigen Satz mühsam vorformulieren. Aus einem kurzen 20-Minuten-Gespräch formen wir treffsichere, ehrliche Texte, die nach deinem Betrieb klingen – nicht nach Baukasten.',
        },
        {
          number: '03',
          title: 'Next.js Performance & Mobile-First',
          description:
            'Statt überladener Plugin-Systeme setzen wir auf sauberen Code, komprimierte Bilder und perfekte Bedienbarkeit auf jedem Smartphone, Tablet und Desktop:',
          points: [
            'Lokal gehostete Schriftarten ohne externe Google-Abfragen',
            'Statisches Prerendering für blitzschnelle Antwortzeiten',
            'Große, angenehm bedienbare Buttons & klare Hierarchie',
            'Saubere Core Web Vitals für Top-Rankings bei Google',
          ],
        },
        {
          number: '04',
          title: 'SEO- & GEO-Fundament ab Tag 1',
          description:
            'Saubere Überschriften, eindeutige Meta-Daten, XML-Sitemap, Canonicals und strukturierte Schema.org-Markups sorgen dafür, dass Google und KI-Assistenten deine Seite sofort richtig verstehen.',
        },
        {
          number: '05',
          title: 'DSGVO & Barrierefreiheit (BFSG / BaFG 2025)',
          description:
            'Starke Farbkontraste, Tastaturnavigation, ARIA-Struktur, saubere Formulare und datensparsamer Aufbau schützen deinen Betrieb vor unnötigen Abmahnrisiken und öffnen deinen Auftritt für alle Menschen.',
        },
        {
          number: '06',
          title: 'Messbare Landingpages für Kampagnen',
          description:
            'Für Google Ads, Meta Ads oder Recruiting ergänzen wir ablenkungsfreie Zielseiten, die exakt ein Versprechen einlösen und deine Werbebudgets deutlich besser rentieren lassen.',
        },
      ],
    },
    impactSection: {
      eyebrow: 'Ergebnisse aus der Praxis',
      title: 'Vom digitalen Bremsklotz',
      titleAccent: 'zur verlässlichen Anfragen-Quelle.',
      intro:
        'Eine gute Webseite rechnet sich oft schon mit den ersten gewonnenen Aufträgen. Wir kombinieren Tempo mit sauberem Handwerk.',
      kpis: [
        {
          value: '80%',
          label: 'mehr Conversion durch Verkaufspsychologie',
          source: 'Im Vergleich zu unstrukturierten Visitenkarten',
        },
        {
          value: '< 7 T.',
          label: 'von der Freigabe bis zum Go-Live',
          source: 'Ohne monatelange Agenturschleifen',
        },
      ],
      cells: [
        {
          label: 'Für Neugründungen',
          title: 'Sofort seriös und auffindbar starten',
          text: 'Mit unserer Sprint-Webseite bist du in einer Woche auf Top-Niveau online – damit Empfehlungen und regionale Sucher sofort Vertrauen fassen.',
        },
        {
          label: 'Für Relaunches',
          title: 'Bestehende Google-Rankings sicher mitnehmen',
          text: 'Wir übernehmen bewährte URL-Signale, richten saubere Weiterleitungen ein und heben Ladezeit, Optik und Anfragenquote auf den neuesten Stand.',
        },
        {
          label: 'Für Kampagnen & Aktionen',
          title: 'Eigene Landingpages statt Startseiten-Chaos',
          text: 'Jede Werbeanzeige landet auf einer maßgeschneiderten Zielseite mit einem klaren Handlungsaufruf – das senkt Klickkosten und steigert Abschlüsse.',
        },
        {
          label: 'Null Technik-Aufwand',
          title: 'Rundum-Betreuung statt DIY-Stress',
          text: 'Um Domain, Hosting, Updates, Sicherheit und schnelle Änderungen kümmern wir uns zuverlässig im Hintergrund – du arbeitest in Ruhe an deinem Kerngeschäft.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Verifizierte Google-Bewertungen',
      title: 'Was Kunden über ihre',
      titleAccent: 'neue Webseite berichten.',
      intro:
        'Echte 5,0-Sterne-Rückmeldungen von Unternehmerinnen und Unternehmern, deren neuer Auftritt messbar überzeugt.',
      cards: [
        {
          name: 'Christian Bürger',
          tag: 'Kundenanfragen nach Launch',
          quote:
            'Vom Logo bis zur Website setzte er jeden Auftrag perfekt und maßgeschneidert für uns um. Durch das jahrelange Know-how der brainstorm Werbeagentur erhielten wir mit unserer Website, schon kurz nach dem online stellen bereits mehrere Kundenanfragen.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Roland Berger',
          tag: 'Speed & Bedienbarkeit',
          quote:
            'Besten Dank für die rasche Auffrischung unserer Webseite. Sie funktioniert jetzt einwandfrei, ist bestens bedienbar und spürbar schneller geworden. lg Roland',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Daniela K.',
          tag: 'Optik & Wirkung',
          quote:
            'Endlich eine Webseite, die nicht nur gut aussieht, sondern auch Kunden bringt. Danke für die tolle Arbeit!',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zu Webdesign & Landingpages',
      title: 'Ehrliche Antworten',
      titleAccent: 'vor deinem Projektstart.',
      subtitle:
        'Alles Wichtige zu 7-Tage-Umsetzung, Barrierefreiheit (BFSG 2025), mobiler Geschwindigkeit, Kosten und Pflege.',
      faqs: [
        origFaq(1),
        origFaq(11),
        origFaq(12),
        origFaq(16),
        {
          question: 'Was ist der Unterschied zwischen einer klassischen Webseite und einer Landingpage?',
          answer:
            'Eine Firmen-Webseite präsentiert deinen Betrieb umfassend mit Leistungen, Branchen, Über-uns und Ratgebern. Eine Landingpage konzentriert sich ohne Ablenkung auf exakt ein Ziel – etwa einen Webseiten-Check, eine Produktanfrage oder eine Stellenbewerbung. Am stärksten funktioniert die Kombination aus beidem.',
        },
        {
          question: 'Gehört mir die Webseite nach Fertigstellung vollständig?',
          answer:
            'Ja, selbstverständlich. Alle Inhalte, deine Domain und dein Auftritt stehen für deinen Betrieb. Es gibt keine Knebelverträge oder versteckten Lizenzfallen.',
        },
        {
          question: 'Kann ich meine bisherige Domain und E-Mail-Adressen behalten?',
          answer:
            'Ja. Deine bestehende Domain und alle geschäftlichen E-Mail-Postfächer bleiben unberührt erhalten – wir schalten die neue Webseite ohne Ausfallzeit sauber darauf um.',
        },
        {
          question: 'Wie hoch sind die Kosten für eine Sprint-Webseite oder Landingpage?',
          answer:
            'Wir arbeiten ausschließlich mit klaren Fixpreisen (netto zzgl. 20 % USt.): Die Sprint-Webseite kostet 1.790 € – egal ob One-Pager oder bis zu 5 Standard-Unterseiten. Das Kombi-System inkl. 3 Monate Social Media liegt bei 2.890 €, das Wachstumssystem (8–10+ Seiten inkl. Recruiting- & Workflow-Basis) bei 4.490 €. Optional buchbar: Wartung & Hosting um 45 € / Monat netto.',
        },
      ],
    },
    relatedBlogSlugs: [
      'ultimativer-guide-kmu-webseiten-oesterreich',
      'verkaufspsychologie-conversion-rate-optimierung',
      'mobile-first-design-kmu',
      'web-barrierefreiheit-eaa-2025',
    ],
    relatedIndustrySlugs: ['bauunternehmen', 'handwerk', 'arztpraxen', 'hotels'],
  },

  'seo-geo-ki-suche': {
    slug: 'seo-geo-ki-suche',
    serviceName: 'SEO, Maps & KI-Suche (GEO)',
    seoTitle: 'SEO, Google Maps & GEO (KI-Suche) Agentur Österreich | BrainStorm KI',
    seoDescription:
      'Auf Spitzenplätzen bei Google, Google Maps & in KI-Assistenten wie ChatGPT, Perplexity und Gemini gefunden werden. Lokales SEO & GEO für österreichische KMUs.',
    keywords: [
      'seo agentur österreich kmu',
      'geo generative engine optimization österreich',
      'chatgpt optimierung unternehmen',
      'ki suche optimierung',
      'perplexity optimierung agentur',
      'local seo google maps optimieren',
      'suchmaschinenoptimierung niederösterreich oberösterreich',
      'seo geo unterschied',
    ],
    eyebrow: 'SEO, Google Maps & GEO (KI-Suche)',
    h1Lead: 'Gefunden bei Google.',
    h1Highlight: 'Empfohlen von der KI.',
    heroSubcopy:
      'Die Suche deiner Kunden verändert sich rasant: Neben Google und Google Maps fragen tausende Menschen heute direkt ChatGPT, Perplexity oder Gemini nach den besten Betrieben in ihrer Region. Wir verbinden solides lokales SEO mit moderner Generative Engine Optimization (GEO), damit genau dein Unternehmen als vertrauenswürdige Top-Empfehlung auftaucht.',
    heroBadges: [
      'Google Suche & Google Maps',
      'ChatGPT, Perplexity & Gemini (GEO)',
      'Messbare regionale Sichtbarkeit',
    ],
    trustChecklist: [
      'Strukturierte Schema.org-Daten für Suchmaschinen & KIs',
      'Saubere lokale Landingspages & interne Keyword-Verlinkung',
      'Ehrliche Strategie ohne riskante Tricks oder Fake-Backlinks',
      'Optimierte Google-Maps-Signale für deinen Bezirk',
    ],
    approachSection: {
      eyebrow: 'Die neue Realität der Kundensuche',
      title: 'Wer nur auf alte Keywords setzt,',
      titleAccent: 'wird in KI-Antworten unsichtbar.',
      intro:
        'Früher reichte eine Seite mit drei Keywords. Heute prüfen Google und Sprachmodelle gleichzeitig Struktur, Fachkompetenz, Bewertungen, Ladezeit und regionale Verlässlichkeit.',
      cards: [
        {
          eyebrow: '01 · Klassisches SEO',
          title: 'Die Basis für kaufbereite Google-Klicks',
          description:
            'Technische Sauberkeit, schnelle Ladezeiten, eindeutige Überschriften, interne Verlinkungen und spezifische Leistungs- & Ortsseiten bringen dich für konkrete Kaufbegriffe auf die erste Seite.',
        },
        {
          eyebrow: '02 · Google Maps (Local SEO)',
          title: 'Die ersten drei Ergebnisse kassieren die Anrufe',
          description:
            'Bei regionalen Suchanfragen (z. B. „Tischler Amstetten“ oder „Physiotherapeut Linz“) schaut fast jeder zuerst auf das Google-Unternehmensprofil und die Sterne-Bewertungen – wir verknüpfen beides perfekt mit deiner Webseite.',
        },
        {
          eyebrow: '03 · GEO (KI-Suche)',
          title: 'Als direkte Empfehlung zitiert werden',
          description:
            'ChatGPT, Perplexity & Co. liefern keine langen Linklisten mehr, sondern klare Empfehlungen. Nur wer präzise, zitierfähige Faktenblöcke, Q&As und konsistente Entitätsdaten bietet, landet in der Antwort.',
        },
      ],
      quote:
        '„Sichtbarkeit bei Google bringt dir Besucher – eine klare Empfehlung in der KI-Suche bringt dir Kunden, die dir schon vor dem ersten Klick vertrauen.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Ganzheitliche Sichtbarkeits-Architektur',
      title: 'Die 6 Hebel für',
      titleAccent: 'nachhaltige Spitzenplätze.',
      intro:
        'Keine geheimnisvollen Black-Box-Versprechen, sondern nachvollziehbare Bausteine, die dauerhaft auf deinen Betrieb einzahlen.',
      items: [
        {
          number: '01',
          title: 'Technische SEO- & Core-Web-Vitals-Basis',
          description:
            'Saubere XML-Sitemap, korrekte Canonical-Tags, interne Link-Architektur ohne Waisen-Seiten, mobile Optimierung und rasante Ladezeiten legen das Fundament für jede Indexierung.',
        },
        {
          number: '02',
          title: 'Regionale & branchenspezifische Zielseiten',
          description:
            'Statt alle Orte und Themen in einen einzigen Absatz zu quetschen, bauen wir klar getrennte, inhaltlich starke Seiten für deine echten Regionen und Kernleistungen:',
          points: [
            'Eigene Leistungsseiten (Pillar Pages) mit Suchintention-Fokus',
            'Branchenspezifische Einstiegspunkte ohne Duplicate Content',
            'Lokale Landingpages für deine wichtigsten Bezirke & Städte',
            'Starke Ratgeber-Artikel für wiederkehrende Fragen',
          ],
        },
        {
          number: '03',
          title: 'GEO-Zitierfähigkeit & Schema.org-Graph',
          description:
            'Wir verankern eindeutige JSON-LD-Strukturen (`Organization`, `LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList`) und präzise Antwort-Passagen, damit KI-Systeme dich zweifelsfrei zuordnen können.',
        },
        {
          number: '04',
          title: 'Google-Unternehmensprofil & Local-Signale',
          description:
            'Konsistente Firmenangaben (Name, Adresse, Telefon), klare Kategorien, Leistungstexte und ein ehrlicher Bewertungs-Ablauf stärken dein Ranking im lokalen Kartenbereich.',
        },
        {
          number: '05',
          title: 'Strategische interne Verlinkung (Hub & Spoke)',
          description:
            'Blogartikel, Branchen- und Regionsseiten zahlen mit natürlichen, keyword-starken Ankertexten gezielt auf deine wichtigsten Angebotsseiten und die Startseite ein.',
        },
        {
          number: '06',
          title: 'Sauberes Indexierungs-Monitoring (Search Console)',
          description:
            'Wir prüfen Crawling, Indexierungsstatus und echte Suchanfragen in der Google Search Console, erkennen Engpässe frühzeitig und optimieren datenbasiert nach.',
        },
      ],
    },
    impactSection: {
      eyebrow: 'Dauerhaft unabhängig von Klickpreisen',
      title: 'Weniger Abhängigkeit von Ads –',
      titleAccent: 'mehr organische Anfragen.',
      intro:
        'Bezahlte Anzeigen stoppen, sobald dein Budget endet. Eine sauber aufgebaute SEO- & GEO-Struktur arbeitet jeden Monat weiter für deinen Betrieb.',
      kpis: [
        {
          value: 'Top 3',
          label: 'Zielsetzung für regionale & KI-Rankings',
          source: 'Fokus auf echte Kauf- & Kontaktanfragen',
        },
        {
          value: '24/7',
          label: 'sichtbar ohne laufende Klickkosten',
          source: 'Über Google Suche, Maps & KI-Assistenten',
        },
      ],
      cells: [
        {
          label: 'Echte Kaufabsicht',
          title: 'Kunden abholen, die jetzt suchen',
          text: 'Wer gezielt nach deiner Leistung plus Region sucht, hat den Bedarf bereits. Diese Besucher konvertieren um ein Vielfaches stärker als kalte Streuwerbung.',
        },
        {
          label: 'Vertrauen durch KI-Empfehlung',
          title: 'Erster Eindruck vor dem ersten Klick',
          text: 'Wenn ChatGPT oder Perplexity deinen Betrieb als Spezialisten für ein Thema oder eine Region nennt, startest du das Erstgespräch sofort auf Augenhöhe.',
        },
        {
          label: 'Zukunftssichere Substanz',
          title: 'Echter Mehrwert statt Keyword-Stuffing',
          text: 'Wir schreiben hilfreiche, authentische Inhalte für echte Menschen – genau das belohnen moderne Google-Updates und Sprachmodelle gleichermaßen.',
        },
        {
          label: 'Messbare Klarheit',
          title: 'Kein Berichts-Blabla ohne Nutzen',
          text: 'Du siehst klar, welche Seiten indexiert sind, über welche Begriffe Besucher kommen und wo die nächsten starken Chancen liegen.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Echte Google-Bewertungen',
      title: 'Gefunden werden und',
      titleAccent: 'damit Kunden gewinnen.',
      intro:
        'Was regionale Betriebe über unsere Sichtbarkeits-, KI- und Webseiten-Arbeit schreiben.',
      cards: [
        {
          name: 'Karin Metz',
          tag: 'Gefunden & Rechtssicher',
          quote:
            'Bei der Brainstorm Werbeagentur ist man in besten Händen was Webseite und Social Media betrifft. Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Sabine Weber',
          tag: 'Mehr Kundenanfragen',
          quote:
            'Sehr innovative Agentur. Sie finden für jedes Problem eine smarte Lösung. Die neue Website zieht deutlich mehr Kunden an.',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Christian Bürger',
          tag: 'Schnelle Ergebnisse',
          quote:
            'Vom Logo bis zur Website setzte er jeden Auftrag perfekt und maßgeschneidert für uns um. Durch das jahrelange Know-how der brainstorm Werbeagentur erhielten wir mit unserer Website, schon kurz nach dem online stellen bereits mehrere Kundenanfragen.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zu SEO, Maps & GEO',
      title: 'Klartext zu Sichtbarkeit',
      titleAccent: 'und KI-Rankings.',
      subtitle:
        'Alles Wichtige zu Unterschied SEO/GEO, Zeithorizont, Kosten, Google Maps und nachhaltigem Aufbau.',
      faqs: [
        origFaq(14),
        {
          question: 'Wie lange dauert es, bis SEO- und GEO-Maßnahmen spürbar wirken?',
          answer:
            'Technische Verbesserungen, saubere Indexierung und Google-Maps-Signale greifen oft schon nach wenigen Wochen. Nachhaltige Top-Platzierungen für umkämpfte Begriffe wachsen typischerweise über 3 bis 6 Monate kontinuierlich weiter.',
        },
        {
          question: 'Kann eine Agentur Platz 1 bei Google oder in ChatGPT garantieren?',
          answer:
            'Nein – seriöse Agenturen versprechen keine unkontrollierbaren Garantien. Was wir garantieren: eine technisch einwandfreie, schnelle, sauber strukturierte und zitierfähige Basis, die in Österreich nachweislich zu den stärksten Voraussetzungen zählt.',
        },
        {
          question: 'Was kostet professionelle Suchmaschinenoptimierung für ein KMU?',
          answer:
            'Die Web-Pakete enthalten bereits eine saubere SEO- & KI-Basis (Kombi- und Wachstumssystem inkl. Google-Unternehmensprofil & Schema.org). Als separates Extra bieten wir das einmalige SEO-/GEO-Fundament um 690 € (netto) sowie eine optionale laufende Betreuung um 290 € / Monat (netto) an.',
        },
        {
          question: 'Warum sind eigene Seiten für Branchen, Leistungen und Regionen so wichtig?',
          answer:
            'Weil Suchmaschinen und KIs eine klare Zuordnung lieben: Eine einzige Seite, die alles gleichzeitig erklären will, gewinnt selten. Mit dedizierten Seiten baust du für jedes echte Suchziel höchste Relevanz auf.',
        },
        {
          question: 'Spielen Google-Bewertungen wirklich eine Rolle für SEO und KI-Suche?',
          answer:
            'Ja, eine enorme. Authentische, regelmäßige 5-Sterne-Bewertungen stärken dein Google-Maps-Ranking, erhöhen die Klickrate und liefern sowohl Menschen als auch Sprachmodellen ein klares Vertrauenssignal.',
        },
        {
          question: 'Brauche ich zwingend einen Blog für SEO und GEO?',
          answer:
            'Ein Blog ist kein Selbstzweck – aber gezielte, tiefgehende Praxis-Ratgeber zu den echten Fragen deiner Kunden machen deine Seite zur thematischen Autorität und versorgen KI-Systeme mit zitierfähigem Fachwissen.',
        },
        {
          question: 'Macht eine `llms.txt`-Datei allein mich in ChatGPT sichtbar?',
          answer:
            'Nein. Sie ist ein nettes technisches Extra, ersetzt aber niemals eine klar strukturierte Webseite, starke Fachtexte, sauberes Schema.org-Markup und echte Vertrauenssignale im Netz.',
        },
      ],
    },
    relatedBlogSlugs: [
      'wie-viel-kostet-seo-oesterreich',
      'lokale-dominanz-google-maps',
      'warum-ladezeit-wichtig-ist',
      'ultimativer-guide-kmu-webseiten-oesterreich',
    ],
    relatedIndustrySlugs: ['bauunternehmen', 'handwerk', 'steuerberater', 'it-dienstleister'],
  },

  'social-recruiting': {
    slug: 'social-recruiting',
    serviceName: 'Social Recruiting & Fachkräfte',
    seoTitle: 'Social Recruiting & Mitarbeitergewinnung für Handwerk & KMU | BrainStorm KI',
    seoDescription:
      'Qualifizierte Fachkräfte & Lehrlinge ohne AMS oder willhaben gewinnen: Social Recruiting + 60-Sekunden-Smartphone-Bewerbung für regionale Betriebe in Österreich.',
    keywords: [
      'social recruiting österreich',
      'mitarbeitergewinnung handwerk kmu',
      'fachkräfte finden niederösterreich',
      'bewerber finden ohne ams willhaben',
      '60 sekunden bewerbung smartphone',
      'recruiting agentur mostviertel',
      'lehrlinge finden social media',
      'jobpage erstellen lassen',
    ],
    eyebrow: 'Social Recruiting & 60-Sekunden-Bewerbung',
    h1Lead: 'Gute Fachkräfte warten nicht',
    h1Highlight: 'auf Jobbörsen.',
    heroSubcopy:
      'Wer heute wirklich gut in seinem Beruf ist, hat meistens einen sicheren Job – und schaut abends nicht auf AMS oder willhaben nach Anzeigen. Mit gezieltem Social Recruiting auf Instagram & Facebook plus einer einfachen 60-Sekunden-Smartphone-Bewerbung holen wir wechselbereite Profis und motivierte Lehrlinge direkt in deiner Region ab.',
    heroBadges: [
      '60-Sekunden-Bewerbung ohne PDF',
      '+300 % mehr Bewerbungen möglich',
      'Regionale Reichweite im 20–50 km Umkreis',
    ],
    trustChecklist: [
      'Direkte Ansprache passiv suchender Fachkräfte',
      'Vorqualifizierung durch 3–4 kurze Fragen direkt am Handy',
      'Ehrliche Arbeitgeber-Botschaft statt leerer Floskeln',
      'DSGVO-konforme Verarbeitung ohne Bewerber-Portal-Zwang',
    ],
    approachSection: {
      eyebrow: 'Warum klassische Inserate oft verpuffen',
      title: 'Offene Stellen bremsen',
      titleAccent: 'dein gesamtes Wachstum.',
      intro:
        'Eine teure Zeitungsanzeige oder ein Standard-Inserat erreicht vor allem jene wenigen, die aktiv suchen. Mit Social Recruiting erreichst du die große Mehrheit der Wechselbereiten in deinem Umkreis.',
      cards: [
        {
          eyebrow: '01 · Passiv Suchende erreichen',
          title: 'Dort sichtbar sein, wo deine Profis abends sind',
          description:
            'Handwerker, Monteure, Buchhalter, Servicekräfte und Jugendliche verbringen täglich Zeit auf Instagram und Facebook. Wenn dein Betrieb dort sympathisch und klar auftritt, weckst du echtes Interesse.',
        },
        {
          eyebrow: '02 · Hürden radikal senken',
          title: 'Kein Mensch lädt abends am Handy ein PDF hoch',
          description:
            'Lebenslauf-Upload, Anschreiben und Benutzerkonto kosten dich bis zu 80 % guter Kandidaten. Unsere 60-Sekunden-Bewerbung fragt nur das Wichtigste ab – den Rest klärst du in einem kurzen Rückruf.',
        },
        {
          eyebrow: '03 · Echte Vorqualifizierung',
          title: 'Qualität statt unpassender Massen-Mails',
          description:
            'Durch 3 bis 4 gezielte Kurzfragen (z. B. Lehrabschluss, Führerschein, Erfahrung, gewünschter Start) erkennst du auf einen Blick, mit wem sich ein Telefonat wirklich lohnt.',
        },
      ],
      quote:
        '„Die richtigen Mitarbeiter findest du heute nicht dort, wo alle suchen – sondern dort, wo du deinen Betrieb ehrlich zeigst und den ersten Kontakt einfach machst.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Unser komplettes Recruiting-System',
      title: 'In 6 Bausteinen planbar',
      titleAccent: 'zu passenden Bewerbungen.',
      intro:
        'Von der authentischen Arbeitgeber-Positionierung bis zur strukturierten Bewerbung direkt in deinem Postfach.',
      items: [
        {
          number: '01',
          title: 'Ehrliche Arbeitgeber-Positionierung',
          description:
            'Wir arbeiten in einem kurzen Gespräch heraus, was deinen Betrieb wirklich besonders macht: regionale Baustellen, 4-Tage-Woche, gutes Team, faire Bezahlung, Werkzeug, Aufstiegschancen oder Chef auf Augenhöhe.',
        },
        {
          number: '02',
          title: 'Smartphone-optimierte Jobpage (Karriereseite)',
          description:
            'Blitzschnell, klar lesbar und ohne Ablenkung – exakt gebaut für Besucher, die über Social Media oder Google auf deine offene Stelle klicken.',
        },
        {
          number: '03',
          title: '60-Sekunden-Bewerbungsprozess',
          description:
            'Drei bis vier sinnvolle Klick-Fragen plus Name und Telefonnummer – fertig. Keine Passwort-Registrierung, kein PDF-Zwang, maximale Abschlussquote:',
          points: [
            'Ausbildung & praktische Berufserfahrung kurz abgefragt',
            'Verfügbarkeit & Wunsch-Arbeitsmodell direkt sichtbar',
            'Telefonnummer für unkomplizierten Rückruf am nächsten Tag',
            'DSGVO-konforme Zustellung direkt in dein Postfach',
          ],
        },
        {
          number: '04',
          title: 'Regionale Social-Media-Kampagnen',
          description:
            'Wir schalten zielgenaue Anzeigen auf Facebook und Instagram im Umkreis von 20–50 km um deinen Standort – wahlweise mit echten Team-Fotos, kurzem Videodreh oder KI-veredelten Grafiken.',
        },
        {
          number: '05',
          title: 'Lehrlinge & Eltern gleichzeitig ansprechen',
          description:
            'Gerade bei Lehrstellen entscheidet oft das Vertrauen der Familie mit. Unsere Kampagnen und Seiten überzeugen Jugendliche genauso wie Eltern.',
        },
        {
          number: '06',
          title: 'Schnelle Rückmeldung & Nachverfolgung',
          description:
            'Automatische Eingangsbestätigungen zeigen jedem Bewerber sofort Wertschätzung – und du verlierst keinen guten Kandidaten mehr durch lange Wartezeiten.',
        },
      ],
    },
    impactSection: {
      eyebrow: 'Echte Zahlen statt Hoffnung',
      title: 'Vom Fachkräftemangel zur',
      titleAccent: 'gefüllten Bewerber-Liste.',
      intro:
        'Ob Bau, Handwerk, Industrie, Kanzlei oder Gastronomie – entscheidend ist die Kombination aus ehrlicher Botschaft und einfachem Einstieg.',
      kpis: [
        {
          value: '13',
          label: 'Bewerbungen in nur einem Monat',
          source: 'Echte Kundenrückmeldung (djonson89 · Google)',
        },
        {
          value: '+300%',
          label: 'mehr abgeschlossene Bewerbungen',
          source: 'Im Vergleich zu klassischen PDF-Formularen',
        },
      ],
      cells: [
        {
          label: 'Regionale Präzision',
          title: 'Keine Bewerber aus dem falschen Bundesland',
          text: 'Durch exakte Standort-Ausspielung rund um deinen Betrieb sprechen wir Menschen an, die einen kurzen Arbeitsweg schätzen und langfristig bleiben.',
        },
        {
          label: 'Diskret für Wechselwillige',
          title: 'Erstes Kennenlernen ohne Risiko',
          text: 'Gute Fachkräfte in ungekündigter Stellung lieben einen einfachen, vertraulichen Kontakt – ein kurzes Gespräch statt schwerfälliger Bewerbungsmappe.',
        },
        {
          label: 'Zeitersparnis im Büro',
          title: 'Struktur statt unsortierter E-Mail-Flut',
          text: 'Alle Antworten landen einheitlich gegliedert in deinem Postfach. So rufst du die stärksten Kandidaten innerhalb von 24 Stunden zurück.',
        },
        {
          label: 'Dauerhaft nutzbare Karriereseite',
          title: 'Bleibt auch zwischen Kampagnen aktiv',
          text: 'Deine neue Jobpage stärkt dein Employer-Branding langfristig und zieht organisch Initiativbewerbungen über Google und Empfehlungen an.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Echte Recruiting-Ergebnisse',
      title: 'Was Betriebe über ihre',
      titleAccent: 'neuen Bewerbungen sagen.',
      intro:
        'Verifizierte 5,0-Sterne-Google-Rezensionen von Unternehmern, die ihre Team-Suche erfolgreich in unsere Hände gelegt haben.',
      cards: [
        {
          name: 'djonson89',
          tag: '13 Bewerbungen in 1 Monat',
          quote:
            'Haben mit Andreas eine Kampagne gestartet um neue Mitarbeiter für unser Unternehmen zu gewinnen. Nach einem kurzen Videodreh und einer guten Social Media Kampange haben wir innerhalb eines Monats 13 Bewerbungen bekommen!',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Thomas Hinterreiter',
          tag: 'Jobpage & Bewerbungen',
          quote:
            'Die Jobpage und die dazugehörigen Bewerbungen funktionieren perfekt! Immer schnell und professionell!',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Rudolf Korntheuer',
          tag: 'Richtige Leute',
          quote:
            '„Die richtigen Leute zu richtigen Arbeit“. Die Fachliche Abstimmung wurde im Hintergrund von Andreas zu 100% auf- und übernommen und somit dieses geniale Ergebnis erreicht.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zu Social Recruiting',
      title: 'Klartext zu Bewerbern,',
      titleAccent: 'Ablauf und Budget.',
      subtitle:
        'Alles Wichtige zu Handwerk, Fachkräften, Lehrlingen, KI-Entlastung und dem 60-Sekunden-Prozess.',
      faqs: [
        origFaq(2),
        origFaq(3),
        origFaq(4),
        {
          question: 'Muss ich für eine Recruiting-Kampagne vor die Kamera treten?',
          answer:
            'Es wirkt zwar sehr sympathisch, ist aber kein Muss! Wenn du möchtest, drehen wir unkompliziert einen kurzen Clip – alternativ funktionieren echte Fotos aus deinem Arbeitsalltag und sauber gestaltete Anzeigen genauso stark.',
        },
        {
          question: 'Wie schnell erhalten wir die ersten Bewerbungen?',
          answer:
            'Sobald deine Jobpage und die regionale Kampagne live sind, treffen die ersten Reaktionen erfahrungsgemäß oft schon innerhalb der ersten 48 bis 72 Stunden ein.',
        },
        {
          question: 'Sind die Bewerbungen DSGVO-konform geregelt?',
          answer:
            'Ja. Alle Eingaben werden datensparsam, verschlüsselt und ausschließlich für deinen Bewerbungsprozess verarbeitet – inklusive sauberer Datenschutzhinweise.',
        },
        {
          question: 'Welches Werbebudget sollte man für Facebook & Instagram einplanen?',
          answer:
            'Das richtet sich nach Berufsbild, Region und Dringlichkeit. Schon mit überschaubaren regionalen Tagesbudgets erreichst du im Umkreis von 20–50 km tausende passende Menschen.',
        },
        {
          question: 'Für welche Branchen funktioniert Social Recruiting am besten?',
          answer:
            'Besonders stark in Bauunternehmen, Handwerk (Tischler, Installateure, Elektriker, Dachdecker), Industrie & Technik, Gastronomie/Hotellerie, Steuerberatungskanzleien sowie im Gesundheits- & Ordinationsbereich.',
        },
      ],
    },
    relatedBlogSlugs: [
      'social-recruiting-fachkraefte-handwerk-kmu',
      'die-webseite-als-recruiting-maschine',
      'emotionale-geschichten-schluessel-zu-mehr-kaeufen',
      'mobile-first-design-kmu',
    ],
    relatedIndustrySlugs: ['bauunternehmen', 'handwerk', 'industrie', 'gastronomie'],
  },

  'ki-automatisierung': {
    slug: 'ki-automatisierung',
    serviceName: 'KI-Automatisierung & Workflows',
    seoTitle: 'KI-Automatisierung & Workflows für KMU in Österreich | BrainStorm KI',
    seoDescription:
      'Spare 10–15 Stunden pro Woche: KI-Workflows für Terminbuchung, Anfrage-Vorqualifizierung & Kundenkommunikation. DSGVO-konform & bereit für den EU AI Act 2026.',
    keywords: [
      'ki automatisierung kmu österreich',
      'ki workflows unternehmen',
      'terminbuchung automatisieren',
      'lead qualifizierung ki',
      'ki werbeagentur österreich',
      'eu ai act 2026 kmu pflichten',
      'prozesse automatisieren kleinbetrieb',
      'chatgpt für unternehmen praxis',
    ],
    eyebrow: 'KI-Automatisierung & Effizienz-Workflows',
    h1Lead: 'Bis zu 15 Stunden pro Woche',
    h1Highlight: 'für dein Team zurückholen.',
    heroSubcopy:
      'Ständig dieselben Rückfragen beantworten, Termine per E-Mail abstimmen, unvollständige Anfragen nachsortieren: Genau diese Routinearbeit frisst in kleinen und mittleren Betrieben jeden Tag kostbare Stunden. Wir richten pragmatische, DSGVO- und AI-Act-bewusste KI-Workflows ein, die leise im Hintergrund laufen – ganz ohne technisches Vorwissen für dich oder dein Team.',
    heroBadges: [
      '10–15h Zeitersparnis pro Woche',
      'Null technisches Vorwissen nötig',
      'DSGVO & EU AI Act 2026 im Blick',
    ],
    trustChecklist: [
      'Praxisnahe Lösungen statt abgehobener KI-Spielerei',
      'Nahtlose Verknüpfung mit Webseite, Kalender & E-Mail',
      'Persönliche Einrichtung & verständliche Einschulung',
      'Weniger No-Shows, schnellere Reaktionszeiten, entspannteres Büro',
    ],
    approachSection: {
      eyebrow: 'KI als Werkzeug, nicht als Selbstzweck',
      title: 'Automatisierung lohnt sich dort,',
      titleAccent: 'wo Routine echte Zeit frisst.',
      intro:
        'Du brauchst keine komplizierten Großkonzern-Projekte. Schon drei gezielt automatisierte Abläufe entlasten deinen Alltag sofort spürbar.',
      cards: [
        {
          eyebrow: '01 · Anfrage-Filter',
          title: 'Nur noch gut vorbereitete Gespräche',
          description:
            'Statt endloser Telefon-Schleifen erfasst dein intelligenter Anfrage-Prozess automatisch Ort, Wunschleistung, Zeitrahmen und Priorität – und leitet alles sauber geordnet weiter.',
        },
        {
          eyebrow: '02 · 24/7-Terminbuchung',
          title: 'Kalender voll, ohne E-Mail-Pingpong',
          description:
            'Interessenten buchen sich ihren freien Erstgesprächs-Slot direkt in deinem Kalender und erhalten automatische Erinnerungen – das senkt vergessene Termine massiv.',
        },
        {
          eyebrow: '03 · Schnellere Antworten',
          title: 'Wer zuerst reagiert, gewinnt den Auftrag',
          description:
            'Auch abends oder am Wochenende erhalten Anfragende sofort eine freundliche, klare Rückmeldung und hilfreiche Antworten auf häufige Vorabfragen.',
        },
      ],
      quote:
        '„KI soll niemals die Menschlichkeit in deinem Betrieb ersetzen – sie soll dir die lästige Routine abnehmen, damit wieder mehr Zeit für deine Kunden bleibt.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Typische Automatisierungen für KMU',
      title: 'Die 6 stärksten Hebel für',
      titleAccent: 'deinen Arbeitsalltag.',
      intro:
        'Wir bauen nur das ein, was deinem Betrieb wirklich Arbeit abnimmt, stabil läuft und leicht nachvollziehbar bleibt.',
      items: [
        {
          number: '01',
          title: 'Geführte KI-Anfrage-Vorqualifizierung',
          description:
            'Kundenanfragen werden freundlich strukturiert aufgenommen (Leistung, Region, Dringlichkeit, Unterlagen/Pläne) und direkt sortiert an den richtigen Ansprechpartner übergeben.',
        },
        {
          number: '02',
          title: 'Automatisierte Termin- & Erinnerungsstrecken',
          description:
            'Online-Kalender-Anbindung inklusive sofortiger Bestätigung, Kalendereinladung und rechtzeitiger Erinnerung reduziert Terminausfälle deutlich.',
        },
        {
          number: '03',
          title: 'Sofort-Antworten auf Standardfragen',
          description:
            'Öffnungszeiten, Einzugsgebiet, Ablauf, Vorbereitung zum Ersttermin oder grobe Paketinfos – sauber beantwortet rund um die Uhr.',
        },
        {
          number: '04',
          title: 'Automatisierter Bewerber-Eingang',
          description:
            'Alle Rückmeldungen aus deiner Jobpage oder Social-Recruiting-Kampagne landen übersichtlich aufbereitet im richtigen Postfach – inklusive automatischer Empfangsbestätigung.',
        },
        {
          number: '05',
          title: 'Smartes Follow-up & Angebots-Nachfassung',
          description:
            'Kein vergessener Interessent mehr: Gezielte, höfliche Erinnerungen sorgen dafür, dass offene Anfragen nicht im Alltagsstress untergehen.',
        },
        {
          number: '06',
          title: 'Datenschutz & EU AI Act 2026 sauber berücksichtigt',
          description:
            'Klare Transparenzhinweise, datensparsame Schnittstellen und bewusste Auswahl europäischer bzw. DSGVO-konformer Prozesse:',
          points: [
            'Transparente Kennzeichnung automatisierter Systeme',
            'Keine unbedachte Weitergabe vertraulicher Kundendaten',
            'Menschliche Kontrolle bei allen geschäftskritischen Schritten',
            'Verständliche Dokumentation für deinen Betrieb',
          ],
        },
      ],
    },
    impactSection: {
      eyebrow: 'Messbare Entlastung',
      title: 'Weniger Zettelwirtschaft –',
      titleAccent: 'mehr Fokus auf wertschöpfende Arbeit.',
      intro:
        'Gerade kleine Teams merken den Unterschied schon in der ersten Woche: weniger Unterbrechungen, klarere Abläufe und entspanntere Feierabende.',
      kpis: [
        {
          value: '15h',
          label: 'mögliche Zeitersparnis pro Woche',
          source: 'Bei Terminen, Vorqualifizierung & Routinefragen',
        },
        {
          value: '80%',
          label: 'weniger No-Shows durch Erinnerungen',
          source: 'Automatische Kalender- & Terminbestätigung',
        },
      ],
      cells: [
        {
          label: 'Kein IT-Team nötig',
          title: 'Schlüsselfertig eingerichtet',
          text: 'Du musst dich weder mit API-Schlüsseln noch mit komplexen Plattformen beschäftigen. Wir richten alles sauber ein und zeigen deinem Team in Ruhe den Alltag damit.',
        },
        {
          label: 'Passt zu deinem Tempo',
          title: 'Klein starten, sauber erweitern',
          text: 'Wir beginnen beim größten Zeitfresser in deinem Betrieb – sobald der erste Workflow zuverlässig läuft, ergänzen wir den nächsten sinnvollen Baustein.',
        },
        {
          label: 'Schnellere Reaktionszeit',
          title: 'Keine verlorenen Abend-Anfragen mehr',
          text: 'Viele Kunden recherchieren nach 19 Uhr. Eine freundliche Sofort-Antwort sichert dir den entscheidenden Vorsprung bis zum nächsten Morgen.',
        },
        {
          label: 'Rechtsbewusst umgesetzt',
          title: 'Sorgfalt statt blinder KI-Experimente',
          text: 'Wir prüfen genau, wo KI sinnvoll und DSGVO-/AI-Act-konform hilft – und wo ein persönliches Wort weiterhin unschlagbar ist.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Echte Stimmen aus der Praxis',
      title: 'Was Betriebe über unsere',
      titleAccent: 'KI-Automatisierung sagen.',
      intro:
        'Verifizierte 5,0-Sterne-Google-Rezensionen von Unternehmern, die jede Woche spürbar Zeit sparen.',
      cards: [
        {
          name: 'Christian Fuchs',
          tag: 'Massive Zeitersparnis',
          quote:
            'Schnell, effizient und am Puls der Zeit. Die KI-Integration spart uns im Alltag massiv viel Zeit. Top Service!',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Markus Schmid',
          tag: 'Gamechanger im Alltag',
          quote:
            'Dank der Automatisierung sparen wir wöchentlich massiv Zeit. Ein absoluter Gamechanger für meinen Betrieb in Seitenstetten.',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Marion Bald',
          tag: 'Innovativ & Serviceorientiert',
          quote:
            'Brainstorm KI Werbeagentur zählt zu den TOP Adressen wenn es um innovative Lösungen geht. 100% zuverlässig und 100% am neuesten Stand. Zudem äußerst serviceorientiert, was für mich den selben Stellenwert hat wie technisches Know how. Bei Brainstorm kann man sich entspannt zurücklehnen und sicher sein, dass die beste individuelle Lösung gefunden wird. 100 Prozent Weiterempfehlung :-)',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zu KI & Automatisierung',
      title: 'Praxisnahe Antworten',
      titleAccent: 'ohne Technik-Kauderwelsch.',
      subtitle:
        'Von Vorwissen und ChatGPT-Vergleich über konkrete Prozesse bis zu den EU-AI-Act-Transparenzregeln 2026.',
      faqs: [
        origFaq(7),
        origFaq(8),
        origFaq(9),
        origFaq(10),
        origFaq(15),
        {
          question: 'Funktioniert KI-Automatisierung auch für kleine Betriebe mit 2–15 Mitarbeitern?',
          answer:
            'Ja – genau dort ist der Hebel oft am größten! Denn in kleineren Teams bleibt jede administrative Stunde direkt an der Chefin oder am Chef hängen.',
        },
        {
          question: 'Müssen wir unsere bestehende Software komplett austauschen?',
          answer:
            'Nein. Wir docken pragmatisch an deine bestehenden Kanäle (E-Mail, Kalender, Webseite, Google Workspace/Microsoft 365) an, ohne deinen Betrieb umzukrempeln.',
        },
        {
          question: 'Wie starten wir am sinnvollsten mit dem ersten KI-Workflow?',
          answer:
            'Im kostenlosen 15-Minuten-Gespräch identifizieren wir die eine wiederkehrende Aufgabe, die dich jede Woche am meisten Zeit kostet. Im Wachstumssystem (4.490 € einmalig, netto) ist die E-Mail-/Newsletter-/CRM-Basisanbindung bereits enthalten – Sonder-APIs oder ERP-/WaWi-Anbindungen bieten wir vorab transparent an.',
        },
      ],
    },
    relatedBlogSlugs: [
      'ki-marketing-grundlagen-chancen-kmu',
      'warum-ki-im-marketing-dich-nicht-ersetzt',
      'ai-act-eu-transparenzregeln-kmu',
      'schluss-mit-abmahn-angst-datenschutz-kmu',
    ],
    relatedIndustrySlugs: ['industrie', 'steuerberater', 'unternehmensberater', 'it-dienstleister'],
  },

  'social-media-werbung': {
    slug: 'social-media-werbung',
    serviceName: 'Social Media & Werbekampagnen',
    seoTitle: 'Social Media Marketing & Werbekampagnen (Google & Meta Ads) | BrainStorm KI',
    seoDescription:
      'Professionelle Social-Media-Betreuung (Instagram, Facebook, LinkedIn) & budgetsichere Google/Meta Ads für regionale KMUs in Österreich. Mehr Reichweite & messbarer ROI.',
    keywords: [
      'social media agentur österreich kmu',
      'social media betreuung mostviertel',
      'meta ads facebook instagram agentur',
      'google ads agentur niederösterreich',
      'digitale werbekampagnen kmu',
      'online marketing amstetten linz steyr',
      'storytelling social media marketing',
    ],
    eyebrow: 'Social Media Marketing & Digitale Werbekampagnen',
    h1Lead: 'Überlass deinen Kundenstrom',
    h1Highlight: 'niemals dem Zufall.',
    heroSubcopy:
      'Eine starke Webseite fängt jene Menschen ab, die bereits suchen. Social Media und präzise Werbekampagnen auf Google, Instagram, Facebook und LinkedIn sorgen dafür, dass dein Betrieb in der ganzen Region dauerhaft im Kopf bleibt – budgetsicher, transparent messbar und komplett für dich umgesetzt.',
    heroBadges: [
      '+120 % mehr regionale Reichweite',
      'Bis zu 5x höherer Kampagnen-ROI',
      'Texte, Grafiken & Steuerung inklusive',
    ],
    trustChecklist: [
      'Keine eigenen Fotos oder Texte zwingend nötig',
      'Regionale Ausspielung exakt in deinem Einzugsgebiet',
      'Storytelling, das echtes Vertrauen aufbaut',
      'Im Kombi-System direkt mit deiner neuen Webseite verzahnt',
    ],
    approachSection: {
      eyebrow: 'Sichtbarkeit + Nachfrage systematisch steuern',
      title: 'Vom stillen Geheimtipp',
      titleAccent: 'zur ersten Adresse in deiner Region.',
      intro:
        'Viele Betriebe posten unregelmäßig – oder verbrennen Budget in ziellosen „Beitrag bewerben“-Klicks. Wir setzen auf eine klare Verbindung aus regelmäßigem Content und zielgenauen Kampagnen.',
      cards: [
        {
          eyebrow: '01 · Dauerhaft im Kopf bleiben',
          title: 'Regelmäßige Präsenz schafft Vertrauen',
          description:
            'Wenn regionale Kunden und potenzielle Bewerber deinen Betrieb Woche für Woche mit hilfreichen Einblicken, Projekten und echter Persönlichkeit sehen, denken sie bei Bedarf sofort an dich.',
        },
        {
          eyebrow: '02 · Präzise Werbekampagnen',
          title: 'Kein Streuverlust durch klares Targeting',
          description:
            'Auf Google, Facebook und Instagram erreichen wir exakt deine Wunschzielgruppe im passenden Umkreis – budgetsicher und direkt verbunden mit klaren Angebots- oder Anfrageseiten.',
        },
        {
          eyebrow: '03 · Null Zeitaufwand für dich',
          title: 'Wir übernehmen Idee, Text & Gestaltung',
          description:
            'Schicke uns gerne eigene Eindrücke aus deinem Betrieb – oder überlasse uns das komplette Paket inklusive professioneller KI-gestützter Visuals, verkaufspsychologischer Texte und Planung.',
        },
      ],
      quote:
        '„Wer im Marketing leise bleibt, wird leicht vergessen. Echte Geschichten und regelmäßige Präsenz machen deine Qualität in der ganzen Region spürbar.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Komplett-Service für deine Kanäle',
      title: 'Die 6 Bausteine für',
      titleAccent: 'Reichweite, die Aufträge bringt.',
      intro:
        'Ob laufende Social-Media-Begleitung im Kombi-System oder fokussierte Google- & Meta-Ads-Kampagne – alles greift nahtlos ineinander.',
      items: [
        {
          number: '01',
          title: 'Redaktions- & Themenplan passend zum Betrieb',
          description:
            'Statt beliebiger Feiertags-Postings planen wir Inhalte mit echtem Nutzen: Projektbeispiele, Kundenfragen, Einblicke ins Team, regionale Themen und klare Angebote.',
        },
        {
          number: '02',
          title: 'Professionelle Texte & starke Visuals',
          description:
            'Ob aus deinen eigenen Betriebsfotos veredelt oder stilvoll mit moderner KI gestaltet – jeder Beitrag sieht nach dir aus und spricht deine Zielgruppe direkt an.',
        },
        {
          number: '03',
          title: 'Passgenaue Kanal-Auswahl statt Gießkanne',
          description:
            'Wir bespielen genau jene Plattformen, auf denen deine echten Kunden und Bewerber unterwegs sind:',
          points: [
            'Instagram & Facebook für lokale Sichtbarkeit & Recruiting',
            'LinkedIn für B2B-Entscheider, Industrie & Beratung',
            'Google Ads für sofortige kaufbereite Suchanfragen',
            'Saubere Verbindung mit Landingpages & Tracking',
          ],
        },
        {
          number: '04',
          title: 'Budgetsichere Werbekampagnen (Meta & Google Ads)',
          description:
            'Wir steuern deine Anzeigen auf echte Anfragen, Termine oder Bewerbungen – nicht auf leere Klickzahlen. Budgets bleiben jederzeit transparent und flexibel anpassbar.',
        },
        {
          number: '05',
          title: 'Verbindung mit deiner Webseite & Shop',
          description:
            'Jede Aktion führt zielgerichtet auf die passende Leistungs-, Angebots- oder Branchenseite – damit aus Aufmerksamkeit messbar Umsatz entsteht.',
        },
        {
          number: '06',
          title: 'Kompaktes Monats-Reporting im Klartext',
          description:
            'Statt unübersichtlicher Zahlenfriedhöfe bekommst du eine ehrliche Übersicht: Was lief stark, wie viele Menschen wurden erreicht und welche Anfragen kamen daraus?',
        },
      ],
    },
    impactSection: {
      eyebrow: 'Planbare Nachfrage & Markenstärke',
      title: 'Sichtbare Reichweite –',
      titleAccent: 'und messbare Ergebnisse.',
      intro:
        'Social Media und bezahlte Kampagnen wirken am stärksten, wenn sie fest mit einer schnellen, überzeugenden Webseite verzahnt sind.',
      kpis: [
        {
          value: '+120%',
          label: 'mehr regionale Reichweite',
          source: 'Durch konsequentes Storytelling & Kanal-Fokus',
        },
        {
          value: '5x',
          label: 'höherer ROI durch klare Zielseiten',
          source: 'Statt Budget auf unklare Startseiten zu lenken',
        },
      ],
      cells: [
        {
          label: 'Kombi-System Vorteil',
          title: 'Webseite plus 3 Monate Social Media',
          text: 'Deine neue Webseite startet nicht still ins Leere, sondern wird von Tag 1 an aktiv in deiner Region bekannt gemacht – für schnellen Vertrauensaufbau.',
        },
        {
          label: 'Volle Budget-Kontrolle',
          title: 'Keine riskanten Langzeit-Fallen',
          text: 'Du weißt immer, welcher Betrag in die Betreuung und welcher direkt ins Werbebudget fließt – nachvollziehbar und anpassbar.',
        },
        {
          label: 'Echtes Storytelling',
          title: 'Menschen merken sich Geschichten',
          text: 'Trockene Fakten werden weitergescrollt. Echte Einblicke, Kundenstimmen und klare Nutzenbilder bleiben im Kopf hängen und lösen Gespräche aus.',
        },
        {
          label: 'Doppelwirkung fürs Recruiting',
          title: 'Attraktive Marke zieht auch Bewerber an',
          text: 'Wer auf Social Media sympathisch und professionell sichtbar ist, hat es bei jeder offenen Stelle automatisch spürbar leichter.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Echte Kundenstimmen',
      title: 'Zusammenspiel, das',
      titleAccent: 'man sofort merkt.',
      intro:
        'Verifizierte 5,0-Sterne-Google-Rezensionen von Betrieben, die Social Media, eCommerce und Webseite erfolgreich mit uns verbinden.',
      cards: [
        {
          name: 'Karin Metz',
          tag: 'Webseite & Social Media',
          quote:
            'Bei der Brainstorm Werbeagentur ist man in besten Händen was Webseite und Social Media betrifft. Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Christian Rohrhofer',
          tag: 'Website & eCommerce Verbindung',
          quote:
            'Da versteht jemand etwas von seinem Handwerk! Vor allem gibt es auch Dienstleistungen über die "normale" Website hinaus, wie beispielsweise eCommerce und Social Media sowie deren Verbindung.',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Walter B.',
          tag: 'Idee bis Umsetzung',
          quote:
            'Tolles Zusammenarbeiten!! Von der Idee bis zur Umsetzung unserer website und social media. Kompetente Beratung und sehr viel Geduld mit dem Kunden.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zu Social Media & Ads',
      title: 'Klare Antworten zu',
      titleAccent: 'Aufwand, Kanälen und Budget.',
      subtitle:
        'Alles Wichtige zu Beitrags-Erstellung, Bildmaterial, Kanalwahl, Google/Meta Ads und dem beliebten Kombi-System.',
      faqs: [
        origFaq(5),
        origFaq(6),
        {
          question: 'Welche Kanäle sind für meinen Betrieb überhaupt sinnvoll?',
          answer:
            'Für lokale B2C-Betriebe, Handwerk, Gastronomie und Recruiting sind meist Facebook und Instagram am stärksten. Für B2B-Dienstleister, Industrie, IT und Beratung lohnt sich zusätzlich LinkedIn – für akute Nachfrage Google Ads.',
        },
        {
          question: 'Wie viel Zeit muss ich monatlich für Social Media einplanen?',
          answer:
            'Sehr wenig. Nach der kurzen Themenabstimmung erstellen, planen und veröffentlichen wir die Inhalte komplett für dich. Wenn du eigene Handyfotos aus dem Betrieb hast, schickst du sie uns einfach zwischendurch per Nachricht.',
        },
        {
          question: 'Was unterscheidet professionelle Meta/Google Ads vom Button „Beitrag bewerben“?',
          answer:
            'Der Schnell-Button liefert oft nur Likes ohne echten Geschäftswert. Professionelle Kampagnen steuern Zielgruppe, Anzeigentext, Region und Zielseite sauber auf messbare Kundenanfragen oder Bewerbungen.',
        },
        {
          question: 'Muss ich das Werbebudget direkt über euch bezahlen?',
          answer:
            'Das Werbebudget zahlst du im Regelfall transparent direkt an Google oder Meta über dein eigenes Werbekonto – du behältst jederzeit volle Kontrolle und jede Originalrechnung.',
        },
        {
          question: 'Wie schnell wirken bezahlte Werbekampagnen im Vergleich zu SEO?',
          answer:
            'Werbekampagnen liefern oft schon in den ersten Tagen gezielte Besucher und Anfragen – ideal zum schnellen Start oder für zeitlich begrenzte Aktionen. Langfristig ergänzen sie SEO & GEO perfekt.',
        },
        {
          question: 'Kann ich Social Media auch zusammen mit einer neuen Webseite buchen?',
          answer:
            'Ja – genau dafür haben wir unser beliebtestes Paket, das Kombi-System um 2.890 € (einmalig, netto): Sprint-Webseite (One-Pager oder bis zu 5 Standard-Unterseiten) plus 3 Monate aktive Social-Media-Betreuung, SEO & KI-Suche (Google-Profil & Schema.org) und Einschulung. Werbebudget (Ads) und Sonder-Shootings vor Ort werden separat vereinbart.',
        },
      ],
    },
    relatedBlogSlugs: [
      'emotionale-geschichten-schluessel-zu-mehr-kaeufen',
      'lokale-dominanz-google-maps',
      'verkaufspsychologie-conversion-rate-optimierung',
      'mythos-billig-website-foerderung-kostenfalle-kmu',
    ],
    relatedIndustrySlugs: ['handel', 'gastronomie', 'hotels', 'handwerk'],
  },

  'ki-videoproduktion': {
    slug: 'ki-videoproduktion',
    serviceName: 'KI-Videoproduktion & Storytelling',
    seoTitle: 'KI-Videoproduktion für KMU: Produkt-, Image- & Social-Media-Videos | BrainStorm',
    seoDescription:
      'KI-gestützte Videoerstellung für Unternehmen in Österreich: Social-Media-Videos (10–15 Sek.) ab 290 €, Produkt- & Erklärvideos (30–45 Sek.) ab 690 € und Image- & Storytelling-Videos (45–60 Sek.) ab 990 € netto.',
    keywords: [
      'ki videoproduktion österreich',
      'ki video erstellen lassen kmu',
      'produktvideo erstellen lassen preis',
      'imagevideo kosten österreich',
      'social media video reel agentur',
      'storytelling video marketing',
      'ki werbevideo erstellung',
      'erklärvideo fixpreis österreich',
    ],
    eyebrow: 'KI-Videoproduktion & Storytelling · Ab 290 € netto',
    h1Lead: 'Videos, die nicht nur beeindrucken –',
    h1Highlight: 'sondern verkaufen.',
    heroSubcopy:
      'Klassische Videodrehs kosten oft tausende Euro, binden dein Team tagelang und scheitern an Kamerascheu. Wir verbinden 32 Jahre Werbe- und Storytelling-Erfahrung mit modernster KI-Videoproduktion: für starke Produktvideos, Imagefilme, Erklärvideos und Social-Media-Clips, die in wenigen Tagen fertig sind – rechtssicher nach EU AI Act und zum fairen Fixpreis ab 290 € netto.',
    heroBadges: [
      'Social-Media-Clips ab 290 €',
      'Ohne tagelangen Vor-Ort-Dreh',
      'EU AI Act & rechtssicher',
    ],
    trustChecklist: [
      'Echte Produktfotos, Logo & kurze Betriebsklips nahtlos integrierbar',
      '32 Jahre Storytelling- & Werbeerfahrung statt beliebiger KI-Templates',
      '2 Korrekturschleifen & volle Nutzungsrechte für Web, Shop & Ads',
      'Passende Formate für jeden Kanal (16:9, 9:16 & 1:1) inklusive',
    ],
    approachSection: {
      eyebrow: 'Emotion + Tempo ohne Dreh-Aufwand',
      title: 'Warum KI-Videos heute',
      titleAccent: 'ein echter Wettbewerbsvorteil sind.',
      intro:
        'Bewegtbild schafft schneller Vertrauen als jeder Textblock – doch für viele KMUs war professionelle Videoproduktion bisher schlicht zu teuer oder zu zeitintensiv.',
      cards: [
        {
          eyebrow: '01 · Klassische Dreh-Hürde',
          title: 'Warum gute Betriebe oft ohne Video bleiben',
          description:
            'Kamerateam, Anfahrt, Licht, Drehtag, Betriebsausfall und wochenlange Nachbearbeitung treiben Image- oder Produktfilme schnell auf 4.000 bis 10.000 € – weit über dem Alltagsbudget vieler KMUs.',
        },
        {
          eyebrow: '02 · Handwerk + modernste KI',
          title: 'Storytelling schlägt reine Effekt-Clips',
          description:
            'KI liefert heute beeindruckende Bilder – doch verkaufen tut die Botschaft. Wir schreiben zuerst ein verkaufspsychologisches Skript aus 32 Jahren Praxis und produzieren daraufhin ein Video mit rotem Faden.',
        },
        {
          eyebrow: '03 · Marke & Rechtssicherheit',
          title: 'Konsistenter Look & EU AI Act 2026',
          description:
            'Farben, Logo, Tonalität und echte Produkte bleiben stimmig zu deinem Betrieb. Zudem berücksichtigen wir transparente Kennzeichnungspflichten nach dem EU AI Act 2026 und saubere Musik-/Nutzungsrechte.',
        },
      ],
      quote:
        '„KI ersetzt keine gute Idee – sie nimmt die riesige Hürde zwischen einer starken Botschaft und einem beeindruckenden fertigen Video.“',
      quoteAuthor: 'Andi Sturm · Gründer BrainStorm KI Werbeagentur',
    },
    deliverablesSection: {
      eyebrow: 'Vom Social-Clip bis zum Imagefilm',
      title: 'Die 6 Bausteine unserer',
      titleAccent: 'KI-Videoproduktion.',
      intro:
        'Ob knackiges Reel für Instagram, klares Produktvideo für deinen Onlineshop oder emotionaler Markenfilm für die Startseite – jedes Format ist klar auf Wirkung und Anfragen ausgelegt.',
      items: [
        {
          number: '01',
          title: 'Produktvideos & 3D-Inszenierung (ab 690 €)',
          description:
            'Wir rücken deine Produkte, Maschinen oder Dienstleistungen in 30–45 Sekunden ins beste Licht – ideal für Startseite, Produktdetailseiten, Onlineshop, E-Mail-Kampagnen und Messe-Screens.',
        },
        {
          number: '02',
          title: 'Imagevideos & Markenauftritt (ab 990 €)',
          description:
            'Ein hochwertiger 45–60-Sekunden-Unternehmensfilm für Website-Hero, Präsentationen und B2B-Vertrauen – stimmig zu deinem Markenauftritt und ganz ohne mehrtägigen Vor-Ort-Dreh.',
        },
        {
          number: '03',
          title: 'Emotionales Storytelling & Erklärvideos',
          description:
            'Komplexe Abläufe, Beratungsthemen oder echte Kundengeschichten werden in wenigen Sekunden verständlich und emotional greifbar – damit Interessenten sofort verstehen, warum sie zu dir kommen sollten.',
        },
        {
          number: '04',
          title: 'Social-Media-Videos: Reels, Shorts & Ads (ab 290 €)',
          description:
            'Kurze, aufmerksamkeitsstarke 10–15-Sekunden-Clips (optional als 3er-Paket ab 750 € netto) für laufende Sichtbarkeit und bezahlte Kampagnen:',
          points: [
            'Starke visuelle Hook in den ersten 2 Sekunden',
            'Hochformat 9:16 für Instagram, Facebook, TikTok & Shorts',
            'Gut lesbare Untertitel für tonloses Ansehen unterwegs',
            'Klarer Call-to-Action für Anfragen, Shop oder Bewerbung',
          ],
        },
        {
          number: '05',
          title: 'Recruiting- & Arbeitgeber-Videos',
          description:
            'Kombiniere auf Wunsch kurze echte Team-Eindrücke (auch vom Smartphone) mit modernem KI-Schnitt, Texteinblendungen und Voiceover – perfekt für deine Social-Recruiting-Kampagne.',
        },
        {
          number: '06',
          title: 'Skript, Voiceover (AT/DE), Schnitt & Rechtssicherheit',
          description:
            'Alles aus einer Hand: verkaufspsychologisches Drehbuch, natürliche Sprecherstimme auf Deutsch oder Österreichisch, stimmige Musik, Formatexport (16:9, 9:16, 1:1), 2 Korrekturschleifen und EU-AI-Act-Kennzeichnung.',
        },
      ],
    },
    impactSection: {
      eyebrow: 'Schneller sichtbar, günstiger produziert',
      title: 'Bewegtbild, das sich',
      titleAccent: 'für KMUs sofort rechnet.',
      intro:
        'Statt monatelang auf ein teures Filmteam zu warten, nutzt du professionelle Videos flexibel für Website, Google-Profil, Social Media und laufende Werbekampagnen.',
      kpis: [
        {
          value: 'ab 290 €',
          label: 'günstiger KI-Video-Einstieg (netto)',
          source: 'Social-Media-Clip (10–15 Sek.) · 3er-Paket ab 750 €',
        },
        {
          value: '5–7 Tage',
          label: 'Umsetzung statt monatelanger Produktion',
          source: 'Vom kurzen Briefing bis zum fertigen Video-Export',
        },
      ],
      cells: [
        {
          label: 'Website-Conversion',
          title: 'Längere Verweildauer & schnelleres Vertrauen',
          text: 'Ein starkes Image- oder Produktvideo im oberen Seitenbereich erklärt deinen Wert in Sekunden – Besucher verstehen sofort, wofür dein Betrieb steht, und fragen schneller an.',
        },
        {
          label: 'Social Reach & Ads',
          title: 'Deutlich mehr Aufmerksamkeit im Feed',
          text: 'Bewegte Hochformat-Clips mit starker Hook in den ersten 2 Sekunden stoppen das Scrollen auf Instagram, Facebook und LinkedIn verlässlicher als statische Grafik-Postings.',
        },
        {
          label: 'Kostenvorteil',
          title: 'Bis zu 80 % schlanker als klassische Drehs',
          text: 'Keine Anfahrt, kein Kamera-Aufbau und keine Ausfallzeiten im Tagesgeschäft – so kannst du regelmäßig frische Videos produzieren statt einmal alle fünf Jahre.',
        },
        {
          label: 'Hybrid-Möglichkeit',
          title: 'Echte Aufnahmen + KI optimal kombinierbar',
          text: 'Du hast bereits Produktfotos, Drohnenbilder oder Handy-Clips aus deiner Werkstatt? Wir veredeln dein echtes Material gezielt mit KI-Szenen, Schnitt und professionellem Voiceover.',
        },
      ],
    },
    referencesSection: {
      eyebrow: 'Echte Kundenstimmen',
      title: 'Kreativität, Technik und',
      titleAccent: 'echte Wirkung.',
      intro:
        'Verifizierte 5,0-Sterne-Google-Rezensionen von Betrieben, die bei Video, Social Media und KI-Marketing auf unsere Handschlagqualität setzen.',
      cards: [
        {
          name: 'Regionaler Recruiting-Kunde',
          tag: 'Video & Social Recruiting',
          quote:
            'Haben mit Andreas eine Kampagne gestartet, um neue Mitarbeiter für unser Unternehmen zu gewinnen. Nach einem kurzen Videodreh und einer guten Social Media Kampagne haben wir innerhalb eines Monats 13 Bewerbungen bekommen!',
          sourceLabel: 'Verifizierte Google-Bewertung',
          highlight: true,
        },
        {
          name: 'Karin Metz',
          tag: 'Webseite, Social Media & KI',
          quote:
            'Bei der Brainstorm Werbeagentur ist man in besten Händen was Webseite und Social Media betrifft. Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner.',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
        {
          name: 'Volkan Teker',
          tag: 'Kreativität & Erfahrung',
          quote:
            'Toller Mensch sehr kreativ und iddenreich. Langjährige erfahrung Was will man mehr. Sehr empfehlenswert!',
          sourceLabel: 'Verifizierte Google-Bewertung',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen zur KI-Videoproduktion',
      title: 'Klare Antworten zu',
      titleAccent: 'Preisen, Echtheit und Rechten.',
      subtitle:
        'Alles Wichtige zu Ablauf, Formaten, eigenen Produktfotos, EU AI Act 2026 und unseren Ab-Preisen.',
      faqs: [
        {
          question: 'Was kostet ein KI-Video bei euch?',
          answer:
            'Unsere Ab-Preise richten sich bewusst an KMUs (alle Preise netto zzgl. 20 % USt.): Social-Media-Videos / Reels (10–15 Sek.) starten ab 290 € (optional als 3er-Paket ab 750 €), Produkt- & Erklärvideos (30–45 Sek.) ab 690 € und Image- & Storytelling-Videos (45–60 Sek.) ab 990 €. Inklusive 2 Korrekturschleifen. Aufwendige Vor-Ort-Drehtage oder Sonder-Lizenzen bieten wir vorab transparent als Fixpreis an.',
        },
        {
          question: 'Können meine echten Produkte, mein Logo oder mein Team eingebaut werden?',
          answer:
            'Ja, absolut. Wir integrieren dein Logo, deine Markenfarben, echte Produktfotos und auf Wunsch auch kurze Smartphone-Clips aus deinem Betrieb nahtlos in das fertige Video – so bleibt alles authentisch und wiedererkennbar.',
        },
        {
          question: 'Sieht man, dass das Video mit KI erstellt wurde?',
          answer:
            'Durch sorgfältige Szenenauswahl, stimmiges Color-Grading, echte Markenelemente und professionellen Schnitt wirken die Ergebnisse ausgesprochen hochwertig und modern. Wo es der EU AI Act 2026 für realistische KI-Szenen vorsieht, integrieren wir eine dezente, saubere Kennzeichnung.',
        },
        {
          question: 'Was gilt rechtlich beim EU AI Act 2026 & bei den Nutzungsrechten?',
          answer:
            'Bei täuschend echten KI-Szenen gelten ab August 2026 Transparenz- und Kennzeichnungspflichten nach Artikel 50 EU AI Act. Wir achten von Anfang an auf saubere Kennzeichnung, lizenzierte Musik und volle Nutzungsrechte für deine Webseite, Social Media, Präsentationen und Werbeanzeigen.',
        },
        {
          question: 'Wie lange dauert die Produktion und welche Formate bekomme ich?',
          answer:
            'Nach unserem kurzen Briefing liegt der erste Entwurf in der Regel innerhalb von 5–7 Tagen vor. Du erhältst die finalen Videos im jeweils passenden Kanalformat (z. B. 9:16 Hochformat für Reels/Shorts/TikTok, 16:9 Querformat für Website/YouTube und auf Wunsch 1:1 quadratisch).',
        },
        {
          question: 'Muss ich das Skript oder den Sprechertext selbst schreiben?',
          answer:
            'Nein. Du erzählst uns in einem kurzen Gespräch oder per Sprachnachricht, worum es geht – wir schreiben das verkaufspsychologische Skript, wählen die passende Sprecherstimme (AT/DE) und übernehmen Schnitt, Untertitel und Musik.',
        },
        {
          question: 'Lässt sich ein Video direkt mit einer neuen Webseite oder Social Media kombinieren?',
          answer:
            'Ja, besonders stark wirkt ein Image- oder Produktvideo im Hero-Bereich deiner Sprint-Webseite (1.790 €) oder in Kombination mit dem Kombi-System (2.890 € netto, Website + 3 Monate Social Media) sowie im Recruiting-Funnel des Wachstumssystems (4.490 € netto).',
        },
      ],
    },
    relatedBlogSlugs: [
      'emotionale-geschichten-schluessel-zu-mehr-kaeufen',
      'social-recruiting-fachkraefte-handwerk-kmu',
      'ai-act-eu-transparenzregeln-kmu',
      'ki-marketing-grundlagen-chancen-kmu',
    ],
    relatedIndustrySlugs: ['handwerk', 'handel', 'hotels', 'bauunternehmen'],
  },
};
