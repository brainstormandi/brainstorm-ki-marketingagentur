import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
    title: 'Impressum | BrainStorm KI Werbeagentur',
    description: 'Rechtliche Informationen, Pflichtangaben gemäß § 5 ECG, § 14 UGB, § 63 GewO & § 25 MedienG sowie Direktkontakt der BrainStorm KI Werbeagentur in Seitenstetten.',
    alternates: {
        canonical: 'https://brainstorm-werbeagentur.at/impressum',
    },
};

export default function ImpressumPage() {
    return (
        <div className="min-h-screen relative z-10 font-[var(--font-inter)] text-[#1C1C1C]">
            <Navbar />

            <main>
                <section className="relative bg-gradient-to-r from-[#11100E]/82 via-[#11100E]/48 to-[#11100E]/18 text-[#F5EFE6] pt-20 sm:pt-24 pb-16 sm:pb-20 overflow-hidden">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_35%,rgba(247,196,41,0.14),transparent_48%)]"
                    />
                    <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
                        <div className="mb-8">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-[#F5EFE6]/78 hover:text-[#F7C429] transition-colors font-bold uppercase tracking-widest text-sm"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Zurück zur Startseite
                            </Link>
                        </div>

                        <header>
                            <div className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#F7C429]/14 text-[#F7C429] font-bold text-xs mb-6 uppercase tracking-[0.18em]">
                                Rechtliches
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-[var(--font-geist)] font-semibold text-[#F5EFE6] mb-3 tracking-[-0.03em]">
                                Impressum
                            </h1>
                            <p className="text-lg sm:text-xl text-[#F5EFE6]/78">
                                Offenlegung &amp; Pflichtangaben gemäß § 5 ECG, § 14 UGB, § 63 GewO &amp; § 25 MedienG
                            </p>
                        </header>
                    </div>
                </section>

                <div className="bg-[#F5EFE6]">
                    <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
                        <div className="space-y-12">
                            {/* Kontakt & Unternehmensdaten */}
                            <section className="bg-white p-8 sm:p-12 rounded-2xl shadow-xs">
                                <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-8">
                                    Angaben zum Unternehmen
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-10">
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">
                                            Unternehmensbezeichnung &amp; Sitz
                                        </h3>
                                        <p className="text-[17px] text-[#1C1C1C]/88 leading-relaxed">
                                            <strong>BrainStorm KI Werbeagentur</strong> / BrainStorm Werbeagentur<br />
                                            Inhaber &amp; Medieninhaber: <strong>Andreas Sturm</strong><br />
                                            Rechtsform: Einzelunternehmen<br />
                                            Am Ziegelfeld 8<br />
                                            3353 Seitenstetten<br />
                                            Bezirk Amstetten, Niederösterreich, Österreich
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">
                                            Direktkontakt
                                        </h3>
                                        <p className="text-[17px] text-[#1C1C1C]/88 leading-relaxed">
                                            E-Mail:{' '}
                                            <a
                                                href="mailto:info@brainstorm-werbeagentur.at"
                                                className="text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 font-bold hover:text-[#B58412] transition-colors"
                                            >
                                                info@brainstorm-werbeagentur.at
                                            </a>
                                            <br />
                                            Tel:{' '}
                                            <a
                                                href="tel:+436605203171"
                                                className="text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 font-bold hover:text-[#B58412] transition-colors"
                                            >
                                                +43 (0) 660 520 31 71
                                            </a>
                                            <br />
                                            Web:{' '}
                                            <Link
                                                href="/"
                                                className="text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 font-semibold hover:text-[#B58412] transition-colors"
                                            >
                                                https://brainstorm-werbeagentur.at
                                            </Link>
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-10 pt-8 border-t border-[#1C1C1C]/10 grid sm:grid-cols-2 gap-8 text-[15.5px] text-[#1C1C1C]/85 leading-relaxed">
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-2.5">
                                            Unternehmensgegenstand
                                        </h3>
                                        <p>
                                            Werbeagentur (Webdesign, SEO, GEO / KI-Suche, Online-Marketing, Social Media, KI-Automatisierung &amp; Videoproduktion)
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-2.5">
                                            UID-Nummer &amp; GISA-Zahl
                                        </h3>
                                        <p>
                                            UID-Nummer: <strong>ATU42743108</strong><br />
                                            GISA-Zahl: <strong>12055159</strong>
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-2.5">
                                            Mitgliedschaft &amp; Berufsrecht
                                        </h3>
                                        <p>
                                            Mitglied der Wirtschaftskammer Niederösterreich (WKO NÖ), Fachgruppe Werbung und Marktkommunikation<br />
                                            Anwendbare Rechtsvorschriften: Gewerbeordnung (GewO), abrufbar unter{' '}
                                            <a
                                                href="https://www.ris.bka.gv.at"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-semibold text-[#1C1C1C] underline decoration-[#F7C429]/80 underline-offset-4 hover:text-[#B58412] transition-colors"
                                            >
                                                www.ris.bka.gv.at
                                            </a>
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-2.5">
                                            Gewerbebehörde / Aufsichtsbehörde
                                        </h3>
                                        <p>
                                            Bezirkshauptmannschaft Amstetten
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Rechtliche Hinweise */}
                            <section className="space-y-10">
                                <div>
                                    <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-3">
                                        Blattlinie / Grundlegende Richtung (§ 25 MedienG)
                                    </h2>
                                    <p className="text-[#1C1C1C]/80 leading-relaxed">
                                        Information über die Leistungen der BrainStorm KI Werbeagentur sowie praxisnahe Fachbeiträge zu Webdesign, Suchmaschinenoptimierung, KI-Suche (GEO), Online-Marketing und Digitalisierung für kleine und mittlere Unternehmen in Österreich.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-3">
                                        Haftungsausschluss
                                    </h2>
                                    <p className="text-[#1C1C1C]/80 leading-relaxed">
                                        Die bereitgestellten Informationen auf dieser Website wurden sorgfältig geprüft und werden regelmäßig aktualisiert. Jedoch kann keine Garantie dafür übernommen werden, dass alle Angaben zu jeder Zeit vollständig, richtig und in letzter Aktualität dargestellt sind. Alle Angaben können ohne Ankündigung ergänzt, entfernt oder geändert werden.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-3">
                                        Hinweis zum Gleichbehandlungsgesetz
                                    </h2>
                                    <p className="text-[#1C1C1C]/80 leading-relaxed">
                                        Aus Gründen der leichteren Lesbarkeit wird auf dieser Website die geschlechtsspezifische Differenzierung nicht durchgehend berücksichtigt. Entsprechende Begriffe gelten im Sinne der Gleichbehandlung für alle Geschlechter.
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-3">
                                        Copyright – Hinweis
                                    </h2>
                                    <p className="text-[#1C1C1C]/80 leading-relaxed">
                                        Inhalt, Gestaltung, Texte und Bildmaterial dieser Website unterliegen dem Urheberrecht. Reproduktion aller Inhalte, auch auszugsweise, ausschließlich nur mit schriftlicher Zustimmung durch den Websitebetreiber.
                                        <br /><br />
                                        Bildnachweis: BrainStorm KI Werbeagentur / Andreas Sturm sowie gekennzeichnete KI-generierte Visuals und lizenzierte Stock-Medien (Unsplash).
                                    </p>
                                </div>

                                <div>
                                    <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-3">
                                        Hinweis gemäß Alternative-Streitbeilegung-Gesetz (AStG)
                                    </h2>
                                    <p className="text-[#1C1C1C]/80 leading-relaxed">
                                        Unser Angebot richtet sich vorwiegend an Unternehmen (B2B). Allfällige Beschwerden können jederzeit an die oben angegebene E-Mail-Adresse gerichtet werden. Eine Verpflichtung oder Bereitschaft zur Teilnahme an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle besteht nicht.
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
