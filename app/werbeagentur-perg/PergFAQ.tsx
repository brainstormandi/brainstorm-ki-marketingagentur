"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const PERG_FAQS = [
  {
    question: "Warum reicht eine günstige Baukasten-Homepage in der Region Perg heute oft nicht mehr?",
    answer: "Weil der Markt im Machland und Mühlviertel hart umkämpft ist. Potenzielle Kunden oder neue Mitarbeiter entscheiden online in Millisekunden. Wenn deine Webseite langsam lädt, auf Smartphones schlecht funktioniert oder unprofessionell wirkt, wechseln Besucher im Raum Perg sofort und unwiederbringlich zu deinen Mitbewerbern."
  },
  {
    question: "Arbeitest du als Online Agentur auch persönlich mit Betrieben im Bezirk?",
    answer: "Ja! Virtuelle Effizienz ist gut, echte Nähe ist besser. Unser Außendienst ist im Gebiet Machland, Perg und bis nach Grein flexibel unterwegs. Wir lieben es, Webdesign-Ziele bei einem Kaffee direkt mit dir am Tisch zu skizzieren oder effizient via Video-Call abzuklären."
  },
  {
    question: "Müssen wir die Texte für die neue Homepage selbst schreiben?",
    answer: "Nein, ganz im Gegenteil. Als KI-Vorreiter nutzen wir als Werbeagentur modernste Technologien, um verkaufspsychologisch optimierte und branchenspezifische Inhalte für deine Region zu kreieren. Wir nehmen dir also die lästige Textarbeit vollständig ab."
  },
  {
    question: "Ich haben bereits eine in die Jahre gekommene Webseite. Bietest du Relaunches an?",
    answer: "Selbstverständlich. Wir analysieren deine alte Homepage, retten was für Google wichtig ist (Rankings), und verpacken den Rest in ein extrem schnelles, völlig neues und vor allem konvertierendes Web-Gewand."
  }
];

const PergFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-32 py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] border-t border-white/12 relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(247,196,41,0.09),transparent_48%)]" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ScrollReveal className="mb-14 text-center sm:text-left flex flex-col items-center sm:items-start max-w-2xl mx-auto sm:mx-0">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-lg bg-[#F7C429]/14 text-[#F7C429] font-[var(--font-geist)] font-bold text-xs mb-6 uppercase tracking-[0.18em] border border-[#F7C429]/35">Transparenz für das Machland
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.028em] leading-[1.1] py-1">
                        <span className="block">Fragen & Antworten</span>
                        <span className="block text-[#F7C429]">zu deiner neuen Homepage.</span>
                    </h2>
                    
                </ScrollReveal>

                <div className="space-y-0 border-t border-white/12">
                    {PERG_FAQS.map((faq, index) => (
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

export default PergFAQ;
