import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ShoppingBag,
  ShieldCheck,
  Search,
  Megaphone,
  Users,
  Zap,
  Video,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import {
  PACKAGES,
  ADDON_SHOP,
  ADDON_MAINTENANCE,
  ADDON_SEO_GEO,
  ADDON_VIDEO,
} from '../data/pricingData';

export type SpotlightVariant =
  | 'seo-geo'
  | 'shop'
  | 'webdesign'
  | 'social-media'
  | 'recruiting'
  | 'automation'
  | 'video';

interface SubpagePricingSpotlightProps {
  variant: SpotlightVariant;
}

export default function SubpagePricingSpotlight({ variant }: SubpagePricingSpotlightProps) {
  if (variant === 'video') {
    return (
      <section className="py-16 md:py-20 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(247,196,41,0.10),transparent_44%)]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <ScrollReveal animation="reveal-right" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-3">
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
                {ADDON_VIDEO.badge} · Transparente Ab-Preise
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-white leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
              >
                {ADDON_VIDEO.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal animation="reveal-left" delay={80} className="lg:col-span-5">
              <p className="font-[var(--font-inter)] text-white/80 text-base sm:text-[17px] leading-relaxed">
                {ADDON_VIDEO.subtitle}
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {ADDON_VIDEO.tiers.map((tier, idx) => (
              <ScrollReveal key={tier.id} animation="reveal-up" delay={idx * 80} className="h-full">
                <div
                  className={`h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between border border-transparent hover:border-[#F7C429]/75 transition-colors ${
                    tier.highlight
                      ? 'bg-[#1B1916]/90'
                      : 'bg-[#161513]/82'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider mb-5 ${
                        tier.highlight
                          ? 'bg-[#F7C429] text-[#11100E]'
                          : 'bg-white/10 text-[#F5EFE6]'
                      }`}
                    >
                      {tier.duration}
                    </span>
                    <h3 className="font-[var(--font-vollkorn)] text-2xl font-bold text-white mb-2">
                      {tier.title}
                    </h3>
                    <div className="flex flex-wrap items-baseline gap-2 mb-3 pb-2">
                      <span
                        className={`font-[var(--font-vollkorn)] text-4xl font-bold tabular-nums leading-none ${
                          tier.highlight ? 'text-[#F7C429]' : 'text-white'
                        }`}
                      >
                        {tier.price}
                      </span>
                      <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-white/75">
                        {tier.priceNote}
                      </span>
                    </div>
                    {tier.bundleNote && (
                      <p className="inline-block px-3 py-1.5 rounded-lg bg-[#F7C429]/14 font-[var(--font-inter)] text-sm font-semibold text-[#F7C429] mb-4">
                        {tier.bundleNote}
                      </p>
                    )}
                    <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/80 leading-relaxed mb-5">
                      {tier.description}
                    </p>
                    <ul className="space-y-2.5">
                      {tier.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-white/90"
                        >
                          <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
            <p className="font-[var(--font-inter)] text-sm sm:text-[15px] text-white/75 max-w-2xl">
              {ADDON_VIDEO.transparencyNote}
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/kontakt?paket=video" className="btn-primary py-3 px-6 text-[15px] justify-center">
                <span>{ADDON_VIDEO.ctaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/preise#bausteine"
                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl border border-transparent bg-[#161513]/88 text-white font-[var(--font-inter)] font-bold text-[14px] hover:border-[#F7C429] hover:text-[#F7C429] transition-colors"
              >
                <span>Zur Preisseite</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'seo-geo') {
    return (
      <section className="py-16 md:py-20 bg-[#11100E]/74 text-[#F5EFE6] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(247,196,41,0.10),transparent_44%)]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <ScrollReveal animation="reveal-right" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-3">
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                {ADDON_SEO_GEO.badge} · Transparente Preise
              </span>
              <h2
                className="font-[var(--font-vollkorn)] font-semibold text-white leading-tight"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}
              >
                {ADDON_SEO_GEO.title}
              </h2>
            </ScrollReveal>
            <ScrollReveal animation="reveal-left" delay={80} className="lg:col-span-5">
              <p className="font-[var(--font-inter)] text-white/80 text-base sm:text-[17px] leading-relaxed">
                {ADDON_SEO_GEO.subtitle}
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <ScrollReveal animation="reveal-up" className="h-full">
              <div className="h-full rounded-2xl border border-transparent hover:border-[#F7C429]/75 bg-[#1B1916]/90 p-7 sm:p-8 flex flex-col justify-between transition-colors">
                <div>
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#F7C429] text-[#11100E] text-xs font-bold uppercase tracking-wider mb-5">
                    Einmaliges Paket
                  </span>
                  <h3 className="font-[var(--font-vollkorn)] text-2xl font-bold text-white mb-2">
                    {ADDON_SEO_GEO.fundament.title}
                  </h3>
                  <div className="flex flex-wrap items-baseline gap-2 mb-4 pb-2">
                    <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#F7C429] tabular-nums leading-none">
                      {ADDON_SEO_GEO.fundament.price}
                    </span>
                    <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-white/75">
                      {ADDON_SEO_GEO.fundament.priceNote}
                    </span>
                  </div>
                  <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/80 leading-relaxed mb-5">
                    {ADDON_SEO_GEO.fundament.description}
                  </p>
                  <ul className="space-y-2.5">
                    {ADDON_SEO_GEO.fundament.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-white/90"
                      >
                        <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="reveal-up" delay={100} className="h-full">
              <div className="h-full rounded-2xl border border-transparent hover:border-[#F7C429]/75 bg-[#161513]/82 p-7 sm:p-8 flex flex-col justify-between transition-colors">
                <div>
                  <span className="inline-block px-3 py-1 rounded-lg bg-white/10 text-[#F5EFE6] text-xs font-bold uppercase tracking-wider mb-5">
                    Optional erweiterbar
                  </span>
                  <h3 className="font-[var(--font-vollkorn)] text-2xl font-bold text-white mb-2">
                    {ADDON_SEO_GEO.betreuung.title}
                  </h3>
                  <div className="flex flex-wrap items-baseline gap-2 mb-4 pb-2">
                    <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-white tabular-nums leading-none">
                      {ADDON_SEO_GEO.betreuung.price}
                    </span>
                    <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-white/75">
                      {ADDON_SEO_GEO.betreuung.priceNote}
                    </span>
                  </div>
                  <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-white/80 leading-relaxed mb-5">
                    {ADDON_SEO_GEO.betreuung.description}
                  </p>
                  <ul className="space-y-2.5">
                    {ADDON_SEO_GEO.betreuung.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-white/90"
                      >
                        <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
            <p className="font-[var(--font-inter)] text-sm sm:text-[15px] text-white/75 max-w-2xl">
              Hinweis: Unsere Web-Pakete enthalten bereits eine saubere SEO- &amp; KI-Basis (Kombi &amp; Wachstumssystem inkl. Google-Unternehmensprofil &amp; Schema). Alle Preise netto zzgl. 20 % USt.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/kontakt?paket=seo-geo" className="btn-primary py-3 px-6 text-[15px] justify-center">
                <span>{ADDON_SEO_GEO.ctaText}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/preise"
                className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl border border-transparent bg-[#161513]/88 text-white font-[var(--font-inter)] font-bold text-[14px] hover:border-[#F7C429] hover:text-[#F7C429] transition-colors"
              >
                <span>Zur Preisseite</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'shop') {
    return (
      <section className="py-16 md:py-20 bg-[#EDE7DB] border-t border-[#1C1C1C]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <ScrollReveal animation="reveal-up">
            <div className="rounded-2xl bg-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-xs">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#11100E] text-[#F7C429] text-xs font-bold uppercase tracking-wider mb-5">
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  Schlüsselfertiges Shop-Paket
                </span>
                <h2
                  className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-tight mb-3"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  {ADDON_SHOP.title}
                </h2>
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base leading-relaxed mb-5">
                  {ADDON_SHOP.subtitle}
                </p>
                <div className="flex flex-wrap items-baseline gap-2.5 mb-6">
                  <span className="font-[var(--font-vollkorn)] text-4xl sm:text-5xl font-bold text-[#1C1C1C] tabular-nums leading-none">
                    {ADDON_SHOP.price}
                  </span>
                  <span className="font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide text-[#1C1C1C]/70">
                    {ADDON_SHOP.priceNote}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href="/kontakt?paket=onlineshop" className="btn-primary py-3 px-6 text-[15px] justify-center">
                    <span>{ADDON_SHOP.ctaText}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </Link>
                  <Link href="/preise#bausteine" className="btn-secondary py-3 px-5 text-[15px] justify-center">
                    <span>Alle Bausteine</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F5EFE6] rounded-2xl p-6 sm:p-8">
                <ul className="space-y-3 mb-5">
                  {ADDON_SHOP.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#F7C429] shrink-0 mt-1" strokeWidth={2.5} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                {ADDON_SHOP.optionalNote && (
                  <p className="pt-4 border-t border-[#1C1C1C]/10 font-[var(--font-inter)] text-[15px] text-[#1C1C1C]/75">
                    <strong className="text-[#1C1C1C]">{ADDON_SHOP.optionalNote.split(':')[0]}:</strong>
                    {ADDON_SHOP.optionalNote.split(':').slice(1).join(':')}
                  </p>
                )}
                <p className="mt-3 font-[var(--font-inter)] text-sm text-[#1C1C1C]/65">
                  Laufend kombinierbar mit {ADDON_MAINTENANCE.title} ({ADDON_MAINTENANCE.price} {ADDON_MAINTENANCE.priceNote}) · Alle Preise netto zzgl. 20 % USt.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  if (variant === 'webdesign') {
    const items = [
      {
        icon: <ShieldCheck className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
        title: ADDON_MAINTENANCE.title,
        price: `${ADDON_MAINTENANCE.price} ${ADDON_MAINTENANCE.priceNote}`,
        desc: 'Hosting, SSL, Backups, Updates & direkter Ansprechpartner für stabilen SEO-/KI-Betrieb.',
      },
      {
        icon: <Search className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
        title: 'SEO-/GEO-Fundament',
        price: `${ADDON_SEO_GEO.fundament.price} ${ADDON_SEO_GEO.fundament.priceNote}`,
        desc: 'Technische Prüfung, Schema.org / JSON-LD, Google-Profil & KI-Lesbarkeit.',
      },
      {
        icon: <ShoppingBag className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
        title: ADDON_SHOP.title,
        price: `${ADDON_SHOP.price} ${ADDON_SHOP.priceNote}`,
        desc: 'Bis zu 20 Produkte, Checkout, Zahlungsarten, Click & Collect & Produkt-SEO.',
      },
    ];

    return (
      <section className="py-14 md:py-16 bg-[#EDE7DB] border-t border-[#1C1C1C]/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-[#1C1C1C]/65 block mb-2">
                Sinnvolle Ergänzungen
              </span>
              <h2 className="font-[var(--font-geist)] text-2xl sm:text-3xl font-semibold text-[#1C1C1C] tracking-[-0.025em]">
                Passende Bausteine für deine neue Webseite
              </h2>
            </div>
            <Link href="/preise#bausteine" className="btn-secondary py-2.5 px-5 text-[15px] shrink-0 justify-center">
              <span>Details auf der Preisseite</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-transparent hover:border-[#F7C429] p-6 flex flex-col justify-between transition-colors shadow-xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#11100E] flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#1C1C1C] mb-1 tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-geist)] text-2xl font-bold text-[#1C1C1C] tabular-nums mb-3">
                    {item.price}
                  </p>
                  <p className="font-[var(--font-geist)] text-[15px] sm:text-base text-[#1C1C1C]/76 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 font-[var(--font-inter)] text-sm sm:text-[15px] text-[#1C1C1C]/65">
            Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.
          </p>
        </div>
      </section>
    );
  }

  const kombiPkg = PACKAGES[1];
  const wachstumPkg = PACKAGES[2];

  const config =
    variant === 'social-media'
      ? {
          icon: <Megaphone className="w-5 h-5 text-[#1C1C1C]" aria-hidden="true" />,
          badge: 'Empfohlenes Paket · Beliebt',
          title: `${kombiPkg.title} – Webseite & 3 Monate Social Media`,
          price: kombiPkg.price,
          priceNote: kombiPkg.priceNote,
          desc: 'Komplette Sprint-Webseite (One-Pager oder bis zu 5 Unterseiten) inklusive 3 Monaten aktiver Social-Media-Betreuung, Redaktionsplan, SEO & KI-Suche (Google-Profil & Schema.org) und Einschulung.',
          finePrint: 'Werbebudget (Ads) und Sonder-Shootings vor Ort werden separat vereinbart. Alle Preise netto zzgl. 20 % USt.',
          cta: kombiPkg.ctaText,
          paketKey: 'kombi',
        }
      : variant === 'recruiting'
        ? {
            icon: <Users className="w-5 h-5 text-[#1C1C1C]" aria-hidden="true" />,
            badge: 'Empfohlenes Paket · Recruiting-Fokus',
            title: `${wachstumPkg.title} – inkl. Recruiting-Funnel`,
            price: wachstumPkg.price,
            priceNote: wachstumPkg.priceNote,
            desc: '8–10+ Seiten inkl. optionalem Recruiting-Funnel, 60-Sekunden-Bewerbungswegen, erweiterten SEO-/KI-Strukturen und Conversion-Tracking für planbare Bewerbungen.',
            finePrint: 'Werbebudget (Ads) und Sonder-Shootings vor Ort werden vorab transparent vereinbart. Alle Preise netto zzgl. 20 % USt.',
            cta: wachstumPkg.ctaText,
            paketKey: 'wachstum',
          }
        : {
            icon: <Zap className="w-5 h-5 text-[#1C1C1C]" aria-hidden="true" />,
            badge: 'Empfohlenes Paket · Workflow-Basis',
            title: `${wachstumPkg.title} – inkl. Workflow- & CRM-Basis`,
            price: wachstumPkg.price,
            priceNote: wachstumPkg.priceNote,
            desc: 'Erweiterte Web-Architektur (8–10+ Seiten) inklusive E-Mail-/Newsletter-/CRM-Basisanbindung und sauberer Vorbereitung für Automatisierungen.',
            finePrint: 'Sonder-APIs sowie ERP-/Warenwirtschafts-Anbindungen werden nicht stillschweigend eingepreist, sondern vorab transparent angeboten. Alle Preise netto zzgl. 20 % USt.',
            cta: wachstumPkg.ctaText,
            paketKey: 'wachstum',
          };

  return (
    <section className="py-12 md:py-14 bg-[#11100E]/74">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <ScrollReveal animation="reveal-up">
          <div className="rounded-2xl bg-[#F7C429] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#1C1C1C] mb-2.5">
                {config.icon}
                <span>{config.badge}</span>
              </span>
              <h2 className="font-[var(--font-vollkorn)] text-2xl sm:text-3xl font-bold text-[#1C1C1C] leading-snug mb-2">
                {config.title}
              </h2>
              <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/85 leading-relaxed mb-2">
                {config.desc}
              </p>
              <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/75">
                {config.finePrint}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 shrink-0">
              <div className="text-left lg:text-right">
                <span className="font-[var(--font-vollkorn)] text-4xl font-bold text-[#1C1C1C] tabular-nums block leading-none">
                  {config.price}
                </span>
                <span className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-wide text-[#1C1C1C]/75 mt-1 block">
                  {config.priceNote}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/kontakt?paket=${config.paketKey}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-[#11100E] text-[#F7C429] font-[var(--font-geist)] font-bold text-[15px] hover:bg-[#1C1C1C] transition-colors whitespace-nowrap"
                >
                  <span>{config.cta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="/preise"
                  className="inline-flex items-center justify-center py-3 px-4 rounded-2xl border-2 border-[#11100E]/40 text-[#11100E] font-[var(--font-geist)] font-bold text-[15px] hover:border-[#11100E] transition-colors whitespace-nowrap"
                >
                  <span>Alle Preise</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
