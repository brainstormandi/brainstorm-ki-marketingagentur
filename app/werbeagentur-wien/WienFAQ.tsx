"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const WIEN_FAQS = [
  {
    question: "Warum eine Werbeagentur aus Niederösterreich für ein Wiener Unternehmen?",
    answer: "Viele Webagenturen in Wien rufen hohe Großstadt-Stundensätze auf, bei gleichzeitig träger Projektbetreuung. Bei uns profitierst du vom perfekten Mix: Wir sind schnell, extrem innovativ durch KI-Technologien und bieten dir oberste Qualität zu fairen Konditionen."
  },
  {
    question: "Können Web-Projekte rein digital abgewickelt werden?",
    answer: "Absolut. Unsere Video-Calls und digitalen Abstimmungstools laufen derart reibungslos, dass viele unserer Kunden – sei es in der Inneren Stadt, in Floridsdorf oder im Speckgürtel Mödling – unsere Performance schätzen, ohne zeitraubende Jour-Fixe Termine vor Ort in Wien wahrnehmen zu müssen. Dennoch stehen wir auf Wunsch für Kick-Offs physisch bereit."
  },
  {
    question: "Wie optimiert ihr für den umkämpften Wiener Suchmaschinen-Markt?",
    answer: "In Wien reicht 'ein bisschen SEO' nicht. Wir konzipieren Webseiten mit perfekter technischer Performance, Schema.org Local Business Implementierungen und semantisch extrem starken Inhalten. Deine Seite kommuniziert direkt mit KIs wie ChatGPT und den Google Algorithmen, um dich lokal sichtbar zu machen."
  },
  {
    question: "Bietet ihr auch die Erstellung von KI-Chatbots für Wiener KMUs an?",
    answer: "Ja, smarte Automatisierungen wie KI-Chatbots gehören zu unserer Kernkompetenz. Damit qualifizierst du Besucher deiner Homepage vor, beantwortest Standardfragen automatisch und holst qualifizierte Leads für dein Unternehmen rein."
  }
];

const WienFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-32 py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] border-t border-white/12 relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(247,196,41,0.09),transparent_48%)]" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ScrollReveal className="mb-14 text-center sm:text-left flex flex-col items-center sm:items-start max-w-2xl mx-auto sm:mx-0">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-lg bg-[#F7C429]/14 text-[#F7C429] font-[var(--font-geist)] font-bold text-xs mb-6 uppercase tracking-[0.18em] border border-[#F7C429]/35">Fragen aus der Metropolregion
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.028em] leading-[1.1] py-1">
                        <span className="block">Exzellenz für</span>
                        <span className="block text-[#F7C429]">den Wiener Raum.</span>
                    </h2>
                    
                </ScrollReveal>

                <div className="space-y-0 border-t border-white/12">
                    {WIEN_FAQS.map((faq, index) => (
                        <ScrollReveal key={index} animation="reveal-up" delay={index * 50}>
                            <div className="group border-b border-white/12">
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    aria-expanded={openIndex === index}
                                    className="w-full py-4 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:ring-inset"
                                >
                                    <h3 className={`font-[var(--font-geist)] font-semibold text-lg sm:text-xl tracking-normal leading-snug transition-colors duration-200 ${openIndex === index ? 'text-[#F7C429]' : 'text-[#F5EFE6] group-hover:text-[#F7C429]'}`}>
                                        {faq.question}
                                    </h3>
                                    <div className={`shrink-0 flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#F7C429]' : 'text-[#F7C429]/80 group-hover:text-[#F7C429]'}`}>
                                        <ChevronDown className="w-6 h-6" strokeWidth={2} />
                                    </div>
                                </button>
                                <div className={`grid transition-all duration-500 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0 mb-0'}`}>
                                    <div className="overflow-hidden">
                                        <div className="pb-4 sm:pb-6 text-[#F5EFE6]/78 leading-relaxed font-[var(--font-geist)] text-base sm:text-lg pr-4 sm:pr-16">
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

export default WienFAQ;
