# DESIGN.md — BrainStorm KI Werbeagentur (Agency Edition)

Verbindliches Designsystem für die **gesamte Live-Webseite** (`/` sowie alle Leistungs-, Branchen-, Regional-, Blog-, Preis-, Über-uns-, Kontakt- und Rechts-Unterseiten) der **BrainStorm KI Werbeagentur** (`https://ki-marketingagentur.jetzt`).
Es kombiniert die atmosphärische **Ambrel**-WebGL2-Lichtfaser-Dramaturgie mit der klaren, editorialen **Orvante**-Struktur in der bestehenden **BrainStorm KI**-Markenwelt.

---

## 1. Design-Identität & Grundprinzipien

- **Markenwirkung:** Souverän, direkt, regional verankert (Seitenstetten / Mostviertel, seit 1994) und technologisch auf Augenhöhe mit modernen KI-Systemen.
- **Editorial High-Impact:** Ruhige, kontrastreiche Typografie, offene Flächen ohne verschachtelte Rahmen, großzügige Weißräume und kontrollierte Transluzenz über durchlaufenden goldenen WebGL2-Lichtfasern.
- **Anti-AI-Slop & Konventionen:**
  - Keine Floating-Pill-Navigation, keine überladenen Neon-Verläufe, kein unruhiges rechtes Seiten-Menü.
  - **Purple Ban:** Kein Violett, Indigo oder Lila im gesamten System – Akzente erfolgen ausschließlich über BrainStorm-Gold (`#F7C429`, `#FFF3C9`, `#B58412`).
  - Keine `rounded-full` Buttons oder großen `rounded-3xl` CTA-Boxen – einheitliches Kantenradius-System (`rounded-2xl` / `rounded-xl` / `rounded-lg`).
  - Konsistente Deutsch-Ansprache („du“-Form), echte Zahlen und konkrete Leistungen statt leerer Floskeln.

---

## 2. Farbpalette, Rahmenlos-Prinzip & Oberflächen-Tokens

### Marken- & Kernfarben
| Token / Zweck | Hex | Verwendung |
| :--- | :--- | :--- |
| **Deep Charcoal Canvas** | `#11100E` | Fixierter WebGL2-Hintergrund & dunkle Hauptsektionen |
| **Dark Surface** | `#1C1C1C` | Text auf Hell, sekundäre dunkle Buttons & Hover-Zustände |
| **Editorial Panel** | `#151310` (`88–92 %`) | Transluzente Haupt-Panels (Cockpit, Gratis-Check, Kontakt) |
| **Editorial Card Dark** | `#161513` (`82–88 %`) | Challenges-Tiles, Preiskarten, Trust-/Blog-/Region-Cards |
| **Input / Tile Dark** | `#1B1916` | Dashboard-Kacheln, Formular-Inputs & flache Link-Chips auf Dunkel |
| **Proof Card Dark** | `#22201D` | Google-Bewertungs-Card im Trust-Panel |
| **BrainStorm Yellow** | `#F7C429` | Primärer CTA, Fokusring, Fortschrittsbalken, Direktvergleichs-Highlight |
| **Highlight Gold** | `#FFF3C9` | Hover-Zustand auf primären gelben CTAs, WebGL2-Spitzlichter |
| **Deep Gold** | `#B58412` | Tiefentöne in Balken-Gradients & WebGL2-Fasern |
| **Warm Cream** | `#F5EFE6` | Sticky Header, Kontrast-Sektionen (Leistungen, Branchen, Blog-Lesebereich) |
| **Sand** | `#EDE7DB` | Sekundäre helle Sektion (GEO-Kurzprofil & Direktvergleichstabelle) |
| **Pure White** | `#FFFFFF` | Dropdown-Karten, vereinte Kurzprofil-/Tabellen-Card, helle Listen-Cards |
| **Muted Manifesto** | `#6E6962` | Unbeleuchteter Ausgangszustand im Scroll-Fill Manifesto |

### Rahmenlos-Prinzip (Borderless Cards)
- **Dunkle Bereiche:** **Keine statischen hellen, weißen oder goldenen Box-Rahmen oder vertikalen/horizontalen Trennlinien** — keine verschachtelten Boxen-in-Boxen.
  - *Ausnahmen:* FAQ-Akkordeon-Trennlinien (`divide-y` / `border-y`) sowie interaktive Hover-/Fokus-Rahmen (`border border-transparent hover:border-[#F7C429]/75`, `focus:border-[#F7C429]`).
- **Helle Bereiche:** **Keine statischen Box-Rahmen** um Cards oder Kacheln — lediglich dezente horizontale Abgrenzungslinien (`border-t` / `border-b` / `divide-y`) und interaktive Gold-Hover-Rahmen (`hover:border-[#F7C429]`) bleiben aktiv.
- **Blog-Artikel (`BlogPostView.tsx` & `blogData.ts`):** Komplett **ohne statische Rahmen und ohne Schatten** (Hero, Titelbild, Inhalts-Boxen, Autoren-Panel, Weiterlesen-Cards und unterer Link-Bereich).

### Kontrastregeln
- Auf `#11100E` / `#151310`: Haupttext `#F5EFE6`, Sekundärtext `#F5EFE6/78`–`/82`, Tertiärtext `#F5EFE6/58`–`/68`, Akzent `#F7C429`.
- Auf `#F7C429`: Text immer `#11100E` oder `#1C1C1C` (hoher WCAG-Kontrast).
- Auf `#F5EFE6` / `#EDE7DB` / `#FFFFFF`: Haupttext `#1C1C1C`, Sekundärtext `#1C1C1C/70`–`/78`.

---

## 3. Typografie

- **Aktive Schriftart:** **`Geist`** — selbst gehostet über `next/font/google` in `web-app/app/layout.tsx` (`subsets: ["latin"]`, `variable: "--font-geist"`, `display: "swap"`).
- **Fallback-Stack:** `system-ui, sans-serif`.
- **Legacy-Mapping (`web-app/app/globals.css`):** Alle älteren CSS-Variablen (`--font-inter`, `--font-vollkorn`, `--font-playfair`) sind zentral auf `var(--font-geist)` gemappt — durchgängige Sans-Serif-Architektur ohne Serifen-Mischung.

### Typografische Skala
| Rolle | Größe | Gewicht | Tracking | Zeilenhöhe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `clamp(2.2rem, 5vw, 4.25rem)` | `600` (Semibold) | `-0.03em` | `1.06` |
| **Subpage / Blog H1** | `clamp(2rem, 4vw, 3.6rem)` | `600` (Semibold) | `-0.03em` | `1.06` |
| **Footer Display H2** | `clamp(2.1rem, 4.4vw, 3.85rem)` | `600` (Semibold) | `-0.03em` | `1.06` |
| **Manifesto Quote** | `clamp(1.7rem, 3.8vw, 3.15rem)` | `500` (Medium) | `-0.028em` | `1.26` |
| **Section H2** | `clamp(1.75rem, 3.8vw, 3.25rem)` | `600` (Semibold) | `-0.028em` bis `-0.03em` | `1.08` |
| **Card / Service H3** | `16px–22px` | `600–700` | `-0.02em` | `snug` |
| **Body Lead** | `16px–18px` | `400` | normal | `relaxed` (`~1.6`) |
| **Body Standard** | `14.5px–15.5px` | `400` | normal | `relaxed` |
| **Eyebrow / Label** | `11px–12px` | `700` (Bold) | `0.16em–0.22em` | uppercase |
| **KPI-Zahlen & Preise** | `24px–44px` | `700` (Bold) | `-0.03em` | `1.0` + `tabular-nums` |

---

## 4. Eckenradien-System — „Editorial Sharp“ (`@theme` in `globals.css`)

| Elementtyp | Tailwind-Klasse / Token | Wert |
| :--- | :--- | :--- |
| **Primäre & sekundäre Buttons (CTAs, inkl. Blog-Artikel)** | `rounded-2xl` / `.btn-*` | `6px` |
| **Haupt-Panels, Preiskarten, Form-Card, Dropdowns, Artikel-Boxen** | `rounded-2xl` / `rounded-3xl` | `6px` |
| **Inputs, Chips, Region-Links, Themen-FAQs, Scan-Phasen** | `rounded-xl` / `rounded-md` | `4px` |
| **Kleine Badges, Nummern-Tags, Icon-Boxen** | `rounded-lg` | `4px` |
| **Header-Logo Claim-Pill (`kreativ. intelligent. echt.`)** | `rounded-[4px]` | `4px` |
| **Feine Akzent-Elemente** | `rounded-sm` / `rounded-xs` | `3px` / `2px` |
| **Runde Kunden-Avatare & kleine Statuspunkte** | `rounded-full` | `9999px` *(nur hier erlaubt!)* |

---

## 5. Layout-Architektur, Startseiten-Folge & Unterseiten-Standards

- **Max-Container:** `max-w-[1440px] mx-auto px-6 md:px-12` (schmalere Fokus-Panels: `max-w-[1240px]` für Cockpit, `max-w-[1040px]` für Manifesto & FAQ).
- **Anker-Vertrag (wichtig für Unterseiten & StickyCTA):**
  Alle historischen Startseiten-Anker bleiben auf `/` aktiv: `#loesungen`, `#erfolge`, `#preise`, `#gratis-check` (`#website-check`), `#geo-fakten`, `#branchen`, `#standorte`, `#faq`, `#kontakt`.
- **Scroll-Fortschrittsbalken:** `3px` `#F7C429`, **fixiert am unteren Bildschirmrand** (`fixed left-0 right-0 bottom-0 z-50`), **nicht** zwischen Header und Hero.

### Sektionsfolge auf `/`
1. **Header (`AgencyHomeNavbar`)** — `#F5EFE6` sticky (`h-[88px] lg:h-[96px]`), `backdrop-blur-lg`, horizontales Vektor-/ClearType-Logo ohne Überstand.
2. **Hero (`#start`)** — Dunkel über offenen Ambrel-Goldfasern (`bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/42 to-transparent`), `min-h-[calc(92svh-88px)]`.
3. **Editorial Status Bar** — `bg-[#11100E]/72` (`SEIT 1994` · `Weiter scrollen` · `Handschlagqualität · Österreich`).
4. **Manifesto & 3 KMU-Engpässe (`#manifesto`)** — `bg-[#11100E]/64`, Wort-für-Wort Scroll-Fill + rahmenloses 3-Spalten-Grid (Gold-Hover).
5. **Wachstums-Cockpit (`#cockpit`)** — `bg-[#11100E]/68`, transluzentes Panel `#151310/88` mit KPIs, Fixpreis-Streifen, Balken-Visual, Live-Signalen & 4 Service-Tiles.
6. **Leistungsspektrum 01–06 (`#loesungen`)** — **Heller Kontrast:** `bg-[#F5EFE6]`, horizontale Index-Zeilen mit Dark-Hover-Invertierung (`hover:bg-[#1C1C1C]`).
7. **Trust-Panel, Andi Sturm & `TestimonialSlider` (`#erfolge`)** — `bg-[#11100E]/74`, rahmenlos über den Lichtfasern (`overflow-x-clip`):
   - **Card 1 (`492+`):** `#F5EFE6`-Card mit **15 Kunden-Avataren im 3×5-Raster** (`grid-cols-3`, 6 regionale + `testimonial-kmu-01..09.webp`), Branchenzeile (*Handwerk · Dienstleistung · Industrie · Handel*).
   - **Card 2 (`5,0 ★`):** `#22201D`-Proof-Card mit 5-Sterne-Anzeige, vollem Gold-Balken (`5,0 / 5,0`), 3 Proof-Punkten & `Google Profil ansehen`-Link.
   - **Card 3:** Gründer-Portrait `/bilder/andi-sturm.webp` mit Direktlink `/ueber-uns`.
   - Darunter der interaktive **`TestimonialSlider` (`theme="agency"`)** — einheitlich mit `/ueber-uns`.
8. **Fixpreis-Pakete (`#preise`)** — `bg-[#11100E]/74`, 3-Spalten-Grid (Highlight-Paket in `#F7C429`) + Zusatzbausteine-Streifen.
9. **Kostenloser Webseiten- & KI-Check (`#gratis-check`)** — `bg-[#11100E]/72`, transluzentes Panel mit `ScrollScrubVideo`, Gold-Phasen-Buttons (`01–03`) & dunkler Editorial-Form-Card.
10. **GEO-Kurzprofil & Direktvergleich (`#geo-fakten`)** — **Heller Kontrast:** `bg-[#EDE7DB]`, **eine vereinte weiße Card** mit Kurzprofil (`Stand: Dezember 2026`, ohne redundante 6er-Faktenkacheln) + semantischer HTML-Vergleichstabelle (BrainStorm-Spalte vollflächig in **`#F7C429`** mit `#11100E`-Text hervorgehoben), direkt vor Branchen-Expertise.
11. **Branchen (12), Regionen (7) & Blog (4) (`#branchen`, `#standorte`)** — **Heller Kontrast:** `bg-[#F5EFE6]`.
12. **Häufige Fragen (`#faq`)** — `bg-[#11100E]/74`, 6/6 SSR-sichtbare Akkordeon-Antworten (CSS-Grid-Collapse, Trennlinien erlaubt) + 6 Themen-FAQ-Links.
13. **Direktkontakt & AT-Footer (`#kontakt`)** — `bg-[#11100E]/78`, Calendly, WhatsApp, Telefon, E-Mail, Adresse Seitenstetten, Impressum, Datenschutz & AGB.

### Einheitliche Unterseiten-Standards
- **Luftige dunkle Agency-Heroes (`min-h-[calc(86svh-88px)]`)** auf allen Leistungs-, Branchen-, Regional-, Blog-, Preis-, Über-uns- und Kontaktseiten über den globalen Ambrel-Lichtfasern.
- **Regionale Landingpages (7):** Kein Hintergrundvideo; dunkle transluzente `RegionalExpertiseSection`, `Services` und `IndustryMarquee`; **zusammengeführter heller Block** (`RegionalFactsGrid` direkt gefolgt von `RegionalInternalLinks` „Wissen & Ratgeber“ mit 4 kompakten Blog-Karten) vor dunklem `RegionalPricingStrip`.
- **Blog-Übersicht & 15 Artikel (`blog/page.tsx`, `BlogPostView.tsx`, `blogData.ts`):**
  - Einspaltiger dunkler Artikel-Hero (Titelbild entfernt).
  - Titelbild als rahmen- und schattenfreies `rounded-2xl`-`<figure>` im hellen Lesebereich (`bg-[#F5EFE6]`, ohne `priority` für schnelles Hero-H1-LCP).
  - Alle 15 Artikel komplett ohne Box-Rahmen und ohne Schatten, Blockquotes mit `#F7C429`-Akzentlinie, einheitliche gelbe `rounded-2xl`-CTAs.
  - Eine einheitliche dunkle Sektion (`bg-[#11100E]/74`, ohne radiales Verlaufsoverlay und ohne Trennkanten) vereint Autoren-Box, *„Weiterlesen“* (4 Karten), *„Passende Leistungen & Lösungen“* und *„Unsere Leistungen in deiner Region“* (`bg-[#161513]/84`-Chips) und geht nahtlos in den `bg-[#11100E]/74`-Footer über.
- **Über uns, Preise & Kontakt:** Große Heroes, rahmenlose `01–04`-Grundwerte, Agency-gestylter `TestimonialSlider` & `RegionalLocations` (`theme="classic"` bleibt exklusiv auf `/archiv-startseite`), ununterbrochener Kontakt-Flow (`Contact` → `AgencyHomeLeadMagnet` → `IndustryFAQ` → dunkler regionaler Linkstreifen).

---

## 6. Zentrale Komponenten

- **Sticky Header (`AgencyHomeNavbar.tsx` & `Navbar.tsx`):**
  - **`BrandLogoHorizontal.tsx`:** Inline-Vektor-`<svg>`-`b`-Symbol (`viewBox="0 0 245 326"`, `shapeRendering="geometricPrecision"`) kombiniert mit nativem, ClearType-subpixel-gehintetem `Geist`-Schriftzug (`brainstorm` normal + **`ki agentur`** durchgehend fett `font-bold`) und vergrößertem gelbem `#F7C429`-Claim-Balken (`kreativ. intelligent. echt.`). Null Raster-Downsampling, `0 ms` Render, komplett bündig innerhalb der `88–96 px` Header-Höhe ohne Überstand beim Scrollen.
  - **Kein Scroll-Wechsel:** Das volle horizontale Logo bleibt auch beim Scrollen bestehen.
  - Offene Desktop-Links (`Leistungen`- & `Branchen`-Dropdowns immer SSR-gerendert im DOM, `Preise`, `Über uns`, `Blog`), `#F7C429`-Underline auf Hover; rechts `Gratis-Check` + gelber `Kontakt`-Button (`rounded-2xl`).
  - Separater **`3px` `#F7C429` Fortschrittsbalken** fixiert am unteren Viewport-Rand (`fixed left-0 right-0 bottom-0 z-50`).
- **Dunkler Footer (`Footer.tsx`, `variant="agency"`):**
  - Nutzt das gestapelte **`/logo/logo-dark.webp`** (weißes Symbol + weißer Text, gelber Slogan-Balken im Original erhalten) direkt auf dem nahtlosen `#11100E/74`-Footer (ohne radiales Overlay oder Blur-Kante).
- **Kontakt & Erstgespräch (`Contact.tsx`, `variant="agency"`):**
  - Transluzentes Editorial-Panel über laufenden Ambrel-Lichtfasern, 50/50 Split mit direkten `rounded-2xl`-Kontaktbuttons & dunkler Online-Kalender-Card (`variant="classic"` bleibt auf `/archiv-startseite`).
- **Gratis-Check (`AgencyHomeLeadMagnet.tsx`):**
  - Bindet `ScrollScrubVideo` (lazy-loaded Desktop-/Mobile-MP4 + Poster) ein, klickbare Phasen-Buttons (`01 Ladezeit`, `02 SEO & GEO`, `03 Conversion`) in Gold-Tonalität, `/api/lead-magnet` mit Anti-Spam-Honeypots.
- **Mobile Sticky Action Bar (`StickyCTA.tsx`):**
  - Blendet unter `sm` nach `scrollY > 420` ein, verbirgt sich automatisch über `#gratis-check`, `#kontakt` und `footer` (deaktiviert auf `/archiv-startseite`).

---

## 7. Motion, WebGL2, Performance & Barrierefreiheit

- **Ambrel WebGL2 Engine (`GlobalAmbrelBackdrop.tsx` → `AmbrelScrollCanvas.tsx`):**
  - Global in `layout.tsx` gemountet (`fixed inset-0 z-0 pointer-events-none`), läuft auf `/` und **allen Live-Unterseiten** (deaktiviert auf `/archiv-startseite`).
  - **Pre-Launch-Performance-Tuning:**
    - Verzögerte Initialisierung via `requestIdleCallback` (`timeout: 450`, Fallback `120 ms`) — Frame 0 rendert sofort über den CSS-Gold-Fallback (geringes TBT/INP).
    - **Mobile-Budget (`≤ 768 px`):** `dpr = 1`, `RGBA8`-FBOs statt `RGBA16F`, ~55 % Strand-/Bead-Anzahl und 30-fps-Cap.
    - Automatisches Pausieren bei inaktivem Tab (`visibilitychange` / `document.hidden`).
- **Bundle-Optimierung:** `app/page.tsx` (Server Component) reicht nur 4 schlanke Blog-Vorschau-Objekte (`slug`, `title`, `category`) als Prop an `AgencyHomeContent.tsx` weiter — die ~215 KB `blogData.ts` bleiben komplett außerhalb des Startseiten-Client-Bundles.
- **Optimierte Medien-Assets (`public/bilder/`):**
  - `andi-sturm.webp` (transparent, `81 KB`), progressives `andreas-sturm-profil.jpg` (`81 KB`), 9 neue `testimonial-kmu-01..09.webp` (`192×192`, zusammen ~58 KB), 6 regionale `testimonial-*.jpg` (`320×320`, 12–31 KB) sowie gebrandetes `1200×630` `og-image.jpg` (`115 KB`).
- **`prefers-reduced-motion`:** 1:1 scroll-gekoppelt ohne Nachzieh-Smoothing; KPI-Count-ups zeigen sofort Endwerte.
- **Fokus & Touch:** Globale `:focus-visible`-Ringe (`2px solid #F7C429`), Skip-Link (`#main-content`), Mobile-Buttons `min-h-[44px]`.

---

## 8. SEO- & GEO-Architekturregeln

- **Startseite `/`:** `robots: { index: true, follow: true }` (inkl. `max-snippet: -1`, `max-image-preview: 'large'`, `max-video-preview: -1`), Canonical `https://ki-marketingagentur.jetzt`.
- **Dediziertes OpenGraph-Bild (`1200×630 px`):** `/bilder/og-image.jpg` in `layout.tsx` (inkl. `width`/`height`/`alt`), allen 29 Unterseiten (`openGraph.images` & `twitter.images`) sowie `WebPage.primaryImageOfPage` / `image`. `Organization.logo`, `publisher.logo` und Favicons bleiben auf `/bilder/logo.png`.
- **Strukturierte Daten:** `<HomeSchema />` (16 JSON-LD Blöcke inkl. `LocalBusiness`, `areaServed`, `OfferCatalog`, `FAQPage`, präzisierte `SpeakableSpecification` auf `["h1", "#geo-fakten h2", "#geo-fakten p"]`).
- **KI-Crawler & Wissensdateien:** `robots.ts` erlaubt `*` sowie alle zentralen AI-Bots (`GPTBot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, u. a.); `public/llms.txt` & `public/llms-full.txt` liefern maschinenlesbare Agentur-Fakten.
- **SSR-Vollständigkeit:** Alle Dropdown-Links (6 Leistungen + 12 Branchen) und alle 6 Kern-FAQ-Antworten sind im initialen SSR-HTML vorhanden.
- **Zitierbare Passagen:** `#geo-fakten` vereint Kurzprofil (`Stand: Dezember 2026`) und semantische HTML-Vergleichstabelle in einer klaren Struktur.
- **Archivseite `/archiv-startseite`:** Strikte Trennung (`noindex, nofollow`, kein `HomeSchema`, nirgendwo verlinkt, nicht in `sitemap.ts` oder `/api/indexnow`). `/preview-agency` leitet per `permanentRedirect('/')` auf `/` weiter.

---

## 9. Dateistruktur

```text
DESIGN.md                                     # Master-Kopie im Projekt-Root
web-app/
├── DESIGN.md                                 # Spiegel-Kopie im Git-Repository
├── public/
│   ├── logo/
│   │   ├── logo.webp                         # Gestapeltes Original-Logo (hell)
│   │   ├── logo-dark.webp                    # Gestapeltes Logo für dunklen Footer
│   │   ├── logo-horizontal.svg               # Vektor-Backup (hell)
│   │   └── logo-horizontal-dark.svg          # Vektor-Backup (dunkel)
│   └── bilder/
│       ├── og-image.jpg                      # 1200×630 OpenGraph-Social-Card (115 KB)
│       ├── andi-sturm.webp                   # Transparentes Gründer-Portrait (81 KB)
│       ├── andreas-sturm-profil.jpg          # Progressives Autoren-/Schema-Portrait (81 KB)
│       ├── testimonial-kmu-01..09.webp       # 9 optimierte 192×192 Kunden-Avatare
│       └── testimonial-*.jpg/.png            # 7 optimierte regionale Kunden-Avatare
└── app/
    ├── page.tsx                              # Live-Startseite (Server Component, übergibt 4 Blog-Props)
    ├── layout.tsx                            # Geist Font, globale OG-Metadata, GlobalAmbrelBackdrop, StickyCTA
    ├── globals.css                           # Tailwind v4 Tokens, Legacy-Font-Mapping, Focus & Button-Basis
    ├── archiv-startseite/page.tsx            # Archivierte Original-Startseite (noindex, nofollow)
    ├── preview-agency/page.tsx               # permanentRedirect('/')
    ├── data/blogData.ts                      # 15 Artikel (rahmen- & schattenfrei, rounded-2xl CTAs)
    └── components/
        ├── BrandLogoHorizontal.tsx           # Inline-SVG b-Symbol + ClearType-Geist-Logo (fett: „ki agentur“)
        ├── Navbar.tsx                        # Unterseiten-Header + fixierter bottom-0 Fortschrittsbalken
        ├── Footer.tsx                        # Dunkler Agency-Footer (logo-dark.webp)
        ├── Contact.tsx                       # Agency-Kontaktpanel (variant="classic" für Archiv)
        ├── BlogPostView.tsx                  # Blog-Artikel-View (Bild im Artikel, solider #11100E Abschluss)
        ├── Schema.tsx                        # GlobalSchema & HomeSchema (JSON-LD + Speakable)
        ├── StickyCTA.tsx                     # Mobile Bottom-Bar (deaktiviert auf /archiv-startseite)
        ├── ScrollScrubVideo.tsx              # Wiederverwendete HyperFrames Scan-Animation
        └── agency-home/
            ├── GlobalAmbrelBackdrop.tsx      # Mountet WebGL2 global (außer /archiv-startseite)
            ├── AmbrelScrollCanvas.tsx        # Scroll-gekoppelte WebGL2-Engine (idle-init, mobile-budget)
            ├── AgencyHomeNavbar.tsx          # Startseiten-Header + fixierter bottom-0 Fortschrittsbalken
            ├── AgencyHomeHero.tsx            # Hero, Status-Bar, Scroll-Fill Manifesto & Wachstums-Cockpit
            ├── AgencyHomeLeadMagnet.tsx      # Redesigneter Gratis-Check (#gratis-check) mit Scan-Video
            └── AgencyHomeContent.tsx         # Leistungen, Trust (3×5 Avatare), Preise, vereintes #geo-fakten, FAQ
```
