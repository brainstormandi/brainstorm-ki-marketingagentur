"use client";
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../constants';
import ScrollReveal from './ScrollReveal';

// ally.co Section 3: "We handle Everything for you." — dark section, numbered cards
const Services = () => {
    const servicesSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "@id": "https://ki-marketingagentur.jetzt/#services-list",
        "itemListElement": SERVICES.map((service, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "item": {
                "@type": "Service",
                "name": service.title,
                "description": service.description,
                "provider": {
                    "@type": "LocalBusiness",
                    "@id": "https://ki-marketingagentur.jetzt/#organization",
                    "name": "BrainStorm KI Werbeagentur"
                }
            }
        }))
    };

    return (
        <section id="loesungen" className="scroll-mt-20 bg-[#1C1C1C] text-white py-24 md:py-32 lg:py-36 relative">
            <div id="services" className="sr-only" aria-hidden="true" />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }} />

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
                           {/* ── NUMBERED SERVICE CARDS (3 columns, 1 and 3 highlighted subtly, giant numbers bottom-right) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {SERVICES.map((service, index) => {
                        const isHighlighted = index === 0 || index === 2 || index === 4;
                        return (
                            <ScrollReveal key={index} delay={index * 80} animation="reveal-up">
                                <div className={`relative overflow-hidden p-7 md:p-8 flex flex-col h-full min-h-[250px] rounded-2xl transition-all duration-200 ${
                                    isHighlighted
                                        ? 'bg-[#2D2D2D] border border-transparent text-white hover:bg-[#363636]'
                                        : 'bg-[#242424] border border-white/5 text-white hover:bg-[#2A2A2A] hover:border-white/10'
                                }`}>
                                    {/* Faint giant background number in bottom-right */}
                                    <span className="absolute -bottom-10 -right-6 font-[var(--font-vollkorn)] text-[220px] font-black pointer-events-none select-none leading-none z-0 text-white/[0.02]">
                                        {index + 1}
                                    </span>
 
                                    {/* Card Header with Icon & Title */}
                                    <div className="flex items-center gap-3.5 mb-5 relative z-10">
                                        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 [&>svg]:w-5.5 [&>svg]:h-5.5 [&>svg]:text-[#F7C429] ${
                                            isHighlighted ? 'border-transparent bg-[#F7C429]/10' : 'border-white/10 bg-white/5'
                                        }`}>
                                            {service.icon}
                                        </div>
                                        <h3 className="font-[var(--font-vollkorn)] text-[17px] sm:text-lg font-bold leading-snug text-white">
                                            {service.title}
                                        </h3>
                                    </div>
 
                                    {/* Description */}
                                    <p className="font-[var(--font-inter)] text-[15px] sm:text-base leading-relaxed flex-grow relative z-10 text-white/80">
                                        {service.description}
                                    </p>
 
                                    {/* Stat Footer */}
                                    {service.stat && (
                                        <div className="mt-6 pt-4 border-t border-white/15 relative z-10">
                                            <span className="font-[var(--font-vollkorn)] text-2xl sm:text-3xl font-bold block text-[#F7C429] tabular-nums">
                                                {service.stat.value}
                                            </span>
                                            <span className="font-[var(--font-inter)] text-sm font-semibold uppercase tracking-wider block mt-1 text-white/70">
                                                {service.stat.label}
                                            </span>
                                            {service.serviceHref && (
                                                <Link
                                                    href={service.serviceHref}
                                                    className="inline-flex items-center gap-1.5 mt-4 text-[15px] font-[var(--font-inter)] font-bold text-[#F7C429] hover:text-white transition-colors group"
                                                >
                                                    <span>{service.serviceLabel}</span>
                                                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            )}
                                            {service.guideLink && (
                                                <Link
                                                    href={service.guideLink.href}
                                                    className="inline-flex items-center gap-1.5 mt-2 block text-sm font-[var(--font-inter)] font-medium text-white/70 hover:text-white transition-colors group"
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
