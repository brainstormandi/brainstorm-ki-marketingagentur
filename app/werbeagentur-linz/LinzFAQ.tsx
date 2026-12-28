"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const LINZ_FAQS = [
  {
    question: "Warum BrainStorm KI statt einer lokalen Linzer Werbeagentur?",
    answer: "In Linz gibt es viele klassische Agenturen. Was uns unterscheidet, ist die konsequente Einbindung von künstlicher Intelligenz in den Webdesign-Prozess. Dadurch sind wir nicht nur schneller, sondern bauen Homepages, die bei Google extrem gut ranken und durch konvertierungsoptimierte Texte mehr Anfragen generieren als klassische Websites."
  },
  {
    question: "Wo liegt der Schwerpunkt deiner Webprojekte im Raum Linz?",
    answer: "Wir betreuen vom hochspezialisierten KMU in der Linzer Industriezeile bis hin zum modernen Dienstleister in Urfahr. Jeder Betrieb braucht heute eine digitale Infrastruktur, die Leads qualifiziert und Mitarbeiter anzieht. Genau das bauen wir."
  },
  {
    question: "Bietest du auch regelmäßige Vor-Ort-Meetings im Zentralraum OÖ?",
    answer: "Ja. Dank unserer Nähe (aus dem Mostviertel via A1) sind wir rasch in Linz. Viele unserer Kunden schätzen die Kombination aus effizienten Video-Calls für das Tagesgeschäft und strategischen, tiefgreifenden Terminen direkt an deren Firmenstandort."
  },
  {
    question: "Was bringt mir eine KI-Agentur bei der Suche nach Fachkräften in Linz?",
    answer: "Der Fachkräftemangel in Linz ist massiv. Wir konzipieren dezidierte Recruiting-Funnel und Karriere-Websites. Durch psychologisch fundiertes Copywriting und moderne Bewerbungsprozesse (z.B. One-Click-Bewerber-Bots) holen wir deine Traumkandidaten direkt auf dein Smartphone."
  }
];

const LinzFAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="scroll-mt-32 py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] border-t border-white/12 relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(247,196,41,0.09),transparent_48%)]" />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ScrollReveal className="mb-14 text-center sm:text-left flex flex-col items-center sm:items-start max-w-2xl mx-auto sm:mx-0">
                    <div className="inline-flex items-center px-4 py-1.5 rounded-lg bg-[#F7C429]/14 text-[#F7C429] font-[var(--font-geist)] font-bold text-xs mb-6 uppercase tracking-[0.18em] border border-[#F7C429]/35">dein Vorsprung in OÖ
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] tracking-[-0.028em] leading-[1.1] py-1">
                        <span className="block">Häufige Fragen</span>
                        <span className="block text-[#F7C429]">für den Linzer Markt.</span>
                    </h2>
                    
                </ScrollReveal>

                <div className="space-y-0 border-t border-white/12">
                    {LINZ_FAQS.map((faq, index) => (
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

export default LinzFAQ;
