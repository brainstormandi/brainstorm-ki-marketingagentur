"use client";
import React from 'react';
import Link from 'next/link';
import { Rocket, Sparkles, TrendingUp, Check, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { PACKAGES } from '../constants';

const Process = () => {
    const icons = [
        <Rocket key="1" className="w-5.5 h-5.5 text-[#F7C429]" />,
        <Sparkles key="2" className="w-5.5 h-5.5 text-[#F7C429]" />,
        <TrendingUp key="3" className="w-5.5 h-5.5 text-[#F7C429]" />
    ];
    const packageGuides = [
        { href: '/blog/mythos-billig-website-foerderung-kostenfalle-kmu', label: 'Webdesign-Fixpreise vs. Förderung' },
        { href: '/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen', label: 'Storytelling & Social Media Marketing' },
        { href: '/blog/ki-marketing-grundlagen-chancen-kmu', label: 'KI-Marketing & Automatisierung' }
    ];

    return (
        <section id="angebote" className="scroll-mt-20 bg-[#F5EFE6] py-24 md:py-32">
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">

                {/* ── HEADER ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 items-end">
                    <ScrollReveal animation="reveal-right" className="lg:col-span-7">
                        <span className="font-[var(--font-inter)] text-[11px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                            Transparente Fixpreise
                        </span>
                        <h2
                            className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight"
                            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
                        >
                            Drei klare Angebote –{' '}
                            <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                                maximale Wirkung.
                            </span>
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal animation="reveal-left" delay={100} className="lg:col-span-5 flex items-end">
                        <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base leading-relaxed">
                            Kein Stundensatz-Dschungel, keine bösen Überraschungen. Wähle das System, das perfekt zu deinen Wachstumszielen passt.
                        </p>
                    </ScrollReveal>
                </div>

                {/* ── 3 OFFER CARDS ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                    {PACKAGES.map((pkg, index) => {
                        const isMiddle = pkg.highlight;
                        return (
                            <ScrollReveal key={index} delay={index * 120} animation="reveal-up" className="h-full">
                                <div className={`group relative h-full flex flex-col justify-between p-8 md:p-9 rounded-2xl border transition-all duration-300 ease-out hover:-translate-y-1.5 ${
                                    isMiddle 
                                        ? 'bg-[#F7C429] border-[#F7C429] shadow-[0_20px_40px_-15px_rgba(28,28,28,0.16)] hover:border-[#1C1C1C]/40' 
                                        : 'bg-white border-[#D6CFC5] hover:border-[#F7C429] hover:shadow-[0_20px_40px_-15px_rgba(28,28,28,0.08)]'
                                }`}>
                                    {/* Giant watermark number in bottom-right */}
                                    <span className={`absolute -bottom-10 -right-4 font-[var(--font-vollkorn)] text-[180px] font-black pointer-events-none select-none leading-none z-0 ${
                                        isMiddle ? 'text-[#1C1C1C]/[0.06]' : 'text-[#1C1C1C]/[0.02]'
                                    }`}>
                                        {index + 1}
                                    </span>

                                    <div className="relative z-10 flex flex-col h-full justify-between">
                                        <div>
                                            {/* Card Top Row: Badge & Icon */}
                                            <div className="flex items-center justify-between gap-3 mb-6">
                                                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center shadow-sm shrink-0 ${
                                                    isMiddle
                                                        ? 'bg-[#1C1C1C] border-[#1C1C1C]'
                                                        : 'bg-white border-[#D6CFC5]/40'
                                                }`}>
                                                    {icons[index]}
                                                </div>
                                                <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                                                    isMiddle 
                                                        ? 'bg-[#1C1C1C] text-[#F7C429]' 
                                                        : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/75'
                                                }`}>
                                                    {pkg.badge}
                                                </span>
                                            </div>

                                            {/* Title & Subtitle */}
                                            <h3 className="font-[var(--font-vollkorn)] text-2xl font-bold text-[#1C1C1C] leading-snug mb-1">
                                                {pkg.title}
                                            </h3>
                                            <p className={`font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.12em] mb-4 ${
                                                isMiddle ? 'text-[#1C1C1C]/85' : 'text-[#1C1C1C]/70'
                                            }`}>
                                                {pkg.subtitle}
                                            </p>

                                            {/* Description */}
                                            <p className={`font-[var(--font-inter)] text-[15px] leading-relaxed mb-6 ${
                                                isMiddle ? 'text-[#1C1C1C]/85' : 'text-[#1C1C1C]/80'
                                            }`}>
                                                {pkg.description}
                                            </p>

                                            {/* Features list */}
                                            <ul className={`space-y-2.5 pt-5 border-t mb-8 ${
                                                isMiddle ? 'border-[#1C1C1C]/15' : 'border-[#1C1C1C]/10'
                                            }`}>
                                                {pkg.features.map((feat, fIdx) => (
                                                    <li key={fIdx} className={`flex items-start gap-2.5 text-sm font-[var(--font-inter)] ${
                                                        isMiddle ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/85'
                                                    }`}>
                                                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                                                            isMiddle ? 'text-[#1C1C1C]' : 'text-[#10b981]'
                                                        }`} />
                                                        <span>{feat}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* CTA Button */}
                                        <div className="pt-2 flex flex-col gap-3">
                                            {packageGuides[index] && (
                                                <Link
                                                    href={packageGuides[index].href}
                                                    className={`inline-flex items-center justify-center gap-1.5 text-xs font-[var(--font-inter)] font-semibold underline underline-offset-4 transition-colors ${
                                                        isMiddle
                                                            ? 'text-[#1C1C1C] decoration-[#1C1C1C]/45 hover:decoration-[#1C1C1C]'
                                                            : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C] decoration-[#F7C429]/70'
                                                    }`}
                                                >
                                                    <span>{packageGuides[index].label}</span>
                                                    <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${
                                                        isMiddle ? 'text-[#1C1C1C]' : 'text-[#F7C429]'
                                                    }`} />
                                                </Link>
                                            )}
                                            <Link 
                                                href="/kontakt" 
                                                className={`w-full py-3.5 px-3 sm:px-4 rounded-xl text-center text-[13px] sm:text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap !whitespace-nowrap transition-all duration-200 cursor-pointer shadow-sm hover:-translate-y-0.5 ${
                                                    isMiddle 
                                                        ? 'bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-white hover:text-[#1C1C1C] hover:border-[#1C1C1C]' 
                                                        : 'bg-[#1C1C1C] text-white hover:bg-[#F7C429] hover:text-[#1C1C1C] border-2 border-[#1C1C1C] hover:border-[#F7C429]'
                                                }`}
                                            >
                                                <span className="whitespace-nowrap">{pkg.ctaText}</span>
                                                <ArrowRight className="w-4 h-4 shrink-0" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>

                {/* ── LINK TO FULL PRICING COMPARISON ── */}
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-[var(--font-inter)] text-base text-[#1C1C1C]/75">
                    <span>Du willst alle Leistungen der drei Systeme Zeile für Zeile vergleichen?</span>
                    <Link
                        href="/preise"
                        className="btn-secondary text-[15px] py-2.5 px-5"
                    >
                        <span>Alle Leistungen &amp; Pakete im Detail vergleichen</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default Process;
