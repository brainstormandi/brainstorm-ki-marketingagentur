"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

// Docked, safe-area-aware mobile action bar that auto-hides over forms & footer
// so it never overlaps submit buttons, map legends, or footer links.
const StickyCTA = () => {
  const pathname = usePathname();
  const isHiddenPage =
    (pathname?.startsWith('/archiv-startseite') ||
      pathname?.startsWith('/preview-agency') ||
      pathname?.startsWith('/kontakt')) ??
    false;
  const [pastHero, setPastHero] = useState(false);
  const [overBlockedSection, setOverBlockedSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = ['#gratis-check', '#kontakt', 'footer']
      .map((sel) => document.querySelector(sel))
      .filter((el): el is Element => Boolean(el));

    if (!targets.length) return;

    const intersecting = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        });
        setOverBlockedSection(intersecting.size > 0);
      },
      { threshold: 0.05 },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  if (isHiddenPage) {
    return null;
  }

  const isVisible = pastHero && !overBlockedSection;

  return (
    <div
      aria-hidden={!isVisible}
      className={`sm:hidden fixed bottom-0 inset-x-0 z-40 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#F5EFE6]/94 backdrop-blur-md border-t border-[#1C1C1C]/12 shadow-[0_-10px_28px_-14px_rgba(28,28,28,0.18)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible ? 'translate-y-0' : 'translate-y-full pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <Link
          href="/#kontakt"
          tabIndex={isVisible ? 0 : -1}
          className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#F7C429] text-[#1C1C1C] border border-[#1C1C1C]/15 font-[var(--font-inter)] font-bold text-[14px] tracking-[0.02em] px-4 rounded-xl active:scale-[0.98] transition-transform no-underline"
        >
          <span className="truncate">Kostenloses Erstgespräch</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Link>
        <a
          href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
          tabIndex={isVisible ? 0 : -1}
          aria-label="Direkt anrufen"
          className="w-12 h-12 shrink-0 inline-flex items-center justify-center rounded-xl bg-[#1C1C1C] text-[#F7C429] active:scale-95 transition-transform"
        >
          <PhoneCall className="w-5 h-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default StickyCTA;
