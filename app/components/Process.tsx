"use client";
import React from 'react';
import Link from 'next/link';
import { Rocket, Sparkles, TrendingUp, Check, ArrowRight, Info } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { PACKAGES, ADDON_SHOP, ADDON_MAINTENANCE, ADDON_SEO_GEO } from '../data/pricingData';

interface ProcessProps {
  variant?: 'compact' | 'detailed';
  hideFooterLink?: boolean;
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  subtitle?: string;
}

const Process = ({
  variant = 'compact',
  hideFooterLink = false,
  eyebrow = 'Transparente Fixpreise',
  title = 'Drei klare Systeme –',
  titleAccent = 'maximale Wirkung.',
  subtitle = 'Kein Stundensatz-Dschungel, keine bösen Überraschungen. Wähle das System, das am besten zu deinem Betrieb und deinen Zielen passt.',
}: ProcessProps) => {
  const isDetailed = variant === 'detailed';

  const icons = [
    <Rocket key="sprint" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
    <Sparkles key="kombi" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
    <TrendingUp key="wachstum" className="w-5.5 h-5.5 text-[#F7C429]" aria-hidden="true" />,
  ];

  return (
    <section
      id="angebote"
      className={`scroll-mt-20 bg-[#F5EFE6] ${isDetailed ? 'py-16 md:py-24' : 'py-24 md:py-32'}`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        {/* ── HEADER ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 items-end">
          <ScrollReveal animation="reveal-right" className="lg:col-span-7">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
              {eyebrow}
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
            >
              {title}{' '}
              <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                {titleAccent}
              </span>
            </h2>
          </ScrollReveal>
          <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex items-end">
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-[17px] leading-relaxed">
              {subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* ── 3 OFFER CARDS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 xl:gap-8 relative z-10 items-stretch">
          {PACKAGES.map((pkg, index) => {
            const isMiddle = Boolean(pkg.highlight);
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
                      ? 'spotlight-card-gold bg-[#F7C429] border-[#F7C429] shadow-[0_20px_40px_-15px_rgba(28,28,28,0.16)] hover:border-[#1C1C1C]/40'
                      : 'spotlight-card-light bg-white border-[#D6CFC5] hover:border-[#F7C429] hover:shadow-[0_20px_40px_-15px_rgba(28,28,28,0.08)]'
                  }`}
                >
                  {/* Giant watermark number in bottom-right */}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-10 -right-4 font-[var(--font-vollkorn)] text-[180px] font-black pointer-events-none select-none leading-none z-0 ${
                      isMiddle ? 'text-[#1C1C1C]/[0.06]' : 'text-[#1C1C1C]/[0.025]'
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
                              ? 'bg-[#1C1C1C] border-[#1C1C1C]'
                              : 'bg-[#1C1C1C] border-[#1C1C1C]'
                          }`}
                        >
                          {icons[index]}
                        </div>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            isMiddle
                              ? 'bg-[#1C1C1C] text-[#F7C429]'
                              : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/80'
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      </div>

                      {/* Title & Subtitle */}
                      <div className="lg:min-h-[82px] mb-5">
                        <h3 className="font-[var(--font-vollkorn)] text-2xl sm:text-[26px] font-bold text-[#1C1C1C] leading-snug mb-1.5">
                          {pkg.title}
                        </h3>
                        <p
                          className={`font-[var(--font-inter)] text-[15px] sm:text-base leading-snug ${
                            isMiddle ? 'text-[#1C1C1C]/90' : 'text-[#1C1C1C]/75'
                          }`}
                        >
                          {pkg.subtitle}
                        </p>
                      </div>

                      {/* Price Block */}
                      <div
                        className={`pb-5 mb-5 border-b ${
                          isMiddle ? 'border-[#1C1C1C]/15' : 'border-[#1C1C1C]/10'
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="font-[var(--font-vollkorn)] text-4xl sm:text-[42px] font-bold text-[#1C1C1C] leading-none tabular-nums tracking-tight">
                            {pkg.price}
                          </span>
                          <span
                            className={`font-[var(--font-inter)] text-sm sm:text-[15px] font-semibold uppercase tracking-wide ${
                              isMiddle ? 'text-[#1C1C1C]/80' : 'text-[#1C1C1C]/65'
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
                              ? 'bg-[#1C1C1C]/[0.07] border-[#1C1C1C]/15'
                              : 'bg-[#F5EFE6] border-[#F7C429]/80'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <Info
                              className="w-4 h-4 text-[#1C1C1C] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <div className="font-[var(--font-inter)] text-sm sm:text-[15px] leading-snug text-[#1C1C1C]">
                              <p className="font-bold">{pkg.formatBanner}</p>
                              {isDetailed && pkg.formatDetailNote && (
                                <p
                                  className={`mt-1 font-normal ${
                                    isMiddle ? 'text-[#1C1C1C]/85' : 'text-[#1C1C1C]/75'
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
                              className="flex items-start gap-2.5 text-[15px] sm:text-base font-[var(--font-inter)] leading-relaxed text-[#1C1C1C]"
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-1.5 ${
                                  isMiddle ? 'text-[#1C1C1C]' : 'text-[#10b981]'
                                }`}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>
                                <strong className="font-bold">{feat.label}:</strong>{' '}
                                <span className={isMiddle ? 'text-[#1C1C1C]/90' : 'text-[#1C1C1C]/80'}>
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
                              className={`flex items-start gap-2.5 text-[15px] sm:text-base font-[var(--font-inter)] leading-relaxed ${
                                isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/85'
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-1.5 ${
                                  isMiddle ? 'text-[#1C1C1C]' : 'text-[#10b981]'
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
                          className={`inline-flex items-center justify-center gap-1.5 text-sm font-[var(--font-inter)] font-semibold underline underline-offset-4 transition-colors ${
                            isMiddle
                              ? 'text-[#1C1C1C] decoration-[#1C1C1C]/45 hover:decoration-[#1C1C1C]'
                              : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C] decoration-[#F7C429]/70'
                          }`}
                        >
                          <span>{pkg.guideLink.label}</span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isMiddle ? 'text-[#1C1C1C]' : 'text-[#F7C429]'
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      )}

                      <Link
                        href={`/kontakt?paket=${pkg.id}`}
                        className={`w-full py-3.5 px-4 rounded-xl text-center text-[15px] sm:text-base font-bold flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 ${
                          isMiddle
                            ? 'bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-white hover:text-[#1C1C1C]'
                            : 'bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429]'
                        }`}
                      >
                        <span className="whitespace-nowrap">{pkg.ctaText}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </Link>

                      {pkg.finePrint && (
                        <p
                          className={`text-sm font-[var(--font-inter)] text-center leading-relaxed ${
                            isMiddle ? 'text-[#1C1C1C]/80' : 'text-[#1C1C1C]/65'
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

        {/* ── FOOTER STRIP ── */}
        {hideFooterLink ? (
          <p className="mt-8 text-center font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/70">
            Alle Preise sind netto zzgl. 20 % USt. und richten sich an Unternehmen.
          </p>
        ) : (
          <div className="mt-10 rounded-2xl bg-white border border-[#D6CFC5] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/80 leading-relaxed">
              <strong className="text-[#1C1C1C] font-bold">Weitere Fixpreis-Bausteine:</strong>{' '}
              <span className="tabular-nums">
                {ADDON_SHOP.title} ({ADDON_SHOP.price}) · {ADDON_MAINTENANCE.title} ({ADDON_MAINTENANCE.price}/Monat) ·{' '}
                SEO-/GEO-Fundament ({ADDON_SEO_GEO.fundament.price})
              </span>{' '}
              <span className="text-[#1C1C1C]/65">— alle Preise netto zzgl. 20 % USt.</span>
            </div>
            <Link
              href="/preise#kalkulator"
              className="btn-secondary text-[15px] sm:text-base py-2.5 px-5 shrink-0 justify-center"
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
