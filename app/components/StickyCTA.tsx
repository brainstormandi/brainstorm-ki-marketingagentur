"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { PhoneCall } from 'lucide-react';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 420);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed bottom-4 left-4 z-40 sm:hidden pointer-events-none flex transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
    }`}>
      <Link
        href="/#kontakt"
        className="pointer-events-auto inline-flex items-center justify-center gap-2 min-h-[48px] w-max max-w-[calc(100vw-2rem)] bg-[#F7C429] text-[#1C1C1C] border border-[#1C1C1C]/15 font-bold py-3 px-5 rounded-full shadow-[0_8px_24px_-6px_rgba(28,28,28,0.28)] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C1C1C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]"
      >
        <PhoneCall className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
        <span className="truncate tracking-[0.06em] uppercase text-xs">Kostenloses Erstgespräch</span>
      </Link>
    </div>
  );
};
export default StickyCTA;
