"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import type { IndustryFAQItem } from '../data/industriesData';

interface IndustryFAQProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  faqs: IndustryFAQItem[];
}

const IndustryFAQ = ({ eyebrow, title, titleAccent, subtitle, faqs }: IndustryFAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 md:py-28 bg-[#11100E]/74 text-[#F5EFE6] border-t border-white/12 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(247,196,41,0.09),transparent_48%)]"
      />
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <ScrollReveal className="mb-14 max-w-2xl">
          <span className="font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.2em] text-[#F7C429] mb-4 block">
            {eyebrow}
          </span>
          <h2
            className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(1.85rem, 3.5vw, 3rem)' }}
          >
            {title}{' '}
            <span className="font-normal text-[#F5EFE6]/62">
              {titleAccent}
            </span>
          </h2>
          <p className="font-[var(--font-geist)] text-[#F5EFE6]/74 text-base sm:text-lg mt-4 leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        <div className="border-t border-white/12">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={faq.question} animation="reveal-up" delay={index * 30}>
                <div className="group border-b border-white/12">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:ring-inset"
                    aria-expanded={isOpen}
                    aria-controls={`industry-faq-answer-${index}`}
                  >
                    <h3
                      className={`font-[var(--font-geist)] font-semibold text-lg sm:text-xl leading-snug transition-colors duration-200 ${
                        isOpen
                          ? 'text-[#F7C429]'
                          : 'text-[#F5EFE6] group-hover:text-[#F7C429]'
                      }`}
                    >
                      {faq.question}
                    </h3>
                    <div
                      className={`shrink-0 flex items-center justify-center mt-0.5 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#F7C429]' : 'text-[#F7C429]/80 group-hover:text-[#F7C429]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-5 h-5" strokeWidth={2} />
                    </div>
                  </button>
                  <div
                    id={`industry-faq-answer-${index}`}
                    role="region"
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mb-6' : 'grid-rows-[0fr] opacity-0 mb-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-2 sm:pb-3 text-[#F5EFE6]/78 leading-relaxed font-[var(--font-geist)] text-base sm:text-lg pr-4 sm:pr-12">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default IndustryFAQ;
