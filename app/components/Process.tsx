"use client";
import React from 'react';
import Link from 'next/link';
import { Rocket, Sparkles, TrendingUp, Check, ArrowRight, Info, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { PACKAGES, ADDON_SHOP, ADDON_MAINTENANCE, ADDON_SEO_GEO, ADDON_TURBO_CHECK } from '../data/pricingData';

interface ProcessProps {
  variant?: 'compact' | 'detailed';
  theme?: 'agency' | 'classic';
  hideFooterLink?: boolean;
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  subtitle?: string;
}

const Process = ({
  variant = 'compact',
  theme = 'agency',
  hideFooterLink = false,
  eyebrow = 'Transparente Fixpreise',
  title = 'Drei klare Systeme –',
  titleAccent = 'maximale Wirkung.',
  subtitle = 'Kein Stundensatz-Dschungel, keine bösen Überraschungen. Wähle das System, das am besten zu deinem Betrieb und deinen Zielen passt.',
}: ProcessProps) => {
  const isDetailed = variant === 'detailed';
  const isAgency = theme === 'agency';

  const icons = [
    <Rocket key="sprint" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
    <Sparkles key="kombi" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
    <TrendingUp key="wachstum" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
  ];

  return (
    <section
      id="angebote"
      className={`scroll-mt-20 relative overflow-hidden ${
        isAgency ? 'bg-[#11100E]/74 text-[#F5EFE6]' : 'bg-[#F5EFE6] text-[#1C1C1C]'
      } ${isDetailed ? 'py-16 md:py-24' : 'py-24 md:py-32'}`}
    >
      {isAgency && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(247,196,41,0.10),transparent_42%),radial-gradient(circle_at_85%_82%,rgba(181,132,18,0.09),transparent_40%)]"
        />
      )}

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 items-end">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span
              className={`font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 block ${
                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/70'
              }`}
            >
              {eyebrow}
            </span>
            <h2
              className={`font-[var(--font-geist)] font-semibold leading-[1.08] tracking-[-0.03em] ${
                isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
              }`}
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              {title}{' '}
              <span
                className={
                  isAgency
                    ? 'font-normal text-[#F5EFE6]/62'
                    : 'font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70'
                }
              >
                {titleAccent}
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex items-end">
            <p
              className={`font-[var(--font-geist)] text-base sm:text-[17px] leading-relaxed ${
                isAgency ? 'text-[#F5EFE6]/74' : 'text-[#1C1C1C]/75'
              }`}
            >
              {subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* ── 3 OFFER CARDS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 xl:gap-8 relative z-10 items-stretch">
          {PACKAGES.map((pkg, index) => {
            const isMiddle = Boolean(pkg.highlight);
            const isLightCard = !isAgency && !isMiddle;
            return (
              <ScrollReveal key={pkg.id} delay={index * 100} animation="reveal-up" className="h-full">
                <div
                  onPointerMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                  }}
                  className={`group relative h-full flex flex-col justify-between p-7 sm:p-8 xl:p-9 rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1.5 overflow-hidden ${
                    isMiddle
                      ? 'bg-[#F7C429] border-[#F7C429] text-[#11100E] shadow-[0_24px_48px_-18px_rgba(247,196,41,0.28)]'
                      : isAgency
                        ? 'bg-[#161513]/84 border-transparent text-[#F5EFE6] hover:border-[#F7C429]/75'
                        : 'spotlight-card-light bg-white border-[#D6CFC5] text-[#1C1C1C] hover:border-[#F7C429] hover:shadow-[0_20px_40px_-15px_rgba(28,28,28,0.08)]'
                  }`}
                >
                  {/* Giant watermark number in bottom-right */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-10 -right-4 font-[var(--font-geist)] text-[180px] font-black pointer-events-none select-none leading-none z-0 ${
                      isMiddle
                        ? 'text-[#11100E]/[0.06]'
                        : isAgency
                          ? 'text-white/[0.03]'
                          : 'text-[#1C1C1C]/[0.025]'
                    }`}
                  >
                    {index + 1}
                  </span>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      {/* Card Top Row: Icon & Badge */}
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div
                          className={`w-12 h-12 rounded-xl border flex items-center justify-center shadow-sm shrink-0 ${
                            isMiddle
                              ? 'bg-[#11100E] border-[#11100E]'
                              : isAgency
                                ? 'bg-[#11100E] border-transparent'
                                : 'bg-[#1C1C1C] border-[#1C1C1C]'
                          }`}
                        >
                          {icons[index]}
                        </div>
                        <span
                          className={`inline-block px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-[0.14em] ${
                            isMiddle
                              ? 'bg-[#11100E] text-[#F7C429]'
                              : isAgency
                                ? 'bg-white/10 text-[#F7C429]'
                                : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/80'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="lg:min-h-[82px] mb-5">
                        <h3
                          className={`font-[var(--font-geist)] text-2xl sm:text-[26px] font-bold leading-snug mb-1.5 tracking-[-0.02em] ${
                            isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                          }`}
                        >
                          {pkg.title}
                        </h3>
                        <p
                          className={`font-[var(--font-geist)] text-[15px] sm:text-base leading-snug ${
                            isMiddle ? 'text-[#11100E]/85' : isAgency ? 'text-[#F5EFE6]/74' : 'text-[#1C1C1C]/75'
                          }`}
                        >
                          {pkg.subtitle}
                        </p>
                      </div>

                      {/* Price Block */}
                      <div
                        className={`pb-5 mb-5 ${
                          isMiddle
                            ? 'border-b border-[#11100E]/15'
                            : isAgency
                              ? ''
                              : 'border-b border-[#1C1C1C]/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span
                            className={`font-[var(--font-geist)] text-4xl sm:text-[42px] font-bold leading-none tabular-nums tracking-[-0.03em] ${
                              isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                            }`}
                          >
                            {pkg.price}
                          </span>
                          <span
                            className={`font-[var(--font-geist)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide ${
                              isMiddle ? 'text-[#11100E]/78' : isAgency ? 'text-[#F5EFE6]/64' : 'text-[#1C1C1C]/65'
                            }`}
                          >
                            {pkg.priceNote}
                          </span>
                        </div>
                      </div>

                      {/* Compact Highlight Callout */}
                      {pkg.formatBanner && (isDetailed || pkg.id === 'sprint') && (
                        <div
                          className={`mb-5 rounded-xl border px-3.5 py-2.5 ${
                            isDetailed ? 'lg:min-h-[96px] flex items-start' : ''
                          } ${
                            isMiddle
                              ? 'bg-[#11100E]/[0.07] border-[#11100E]/15 text-[#11100E]'
                              : isAgency
                                ? 'bg-[#11100E]/80 border-transparent text-[#F5EFE6]'
                                : 'bg-[#F5EFE6] border-[#F7C429]/80 text-[#1C1C1C]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <Info
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]'
                              }`}
                              aria-hidden="true"
                            />
                            <div className="font-[var(--font-geist)] text-sm sm:text-[15px] leading-snug">
                              <p className="font-bold">{pkg.formatBanner}</p>
                              {isDetailed && pkg.formatDetailNote && (
                                <p
                                  className={`mt-1 font-normal ${
                                    isMiddle
                                      ? 'text-[#11100E]/82'
                                      : isAgency
                                        ? 'text-[#F5EFE6]/74'
                                        : 'text-[#1C1C1C]/75'
                                  }`}
                                >
                                  {pkg.formatDetailNote}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Features List */}
                      {isDetailed ? (
                        <ul className="space-y-3.5 mb-8">
                          {pkg.detailedFeatures.map((feat) => (
                            <li
                              key={feat.label}
                              className={`flex items-start gap-2.5 text-[15px] sm:text-base font-[var(--font-geist)] leading-relaxed ${
                                isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F5EFE6]/90' : 'text-[#1C1C1C]'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-1.5 ${
                                  isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F7C429]' : 'text-[#10b981]'
                                }`}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>
                                <strong className="font-bold">{feat.label}:</strong>{' '}
                                <span
                                  className={
                                    isMiddle
                                      ? 'text-[#11100E]/86'
                                      : isAgency
                                        ? 'text-[#F5EFE6]/78'
                                        : 'text-[#1C1C1C]/80'
                                  }
                                >
                                  {feat.text}
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <ul className="space-y-2.5 mb-8">
                          {pkg.compactFeatures.map((feat) => (
                            <li
                              key={feat}
                              className={`flex items-start gap-2.5 text-[15px] sm:text-base font-[var(--font-geist)] leading-relaxed ${
                                isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F5EFE6]/86' : 'text-[#1C1C1C]/85'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-1.5 ${
                                  isMiddle ? 'text-[#11100E]' : isAgency ? 'text-[#F7C429]' : 'text-[#10b981]'
                                }`}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Bottom: Guide Link, CTA, Fine Print */}
                    <div className="pt-2 flex flex-col gap-3">
                      {!isDetailed && pkg.guideLink && (
                        <Link
                          href={pkg.guideLink.href}
                          className={`inline-flex items-center justify-center gap-1.5 text-sm font-[var(--font-geist)] font-semibold underline underline-offset-4 transition-colors ${
                            isMiddle
                              ? 'text-[#11100E] decoration-[#11100E]/45 hover:decoration-[#11100E]'
                              : isAgency
                                ? 'text-[#F5EFE6]/76 hover:text-[#F7C429] decoration-[#F7C429]/50'
                                : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C] decoration-[#F7C429]/70'
                          }`}
                        >
                          <span>{pkg.guideLink.label}</span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isMiddle ? 'text-[#11100E]' : 'text-[#F7C429]'
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      )}

                      <Link
                        href={`/kontakt?paket=${pkg.id}#kontakt`}
                        className={`w-full py-3.5 px-4 rounded-2xl text-center text-[15px] sm:text-base font-bold flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 no-underline ${
                          isMiddle
                            ? 'bg-[#11100E] text-[#F7C429] border-2 border-[#11100E] hover:bg-[#1C1C1C]'
                            : isAgency
                              ? 'bg-[#F7C429] text-[#11100E] border-2 border-[#F7C429] hover:bg-[#FFF3C9] hover:border-[#FFF3C9]'
                              : 'bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429]'
                        }`}
                      >
                        <span className="whitespace-nowrap">{pkg.ctaText}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>

                      {pkg.finePrint && (
                        <p
                          className={`text-sm font-[var(--font-geist)] text-center leading-relaxed ${
                            isMiddle
                              ? 'text-[#11100E]/78'
                              : isLightCard
                                ? 'text-[#1C1C1C]/65'
                                : 'text-[#F5EFE6]/64'
                          }`}
                        >
                          {pkg.finePrint}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ── RISK-REVERSAL & EINSTIEG TRUST BAR ── */}
        <div
          className={`mt-10 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border ${
            isAgency
              ? 'bg-[#1B1916]/90 border-[#F7C429]/30 text-[#F5EFE6]'
              : 'bg-[#F7C429]/14 border-[#F7C429]/50 text-[#1C1C1C]'
          }`}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-[var(--font-geist)] text-[14.5px] sm:text-[15px]">
            <span className="inline-flex items-center gap-2 font-bold">
              <ShieldCheck className="w-4.5 h-4.5 text-[#F7C429] shrink-0" aria-hidden="true" />
              <span>50 % bei Start · 50 % erst nach Freigabe beim Go-Live</span>
            </span>
            <span className={isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/80'}>
              • 2 Korrekturschleifen inklusive
            </span>
            <span className={isAgency ? 'text-[#F5EFE6]/90 font-semibold' : 'text-[#1C1C1C] font-semibold'}>
              • Einstieg ab {ADDON_TURBO_CHECK.price} (100 % anrechenbar)
            </span>
          </div>
          {!hideFooterLink && (
            <Link
              href="/preise#bausteine"
              className={`inline-flex items-center gap-1.5 font-[var(--font-geist)] text-sm font-bold underline underline-offset-4 shrink-0 transition-colors ${
                isAgency
                  ? 'text-[#F7C429] hover:text-[#FFF3C9]'
                  : 'text-[#1C1C1C] decoration-[#F7C429] hover:text-[#B58412]'
              }`}
            >
              <span>Sichtbarkeits-Turbo ansehen</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* ── FOOTER STRIP ── */}
        {hideFooterLink ? (
          <p
            className={`mt-8 text-center font-[var(--font-geist)] text-[15px] sm:text-base ${
              isAgency ? 'text-[#F5EFE6]/68' : 'text-[#1C1C1C]/70'
            }`}
          >
            Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.
          </p>
        ) : (
          <div
            className={`mt-10 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
              isAgency
                ? 'bg-[#161513]/84 backdrop-blur-md'
                : 'bg-white border border-[#D6CFC5]'
            }`}
          >
            <div
              className={`font-[var(--font-geist)] text-[15px] sm:text-base leading-relaxed ${
                isAgency ? 'text-[#F5EFE6]/80' : 'text-[#1C1C1C]/80'
              }`}
            >
              <strong className={isAgency ? 'text-[#F7C429] font-bold' : 'text-[#1C1C1C] font-bold'}>
                Weitere Fixpreis-Bausteine:
              </strong>{' '}
              <span className="tabular-nums">
                {ADDON_SHOP.title} ({ADDON_SHOP.price}) · {ADDON_MAINTENANCE.title} ({ADDON_MAINTENANCE.price}/Monat) ·{' '}
                SEO-/GEO-Fundament ({ADDON_SEO_GEO.fundament.price})
              </span>{' '}
              <span className={isAgency ? 'text-[#F5EFE6]/60' : 'text-[#1C1C1C]/65'}>
                — alle Preise netto zzgl. 20 % USt.
              </span>
            </div>
            <Link
              href="/preise#kalkulator"
              className={`inline-flex items-center justify-center gap-2 rounded-2xl text-[15px] sm:text-base font-bold py-2.5 px-5 shrink-0 transition-colors no-underline ${
                isAgency
                  ? 'bg-[#1B1916] border border-transparent text-[#F5EFE6] hover:border-[#F7C429] hover:text-[#F7C429]'
                  : 'btn-secondary'
              }`}
            >
              <span>Preise &amp; Projekt-Kalkulator</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Process;
