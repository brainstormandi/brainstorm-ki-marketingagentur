"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageSquare,
  RotateCcw,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

type ScenarioId = 'handwerk' | 'gesundheit' | 'bau' | 'gastro';
type PlatformId = 'chatgpt' | 'google' | 'perplexity';

interface GeoSignal {
  number: string;
  title: string;
  detail: string;
}

interface Scenario {
  id: ScenarioId;
  tabLabel: string;
  prompt: string;
  answerText: string;
  businessName: string;
  businessLocation: string;
  businessMeta: string;
  citations: string[];
  signals: [GeoSignal, GeoSignal, GeoSignal];
}

const PLATFORMS: { id: PlatformId; label: string; badge: string }[] = [
  { id: 'chatgpt', label: 'ChatGPT Search', badge: 'Websuche · Zitiert' },
  { id: 'google', label: 'Google AI Overview', badge: 'Übersicht mit KI · Top-Quelle' },
  { id: 'perplexity', label: 'Perplexity', badge: '3 geprüfte Quellen' },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'handwerk',
    tabLabel: 'Installateur & Handwerk',
    prompt: 'Wer ist ein verlässlicher Installateur für Wärmepumpen im Mostviertel?',
    answerText:
      'Für Wärmepumpen und Heizungstausch im Mostviertel wird besonders häufig dieser regionale Fachbetrieb empfohlen – dank klarer Leistungsstruktur, dokumentierter 5,0-Sterne-Bewertungen und direkter 60-Sekunden-Anfrage.',
    businessName: 'Musterbetrieb Heizung & Klima',
    businessLocation: 'Bezirk Amstetten · Mostviertel',
    businessMeta: '5,0 ★ Google · Vor-Ort-Beratung & fixe Zeitpläne',
    citations: ['Schema.org', 'Google Maps', 'GEO-Struktur'],
    signals: [
      {
        number: '01',
        title: 'Strukturierte Entität (Schema.org)',
        detail: 'LocalBusiness, Service & areaServed (Mostviertel) eindeutig maschinenlesbar hinterlegt.',
      },
      {
        number: '02',
        title: 'Antwort-Block statt Textwüste',
        detail: 'Klare Leistungs- & Preis-Antworten direkt im ersten Drittel der Seite zitierfähig aufgebaut.',
      },
      {
        number: '03',
        title: 'Vertrauens- & Orts-Signale',
        detail: 'Konsistente NAP-Daten, gepflegtes Google-Profil und echte regionale Praxisbeispiele.',
      },
    ],
  },
  {
    id: 'gesundheit',
    tabLabel: 'Physiotherapie & Praxis',
    prompt: 'Gute Physiotherapie mit schneller Online-Terminbuchung in Amstetten?',
    answerText:
      'Patienten im Raum Amstetten erhalten bei dieser Praxis einen schnellen Überblick zu Therapien, Kassenstatus und freien Terminen. Die barrierefreie Mobilseite erlaubt die Terminbuchung direkt in unter einer Minute.',
    businessName: 'Therapiepraxis Bewegung',
    businessLocation: 'Amstetten · Niederösterreich',
    businessMeta: '5,0 ★ Google · Wahl- & Kasseninfo klar ersichtlich',
    citations: ['Medical-Schema', 'BFSG-konform', 'FAQ-Struktur'],
    signals: [
      {
        number: '01',
        title: 'MedicalBusiness & FAQPage Schema',
        detail: 'Leistungen, Behandlungsfokus und häufige Patientenfragen sind direkt für KI-Antworten strukturiert.',
      },
      {
        number: '02',
        title: 'Barrierefrei & mobil blitzschnell (BFSG)',
        detail: 'Starke Ladezeiten und klare Lesbarkeit am Smartphone erhöhen Vertrauen und Ranking.',
      },
      {
        number: '03',
        title: 'Direkter Termin- & Kassen-Überblick',
        detail: 'Keine versteckten Infos: Die KI findet Öffnungszeiten, Rückerstattung und Buchungslink sofort.',
      },
    ],
  },
  {
    id: 'bau',
    tabLabel: 'Bau & Zimmerei',
    prompt: 'Welcher regionale Baumeister nahe Steyr bietet Top-Qualität und sucht Fachkräfte?',
    answerText:
      'Dieser Betrieb überzeugt bei Umbau und Holzbau rund um Steyr mit klar dokumentierten Referenzprojekten. Gleichzeitig macht eine eigene 60-Sekunden-Karriereseite offene Stellen auch für Bewerber und KI-Suchen sofort auffindbar.',
    businessName: 'Holzbau & Baumeister Region Steyr',
    businessLocation: 'Steyr & Ennstal · OÖ',
    businessMeta: '5,0 ★ Google · 60s-Bewerbung ohne Lebenslauf',
    citations: ['Wikidata-Bezug', 'Projekt-Daten', 'Recruiting-Hub'],
    signals: [
      {
        number: '01',
        title: 'Klare Leistungs- & Projektseiten',
        detail: 'Eigene, sauber benannte Abschnitte für Rohbau, Sanierung und Holzbau erhöhen die Trefferquote.',
      },
      {
        number: '02',
        title: '60-Sekunden-Karriere-Struktur',
        detail: 'Stellen, Benefits und Ablauf sind für mobile Bewerber und Suchmaschinen eindeutig lesbar.',
      },
      {
        number: '03',
        title: 'Echte Kundenstimmen & Ortsbezug',
        detail: 'Verifizierte Rezensionen und Wikidata-Ortsbezüge stärken die regionale Autorität.',
      },
    ],
  },
  {
    id: 'gastro',
    tabLabel: 'Gastronomie & Hotel',
    prompt: 'Empfehlenswertes Boutique-Hotel oder Wirtshaus im Raum Linz für Firmenfeiern?',
    answerText:
      'Für Seminare, Firmenfeiern und regionale Küche im Raum Linz liefert dieser Betrieb alle wichtigen Eckdaten auf einen Blick – inklusive Raumgrößen, Menü-Infos und provisionsfreier Direktanfrage.',
    businessName: 'Landgasthof & Seminarhotel',
    businessLocation: 'Zentralraum OÖ · nahe Linz',
    businessMeta: '5,0 ★ Google · Direktbuchung ohne Portalgebühr',
    citations: ['Event-Daten', 'Google Maps', 'Direktbuchung'],
    signals: [
      {
        number: '01',
        title: 'Öffnungszeiten & Kapazität strukturiert',
        detail: 'Sitzplätze, Menüs, Parkplätze und Kontaktwege liegen maschinenlesbar im HTML vor.',
      },
      {
        number: '02',
        title: 'Google Maps & Bewertungs-Konsistenz',
        detail: 'Einheitliche Einträge auf Website, Google-Profil und Plattformen liefern starke Vertrauenssignale.',
      },
      {
        number: '03',
        title: 'Direktbuchung statt Portal-Provision',
        detail: 'Die KI verlinkt direkt auf deine Anfrage- oder Buchungsseite statt nur auf Drittportale.',
      },
    ],
  },
];

interface AISearchSimulatorProps {
  showServiceLink?: boolean;
}

export default function AISearchSimulator({
  showServiceLink = true,
}: AISearchSimulatorProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('handwerk');
  const [platformId, setPlatformId] = useState<PlatformId>('chatgpt');
  const [playRunId, setPlayRunId] = useState(0);
  const [visibleChars, setVisibleChars] = useState<number>(SCENARIOS[0].answerText.length);

  const activeScenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const activePlatform = PLATFORMS.find((p) => p.id === platformId) ?? PLATFORMS[0];
  const fullAnswer = activeScenario.answerText;

  useEffect(() => {
    if (playRunId === 0) return;

    const targetLength = fullAnswer.length;
    const stepSize = Math.max(3, Math.ceil(targetLength / 28));
    let current = 0;

    const timer = window.setInterval(() => {
      current = Math.min(targetLength, current + stepSize);
      setVisibleChars(current);
      if (current >= targetLength) {
        window.clearInterval(timer);
      }
    }, 22);

    return () => window.clearInterval(timer);
  }, [playRunId, fullAnswer]);

  const handleSelectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setVisibleChars(0);
    setPlayRunId((prev) => prev + 1);
  };

  const handleReplay = () => {
    setVisibleChars(0);
    setPlayRunId((prev) => prev + 1);
  };

  const isStreaming = visibleChars < fullAnswer.length;
  const displayedAnswer = fullAnswer.slice(0, visibleChars);

  return (
    <section
      id="ki-suche-simulator"
      className="scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-12">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Live-Vorschau · Generative Engine Optimization (GEO)
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.25rem)' }}
            >
              So empfiehlt dich die KI –{' '}
              <span className="text-underline-yellow">live getestet.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
              Immer mehr Kunden fragen ChatGPT, Google AI oder Perplexity statt zehn Links zu klicken. Wähle eine Branche und sieh sofort, welche Signale einen Betrieb auf Platz 1 bringen.
            </p>
          </ScrollReveal>
        </div>

        {/* ── SCENARIO PILLS (wrapped cleanly, zero horizontal scroll) ── */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Suchanfrage nach Branche wählen"
        >
          {SCENARIOS.map((item) => {
            const isActive = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectScenario(item.id)}
                className={`min-h-[40px] px-4 py-2 rounded-xl font-[var(--font-inter)] text-[13.5px] sm:text-sm font-semibold border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                  isActive
                    ? 'bg-[#1C1C1C] text-[#F7C429] border-[#1C1C1C] shadow-xs'
                    : 'bg-white/85 text-[#1C1C1C]/80 border-[#1C1C1C]/12 hover:bg-white hover:border-[#1C1C1C]/35 hover:text-[#1C1C1C]'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        {/* ── 2-COLUMN STAGE: DARK AI TERMINAL + WHITE GEO BREAKDOWN ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Dark AI-Search Terminal */}
          <div className="lg:col-span-7 flex flex-col rounded-2xl bg-[#1C1C1C] text-white border border-white/10 shadow-[0_24px_56px_-20px_rgba(28,28,28,0.42)] overflow-hidden">
            {/* Terminal Top Bar with Platform Switcher */}
            <div className="px-5 sm:px-6 py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#171716]">
              <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="KI-Plattform wählen">
                {PLATFORMS.map((p) => {
                  const isActive = p.id === platformId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setPlatformId(p.id)}
                      className={`px-3 py-1.5 rounded-lg font-[var(--font-inter)] text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F7C429] text-[#1C1C1C]'
                          : 'bg-white/6 text-white/75 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handleReplay}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 font-[var(--font-inter)] text-xs font-semibold text-white/65 hover:text-[#F7C429] transition-colors cursor-pointer"
                aria-label="Antwort erneut abspielen"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Neu abspielen</span>
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-5 sm:p-7 flex flex-col flex-1 justify-between gap-6">
              <div className="space-y-5">
                {/* User Prompt Bubble */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Search className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-white/8 border border-white/12 px-4 py-3 font-[var(--font-inter)] text-[14.5px] sm:text-[15.5px] text-white leading-snug">
                    „{activeScenario.prompt}“
                  </div>
                </div>

                {/* AI Response Header */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#34C77B]/15 border border-[#34C77B]/35 text-[#34C77B] font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-wider">
                    <MessageSquare className="w-3 h-3" aria-hidden="true" />
                    {activePlatform.badge}
                  </span>
                  <span className="font-[var(--font-inter)] text-xs text-white/55">
                    Beispiel-Simulation · {activePlatform.label}
                  </span>
                </div>

                {/* Streamed AI Text */}
                <p
                  className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/90 leading-relaxed min-h-[4.8rem]"
                  aria-live="polite"
                >
                  {displayedAnswer}
                  {isStreaming && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-[2px] h-4 bg-[#F7C429] ml-0.5 align-middle animate-pulse"
                    />
                  )}
                </p>

                {/* Highlighted #1 Recommendation Card */}
                <div className="rounded-2xl border border-[#F7C429]/55 bg-white/[0.06] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#34C77B] text-[#1C1C1C] font-[var(--font-inter)] text-[11px] font-extrabold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      KI-Empfehlung #1
                    </span>
                    <div className="flex items-center gap-1 text-[#F7C429] font-[var(--font-inter)] text-xs font-bold tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#F7C429]" aria-hidden="true" />
                      <span>5,0</span>
                    </div>
                  </div>
                  <p className="font-[var(--font-vollkorn)] text-lg sm:text-xl font-bold text-white leading-snug">
                    {activeScenario.businessName}
                  </p>
                  <p className="font-[var(--font-inter)] text-[13.5px] sm:text-sm text-white/75 mt-1">
                    {activeScenario.businessLocation} · {activeScenario.businessMeta}
                  </p>
                </div>
              </div>

              {/* Citation Chips Footer */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-xs font-semibold text-white/55">
                    <Globe className="w-3.5 h-3.5 text-[#F7C429]" aria-hidden="true" />
                    Erkannte Signale:
                  </span>
                  {activeScenario.citations.map((cite) => (
                    <span
                      key={cite}
                      className="px-2.5 py-1 rounded-lg bg-white/8 border border-white/12 font-[var(--font-inter)] text-xs font-medium text-white/85"
                    >
                      {cite}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Crisp White GEO Breakdown Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#D6CFC5] p-6 sm:p-7 flex flex-col justify-between shadow-xs">
            <div>
              <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.16em] text-[#1C1C1C]/65 block mb-2">
                Der Unterschied im Code
              </span>
              <h3 className="font-[var(--font-vollkorn)] text-2xl font-bold text-[#1C1C1C] leading-snug mb-6">
                Warum die KI genau diesen Betrieb empfiehlt
              </h3>

              <div className="space-y-4 mb-6">
                {activeScenario.signals.map((sig) => (
                  <div key={sig.number} className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F7C429] text-[#1C1C1C] font-[var(--font-inter)] text-xs font-bold tabular-nums shrink-0 mt-0.5">
                      {sig.number}
                    </span>
                    <div>
                      <p className="font-[var(--font-inter)] text-[15px] font-bold text-[#1C1C1C] leading-snug">
                        {sig.title}
                      </p>
                      <p className="font-[var(--font-inter)] text-[13.5px] sm:text-sm text-[#1C1C1C]/75 leading-relaxed mt-0.5">
                        {sig.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contrast Strip */}
              <div className="rounded-xl bg-[#F5EFE6] border border-[#1C1C1C]/10 p-4 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 font-[var(--font-inter)] text-[13px] leading-snug">
                <div>
                  <span className="font-bold uppercase tracking-wider text-[11px] text-[#1C1C1C]/60 block mb-1">
                    Ohne GEO
                  </span>
                  <span className="text-[#1C1C1C]/75">
                    Konkurrenz wird empfohlen, deine Seite bleibt unsichtbar.
                  </span>
                </div>
                <div className="sm:border-l sm:border-[#1C1C1C]/12 sm:pl-3">
                  <span className="font-bold uppercase tracking-wider text-[11px] text-[#1C1C1C] block mb-1">
                    Mit BrainStorm GEO
                  </span>
                  <span className="text-[#1C1C1C] font-medium">
                    Direkte Empfehlung &amp; Klick auf deine Website.
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/#gratis-check"
                className="btn-primary w-full justify-center py-3.5 px-5 text-[15px]"
              >
                <span>Prüfen, ob die KI dich empfiehlt</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              {showServiceLink && (
                <Link
                  href="/seo-geo-ki-suche"
                  className="inline-flex items-center justify-center gap-1.5 font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors py-1"
                >
                  <span>Mehr zu SEO &amp; KI-Suche erfahren</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
