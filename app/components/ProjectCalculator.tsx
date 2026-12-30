"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Check,
  Clock,
  MessageCircle,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import {
  ADDON_MAINTENANCE,
  ADDON_SEO_GEO,
  ADDON_SHOP,
  ADDON_TURBO_CHECK,
  ADDON_VIDEO,
  PACKAGES,
} from '../data/pricingData';
import ScrollReveal from './ScrollReveal';

type BaseId = 'turbo' | 'sprint' | 'kombi' | 'wachstum' | 'onlineshop' | 'optimierung';
type VideoId = 'none' | 'reel' | 'reel3' | 'produkt' | 'image';

interface BaseOption {
  id: BaseId;
  title: string;
  price: number;
  goLive: string;
  shortNote: string;
  badge?: string;
}

interface VideoOption {
  id: VideoId;
  label: string;
  price: number;
  fullLabel: string;
}

const sprintPkg = PACKAGES.find((p) => p.id === 'sprint');
const kombiPkg = PACKAGES.find((p) => p.id === 'kombi');
const wachstumPkg = PACKAGES.find((p) => p.id === 'wachstum');

const socialVideoTier = ADDON_VIDEO.tiers.find((t) => t.id === 'social');
const produktVideoTier = ADDON_VIDEO.tiers.find((t) => t.id === 'produkt');
const imageVideoTier = ADDON_VIDEO.tiers.find((t) => t.id === 'image');

const BASE_OPTIONS: BaseOption[] = [
  {
    id: 'turbo',
    title: ADDON_TURBO_CHECK.title,
    price: ADDON_TURBO_CHECK.priceNumeric,
    goLive: 'ca. 2–3 Tage',
    shortNote: 'Einstieg – 100 % auf Website anrechenbar',
    badge: 'Einstieg',
  },
  {
    id: 'sprint',
    title: sprintPkg?.title ?? 'Sprint-Webseite',
    price: sprintPkg?.priceNumeric ?? 1790,
    goLive: 'ca. 5–7 Tage',
    shortNote: 'One-Pager oder bis zu 5 Seiten',
  },
  {
    id: 'kombi',
    title: kombiPkg?.title ?? 'Kombi-System',
    price: kombiPkg?.priceNumeric ?? 2890,
    goLive: '5–7 Tage + 3 Mon. Social',
    shortNote: 'Sprint-Webseite + 3 Mon. Social Media',
    badge: 'Beliebt',
  },
  {
    id: 'wachstum',
    title: wachstumPkg?.title ?? 'Wachstumssystem',
    price: wachstumPkg?.priceNumeric ?? 4490,
    goLive: 'ca. 10–14 Tage',
    shortNote: '8–10+ Seiten, Recruiting & Workflows',
  },
  {
    id: 'onlineshop',
    title: ADDON_SHOP.title,
    price: ADDON_SHOP.priceNumeric,
    goLive: 'ca. 10–14 Tage',
    shortNote: 'Bis 20 Produkte, Zahlung & Versand',
  },
  {
    id: 'optimierung',
    title: 'Bestehende Website stärken',
    price: 0,
    goLive: 'ca. 3–5 Tage',
    shortNote: 'Nur SEO/GEO, Video oder Wartung',
  },
];

const VIDEO_OPTIONS: VideoOption[] = [
  { id: 'none', label: 'Kein Video', price: 0, fullLabel: '' },
  {
    id: 'reel',
    label: 'Social-Reel',
    price: socialVideoTier?.priceNumeric ?? 290,
    fullLabel: 'Social-Media-Video / Reel (10–15 Sek.)',
  },
  {
    id: 'reel3',
    label: '3er-Reel-Paket',
    price: socialVideoTier?.bundlePriceNumeric ?? 750,
    fullLabel: 'Social-Media-Reel 3er-Paket (je 10–15 Sek.)',
  },
  {
    id: 'produkt',
    label: 'Produktvideo',
    price: produktVideoTier?.priceNumeric ?? 690,
    fullLabel: 'Produkt- & Erklärvideo (30–45 Sek.)',
  },
  {
    id: 'image',
    label: 'Imagevideo',
    price: imageVideoTier?.priceNumeric ?? 990,
    fullLabel: 'Image- & Storytelling-Video (45–60 Sek.)',
  },
];

const SEO_FUNDAMENT_PRICE = ADDON_SEO_GEO.fundament.priceNumeric;
const SEO_MONTHLY_PRICE = ADDON_SEO_GEO.betreuung.priceNumeric;
const MAINTENANCE_PRICE = ADDON_MAINTENANCE.priceNumeric;

const eurFormatter = new Intl.NumberFormat('de-AT');
const formatEur = (amount: number): string => `${eurFormatter.format(amount)} €`;

interface ProjectCalculatorProps {
  id?: string;
  compactHeader?: boolean;
}

export default function ProjectCalculator({
  id = 'kalkulator',
  compactHeader = false,
}: ProjectCalculatorProps) {
  const [baseId, setBaseId] = useState<BaseId>('sprint');
  const [seoFundament, setSeoFundament] = useState(false);
  const [wartung, setWartung] = useState(false);
  const [seoBetreuung, setSeoBetreuung] = useState(false);
  const [videoId, setVideoId] = useState<VideoId>('none');
  const [avgOrderValue, setAvgOrderValue] = useState(2500);

  const selectedBase = BASE_OPTIONS.find((opt) => opt.id === baseId) ?? BASE_OPTIONS[0];
  const selectedVideo = VIDEO_OPTIONS.find((opt) => opt.id === videoId) ?? VIDEO_OPTIONS[0];

  const oneTimeTotal =
    selectedBase.price + (seoFundament ? SEO_FUNDAMENT_PRICE : 0) + selectedVideo.price;
  const monthlyTotal =
    (wartung ? MAINTENANCE_PRICE : 0) + (seoBetreuung ? SEO_MONTHLY_PRICE : 0);

  const lineItems: { label: string; value: string }[] = [];
  if (selectedBase.price > 0) {
    lineItems.push({ label: selectedBase.title, value: formatEur(selectedBase.price) });
  }
  if (seoFundament) {
    lineItems.push({
      label: 'SEO- & KI-Suche (GEO) Fundament',
      value: `+ ${formatEur(SEO_FUNDAMENT_PRICE)}`,
    });
  }
  if (selectedVideo.price > 0) {
    lineItems.push({
      label: selectedVideo.fullLabel,
      value: `+ ${formatEur(selectedVideo.price)}`,
    });
  }
  if (wartung) {
    lineItems.push({
      label: ADDON_MAINTENANCE.title,
      value: `+ ${formatEur(MAINTENANCE_PRICE)} / Mon.`,
    });
  }
  if (seoBetreuung) {
    lineItems.push({
      label: 'Laufende SEO-/GEO-Betreuung',
      value: `+ ${formatEur(SEO_MONTHLY_PRICE)} / Mon.`,
    });
  }

  const breakEvenOrders =
    oneTimeTotal > 0 ? Math.max(1, Math.ceil(oneTimeTotal / avgOrderValue)) : 0;
  const yearlyBreakEvenOrders =
    oneTimeTotal === 0 && monthlyTotal > 0
      ? Math.max(1, Math.ceil((monthlyTotal * 12) / avgOrderValue))
      : 0;

  const hasSelection = oneTimeTotal > 0 || monthlyTotal > 0;

  const summaryParts: string[] = [];
  if (selectedBase.price > 0) {
    summaryParts.push(selectedBase.title);
  } else {
    summaryParts.push('Bestehende Website');
  }
  if (seoFundament) summaryParts.push('SEO/GEO-Fundament');
  if (selectedVideo.price > 0) summaryParts.push(selectedVideo.label);
  if (wartung) summaryParts.push('Wartung');
  if (seoBetreuung) summaryParts.push('SEO/GEO-Betreuung');

  const priceSummaryText = [
    oneTimeTotal > 0 ? `${formatEur(oneTimeTotal)} einmalig` : null,
    monthlyTotal > 0 ? `${formatEur(monthlyTotal)} / Mon.` : null,
  ]
    .filter(Boolean)
    .join(' + ');

  const summaryText = hasSelection
    ? `${summaryParts.join(' + ')} (${priceSummaryText} netto)`
    : selectedBase.title;

  const paketQueryKey =
    selectedBase.id !== 'optimierung'
      ? selectedBase.id
      : seoFundament || seoBetreuung
      ? 'seo-geo'
      : selectedVideo.price > 0
      ? 'video'
      : 'wartung';

  const kontaktHref = `/kontakt?paket=${paketQueryKey}&kalkulation=${encodeURIComponent(
    summaryText
  )}#kontakt`;

  const whatsappPhone = CONTACT_INFO.phone.replace(/\D/g, '');
  const whatsappText = hasSelection
    ? `Hallo Andi! Ich habe mir im Projekt-Kalkulator folgendes zusammengestellt:\n${lineItems
        .map((item) => `• ${item.label}: ${item.value}`)
        .join('\n')}\n\nSumme: ${priceSummaryText} (netto zzgl. 20 % USt.)\nGeschätzter Start: ${selectedBase.goLive}\n\nWann passt dir ein kurzes Erstgespräch?`
    : 'Hallo Andi! Ich möchte meine bestehende Website gezielt stärken. Wann passt dir ein kurzes Erstgespräch?';
  const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappText)}`;

  const handleReset = () => {
    setBaseId('sprint');
    setSeoFundament(false);
    setWartung(false);
    setSeoBetreuung(false);
    setVideoId('none');
    setAvgOrderValue(2500);
  };

  const addons = [
    {
      id: 'seo-fundament',
      title: 'SEO- & KI-Suche (GEO) Fundament',
      desc: 'Schema.org, Google-Profil & KI-Lesbarkeit für ChatGPT, Perplexity & Gemini',
      priceLabel: `+ ${formatEur(SEO_FUNDAMENT_PRICE)}`,
      priceNote: 'einmalig',
      active: seoFundament,
      onToggle: () => setSeoFundament((prev) => !prev),
    },
    {
      id: 'wartung',
      title: 'Wartung & Hosting',
      desc: 'Hosting, SSL, Backups, Uptime-Monitoring & laufende Updates',
      priceLabel: `+ ${formatEur(MAINTENANCE_PRICE)}`,
      priceNote: '/ Monat',
      active: wartung,
      onToggle: () => setWartung((prev) => !prev),
    },
    {
      id: 'seo-betreuung',
      title: 'Laufende SEO/GEO-Betreuung',
      desc: 'Monatliches Tracking, Content-Signale & aktive Optimierung',
      priceLabel: `+ ${formatEur(SEO_MONTHLY_PRICE)}`,
      priceNote: '/ Monat',
      active: seoBetreuung,
      onToggle: () => setSeoBetreuung((prev) => !prev),
    },
  ];

  return (
    <section
      id={id}
      className="scroll-mt-20 py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 relative"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* ── HEADER ── */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-end ${
            compactHeader ? 'mb-10' : 'mb-12 md:mb-14'
          }`}
        >
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 inline-flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#F7C429]" aria-hidden="true" />
              Interaktiver Projekt-Kalkulator
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.25rem)' }}
            >
              Was kostet dein Projekt?{' '}
              <span className="text-underline-yellow">In 10 Sekunden klar.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5">
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
              Klick dir dein Wunsch-System zusammen, sieh den exakten Fixpreis sofort live – und prüf direkt, ab wie vielen zusätzlichen Aufträgen es sich für deinen Betrieb bezahlt macht.
            </p>
          </ScrollReveal>
        </div>

        {/* ── 2-COLUMN CONFIGURATOR + STICKY SUMMARY ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: 3 Steps */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 01: Basissystem */}
            <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1C1C1C] text-[#F7C429] font-[var(--font-inter)] text-xs font-bold tabular-nums shrink-0">
                  01
                </span>
                <div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-tight">
                    Wähle dein Basissystem
                  </h3>
                  <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                    Ein Klick genügt – jederzeit später erweiterbar.
                  </p>
                </div>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                role="radiogroup"
                aria-label="Basissystem auswählen"
              >
                {BASE_OPTIONS.map((opt) => {
                  const isSelected = baseId === opt.id;
                  const isWide = false;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setBaseId(opt.id)}
                      className={`text-left rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                        isWide ? 'sm:col-span-2' : ''
                      } ${
                        isSelected
                          ? 'bg-[#F7C429]/20 border-[#F7C429] shadow-[0_8px_20px_-14px_rgba(28,28,28,0.22)]'
                          : 'bg-[#F5EFE6]/55 border-transparent hover:border-[#F7C429] hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-[var(--font-vollkorn)] font-bold text-[17px] text-[#1C1C1C] leading-snug">
                              {opt.title}
                            </span>
                            {opt.badge && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#1C1C1C] text-[#F7C429] font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-wider">
                                <Sparkles className="w-3 h-3" aria-hidden="true" />
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          <p className="font-[var(--font-inter)] text-[13.5px] text-[#1C1C1C]/70 leading-snug">
                            {opt.shortNote}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isSelected
                              ? 'bg-[#F7C429] border-[#1C1C1C] text-[#1C1C1C]'
                              : 'border-[#1C1C1C]/25 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-[#1C1C1C]/10 flex items-center justify-between gap-2 font-[var(--font-inter)]">
                        <span className="font-bold text-[15px] text-[#1C1C1C] tabular-nums">
                          {opt.price > 0 ? formatEur(opt.price) : '0 € Basis'}
                        </span>
                        <span className="text-xs font-medium text-[#1C1C1C]/65">
                          {opt.goLive}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Optionale Bausteine & KI-Video */}
            <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#1C1C1C] text-[#F7C429] font-[var(--font-inter)] text-xs font-bold tabular-nums shrink-0">
                  02
                </span>
                <div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-tight">
                    Optionale Bausteine ergänzen
                  </h3>
                  <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                    Nur wählen, was deinen Betrieb wirklich weiterbringt.
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {addons.map((addon) => (
                  <button
                    key={addon.id}
                    type="button"
                    aria-pressed={addon.active}
                    onClick={addon.onToggle}
                    className={`w-full text-left rounded-xl border-2 p-4 transition-all duration-200 cursor-pointer flex items-start sm:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                      addon.active
                        ? 'bg-[#F7C429]/20 border-[#F7C429]'
                        : 'bg-[#F5EFE6]/55 border-transparent hover:border-[#F7C429] hover:bg-[#F5EFE6]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          addon.active
                            ? 'bg-[#1C1C1C] border-[#1C1C1C] text-[#F7C429]'
                            : 'border-[#1C1C1C]/25 bg-white'
                        }`}
                      >
                        {addon.active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                      </span>
                      <div className="min-w-0">
                        <span className="font-[var(--font-vollkorn)] font-bold text-base sm:text-[17px] text-[#1C1C1C] block leading-snug">
                          {addon.title}
                        </span>
                        <span className="font-[var(--font-inter)] text-[13.5px] text-[#1C1C1C]/70 block mt-0.5 leading-snug">
                          {addon.desc}
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0 font-[var(--font-inter)]">
                      <span className="font-bold text-[15px] text-[#1C1C1C] tabular-nums block whitespace-nowrap">
                        {addon.priceLabel}
                      </span>
                      <span className="text-xs text-[#1C1C1C]/65 whitespace-nowrap">
                        {addon.priceNote}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* KI-Video Single-Select Pills */}
              <div className="pt-5 border-t border-[#1C1C1C]/10">
                <div className="flex items-center gap-2 mb-3">
                  <Video className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                  <span className="font-[var(--font-inter)] text-sm font-bold text-[#1C1C1C]">
                    KI-Videoproduktion hinzufügen{' '}
                    <span className="font-normal text-[#1C1C1C]/65">(optional, einmalig)</span>
                  </span>
                </div>
                <div
                  className="flex flex-wrap gap-2"
                  role="radiogroup"
                  aria-label="KI-Video auswählen"
                >
                  {VIDEO_OPTIONS.map((vid) => {
                    const isActive = videoId === vid.id;
                    return (
                      <button
                        key={vid.id}
                        type="button"
                        role="radio"
                        aria-checked={isActive}
                        onClick={() => setVideoId(vid.id)}
                        className={`min-h-[40px] px-3.5 py-2 rounded-xl font-[var(--font-inter)] text-[13.5px] font-semibold border transition-all cursor-pointer inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                          isActive
                            ? 'bg-[#1C1C1C] text-[#F7C429] border-[#1C1C1C] shadow-xs'
                            : 'bg-[#F5EFE6]/70 text-[#1C1C1C]/85 border-transparent hover:bg-[#F5EFE6] hover:border-[#F7C429]'
                        }`}
                      >
                        <span>{vid.label}</span>
                        {vid.price > 0 && (
                          <span
                            className={`text-xs font-bold tabular-nums ${
                              isActive ? 'text-white/90' : 'text-[#1C1C1C]/65'
                            }`}
                          >
                            +{formatEur(vid.price)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 03: Live ROI & Amortisations-Check */}
            <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-xs">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F7C429] text-[#1C1C1C] font-[var(--font-inter)] text-xs font-bold tabular-nums shrink-0">
                  03
                </span>
                <div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-tight">
                    ROI- &amp; Amortisations-Check
                  </h3>
                  <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                    Ab wie vielen Aufträgen rechnet sich deine Investition?
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-order-value"
                    className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold text-[#1C1C1C]"
                  >
                    Ø Auftragswert eines Neukunden
                  </label>
                  <span className="font-[var(--font-vollkorn)] text-2xl font-bold text-[#1C1C1C] tabular-nums shrink-0">
                    {formatEur(avgOrderValue)}
                  </span>
                </div>

                <input
                  id="roi-order-value"
                  type="range"
                  min={300}
                  max={15000}
                  step={100}
                  value={avgOrderValue}
                  onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                  className="w-full h-2.5 bg-[#EDE7DB] rounded-lg appearance-none cursor-pointer accent-[#F7C429]"
                />

                <div className="flex justify-between font-[var(--font-inter)] text-xs font-medium text-[#1C1C1C]/60 tabular-nums">
                  <span>300 €</span>
                  <span>7.500 €</span>
                  <span>15.000 €</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Sticky Dark Live Summary Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-[#11100E] text-white p-6 sm:p-8 shadow-[0_24px_56px_-20px_rgba(17,16,14,0.4)]">
              {/* Top Row */}
              <div className="flex items-center justify-between gap-3 mb-5 pb-2">
                <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.16em] text-[#F7C429]">
                  Deine Live-Kalkulation
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-xs font-semibold text-white/70 hover:text-[#F7C429] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Zurücksetzen</span>
                </button>
              </div>

              {/* Price Readout */}
              <div className="mb-5">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="font-[var(--font-vollkorn)] text-4xl sm:text-5xl font-bold text-white leading-none tabular-nums tracking-tight">
                    {formatEur(oneTimeTotal)}
                  </span>
                  <span className="font-[var(--font-inter)] text-xs sm:text-sm font-semibold uppercase tracking-wide text-white/65">
                    einmalig, netto
                  </span>
                </div>
                {monthlyTotal > 0 && (
                  <p className="mt-2 font-[var(--font-inter)] text-[15px] font-semibold text-[#F7C429] tabular-nums">
                    + {formatEur(monthlyTotal)} / Monat (laufend, netto)
                  </p>
                )}
                <p className="mt-1.5 font-[var(--font-inter)] text-xs text-white/55">
                  Alle Preise netto zzgl. 20 % USt. · Keine Knebelverträge
                </p>
              </div>

              {/* Go-Live Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 font-[var(--font-inter)] text-sm font-semibold text-white mb-6">
                <Clock className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                <span>Geschätzter Start:</span>
                <span className="text-[#F7C429]">{selectedBase.goLive}</span>
              </div>

              {/* Selected Items */}
              <div className="mb-6 pb-2">
                <p className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.14em] text-white/55 mb-3">
                  Enthalten in deiner Auswahl
                </p>
                {lineItems.length > 0 ? (
                  <ul className="space-y-2.5">
                    {lineItems.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start justify-between gap-3 font-[var(--font-inter)] text-sm sm:text-[15px]"
                      >
                        <span className="flex items-start gap-2 text-white/90 min-w-0">
                          <Check
                            className="w-4 h-4 text-[#F7C429] shrink-0 mt-0.5"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item.label}</span>
                        </span>
                        <span className="font-bold text-white tabular-nums shrink-0 whitespace-nowrap">
                          {item.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="font-[var(--font-inter)] text-sm text-white/70">
                    Wähle links mindestens ein Basissystem oder einen Baustein aus.
                  </p>
                )}
              </div>

              {/* ROI Result Box */}
              <div className="rounded-xl bg-[#34C77B]/12 border border-[#34C77B]/35 p-4 mb-6">
                <div className="flex items-start gap-2.5">
                  <TrendingUp
                    className="w-5 h-5 text-[#34C77B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="font-[var(--font-inter)] text-sm sm:text-[15px] leading-snug text-white/90">
                    {oneTimeTotal > 0 ? (
                      breakEvenOrders === 1 ? (
                        <>
                          Bereits mit{' '}
                          <strong className="font-bold text-[#F7C429]">
                            1 zusätzlichen Auftrag
                          </strong>{' '}
                          (Ø {formatEur(avgOrderValue)}) hat sich dein System komplett bezahlt.
                        </>
                      ) : (
                        <>
                          Schon mit{' '}
                          <strong className="font-bold text-[#F7C429] tabular-nums">
                            {breakEvenOrders} zusätzlichen Aufträgen
                          </strong>{' '}
                          (oder 1 gewonnenen Fachkraft) hat sich dein System bezahlt.
                        </>
                      )
                    ) : monthlyTotal > 0 ? (
                      <>
                        Bezogen auf 12 Monate schon ab{' '}
                        <strong className="font-bold text-[#F7C429] tabular-nums">
                          {yearlyBreakEvenOrders}{' '}
                          {yearlyBreakEvenOrders === 1 ? 'Auftrag' : 'Aufträgen'}
                        </strong>{' '}
                        pro Jahr refinanziert.
                      </>
                    ) : (
                      <>
                        Wähle links einen Baustein aus, um deinen persönlichen Break-even live zu sehen.
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-white hover:border-white font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                  <span>Kalkulation per WhatsApp senden</span>
                </a>
                <Link
                  href={kontaktHref}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#1B1916] text-white border border-transparent hover:border-[#F7C429] hover:text-[#F7C429] font-[var(--font-inter)] font-bold text-[15px] flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <span>Unverbindliches Erstgespräch anfragen</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-3 text-center font-[var(--font-inter)] text-xs text-white/55">
                Unverbindlicher Richtwert · Finaler Fixpreis nach kurzem Erstgespräch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
