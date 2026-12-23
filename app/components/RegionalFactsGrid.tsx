import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export interface RegionalFactItem {
  badge: string;
  title: string;
  answer: string;
  highlight: string;
}

interface RegionalFactsGridProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  items: RegionalFactItem[];
}

export default function RegionalFactsGrid({
  eyebrow = 'Kompakt für Entscheider & KI-Suche (GEO)',
  title,
  subtitle,
  items,
}: RegionalFactsGridProps) {
  return (
    <section className="py-20 md:py-28 bg-white border-t border-[#1C1C1C]/10 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <ScrollReveal animation="reveal-up" className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#F7C429]/15 text-[#1C1C1C] font-bold text-xs sm:text-[13px] mb-4 uppercase tracking-[0.14em] border border-[#F7C429]/40">
            <Sparkles className="w-4 h-4 text-[#1C1C1C] shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2
            className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] tracking-tight leading-tight mb-4"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
          >
            {title}
          </h2>
          <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-base sm:text-lg leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="p-7 bg-[#F5EFE6] rounded-2xl border border-[#D6CFC5] hover:border-[#F7C429] flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="inline-block text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#1C1C1C]/75 bg-white px-3 py-1 rounded-full mb-3.5 border border-[#1C1C1C]/10">
                  {item.badge}
                </span>
                <h3 className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] text-lg sm:text-xl leading-snug mb-3">
                  {item.title}
                </h3>
                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-base leading-relaxed mb-5">
                  {item.answer}
                </p>
              </div>
              <div className="pt-3.5 border-t border-[#1C1C1C]/10 flex items-center gap-2 text-sm sm:text-[15px] font-bold text-[#1C1C1C]">
                <CheckCircle2 className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                <span>{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
