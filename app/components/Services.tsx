"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';
import ScrollReveal from './ScrollReveal';

interface ServicesProps {
    theme?: 'agency' | 'classic';
}

// ally.co Section 3: "We handle Everything for you." — dark section, numbered cards
const Services = ({ theme = 'agency' }: ServicesProps) => {
    const isAgency = theme === 'agency';

    if (isAgency) {
        return (
            <section id="loesungen" className="scroll-mt-20 bg-[#11100E]/74 text-[#F5EFE6] py-20 md:py-28 relative overflow-hidden">
                <div id="services" className="sr-only" aria-hidden="true" />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_14%,rgba(247,196,41,0.10),transparent_46%),radial-gradient(circle_at_12%_88%,rgba(181,132,18,0.08),transparent_42%)]"
                />

                <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
                    {/* ── HEADER ROW (headline left, subline right) ── */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 items-end">
                        <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                            <div className="inline-flex items-center gap-2.5 mb-4">
                                <span
                                    aria-hidden="true"
                                    className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
                                />
                                <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F7C429]">
                                    Was wir für dich tun
                                </span>
                            </div>
                            <h2
                                className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em]"
                                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.4rem)' }}
                            >
                                Das erledigen wir für <span className="text-[#F7C429]">dich</span>.
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal animation="reveal-left" delay={150} className="lg:col-span-5 flex items-end">
                            <p className="font-[var(--font-geist)] text-[#F5EFE6]/76 text-base leading-relaxed">
                                Zukunftsweisende KI-Technologien, kombiniert mit 32 Jahren Marketing-Handwerk. So eroberst du deinen Markt.
                            </p>
                        </ScrollReveal>
                    </div>

                    {/* ── 01–06 AGENCY GLASS CARDS ── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        {SERVICES.map((service, index) => (
                            <ScrollReveal key={index} delay={index * 70} animation="reveal-up" className="h-full">
                                <div className="group relative overflow-hidden p-6 md:p-8 flex flex-col h-full rounded-2xl border border-transparent bg-[#161513]/82 backdrop-blur-md transition-all duration-300 hover:border-[#F7C429]/75 hover:bg-[#1B1916] hover:-translate-y-1 shadow-[0_20px_45px_-28px_rgba(0,0,0,0.7)]">
                                    {/* Top Row: Index & Icon */}
                                    <div className="flex items-center justify-between gap-3 mb-5">
                                        <span className="font-[var(--font-geist)] text-xs font-bold tracking-[0.22em] text-[#F7C429] tabular-nums">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <div className="w-11 h-11 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5 [&>svg]:text-[#F7C429]">
                                            {service.icon}
                                        </div>
                                    </div>

                                    <h3 className="font-[var(--font-geist)] text-xl font-semibold tracking-[-0.02em] leading-snug text-[#F5EFE6] mb-3 group-hover:text-[#F7C429] transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="font-[var(--font-geist)] text-[14.5px] sm:text-[15px] leading-relaxed flex-grow text-[#F5EFE6]/74">
                                        {service.description}
                                    </p>

                                    {service.stat && (
                                        <div className="mt-6 pt-2">
                                            <span className="font-[var(--font-geist)] text-2xl sm:text-3xl font-bold block text-[#F7C429] tabular-nums tracking-[-0.025em]">
                                                {service.stat.value}
                                            </span>
                                            <span className="font-[var(--font-geist)] text-xs font-semibold uppercase tracking-[0.14em] block mt-1 text-[#F5EFE6]/62">
                                                {service.stat.label}
                                            </span>
                                            {service.serviceHref && (
                                                <Link
                                                    href={service.serviceHref}
                                                    className="inline-flex items-center gap-1.5 mt-3 min-h-[40px] md:min-h-0 text-[14.5px] font-[var(--font-geist)] font-semibold text-[#F7C429] hover:text-[#FFF3C9] transition-colors"
                                                >
                                                    <span>{service.serviceLabel}</span>
                                                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                                </Link>
                                            )}
                                            {service.guideLink && (
                                                <Link
                                                    href={service.guideLink.href}
                                                    className="flex items-center gap-1.5 mt-2 text-sm font-[var(--font-geist)] font-medium text-[#F5EFE6]/72 hover:text-[#F5EFE6] transition-colors"
                                                >
                                                    <span>{service.guideLink.label}</span>
                                                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="loesungen" className="scroll-mt-20 bg-[#1C1C1C] text-white py-24 md:py-32 lg:py-36 relative">
            <div id="services" className="sr-only" aria-hidden="true" />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12">

                {/* ── HEADER ROW (headline left, subline right) ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-end">
                    <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                        <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-4 block">
                            Was wir für dich tun
                        </span>
                        <h2
                            className="font-[var(--font-vollkorn)] font-semibold text-white leading-tight"
                            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.75rem)' }}
                        >
                            Das erledigen wir für <span className="text-underline-yellow">dich</span>.
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal animation="reveal-left" delay={150} className="lg:col-span-5 flex items-end">
                        <p className="font-[var(--font-inter)] text-white/80 text-base leading-relaxed">
                            Zukunftsweisende KI-Technologien, kombiniert mit 32 Jahren Marketing-Handwerk. So eroberst du deinen Markt.
                        </p>
                    </ScrollReveal>
                </div>

                {/* ── NUMBERED SERVICE CARDS (compact stacked on mobile, 3-col grid on desktop) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                    {SERVICES.map((service, index) => {
                        const isHighlighted = index === 0 || index === 2 || index === 4;
                        return (
                            <ScrollReveal key={index} delay={index * 80} animation="reveal-up">
                                <div
                                    onPointerMove={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
                                        e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
                                    }}
                                    className={`spotlight-card relative overflow-hidden p-5 sm:p-6 md:p-8 flex flex-col h-full md:min-h-[250px] rounded-2xl transition-all duration-200 ${
                                        isHighlighted
                                            ? 'bg-[#2D2D2D] border border-transparent text-white hover:bg-[#363636]'
                                            : 'bg-[#242424] border border-white/5 text-white hover:bg-[#2A2A2A] hover:border-white/10'
                                    }`}
                                >
                                    {/* Faint giant background number in bottom-right */}
                                    <span className="absolute -bottom-10 -right-6 font-[var(--font-vollkorn)] text-[170px] md:text-[220px] font-black pointer-events-none select-none leading-none z-0 text-white/[0.02]" aria-hidden="true">
                                        {index + 1}
                                    </span>

                                    {/* Card Header with Icon & Title */}
                                    <div className="flex items-center gap-3 mb-3.5 md:mb-5 relative z-10">
                                        <div className={`w-10 h-10 md:w-11 md:h-11 rounded-xl border flex items-center justify-center shrink-0 [&>svg]:w-5 [&>svg]:h-5 md:[&>svg]:w-5.5 md:[&>svg]:h-5.5 [&>svg]:text-[#F7C429] ${
                                            isHighlighted ? 'border-transparent bg-[#F7C429]/10' : 'border-white/10 bg-white/5'
                                        }`}>
                                            {service.icon}
                                        </div>
                                        <h3 className="font-[var(--font-vollkorn)] text-[17px] sm:text-lg font-bold leading-snug text-white">
                                            {service.title}
                                        </h3>
                                    </div>

                                    {/* Description */}
                                    <p className="font-[var(--font-inter)] text-[14.5px] sm:text-[15px] md:text-base leading-snug md:leading-relaxed flex-grow relative z-10 text-white/80">
                                        {service.description}
                                    </p>

                                    {/* Stat Footer */}
                                    {service.stat && (
                                        <div className="mt-4 pt-3.5 md:mt-6 md:pt-4 border-t border-white/15 relative z-10">
                                            <span className="font-[var(--font-vollkorn)] text-2xl sm:text-3xl font-bold block text-[#F7C429] tabular-nums">
                                                {service.stat.value}
                                            </span>
                                            <span className="font-[var(--font-inter)] text-xs sm:text-sm font-semibold uppercase tracking-wider block mt-0.5 md:mt-1 text-white/70">
                                                {service.stat.label}
                                            </span>
                                            {service.serviceHref && (
                                                <Link
                                                    href={service.serviceHref}
                                                    className="inline-flex items-center gap-1.5 mt-2 md:mt-3 min-h-[44px] md:min-h-0 text-[15px] font-[var(--font-inter)] font-bold text-[#F7C429] hover:text-white transition-colors group"
                                                >
                                                    <span>{service.serviceLabel}</span>
                                                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            )}
                                            {service.guideLink && (
                                                <Link
                                                    href={service.guideLink.href}
                                                    className="inline-flex items-center gap-1.5 min-h-[40px] md:min-h-0 md:mt-2 text-sm font-[var(--font-inter)] font-medium text-white/70 hover:text-white transition-colors group"
                                                >
                                                    <span>{service.guideLink.label}</span>
                                                    <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default Services;
