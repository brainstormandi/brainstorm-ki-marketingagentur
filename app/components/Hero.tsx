import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <section className="w-full bg-[#F5EFE6] overflow-hidden flex flex-col relative pt-4 sm:pt-8 lg:pt-0 lg:h-[calc(100vh-96px)] lg:min-h-[650px]">
            <link
                rel="preload"
                as="image"
                href="/video/werbeagentur-ki-video-3-poster.webp"
                type="image/webp"
            />
            
            {/* Video Background - full screen on desktop, compact 16:9 above text on mobile */}
            <div className="relative w-full aspect-[16/9] max-h-[195px] sm:max-h-none lg:max-h-none lg:absolute lg:inset-0 lg:w-full lg:h-full lg:aspect-auto z-0 order-1 lg:order-none">
                <video
                    autoPlay muted playsInline preload="metadata"
                    poster="/video/werbeagentur-ki-video-3-poster.webp"
                    aria-hidden="true"
                    className="w-full h-full object-cover object-[75%_center] sm:object-center"
                >
                    <source src="/video/werbeagentur-ki-video-3.webm" type="video/webm" />
                    <source src="/video/werbeagentur-ki-video-3.mp4" type="video/mp4" />
                </video>
                {/* linear gradient overlay: left solid cream #F5EFE5 fading to transparent right (desktop only) */}
                <div 
                    className="hidden lg:block absolute inset-0" 
                    style={{ 
                        background: 'linear-gradient(to right, #F5EFE5 0%, #F5EFE5 30%, rgba(245, 239, 229, 0.95) 45%, rgba(245, 239, 229, 0.6) 70%, transparent 100%)' 
                    }} 
                />
                {/* Subtle indicator bottom right: KI-generiert */}
                <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-6 px-2 py-0.5 rounded bg-black/35 backdrop-blur-xs text-[10px] font-[var(--font-inter)] font-normal text-white/65 border border-white/10 tracking-wider select-none z-10 pointer-events-none">
                    KI-generiert
                </span>
            </div>

            {/* Content Container (vertically centered on desktop, tight above-the-fold rhythm on mobile) */}
            <div className="relative z-10 w-full flex flex-col justify-start pt-4 pb-12 sm:pt-8 sm:pb-16 lg:absolute lg:inset-0 lg:h-full lg:justify-center lg:py-0 order-2 lg:order-none">
                <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-12 w-full">
                    <div className="max-w-3xl">
                    <span className="font-[var(--font-inter)] text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#1C1C1C]/70 mb-1.5 sm:mb-3 block">
                        Deine KI-Werbeagentur für Webseiten, SEO &amp; GEO
                    </span>
                    <h1
                        className="font-[var(--font-vollkorn)] font-bold text-[#1C1C1C] leading-[1.06] sm:leading-[1.08] tracking-[-0.03em] mb-3 sm:mb-5"
                        style={{ fontSize: 'clamp(1.62rem, 4.2vw, 3.75rem)' }}
                    >
                        Gefunden bei Google. <br />
                        Empfohlen von der KI. <br />
                        Gewählt von deinen Kunden.
                    </h1>
                    <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-[15px] sm:text-[16px] md:text-[18px] lg:text-[19px] leading-snug sm:leading-relaxed mb-5 sm:mb-8 max-w-[65ch]">
                        Wir entwickeln <Link href="/blog/ultimativer-guide-kmu-webseiten-oesterreich" className="text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors font-medium">verkaufsstarke Webseiten</Link>, die durch gezielte <Link href="/blog/wie-viel-kostet-seo-oesterreich" className="text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors font-medium">SEO- und GEO-Optimierung</Link> sowohl bei Google als auch in der KI-Suche ganz oben stehen. <strong className="font-bold text-[#1C1C1C]">Dein bester digitaler Verkäufer</strong>, der rund um die Uhr verlässlich <Link href="/blog/social-recruiting-fachkraefte-handwerk-kmu" className="font-bold text-[#1C1C1C] underline decoration-[#F7C429]/70 underline-offset-4 hover:decoration-[#1C1C1C] transition-colors">neue Kunden und Mitarbeiter</Link> bringt: Modernste Technologie kombiniert mit <strong className="font-bold text-[#1C1C1C]">32 Jahren Marketing-Erfahrung</strong> und echter <strong className="font-bold text-[#1C1C1C]">Handschlagqualität</strong> – <strong className="font-bold text-[#1C1C1C]">schlüsselfertig in wenigen Tagen</strong>.
                    </p>
                    
                    <div className="flex flex-col items-center sm:items-start gap-2.5">
                        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                            <Link href="/#gratis-check" className="btn-primary text-center !whitespace-nowrap text-[15px] sm:text-base min-h-[48px] py-3.5 px-5 sm:py-4 sm:px-8 flex items-center justify-center gap-2.5 w-full sm:w-auto">
                                <span className="sm:hidden">Webseiten-Check sichern</span>
                                <span className="hidden sm:inline">Kostenlosen Webseiten-Check sichern</span>
                                <ArrowRight className="w-5 h-5 shrink-0" />
                            </Link>
                            <Link href="/preise" className="btn-secondary text-center !whitespace-nowrap text-[15px] sm:text-base min-h-[48px] py-3 px-5 sm:py-4 sm:px-6 flex items-center justify-center gap-2 w-full sm:w-auto">
                                <span>Preise ansehen</span> <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                            </Link>
                        </div>
                        <p className="text-[13px] sm:text-[15px] text-[#1C1C1C]/70 font-[var(--font-inter)] font-medium text-center sm:text-left">
                            Erhalte in 24h die 3 Hebel für mehr Anfragen
                        </p>
                    </div>

                    {/* Trust Elements */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center flex-wrap gap-3.5 sm:gap-6 mt-6 pt-5 sm:mt-10 sm:pt-6 border-t border-[#1C1C1C]/12 font-[var(--font-inter)] text-[13px] sm:text-sm xl:text-[15px] font-bold uppercase tracking-[0.08em] text-[#1C1C1C]/75">
                        <div className="flex items-center gap-2.5">
                            <div className="flex text-[#F7C429] gap-0.5 text-[15px]" aria-hidden="true">
                                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                            </div>
                            <span className="text-[#1C1C1C] font-extrabold text-[15px] tabular-nums">5.0</span>
                            <span>Google Rezensionen</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-[#1C1C1C] flex items-center justify-center text-[#F7C429] text-[11px] shrink-0 font-sans" aria-hidden="true">✓</div>
                            <span>100% DSGVO</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                            <span className="text-[#1C1C1C] font-extrabold text-[15px] tabular-nums">32</span>
                            <span>Jahre Erfahrung</span>
                        </div>
                    </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default Hero;
