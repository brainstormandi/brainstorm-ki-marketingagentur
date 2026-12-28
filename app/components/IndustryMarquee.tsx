import React from 'react';
import Link from 'next/link';

const items = [
    "Gastronomie",
    "Handwerk",
    "Handel",
    "Industrie",
    "Dienstleistung",
    "Bauwesen",
    "Architekten",
    "Bauträger",
    "Arzt",
    "Arztpraxen",
    "Physiotherapeut",
    "Unternehmensberater",
    "Fahrschule",
    "Hotels",
    "Fotografie",
    "Steuerberater",
    "Recruiting",
    "IT-Dienstleister",
    "Amstetten",
    "Mostviertel",
    "Steyr",
    "Linz",
    "Salzburg",
    "Perg",
    "St. Pölten",
    "Wien",
    "Webagentur",
    "Werbeagentur",
    "Website",
    "Niederösterreich"
];

const itemLinks: Record<string, string> = {
    "Gastronomie": "/webdesign-gastronomie",
    "Handwerk": "/webdesign-handwerk",
    "Handel": "/webdesign-handel",
    "Industrie": "/webdesign-industrie",
    "Dienstleistung": "/webdesign-unternehmensberater",
    "Bauwesen": "/webdesign-bauunternehmen",
    "Architekten": "/webdesign-architekten",
    "Bauträger": "/webdesign-bauunternehmen",
    "Arzt": "/webdesign-arztpraxen",
    "Arztpraxen": "/webdesign-arztpraxen",
    "Physiotherapeut": "/webdesign-physiotherapie",
    "Unternehmensberater": "/webdesign-unternehmensberater",
    "Fahrschule": "/blog/lokale-dominanz-google-maps",
    "Hotels": "/webdesign-hotels",
    "Fotografie": "/blog/emotionale-geschichten-schluessel-zu-mehr-kaeufen",
    "Steuerberater": "/webdesign-steuerberater",
    "Recruiting": "/social-recruiting",
    "IT-Dienstleister": "/webdesign-it-dienstleister",
    "Amstetten": "/werbeagentur-amstetten",
    "Mostviertel": "/werbeagentur-amstetten",
    "Steyr": "/werbeagentur-steyr",
    "Linz": "/werbeagentur-linz",
    "Salzburg": "/werbeagentur-salzburg",
    "Perg": "/werbeagentur-perg",
    "St. Pölten": "/werbeagentur-st-poelten",
    "Wien": "/werbeagentur-wien",
    "Webagentur": "/webdesign-landingpages",
    "Werbeagentur": "/ueber-uns",
    "Website": "/blog/ultimativer-guide-kmu-webseiten-oesterreich",
    "Niederösterreich": "/werbeagentur-st-poelten",
};

interface IndustryMarqueeProps {
    theme?: 'agency' | 'classic';
}

const IndustryMarquee = ({ theme = 'agency' }: IndustryMarqueeProps) => {
    const isAgency = theme === 'agency';

    const renderItem = (item: string) => {
        const href = itemLinks[item] || "/#loesungen";
        const baseClass = isAgency
            ? "font-[var(--font-geist)] font-semibold text-xs sm:text-[13px] text-[#F5EFE6]/68 uppercase tracking-[0.22em] whitespace-nowrap hover:text-[#F7C429] transition-colors duration-200 px-6 sm:px-10 cursor-pointer no-underline"
            : "font-[var(--font-inter)] font-semibold text-sm text-[#1C1C1C]/70 uppercase tracking-[0.2em] whitespace-nowrap hover:text-[#1C1C1C] hover:underline decoration-[#F7C429] decoration-2 underline-offset-4 transition-colors duration-200 px-6 sm:px-10 cursor-pointer no-underline";

        return (
            <Link href={href} className={baseClass} tabIndex={-1}>
                {item}
            </Link>
        );
    };

    return (
        <div
            className={
                isAgency
                    ? "py-6 bg-[#11100E]/82 w-full overflow-hidden relative"
                    : "py-6 bg-[#EDE7DB] border-y border-[#1C1C1C]/10 w-full overflow-hidden relative"
            }
        >
            <h2 id="marquee-heading" className="sr-only">Branchen, Leistungen &amp; Regionen, die wir betreuen</h2>
            <div className="sr-only">
                Wir betreuen folgende Branchen, Leistungen und Regionen:{' '}
                {items.map((item, idx) => (
                    <React.Fragment key={item}>
                        {idx > 0 && ', '}
                        <Link href={itemLinks[item] || "/#loesungen"}>{item}</Link>
                    </React.Fragment>
                ))}
            </div>

            <div
                className={
                    isAgency
                        ? "absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-[#11100E] to-transparent z-10 pointer-events-none"
                        : "absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-[#EDE7DB] to-transparent z-10 pointer-events-none"
                }
            />
            <div
                className={
                    isAgency
                        ? "absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-[#11100E] to-transparent z-10 pointer-events-none"
                        : "absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-[#EDE7DB] to-transparent z-10 pointer-events-none"
                }
            />

            <div aria-hidden="true" className="flex flex-nowrap w-max animate-marquee hover:[animation-play-state:paused] items-center">
                {/* First Set of Items */}
                <div className="flex shrink-0 items-center gap-0">
                    {items.map((item, index) => (
                        <div key={`set1-${index}`} className="flex items-center justify-center">
                            {renderItem(item)}
                            <span className={isAgency ? "w-1 h-1 rounded-full bg-[#F7C429]/55" : "w-1 h-1 rounded-full bg-[#1C1C1C]/25"} />
                        </div>
                    ))}
                </div>
                {/* Second Set of Items for Seamless Infinite Loop */}
                <div className="flex shrink-0 items-center gap-0">
                    {items.map((item, index) => (
                        <div key={`set2-${index}`} className="flex items-center justify-center">
                            {renderItem(item)}
                            <span className={isAgency ? "w-1 h-1 rounded-full bg-[#F7C429]/55" : "w-1 h-1 rounded-full bg-[#1C1C1C]/25"} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IndustryMarquee;
