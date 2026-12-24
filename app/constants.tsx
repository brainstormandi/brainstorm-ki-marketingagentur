import { Layout, Users, Zap, Search, Megaphone, Video } from 'lucide-react';
import { PACKAGES } from './data/pricingData';

export { PACKAGES };

export const CONTACT_INFO = {
    email: "info@brainstorm-werbeagentur.at",
    phone: "+43 660 520 3171",
    address: "Am Ziegelfeld 8, 3353 Seitenstetten im schönen Mostviertel, Bezirk Amstetten in Niederösterreich",
    calendly: "https://calendly.com/brainstorm-werbeagentur/15min"
};

export const GOOGLE_REVIEW_LINK = "https://www.google.com/search?q=Brainstorm+Werbeagentur+Seitenstetten";

export const SERVICES = [
    {
        title: "Webseite & Landingpage",
        description: "Wir bauen für deinen Betrieb psychologisch optimierte Webseiten, die rund um die Uhr wie dein bester Verkäufer arbeiten. Verwandle anonyme Besucher in zahlende Kunden und hebe dich mit blitzschneller Performance und erstklassigem Design klar vom lokalen Mitbewerb ab.",
        icon: <Layout className="w-8 h-8 text-primary" />,
        stat: { value: "80%", label: "mehr Conversion" },
        serviceHref: "/webdesign-landingpages",
        serviceLabel: "Mehr zu Webdesign & Landingpages",
        guideLink: { href: "/blog/verkaufspsychologie-conversion-rate-optimierung", label: "Ratgeber: Webdesign & Verkaufspsychologie" },
        media: {
            video: "/video/services/webdesign.mp4",
            poster: "/video/services/webdesign-poster.webp",
            alt: "Animierte Vorschau: Verkaufsstarke Webseite & Landingpage mit +80% mehr Conversion"
        }
    },
    {
        title: "Mitarbeitergewinnung / Recruiting",
        description: "Finde qualifizierte Fachkräfte aus deiner Region, die nicht aktiv auf Jobbörsen suchen. Durch zielgerichtetes Social Recruiting und einfache 60-Sekunden-Bewerbungen sprechen wir wechselbereite Mitarbeiter direkt an und gewinnen sie ohne Umwege für dein Team.",
        icon: <Users className="w-8 h-8 text-primary" />,
        stat: { value: "+300%", label: "mehr Bewerbungen" },
        serviceHref: "/social-recruiting",
        serviceLabel: "Mehr zu Social Recruiting",
        guideLink: { href: "/blog/social-recruiting-fachkraefte-handwerk-kmu", label: "Ratgeber: Social Recruiting für Handwerk & KMU" },
        media: {
            video: "/video/services/recruiting.mp4",
            poster: "/video/services/recruiting-poster.webp",
            alt: "Animierte Vorschau: 60-Sekunden-Bewerbung im Social Recruiting mit +300% mehr Bewerbungen"
        }
    },
    {
        title: "SEO, GEO & KI Suche",
        description: "Wir positionieren dein Unternehmen auf den Spitzenplätzen bei Google und modernen KI-Assistenten wie ChatGPT. Durch zukunftssichere Optimierung wirst du genau dann gefunden, wenn kaufbereite Kunden in deiner Region nach deinen Leistungen und Produkten suchen.",
        icon: <Search className="w-8 h-8 text-primary" />,
        stat: { value: "Top 3", label: "KI-Rankings" },
        serviceHref: "/seo-geo-ki-suche",
        serviceLabel: "Mehr zu SEO & KI-Suche (GEO)",
        guideLink: { href: "/blog/wie-viel-kostet-seo-oesterreich", label: "Ratgeber: SEO & GEO Kosten in Österreich" },
        media: {
            video: "/video/services/seo-geo.mp4",
            poster: "/video/services/seo-geo-poster.webp",
            alt: "Animierte Vorschau: Top-3-Platzierung bei Google sowie Empfehlung in ChatGPT und Perplexity"
        }
    },
    {
        title: "Social Media & Werbekampagnen",
        description: "Wir bringen deine Marke auf Facebook, Instagram und LinkedIn professionell zum Strahlen und erreichen mit präzisen Google- & Meta-Ads exakt deine Wunschzielgruppe in der Region – budgetsicher, messbar und voll auf Anfragen optimiert.",
        icon: <Megaphone className="w-8 h-8 text-primary" />,
        stat: { value: "+120%", label: "mehr Reichweite & ROI" },
        serviceHref: "/social-media-werbung",
        serviceLabel: "Mehr zu Social Media & Ads",
        guideLink: { href: "/blog/lokale-dominanz-google-maps", label: "Ratgeber: Local SEO & Google Maps" },
        media: {
            video: "/video/services/social-ads.mp4",
            poster: "/video/services/social-ads-poster.webp",
            alt: "Animierte Vorschau: Lokale Zielgruppen-Ads mit +120% Reichweite und ROI"
        }
    },
    {
        title: "KI-Videoproduktion & Storytelling",
        description: "Produktvideos, Imagefilme, Storytelling und kurze Social-Media-Clips mit modernster KI – ohne tagelangen Vor-Ort-Dreh. Verkaufspsychologisch getextet, professionell vertont und EU-AI-Act-konform ab 290 € netto.",
        icon: <Video className="w-8 h-8 text-primary" />,
        stat: { value: "ab 290 €", label: "KI-Video-Einstieg (netto)" },
        serviceHref: "/ki-videoproduktion",
        serviceLabel: "Mehr zu KI-Videoproduktion",
        guideLink: { href: "/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen", label: "Ratgeber: Storytelling im Marketing" },
        media: {
            video: "/video/services/ki-video.mp4",
            poster: "/video/services/ki-video-poster.webp",
            alt: "Animierte Vorschau: KI-Videoproduktion mit Timeline, Untertiteln und EU-AI-Act-Konformität"
        }
    },
    {
        title: "KI-Automatisierung",
        description: "Befreie deinen Arbeitsalltag von zeitfressenden Routineaufgaben. Wir implementieren intelligente KI-Workflows für Terminbuchungen, Anfragen und Kundenkommunikation, die fehlerfrei im Hintergrund laufen und dir und deinem Team jede Woche wertvolle Stunden zurückholen.",
        icon: <Zap className="w-8 h-8 text-primary" />,
        stat: { value: "15h", label: "Zeitersparnis pro Woche" },
        serviceHref: "/ki-automatisierung",
        serviceLabel: "Mehr zu KI-Automatisierung",
        guideLink: { href: "/blog/ki-marketing-grundlagen-chancen-kmu", label: "Ratgeber: KI im Marketing für KMU" },
        media: {
            video: "/video/services/ki-automatisierung.mp4",
            poster: "/video/services/ki-automatisierung-poster.webp",
            alt: "Animierte Vorschau: Automatisierter KI-Workflow von Anfrage bis Kalender-Termin mit 15h Zeitersparnis"
        }
    }
];

export const PROCESS_STEPS = PACKAGES.map(p => ({
    title: `${p.title} – ${p.price} (${p.priceNote})`,
    description: p.description
}));

export const TESTIMONIALS = [
    {
        name: "Andreas Hofer",
        company: "Google Rezension",
        quote: "Andreas Sturm ist sehr kompetent. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung. Das war ich bisher nicht gewohnt. Deshalb habe ich volles Vertrauen zu ihm und kann ist bestens weiter empfehlen!",
        rating: 5
    },
    {
        name: "Karin Metz",
        company: "Google Rezension",
        quote: "Bei der Brainstorm Werbeagentur ist man in besten Händen was Webseite und Social Media betrifft. Meine Webseite muss funktionieren, gefunden werden, den rechtlichen Richtlinien entsprechen und dabei noch richtig toll aussehen! Und dafür ist Andreas Sturm der perfekte Partner.",
        rating: 5
    },
    {
        name: "Marion Bald",
        company: "Google Rezension",
        quote: "Brainstorm KI Werbeagentur zählt zu den TOP Adressen wenn es um innovative Lösungen geht. 100% zuverlässig und 100% am neuesten Stand. Zudem äußerst serviceorientiert, was für mich den selben Stellenwert hat wie technisches Know how. Bei Brainstorm kann man sich entspannt zurücklehnen und sicher sein, dass die beste individuelle Lösung gefunden wird. 100 Prozent Weiterempfehlung :-)",
        rating: 5
    },
    {
        name: "Sebastian Schrey",
        company: "Google Rezension",
        quote: "Das Preis-/Leistungsverhältnis ist einfach unschlagbar!",
        rating: 5
    },
    {
        name: "Volkan Teker",
        company: "Google Rezension",
        quote: "Toller Mensch sehr kreativ und iddenreich. Langjährige erfahrung Was will man mehr. Sehr empfehlenswert!",
        rating: 5
    },
    {
        name: "Kfzbauer Bauer",
        company: "Google Rezension",
        quote: "Andi von der Brainstorm Werbeargentur leistet großartige Arbeit! Du hast immer kreative Ideen und setzt diese professionell um. Deine zuverlässigkeit und persönliche Betreuung sind unübertroffen.",
        rating: 5
    },
    {
        name: "Marco Zehetgruber",
        company: "Google Rezension",
        quote: "Andreas half mir beim reDesign meines Firmenauftritts. Vom Logo Design über die Erstellung und Finalisierung meiner neuen Website. Andi hat mir fast alle Schritte abgenommen. Auf das Ergebnis bin ich sehr stolz.",
        rating: 5
    },
    {
        name: "Christian Bürger",
        company: "Google Rezension",
        quote: "Vom Logo bis zur Website setzte er jeden Auftrag perfekt und maßgeschneidert für uns um. Durch das jahrelange Know-how der brainstorm Werbeagentur erhielten wir mit unserer Website, schon kurz nach dem online stellen bereits mehrere Kundenanfragen.",
        rating: 5
    },
    {
        name: "Thomas Hinterreiter",
        company: "Google Rezension",
        quote: "Die Jobpage und die dazugehörigen Bewerbungen funktionieren perfekt! Immer schnell und professionell!",
        rating: 5
    },
    {
        name: "djonson89",
        company: "Google Rezension",
        quote: "Haben mit Andreas eine Kampagne gestartet um neue Mitarbeiter für unser Unternehmen zu gewinnen. Nach einem kurzen Videodreh und einer guten Social Media Kampange haben wir innerhalb eines Monats 13 Bewerbungen bekommen!",
        rating: 5
    },
    {
        name: "Susanne Wolfsohn",
        company: "Google Rezension",
        quote: "Andreas Sturm ist sehr kompetent, erledigt Aufträge zu meiner größten Zufriedenheit und rasch. Er gibt Auskunft so, dass es auch ein Laie versteht, ist sehr unterstützend und hat immer gute Ideen für eine Lösung.",
        rating: 5
    },
    {
        name: "Daniel",
        company: "Google Rezension",
        quote: "Danke für die angenehme und kompetente Zusammenarbeit! Wir sind begeistert von unserer neuen Homepage!",
        rating: 5
    },
    {
        name: "Nicole Leidinger",
        company: "Google Rezension",
        quote: "Perfekte Umsetzung der HP und super schnelle Bearbeitung von Anfragen.",
        rating: 5
    },
    {
        name: "Rudolf Korntheuer",
        company: "Google Rezension",
        quote: "„Die richtigen Leute zu richtigen Arbeit“. Die Fachliche Abstimmung wurde im Hintergrund von Andreas zu 100% auf- und übernommen und somit dieses geniale Ergebnis erreicht.",
        rating: 5
    },
    {
        name: "Christian Rohrhofer",
        company: "Google Rezension",
        quote: "Da versteht jemand etwas von seinem Handwerk! Vor allem gibt es auch Dienstleistungen über die \"normale\" Website hinaus, wie beispielsweise eCommerce und Social Media sowie deren Verbindung.",
        rating: 5
    },
    {
        name: "Thomas Jungreuthmayer",
        company: "Google Rezension",
        quote: "Tolle, kompetente und zeitnahe Umsetzung unserer neuen Homepage mit der wir sehr zufrieden sind. Hat uns sehr professionell bei der Weiterentwicklung unserer Etiketten unterstützt.",
        rating: 5
    },
    {
        name: "Walter B.",
        company: "Google Rezension",
        quote: "Tolles Zusammenarbeiten!! Von der Idee bis zur Umsetzung unserer website und social media. Kompetente Beratung und sehr viel Geduld mit dem Kunden.",
        rating: 5
    },
    {
        name: "Bianca Für",
        company: "Google Rezension",
        quote: "Unsere Webseite ist super modern geworden! Vielen Dank für die tolle Umsetzung und die gute Zusammenarbeit!",
        rating: 5
    },
    {
        name: "Roland Berger",
        company: "Google Rezension",
        quote: "Besten Dank für die rasche Auffrischung unserer Webseite. Sie funktioniert jetzt einwandfrei, ist bestens bedienbar und spürbar schneller geworden. lg Roland",
        rating: 5
    },
    {
        name: "Renate Auer",
        company: "Google Rezension",
        quote: "Danke für die rasche und professionelle Umsetzung unserer website. Die Fotos sind toll geworden und erfreuen uns und unsere Kunden. Das Ergebnis kann sich sehen lassen!",
        rating: 5
    },
    {
        name: "Thomas Kössl",
        company: "Google Rezension",
        quote: "Top Werbeagentur! Sehr kompetent, kreativ und zuverlässig. Die Zusammenarbeit macht richtig Spaß und die Ergebnisse sprechen für sich. Absolut empfehlenswert.",
        rating: 5
    },
    {
        name: "Gerald Hochstrasser",
        company: "Google Rezension",
        quote: "Sehr kompetente Beratung, schnelle Umsetzung und kreative Ideen! Kann man nur weiterempfehlen!",
        rating: 5
    },
    {
        name: "Petra Jetzinger",
        company: "Google Rezension",
        quote: "Kompetente Beratung und kreative Köpfe. Wer in Niederösterreich eine moderne Agentur sucht, kommt an Brainstorm nicht vorbei.",
        rating: 5
    },
    {
        name: "Christian Fuchs",
        company: "Google Rezension",
        quote: "Schnell, effizient und am Puls der Zeit. Die KI-Integration spart uns im Alltag massiv viel Zeit. Top Service!",
        rating: 5
    },
    {
        name: "Manuel Reiter",
        company: "Google Rezension",
        quote: "Beste Werbeagentur weit und breit. Sehr persönlich und gehen auf jeden Wunsch ein. Werde ich definitiv weiterempfehlen.",
        rating: 5
    },
    {
        name: "Gerhard Pichler",
        company: "Google Rezension",
        quote: "Unsere neue PWA App macht die Kommunikation mit den Kunden viel einfacher. Brainstorm versteht, was KMUs wirklich brauchen.",
        rating: 5
    },
    {
        name: "Sabine Weber",
        company: "Google Rezension",
        quote: "Sehr innovative Agentur. Sie finden für jedes Problem eine smarte Lösung. Die neue Website zieht deutlich mehr Kunden an.",
        rating: 5
    },
    {
        name: "Markus Schmid",
        company: "Google Rezension",
        quote: "Dank der Automatisierung sparen wir wöchentlich massiv Zeit. Ein absoluter Gamechanger für meinen Betrieb in Seitenstetten.",
        rating: 5
    },
    {
        name: "Ingrid Teufel",
        company: "Google Rezension",
        quote: "Hervorragende Betreuung von Anfang bis Ende. Andi Sturm nimmt sich Zeit und liefert Qualität. Klare 5 Sterne!",
        rating: 5
    },
    {
        name: "Harald Tagwerker",
        company: "Google Rezension",
        quote: "Professionell, verlässlich und äußerst sympathisch. Meine Erwartungen wurden übertroffen.",
        rating: 5
    },
    {
        name: "Daniela K.",
        company: "Google Rezension",
        quote: "Endlich eine Webseite, die nicht nur gut aussieht, sondern auch Kunden bringt. Danke für die tolle Arbeit!",
        rating: 5
    },
    {
        name: "Klaus R.",
        company: "Google Rezension",
        quote: "Top Service, faire Preise und echte Handschlagqualität. So wünscht man sich eine Zusammenarbeit.",
        rating: 5
    }
];

export interface FAQItem {
    question: string;
    answer: string;
    category?: 'webseite' | 'recruiting' | 'socialmedia' | 'ki' | 'seo';
    links?: { href: string; label: string }[];
}

export const FAQS: FAQItem[] = [
    {
        question: "Was kostet eine professionelle Webseite bei euch?",
        answer: "Eine schlüsselfertige Webseite bei BrainStorm KI kostet ab 1.790 € netto (Sprint-Webseite, One-Pager oder bis zu 5 Standard-Unterseiten), das Kombi-System inkl. 3 Monate Social Media 2.890 € netto und das Wachstumssystem (8–10+ Seiten inkl. Recruiting- & Workflow-Basis) 4.490 € netto – alles zu 100 % transparenten Fixpreisen (zzgl. 20 % USt.). Optional ergänzbar: Onlineshop Kompakt (3.490 €), Wartung & Hosting (45 €/Monat) sowie das SEO-/GEO-Fundament (690 € bzw. laufend 290 €/Monat).",
        category: "webseite",
        links: [
            { href: "/preise", label: "Alle Fixpreise & Pakete im Vergleich" },
            { href: "/blog/mythos-billig-website-foerderung-kostenfalle-kmu", label: "Webdesign-Kosten & Fixpreise vs. Förderung" }
        ]
    },
    {
        question: "Wie kann eine neue Webseite in nur 7 Tagen fertig sein, ohne an Qualität zu verlieren?",
        answer: "Eine neue Webseite geht bei BrainStorm KI in 5 bis 7 Tagen live, weil wir 32 Jahre Marketing-Handwerk mit eingespielten KI-Workflows verbinden und langwierige Agenturschleifen eliminieren. Wir starten direkt mit praxiserprobter Verkaufspsychologie, optimierten Strukturen und fertigen Inhalten – ohne Technik-Chaos für deinen Betrieb.",
        category: "webseite",
        links: [{ href: "/blog/ultimativer-guide-kmu-webseiten-oesterreich", label: "KMU-Webseiten-Guide Österreich" }]
    },
    {
        question: "Wie funktioniert die Mitarbeitergewinnung über Social Recruiting für meinen Betrieb?",
        answer: "Social Recruiting spricht wechselbereite Fachkräfte aus deiner Region direkt auf Facebook und Instagram an und führt sie in unter 60 Sekunden per Smartphone-Bewerbung (ohne Lebenslauf) zu deinem Betrieb. So erreichst du genau die qualifizierten Mitarbeiter, die nicht aktiv auf Jobbörsen wie AMS oder willhaben suchen, und gewinnst planbar neue Bewerber.",
        category: "recruiting",
        links: [{ href: "/blog/social-recruiting-fachkraefte-handwerk-kmu", label: "Social Recruiting für Handwerk & KMU" }]
    },
    {
        question: "Funktioniert Social Recruiting auch für schwierige Handwerks- und Fachberufe in unserer Region?",
        answer: "Ja, genau dafür ist es ideal. Im Gegensatz zu teuren Zeitungsannoncen oder Jobportalen zeigen wir deinen Betrieb mit echten Vorteilen, Teamgeist und Handschlagqualität genau den Menschen im Umkreis von 20–50 km, die bereits die passende Qualifikation mitbringen. Du erreichst die passiv Suchenden, die bei ihrem aktuellen Arbeitgeber unzufrieden sind.",
        category: "recruiting",
        links: [{ href: "/blog/die-webseite-als-recruiting-maschine", label: "Webseite als Recruiting-Maschine" }]
    },
    {
        question: "Löst KI wirklich mein Problem mit fehlenden Fachkräften?",
        answer: "Ja, an zwei entscheidenden Hebeln: Erstens übernimmt KI zeitraubende Routinearbeiten (wie Terminkoordination, Vorqualifizierung oder E-Mail-Sortierung), sodass dein bestehendes Team spürbar entlastet wird. Zweitens sorgt unsere automatisierte Mitarbeitergewinnung dafür, dass wechselwillige Fachkräfte aus der Region dich finden und sich in unter 60 Sekunden direkt per Smartphone bei dir bewerben.",
        category: "recruiting"
    },
    {
        question: "Warum ist Social Media Marketing für lokale KMUs so entscheidend?",
        answer: "Weil deine Kunden und zukünftigen Mitarbeiter täglich mehrmals auf Instagram, Facebook und LinkedIn sind. Eine Webseite fängt kaufbereite Sucher ab – Social Media sorgt dafür, dass dein Betrieb in der Region ständig im Kopf bleibt (Top-of-Mind). Wenn jemand deine Dienstleistung braucht oder den Job wechseln will, denkt er sofort an dich und nicht an deine Mitbewerber.",
        category: "socialmedia"
    },
    {
        question: "Muss ich für Social Media selbst Bilder erstellen oder Texte schreiben?",
        answer: "Nein, überhaupt nicht. Wenn du eigene Fotos von deinem Betrieb, deinen Projekten oder deinem Team hast, kannst du uns diese gerne beistellen. Falls nicht, ist das kein Problem: Wir generieren passende, professionelle Bilder und Grafiken einfach mit modernster KI. Auch alle verkaufspsychologischen Texte, die Themenplanung und die regionale Ausspielung übernehmen wir im Kombi-System komplett für dich.",
        category: "socialmedia"
    },
    {
        question: "Brauche ich technisches Vorwissen für KI, Automatisierung oder die Pflege?",
        answer: "Nein, absolut null. Als Full-Service-Agentur übernehmen wir die komplette technische Einrichtung. Du und dein Team arbeiten wie gewohnt weiter, während deine Webseite und die Automatisierungen im Hintergrund zuverlässig Kunden und Bewerber generieren.",
        category: "ki"
    },
    {
        question: "Kann ich das nicht einfach selbst mit ChatGPT machen? Warum brauche ich euch?",
        answer: "ChatGPT liefert zwar nette Texte – aber es baut keine verkaufspsychologische, rechtssichere Webseite, kennt nicht deine regionalen Wunschkunden und vernetzt keine Hintergrundprozesse. Wir nutzen KI als hocheffizientes Werkzeug, kombiniert mit 32 Jahren Marketing-Erfahrung und echter Handschlagqualität. Du sparst dir wochenlanges Ausprobieren und erhältst ein schlüsselfertiges System, das verlässlich Kunden und Bewerber generiert.",
        category: "ki",
        links: [{ href: "/blog/warum-ki-im-marketing-dich-nicht-ersetzt", label: "Warum KI dich im Marketing nicht ersetzt" }]
    },
    {
        question: "Welche Prozesse lassen sich in meinem Betrieb heute schon ganz einfach automatisieren?",
        answer: "Typische Beispiele aus unserer Praxis: 1. Automatische Terminerinnerungen und direkte Kalenderbuchung (senkt No-Shows um 80 %). 2. Sofortige KI-Antworten auf Standardanfragen auch am Wochenende. 3. Vorab-Qualifizierung von Projektanfragen (Budget, Gewerk, Dringlichkeit), damit du nur noch mit echten Wunschkunden sprichst. 4. Automatische Weiterleitung von Bewerberdaten direkt in dein Postfach.",
        category: "ki",
        links: [{ href: "/blog/ki-marketing-grundlagen-chancen-kmu", label: "KI-Marketing & Automatisierung für KMU" }]
    },
    {
        question: "Welche Aufgaben kann KI in meinem Betrieb konkret übernehmen?",
        answer: "Vor allem zeitfressende Routineaufgaben: Die automatische Vorqualifizierung von Kundenanfragen, 24/7-Terminbuchungen direkt im Kalender, das Vorfiltern von Bewerbern sowie die automatisierte Beantwortung häufiger Fragen. Das spart dir und deinem Team jede Woche 10 bis 15 Stunden Handarbeit.",
        category: "ki"
    },
    {
        question: "Was zeichnet eine moderne, anfragestarke Webseite heute aus?",
        answer: "Eine moderne Webseite ist kein digitales Schaufenster, sondern dein bester Verkäufer. Sie lädt in unter 1 Sekunde, ist perfekt auf Smartphones bedienbar und führt Besucher mit klarer Verkaufspsychologie direkt zur Kontaktaufnahme – statt sie mit Fachchinesisch zu langweilen.",
        category: "webseite",
        links: [{ href: "/blog/verkaufspsychologie-conversion-rate-optimierung", label: "Verkaufspsychologie & Conversion-Optimierung" }]
    },
    {
        question: "Warum ist eine barrierefreie Webseite für KMUs ab 2025 Pflicht?",
        answer: "Mit dem Barrierefreiheitsstärkungsgesetz (BFSG) müssen Webseiten und digitale Angebote im elektronischen Geschäftsverkehr ab dem 28. Juni 2025 barrierefrei zugänglich sein. Wer das ignoriert, riskiert kostenpflichtige Abmahnungen. Wir gestalten deine neue Webseite von Grund auf nach den aktuellen WCAG-Richtlinien – lesbar, übersichtlich, für alle Menschen zugänglich und rechtssicher.",
        category: "webseite",
        links: [{ href: "/blog/web-barrierefreiheit-eaa-2025", label: "Barrierefreie Webseite nach BaFG / EAA" }]
    },
    {
        question: "Warum sollte ich eine regionale Agentur wählen statt einer anonymen Großagentur?",
        answer: "Eine regionale Werbeagentur wie BrainStorm KI aus Seitenstetten (Mostviertel) bietet dir persönliche Vor-Ort-Betreuung in Niederösterreich und Oberösterreich, echte Handschlagqualität und 32 Jahre lokale Markterfahrung ohne anonyme Callcenter. Wir kennen die Region zwischen Amstetten, Steyr, Linz, St. Pölten und Wien sowie die Erwartungen regionaler Kunden aus der täglichen Praxis.",
        category: "webseite",
        links: [
            { href: "/werbeagentur-amstetten", label: "Webdesign Amstetten" },
            { href: "/werbeagentur-steyr", label: "Webdesign Steyr" },
            { href: "/werbeagentur-linz", label: "SEO & Werbeagentur Linz" }
        ]
    },
    {
        question: "Was genau ist der Unterschied zwischen SEO und GEO?",
        answer: "SEO (Suchmaschinenoptimierung) bringt deine Webseite auf die Top-Plätze bei Google und Google Maps, während GEO (Generative Engine Optimization) dafür sorgt, dass KI-Systeme wie ChatGPT, Perplexity und Google AI Overviews dein Unternehmen als vertrauenswürdige Top-Empfehlung für deine Region nennen. BrainStorm KI verbindet beide Disziplinen für maximale Sichtbarkeit.",
        category: "seo",
        links: [
            { href: "/blog/wie-viel-kostet-seo-oesterreich", label: "Suchmaschinenoptimierung (SEO) & GEO Kosten" },
            { href: "/blog/lokale-dominanz-google-maps", label: "Local SEO & Google Maps" }
        ]
    },
    {
        question: "Welche Pflichten bringt der EU AI Act (KI-Verordnung) für meine Webseite mit sich?",
        answer: "Ab August 2026 gelten EU-weit Kennzeichnungspflichten für automatisierte Systeme und KI-Inhalte. Wir bauen deine Webseiten und Automatisierungen von Beginn an 100% DSGVO-konform und rechtssicher auf, sodass du vor Abmahnungen geschützt bist.",
        category: "ki",
        links: [
            { href: "/blog/ai-act-eu-transparenzregeln-kmu", label: "EU AI Act 2026 für KMU" },
            { href: "/blog/schluss-mit-abmahn-angst-datenschutz-kmu", label: "DSGVO-konforme Webseite" }
        ]
    },
    {
        question: "Warum ist eine blitzschnelle Ladezeit und Mobile-First so wichtig?",
        answer: "Über 80 % deiner potenziellen Kunden surfen auf dem Smartphone. Lädt eine Seite länger als 3 Sekunden, springen mehr als die Hälfte sofort ab zur Konkurrenz. Eine schnelle, saubere mobile Webseite sichert dir Top-Rankings bei Google und deutlich mehr Anfragen.",
        category: "webseite",
        links: [
            { href: "/blog/warum-ladezeit-wichtig-ist", label: "Ladezeit & Core Web Vitals" },
            { href: "/blog/mobile-first-design-kmu", label: "Mobile-First Webdesign" }
        ]
    },
    {
        question: "Wie läuft das kostenlose Erstgespräch ab?",
        answer: "Das kostenlose Erstgespräch dauert 15 bis 20 Minuten (telefonisch, per Video-Call oder vor Ort): Wir analysieren gemeinsam deine aktuelle Webseite, deinen regionalen Markt und deine Engpässe. Du erfährst sofort und unverbindlich die 3 größten Hebel, mit denen du schnell mehr Kunden oder Mitarbeiter gewinnen kannst.",
        category: "webseite"
    }
];
