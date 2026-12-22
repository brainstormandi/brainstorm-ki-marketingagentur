import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
    title: 'Impressum | BrainStorm KI Werbeagentur',
    description: 'Rechtliche Informationen, Firmendaten und Direktkontakt der BrainStorm Werbeagentur in 3353 Seitenstetten, Niederösterreich.',
    alternates: {
        canonical: 'https://ki-marketingagentur.jetzt/impressum',
    },
};

export default function ImpressumPage() {
    return (
        <div className="min-h-screen bg-[#F5EFE6] font-[var(--font-inter)] text-[#1C1C1C]">
            <Navbar />

            <main className="pt-28 sm:pt-32 pb-20">
                <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
                    <div className="mb-12">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-[#1C1C1C]/75 hover:text-[#1C1C1C] transition-colors font-bold uppercase tracking-widest text-sm"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Zurück zur Startseite
                        </Link>
                    </div>

                    <header className="mb-16">
                        <div className="inline-flex items-center px-6 py-2 rounded-full bg-transparent text-[#1C1C1C]/75 font-bold text-xs mb-8 uppercase tracking-widest border border-[#1C1C1C]/20">
                            Rechtliches
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-4 uppercase tracking-tight">
                            Impressum
                        </h1>
                        <p className="text-xl text-[#1C1C1C]/75 font-body">
                            Rechtliche Informationen & Kontakt
                        </p>
                    </header>

                    <div className="space-y-16">
                        {/* Kontakt Sektion */}
                        <section className="bg-white border border-[#1C1C1C]/10 p-8 sm:p-12 rounded-2xl">
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-8">Kontakt</h2>
                            <div className="grid sm:grid-cols-2 gap-10">
                                <div>
                                    <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">Unternehmen</h3>
                                    <p className="text-lg text-[#1C1C1C]/85 leading-relaxed">
                                        BrainStorm Werbeagentur / Webagentur<br />
                                        Am Ziegelfeld 8<br />
                                        3353 Seitenstetten<br />
                                        Bezirk Amstetten in Niederösterreich
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">Direktkontakt</h3>
                                    <p className="text-lg text-[#1C1C1C]/85 leading-relaxed">
                                        E-Mail: <a href="mailto:info@brainstorm-werbeagentur.at" className="text-[#1C1C1C] underline font-bold hover:text-[#1C1C1C]/80">info@brainstorm-werbeagentur.at</a><br />
                                        Tel: <a href="tel:+436605203171" className="text-[#1C1C1C] underline font-bold hover:text-[#1C1C1C]/80">+43 (0) 660 520 31 71</a>
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Rechtliche Hinweise */}
                        <section className="space-y-12">
                            <div>
                                <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-4">Haftungsausschluss</h2>
                                <p className="text-[#1C1C1C]/80 leading-relaxed">
                                    Die bereitgestellten Informationen auf dieser Website wurden sorgfältig geprüft und werden regelmäßig aktualisiert. Jedoch kann keine Garantie dafür übernommen werden, dass alle Angaben zu jeder Zeit vollständig, richtig und in letzter Aktualität dargestellt sind. Alle Angaben können ohne Ankündigung ergänzt, entfernt oder geändert werden.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-4">Hinweis zum Gleichbehandlungsgesetz</h2>
                                <p className="text-[#1C1C1C]/80 leading-relaxed">
                                    Aus Gründen der leichteren Lesbarkeit wird auf dieser Website die geschlechtsspezifische Differenzierung, wie z.B. TeilnehmerInnen, nicht durchgehend berücksichtigt. Entsprechende Begriffe gelten im Sinne der Gleichbehandlung für beide Geschlechter.
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-4">Copyright – Hinweis</h2>
                                <p className="text-[#1C1C1C]/80 leading-relaxed">
                                    Inhalt, Gestaltung, Texte und Bildmaterial dieser Website unterliegen dem Copyright. Reproduktion aller Inhalte, auch auszugsweise, ausschließlich nur mit formeller Zustimmung durch den Websitebetreiber.
                                    <br /><br />
                                    Bildnachweis: BrainStorm Werbeagentur / Webagentur
                                </p>
                            </div>

                            <div>
                                <h2 className="text-xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-4">Rechtlicher Hinweis zur Streitbeilegung</h2>
                                <p className="text-[#1C1C1C]/80 leading-relaxed">
                                    Die EU hat ein Online-Verfahren zur Beilegung von Streitigkeiten zwischen Unternehmern und Verbrauchern geschaffen. Informationen dazu finden Sie unter <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-[#1C1C1C] underline font-medium hover:text-[#1C1C1C]/80">https://ec.europa.eu/consumers/odr/</a>.
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
