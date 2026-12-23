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
    <section className="py-20 md:py-28 bg-[#EDE7DB] border-y border-[#1C1C1C]/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal animation="reveal-right" className="lg:col-span-5">
            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
              {eyebrow}
            </span>
            <h2
              className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight mb-6"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
            >
              {title}{' '}
              <span className="font-[var(--font-vollkorn)] italic font-normal text-[#1C1C1C]/70">
                {titleAccent}
              </span>
            </h2>
            <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base sm:text-[17px] leading-relaxed">
              {intro}
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {cards.map((item, idx) => (
              <ScrollReveal key={item.title} animation="reveal-up" delay={idx * 70} className="h-full">
                <div className="h-full p-6 sm:p-7 bg-white rounded-2xl border border-[#D6CFC5] shadow-xs hover:border-[#F7C429] transition-colors flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-[#1C1C1C] flex items-center justify-center mb-4 shrink-0">
                    {ICONS[item.iconKey]}
                  </div>
                  <h3 className="font-[var(--font-vollkorn)] text-xl font-bold text-[#1C1C1C] leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="font-[var(--font-inter)] text-[15px] sm:text-base text-[#1C1C1C]/80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
