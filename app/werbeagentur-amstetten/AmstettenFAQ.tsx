"use client";
import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

import { AMSTETTEN_FAQS } from './amstettenData';

const AmstettenFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-32 py-20 md:py-28 bg-[#F5EFE6] border-t border-[#1C1C1C]/10 relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ScrollReveal className="mb-14 text-center sm:text-left flex flex-col items-center sm:items-start max-w-2xl mx-auto sm:mx-0">
                    <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-[#EDE7DB] text-[#1C1C1C]/75 font-bold text-xs mb-6 uppercase tracking-widest border border-[#1C1C1C]/12">
                        <Sparkles className="w-3.5 h-3.5 text-[#F7C429]" />
                        Fragen & Fakten für Amstetten
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-geist)] font-medium text-[#1C1C1C] tracking-tight leading-[1.15]">
                        <span className="block">Häufige Fragen zu</span>
                        <span className="block text-[#1C1C1C]">
                            Webseite & Werbeagentur in Amstetten
                        </span>
                    </h2>
                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-lg mt-4 leading-relaxed">
                        Klare Antworten auf die wichtigsten Fragen zur Homepage-Erstellung, Preisen, Go-Live-Zeiten und Sichtbarkeit im Raum Amstetten.
                    </p>
                </ScrollReveal>

                <div className="space-y-0 border-t border-[#1C1C1C]/12">
                    {AMSTETTEN_FAQS.map((faq, index) => (
                        <ScrollReveal
                            key={index}
                            animation="reveal-up"
                            delay={index * 40}
                        >
                            <div className="group border-b border-[#1C1C1C]/12">
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:ring-inset"
                                    aria-expanded={openIndex === index}
                                    aria-controls={`faq-answer-${index}`}
                                >
                                    <h3 className={`font-[var(--font-geist)] font-medium text-lg sm:text-xl tracking-normal leading-snug transition-colors duration-200 ${openIndex === index ? 'text-[#1C1C1C] underline decoration-[#F7C429] decoration-2 underline-offset-4' : 'text-[#1C1C1C]/85 group-hover:text-[#1C1C1C]'}`}>
                                        {faq.question}
                                    </h3>
                                    <div className={`shrink-0 flex items-center justify-center mt-1 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#1C1C1C]' : 'text-[#1C1C1C]/60 group-hover:text-[#1C1C1C]/75'}`} aria-hidden="true">
                                        <ChevronDown className="w-6 h-6" strokeWidth={2} />
                                    </div>
                                </button>
                                <div
                                    id={`faq-answer-${index}`}
                                    role="region"
                                    className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0 mb-0'}`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="pb-4 sm:pb-6 text-[#1C1C1C]/80 leading-relaxed font-[var(--font-inter)] text-base sm:text-lg pr-4 sm:pr-16">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AmstettenFAQ;
