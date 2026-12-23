"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from './ScrollReveal';
import { ArrowRight } from 'lucide-react';

// ally.co Section 4: "We believe making accessibility simple..." — BRIGHT YELLOW SECTION
const Founder = () => {
    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": "https://ki-marketingagentur.jetzt/#andi-sturm",
        "name": "Andi Sturm",
        "jobTitle": "Gründer & Visionär",
        "worksFor": {
            "@type": "Organization",
            "@id": "https://ki-marketingagentur.jetzt/#organization",
            "name": "BrainStorm KI Werbeagentur"
        },
        "sameAs": ["https://www.linkedin.com/in/brainstorm-andi/"],
        "knowsAbout": ["Generative Engine Optimization (GEO)", "Web Development", "Digital Marketing", "Automation", "SEO Agentur Niederösterreich", "Werbeagentur Website", "Website Werbeagentur", "Suchmaschinenoptimierung Niederösterreich", "Webagentur"]
    };

    return (
        <section id="agentur" className="scroll-mt-20 bg-[#F7C429] text-[#1C1C1C] pt-16 md:pt-24 pb-0 relative">
            <div id="about" className="sr-only" aria-hidden="true" />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 pb-0">
                {/* ── TOP: BIG BELIEF STATEMENT ── */}
                <div className="mb-10 md:mb-14">
                    <ScrollReveal animation="reveal-up">
                        <h2
                            className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-[1.1] max-w-4xl"
                            style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
                        >
                            KI ist das Werkzeug,<br />
                            <span className="italic font-normal text-[#1C1C1C]/75">Marketing bleibt unser Handwerk.</span>
                        </h2>
                    </ScrollReveal>
                </div>

                {/* ── BOTTOM: FOUNDER PHOTO + BIO (photo aligned at absolute bottom) ── */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">

                    {/* Photo - self-end and pb-0 makes it align with the bottom margin of the section */}
                    <ScrollReveal animation="reveal-right" className="md:col-span-5 self-end">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl">
                            <Image
                                src="/bilder/andi-sturm.png"
                                alt="Andi Sturm – Gründer BrainStorm KI Werbeagentur"
                                fill
                                className="object-cover object-top"
                                priority
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                    </ScrollReveal>

                    {/* Bio column - elements stacked vertically (untereinander) */}
                    <div className="md:col-span-6 md:col-start-7 flex flex-col gap-6 pb-16 md:pb-24">
                        <ScrollReveal animation="reveal-left" delay={100} className="flex flex-col gap-6">
                            <div>
                                <h3 className="font-[var(--font-vollkorn)] text-xl font-semibold text-[#1C1C1C] mb-1">
                                    Andi Sturm
                                </h3>
                                <p className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/75 mb-5">
                                    Gründer &amp; Visionär
                                </p>
                                <p className="font-[var(--font-inter)] text-[#1C1C1C] text-base leading-relaxed mb-6 max-w-[65ch]">
                                    Hallo, ich bin Andi Sturm. Seit über 32 Jahren begleite ich <Link href="/#standorte" className="font-semibold text-[#1C1C1C] underline decoration-[#1C1C1C]/40 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Betriebe in Österreich</Link> dabei, sichtbarer und erfolgreicher zu werden.
                                </p>
                                <p className="font-[var(--font-inter)] text-[#1C1C1C]/85 text-base leading-relaxed mb-8 max-w-[65ch]">
                                    KI kann Code und Text generieren. Aber KI versteht <strong className="font-bold text-[#1C1C1C]">weder den regionalen Markt noch deine Kunden</strong>. Ich verbinde die <Link href="/blog/warum-ki-im-marketing-dich-nicht-ersetzt" className="font-bold text-[#1C1C1C] underline decoration-[#1C1C1C]/40 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">Schnelligkeit modernster KI-Tools</Link> mit über drei Jahrzehnten <strong className="font-bold text-[#1C1C1C]">echter Unternehmer- und Marketingerfahrung</strong>.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-4">
                                <Link href="/kontakt" className="btn-dark text-[15px] xl:text-[17px] py-2.5 px-6 w-max">
                                    Kontakt aufnehmen <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/ueber-uns"
                                    className="inline-flex items-center gap-1.5 font-[var(--font-inter)] text-[15px] xl:text-[17px] font-bold text-[#1C1C1C] underline decoration-[#1C1C1C]/45 decoration-2 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors"
                                >
                                    <span>Mehr über Andi &amp; BrainStorm</span>
                                    <ArrowRight className="w-4 h-4 shrink-0" />
                                </Link>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal animation="reveal-left" delay={200}>
                            <div className="border-l-2 border-[#1C1C1C]/20 pl-6 py-2 mt-8">
                                <p className="font-[var(--font-vollkorn)] italic text-[#1C1C1C] text-xl leading-relaxed">
                                    „Sichtbarkeit schafft Erfolg. Aber nur Relevanz schafft Vertrauen.“
                                </p>
                                <span className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-widest text-[#1C1C1C]/75 mt-3 block">
                                    — Andi Sturm
                                </span>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Founder;
