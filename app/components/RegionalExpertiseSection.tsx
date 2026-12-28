import React from 'react';
import {
  Building2,
  MapPin,
  Brain,
  TrendingUp,
  Zap,
  Handshake,
  Monitor,
  Globe,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export type RegionalExpertiseIconKey =
  | 'building'
  | 'map'
  | 'brain'
  | 'trending'
  | 'zap'
  | 'handshake'
  | 'monitor'
  | 'globe';

export interface RegionalExpertiseCard {
  title: string;
  desc: string;
  iconKey: RegionalExpertiseIconKey;
}

interface RegionalExpertiseSectionProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  intro: string;
  cards: [
    RegionalExpertiseCard,
    RegionalExpertiseCard,
    RegionalExpertiseCard,
    RegionalExpertiseCard,
  ];
}

const ICONS: Record<RegionalExpertiseIconKey, React.ReactNode> = {
  building: <Building2 className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  map: <MapPin className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  brain: <Brain className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  trending: <TrendingUp className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  zap: <Zap className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  handshake: <Handshake className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  monitor: <Monitor className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
  globe: <Globe className="w-5 h-5 text-[#F7C429]" aria-hidden="true" />,
};

export default function RegionalExpertiseSection({
  eyebrow,
  title,
  titleAccent,
  intro,
  cards,
}: RegionalExpertiseSectionProps) {
  return (
    <section className="relative py-20 md:py-28 bg-[#11100E]/70 text-[#F5EFE6] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(247,196,41,0.10),transparent_48%),radial-gradient(circle_at_84%_82%,rgba(181,132,18,0.08),transparent_42%)]"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal animation="reveal-right" className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full border-2 border-[#F7C429] shadow-[0_0_10px_rgba(247,196,41,0.65)] shrink-0"
              />
              <span className="font-[var(--font-geist)] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#F7C429]">
                {eyebrow}
              </span>
            </div>
            <h2
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.08] tracking-[-0.03em] mb-6"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
            >
              {title}{' '}
              <span className="font-normal text-[#F5EFE6]/62">
                {titleAccent}
              </span>
            </h2>
            <p className="font-[var(--font-geist)] text-[#F5EFE6]/76 text-base sm:text-[17px] leading-relaxed">
              {intro}
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {cards.map((item, idx) => (
              <ScrollReveal key={item.title} animation="reveal-up" delay={idx * 70} className="h-full">
                <div className="group h-full rounded-2xl bg-[#161513]/82 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between border border-transparent hover:border-[#F7C429]/75 hover:bg-[#1B1916] transition-all duration-300 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.7)]">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="font-[var(--font-geist)] text-xs font-bold tracking-[0.22em] text-[#F7C429] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-[#F7C429]/12 flex items-center justify-center shrink-0">
                        {ICONS[item.iconKey]}
                      </div>
                    </div>
                    <h3 className="font-[var(--font-geist)] text-xl font-semibold text-[#F5EFE6] group-hover:text-[#F7C429] leading-snug tracking-[-0.02em] mb-2 transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-[var(--font-geist)] text-[15px] text-[#F5EFE6]/76 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
