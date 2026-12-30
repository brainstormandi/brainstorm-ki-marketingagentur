"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const SALZBURG_FAQS = [
  {
    question: "Warum eine Webagentur für Salzburg aus der Ferne wählen?",
    answer: "In der digitalen Welt von heute zählt Kompetenz vor Postleitzahl. Wir kombinieren die Agilität und Innovationskraft einer KI-fokussierten Agentur mit der Zuverlässigkeit, die Salzburger Traditionsunternehmen schätzen. Durch effiziente Video-Calls sparst du Zeit und erhältst Ergebnisse auf Weltklasse-Niveau."
  },
  {
    question: "Ist Vor-Ort-Betreuung in Salzburg möglich?",
    answer: "Ja, für größere Projekte oder Strategie-Workshops kommen wir gerne in die Mozartstadt oder das Salzburger Umland. Die tägliche Abstimmung erfolgt jedoch hocheffizient digital, was die Projektdauer massiv verkürzt und die Kosten optimiert."
  },
  {
    question: "Wie hilft KI meinem Salzburger Unternehmen konkret?",
    answer: "Ob automatisierte Kundenanfragen, KI-generierte Fachartikel für dein SEO oder smarte Chatbots – wir implementieren Technologien, die deine Betriebskosten senken und gleichzeitig die Kundenerfahrung verbessern. Salzburg ist ein Innovations-Hub, und wir liefern die passenden Werkzeuge dazu."
  },
  {
    question: "Bietet ihr spezielles SEO für die Region Salzburg an?",
    answer: "Absolut. Wir optimieren deine Webseite gezielt auf lokale Suchanfragen (Local SEO), damit du in Salzburg und Umgebung von deiner Zielgruppe gefunden wirst, wenn diese nach deinen Dienstleistungen sucht. Dazu nutzen wir modernste Schema-Daten und KI-gestützte Content-Strategien."
  }
];

const SalzburgFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-32 py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] border-t border-white/12 relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(247,196,41,0.09),transparent_48%)]" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ScrollReveal className="mb-14 text-center sm:text-left flex flex-col items-center sm:items-start max-w-2xl mx-auto sm:mx-0">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-lg bg-[#F7C429]/14 text-[#F7C429] font-[var(--font-geist)] font-bold text-xs mb-6 uppercase tracking-[0.18em] border border-[#F7C429]/35">Antworten für Salzburg
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.028em] leading-[1.1] py-1">
                        <span className="block">Häufige Fragen</span>
                        <span className="block text-[#F7C429]">zum Standort Salzburg.</span>
                    </h2>
                </ScrollReveal>

                <div className="space-y-0 border-t border-white/12">
                    {SALZBURG_FAQS.map((faq, index) => (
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

export default SalzburgFAQ;
