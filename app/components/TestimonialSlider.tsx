"use client";
import React, { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS, GOOGLE_REVIEW_LINK } from '../constants';

interface TestimonialSliderProps {
    theme?: 'agency' | 'classic';
    initialAuthor?: string;
}

const TestimonialSlider = ({ theme = 'agency', initialAuthor }: TestimonialSliderProps) => {
    const isAgency = theme === 'agency';
    const startIdx = initialAuthor
        ? Math.max(0, TESTIMONIALS.findIndex((t) => t.name === initialAuthor))
        : 0;
    const [activeIndex, setActiveIndex] = useState(startIdx);
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(true);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
    
    const touchStartXRef = useRef<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
        setIsHovered(true);
    };

    const handleTouchCancel = () => {
        setIsHovered(false);
        touchStartXRef.current = null;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        setIsHovered(false);
        if (touchStartXRef.current === null) return;
        
        const touchEndX = e.changedTouches[0].clientX;
        const diffX = touchStartXRef.current - touchEndX;
        const minSwipeDistance = 50; // min distance in px
        
        if (diffX > minSwipeDistance) {
            // Swipe left -> Next
            setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
        } else if (diffX < -minSwipeDistance) {
            // Swipe right -> Prev
            setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
        }
        
        touchStartXRef.current = null;
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') {
            setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
        } else if (e.key === 'ArrowLeft') {
            setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
        }
    };

    // Track viewport & reduced-motion preference
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);

        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const rafId = requestAnimationFrame(() => {
            setPrefersReducedMotion(mq.matches);
        });
        const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mq.addEventListener('change', onMotionChange);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', checkMobile);
            mq.removeEventListener('change', onMotionChange);
        };
    }, []);

    // Auto-play interval (paused on hover or reduced motion)
    useEffect(() => {
        if (isHovered || prefersReducedMotion) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [isHovered, prefersReducedMotion]);

    // Calculate position & 3D Coverflow styling for each card
    const getCardStyle = (index: number) => {
        let diff = index - activeIndex;
        const len = TESTIMONIALS.length;
        if (diff > len / 2) diff -= len;
        if (diff < -len / 2) diff += len;

        const isActive = diff === 0;
        const isLeft = diff === -1;
        const isRight = diff === 1;

        if (isMobile) {
            if (isActive) {
                return {
                    transform: 'translate3d(0, 0, 0) scale(1)',
                    opacity: 1,
                    zIndex: 10,
                    pointerEvents: 'auto' as const,
                };
            } else {
                return {
                    transform: `translate3d(${diff > 0 ? '100%' : '-100%'}, 0, 0) scale(0.8)`,
                    opacity: 0,
                    zIndex: 0,
                    pointerEvents: 'none' as const,
                };
            }
        }

        // Desktop 3D Coverflow Transforms - Lower perspective and deep arc transforms (Y-rotation, Z-rotation, Y-translation)
        if (isActive) {
            return {
                transform: 'translate3d(0, 0, 0) scale(1) rotateY(0deg) rotateZ(0deg)',
                opacity: 1,
                zIndex: 10,
                pointerEvents: 'auto' as const,
            };
        } else if (isLeft) {
            return {
                transform: 'translate3d(-80%, 12px, -180px) scale(0.8) rotateY(32deg) rotateZ(-3.5deg)',
                opacity: 0.65,
                zIndex: 5,
                pointerEvents: 'auto' as const,
                cursor: 'pointer',
            };
        } else if (isRight) {
            return {
                transform: 'translate3d(80%, 12px, -180px) scale(0.8) rotateY(-32deg) rotateZ(3.5deg)',
                opacity: 0.65,
                zIndex: 5,
                pointerEvents: 'auto' as const,
                cursor: 'pointer',
            };
        } else {
            return {
                transform: `translate3d(${diff > 0 ? '130%' : '-130%'}, 20px, -260px) scale(0.68) rotateY(0deg) rotateZ(0deg)`,
                opacity: 0,
                zIndex: 0,
                pointerEvents: 'none' as const,
            };
        }
    };

    return (
        <div
            className="relative w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center select-none touch-pan-y"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
            onKeyDown={handleKeyDown}
            role="region"
            aria-roledescription="Karussell"
            aria-label="Kundenbewertungen"
        >
            {/* ── 3D SLIDER VIEWPORT ── */}
            <div className="relative w-full h-[470px] md:h-[460px] flex items-center justify-center overflow-visible md:perspective-[900px]">
                <div className="relative w-full max-w-[340px] md:max-w-[370px] h-[400px] flex items-center justify-center transform-style-3d overflow-visible">
                    {TESTIMONIALS.map((t, index) => {
                        let diff = index - activeIndex;
                        const len = TESTIMONIALS.length;
                        if (diff > len / 2) diff -= len;
                        if (diff < -len / 2) diff += len;
                        if (Math.abs(diff) > 2) return null;

                        const style = getCardStyle(index);
                        const isCenter = index === activeIndex;

                        return (
                            <a
                                key={index}
                                href={GOOGLE_REVIEW_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={style}
                                tabIndex={isCenter ? 0 : -1}
                                onClick={(e) => {
                                    // If clicking side card, move to it instead of navigating to Google
                                    if (!isCenter) {
                                        e.preventDefault();
                                        setActiveIndex(index);
                                    }
                                }}
                                className={`absolute inset-0 p-6 md:p-7 flex flex-col justify-between rounded-2xl border transition-all duration-500 ease-out ${
                                    isAgency
                                        ? isCenter
                                            ? 'bg-[#F7C429] border-[#F7C429] text-[#11100E] shadow-[0_24px_60px_-20px_rgba(247,196,41,0.28)]'
                                            : 'bg-[#161513]/88 backdrop-blur-md border-transparent text-[#F5EFE6] hover:border-[#F7C429]/75 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.75)]'
                                        : isCenter
                                        ? 'bg-[#F7C429] border-[#F7C429] text-[#1C1C1C] shadow-sm'
                                        : 'bg-white border-[#D6CFC5] text-[#1C1C1C] hover:border-[#1C1C1C]/35 shadow-sm'
                                }`}
                                aria-label={`Google Bewertung von ${t.name} lesen`}
                            >
                                {/* Giant watermark closing quote */}
                                <span
                                    className={`absolute bottom-6 right-8 ${
                                        isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-vollkorn)]'
                                    } text-[120px] font-bold pointer-events-none select-none leading-none z-0 ${
                                        isAgency
                                            ? isCenter
                                                ? 'text-[#11100E]/[0.06]'
                                                : 'text-white/[0.04]'
                                            : isCenter
                                            ? 'text-[#1C1C1C]/[0.05]'
                                            : 'text-[#1C1C1C]/[0.03]'
                                    }`}
                                >
                                    ”
                                </span>

                                <div className="relative z-10 flex flex-col h-full justify-between">
                                    <div>
                                        {/* Card Top Header */}
                                        <div className="flex items-center justify-between gap-4 mb-4">
                                            {/* Quote Icon Square */}
                                            <div
                                                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                                                    isAgency
                                                        ? isCenter
                                                            ? 'bg-[#11100E]/12 text-[#11100E]'
                                                            : 'bg-[#F7C429]/14 text-[#F7C429]'
                                                        : isCenter
                                                        ? 'bg-[#1C1C1C]/10 text-[#1C1C1C]'
                                                        : 'bg-[#F7C429]/10 text-[#F7C429]'
                                                }`}
                                            >
                                                <span
                                                    className={`${
                                                        isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-vollkorn)]'
                                                    } text-2xl font-black leading-none mt-1.5`}
                                                >
                                                    “
                                                </span>
                                            </div>

                                            {/* Verified Pill */}
                                            <span
                                                className={`px-2.5 py-0.5 ${
                                                    isAgency ? 'rounded-lg font-[var(--font-geist)]' : 'rounded-full'
                                                } border text-xs font-bold uppercase tracking-widest ${
                                                    isAgency
                                                        ? isCenter
                                                            ? 'bg-[#11100E] text-[#F7C429] border-[#11100E]'
                                                            : 'border-transparent bg-white/8 text-[#F5EFE6]/72'
                                                        : isCenter
                                                        ? 'border-[#1C1C1C]/25 text-[#1C1C1C]/80'
                                                        : 'border-[#1C1C1C]/15 text-[#1C1C1C]/70'
                                                }`}
                                            >
                                                • Google Verified
                                            </span>
                                        </div>

                                        {/* Quote Text */}
                                        <p
                                            className={`${
                                                isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                                            } leading-relaxed ${
                                                isAgency
                                                    ? isCenter
                                                        ? 'text-[#11100E]'
                                                        : 'text-[#F5EFE6]/84'
                                                    : 'text-[#1C1C1C]'
                                            } ${
                                                isCenter
                                                    ? 'text-[14.5px] sm:text-[15.5px] md:text-[16px] line-clamp-[7]'
                                                    : 'text-sm sm:text-[15px] line-clamp-[8]'
                                            }`}
                                        >
                                            „{t.quote}“
                                        </p>
                                    </div>

                                    {/* Footer (Author + Stars) */}
                                    <div
                                        className={`mt-4 pt-3 flex items-end justify-between ${
                                            isAgency
                                                ? ''
                                                : 'border-t border-[#1C1C1C]/10'
                                        }`}
                                    >
                                        <div>
                                            <span
                                                className={`${
                                                    isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                                                } text-[15px] font-bold block leading-tight ${
                                                    isAgency
                                                        ? isCenter
                                                            ? 'text-[#11100E]'
                                                            : 'text-[#F5EFE6]'
                                                        : 'text-[#1C1C1C]'
                                                }`}
                                            >
                                                {t.name}
                                            </span>
                                            <span
                                                className={`${
                                                    isAgency ? 'font-[var(--font-geist)]' : 'font-[var(--font-inter)]'
                                                } text-xs font-bold uppercase tracking-wider block mt-1 tabular-nums ${
                                                    isAgency
                                                        ? isCenter
                                                            ? 'text-[#11100E]/72'
                                                            : 'text-[#F5EFE6]/75'
                                                        : isCenter
                                                        ? 'text-[#1C1C1C]/75'
                                                        : 'text-[#1C1C1C]/75'
                                                }`}
                                            >
                                                VOR {index % 3 === 0 ? '6' : index % 3 === 1 ? '4' : '12'} MONATEN • GOOGLE
                                            </span>
                                        </div>

                                        {/* Stars */}
                                        <div className="flex gap-0.5" aria-hidden="true">
                                            {[...Array(5)].map((_, s) => (
                                                <Star
                                                    key={s}
                                                    className={`w-3.5 h-3.5 ${
                                                        isCenter
                                                            ? isAgency
                                                                ? 'fill-[#11100E] text-[#11100E]'
                                                                : 'fill-[#1C1C1C] text-[#1C1C1C]'
                                                            : 'fill-[#F7C429] text-[#F7C429]'
                                                    }`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </a>
                        );
                    })}
                </div>
            </div>

            {/* ── CONTROLS (ARROWS & DOTS) ── */}
            <div className="flex items-center gap-4 sm:gap-6 mt-4 z-20">
                {/* Previous Arrow */}
                <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                    className={
                        isAgency
                            ? 'w-11 h-11 rounded-xl border border-transparent bg-[#161513]/88 flex items-center justify-center text-[#F5EFE6] hover:border-[#F7C429] hover:text-[#F7C429] active:scale-95 transition-all cursor-pointer'
                            : 'w-11 h-11 rounded-full border border-[#1C1C1C]/25 flex items-center justify-center text-[#1C1C1C] hover:bg-[#1C1C1C]/5 active:scale-95 transition-all cursor-pointer'
                    }
                    aria-label="Vorherige Bewertung"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Rolling Dots Indicator */}
                <div className="flex items-center gap-0.5 max-w-[240px] overflow-hidden py-1">
                    {TESTIMONIALS.map((_, idx) => {
                        // Display a rolling window of max 7 dots centered around activeIndex
                        const isVisible = Math.abs(idx - activeIndex) <= 3 || 
                                          (activeIndex < 3 && idx < 7) || 
                                          (activeIndex > TESTIMONIALS.length - 4 && idx >= TESTIMONIALS.length - 7);
                        if (!isVisible) return null;
                        
                        return (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveIndex(idx)}
                                className="min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
                                aria-label={`Gehe zu Bewertung ${idx + 1}`}
                                aria-current={idx === activeIndex ? 'true' : undefined}
                            >
                                <span
                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                        isAgency
                                            ? idx === activeIndex
                                                ? 'bg-[#F7C429] w-5'
                                                : 'bg-white/25 w-1.5 hover:bg-white/50'
                                            : idx === activeIndex
                                            ? 'bg-[#1C1C1C] w-4'
                                            : 'bg-[#1C1C1C]/30 w-1.5 hover:bg-[#1C1C1C]/55'
                                    }`}
                                />
                            </button>
                        );
                    })}
                </div>

                {/* Next Arrow */}
                <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                    className={
                        isAgency
                            ? 'w-11 h-11 rounded-xl border border-transparent bg-[#161513]/88 flex items-center justify-center text-[#F5EFE6] hover:border-[#F7C429] hover:text-[#F7C429] active:scale-95 transition-all cursor-pointer'
                            : 'w-11 h-11 rounded-full border border-[#1C1C1C]/25 flex items-center justify-center text-[#1C1C1C] hover:bg-[#1C1C1C]/5 active:scale-95 transition-all cursor-pointer'
                    }
                    aria-label="Nächste Bewertung"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};

export default TestimonialSlider;
