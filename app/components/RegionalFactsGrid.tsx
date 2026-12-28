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
    <section id="geo-fakten" className="scroll-mt-24 py-20 md:py-28 bg-[#F5EFE6] text-[#1C1C1C] border-y border-[#1C1C1C]/12 relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <ScrollReveal animation="reveal-up" className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1C1C1C]/62 mb-3.5">
            <Sparkles className="w-4 h-4 text-[#B58412] shrink-0" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2
            className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] tracking-[-0.03em] leading-[1.08] mb-4"
            style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
          >
            {title}
          </h2>
          <p className="font-[var(--font-geist)] text-[#1C1C1C]/74 text-base sm:text-lg leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, idx) => (
            <div
              key={item.title}
              className="group rounded-2xl bg-white p-7 flex flex-col justify-between border border-transparent hover:border-[#11100E] hover:bg-[#11100E] hover:text-[#F5EFE6] transition-all duration-300 shadow-[0_12px_32px_-20px_rgba(17,16,14,0.12)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-[var(--font-geist)] text-xs font-bold tracking-[0.22em] text-[#B58412] group-hover:text-[#F7C429] tabular-nums transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="inline-block text-[11px] font-[var(--font-geist)] font-semibold uppercase tracking-[0.14em] text-[#1C1C1C]/72 bg-[#F5EFE6] group-hover:bg-[#F7C429]/14 group-hover:text-[#F7C429] px-2.5 py-1 rounded-lg transition-colors">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-[var(--font-geist)] font-semibold text-[#1C1C1C] group-hover:text-[#F5EFE6] text-lg sm:text-xl leading-snug tracking-[-0.02em] mb-3 transition-colors">
                  {item.title}
                </h3>
                <p className="font-[var(--font-geist)] text-[#1C1C1C]/74 group-hover:text-[#F5EFE6]/78 text-[15px] leading-relaxed mb-6 transition-colors">
                  {item.answer}
                </p>
              </div>
              <div className="pt-3.5 border-t border-[#1C1C1C]/10 group-hover:border-white/12 flex items-center gap-2 text-sm font-[var(--font-geist)] font-semibold text-[#1C1C1C] group-hover:text-[#F5EFE6] transition-colors">
                <CheckCircle2 className="w-4 h-4 text-[#B58412] group-hover:text-[#F7C429] shrink-0 transition-colors" aria-hidden="true" />
                <span>{item.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
