import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
    title: 'Datenschutzerklärung | BrainStorm KI Werbeagentur',
    description: 'Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO auf der Website der BrainStorm Werbeagentur.',
    alternates: {
        canonical: 'https://brainstorm-werbeagentur.at/datenschutz',
    },
};

export default function DatenschutzPage() {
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
                                Datenschutz&shy;erklärung
                            </h1>
                            <p className="text-lg sm:text-xl text-[#F5EFE6]/78">
                                Informationen über die Verarbeitung Ihrer personenbezogenen Daten
                            </p>
                        </header>
                    </div>
                </section>

                <div className="bg-[#F5EFE6]"><div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20">

                    <div className="prose prose-slate max-w-none space-y-12 text-[#1C1C1C]/80 leading-relaxed prose-headings:font-[var(--font-vollkorn)] prose-headings:text-[#1C1C1C] prose-p:text-[#1C1C1C]/80 prose-a:text-[#1C1C1C] prose-a:underline hover:prose-a:text-[#1C1C1C]/80 prose-strong:text-[#1C1C1C] prose-headings:font-semibold">
                        <section>
                            <p>
                                Wir freuen uns sehr über Ihr Interesse an unserer Webseite. Datenschutz hat einen besonders hohen Stellenwert für BrainStorm Werbeagentur. Eine Nutzung der Internetseiten ist grundsätzlich ohne jede Angabe personenbezogener Daten möglich. Sofern eine betroffene Person besondere Services unseres Vereins über unsere Internetseite in Anspruch nehmen möchte, könnte jedoch eine Verarbeitung personenbezogener Daten erforderlich werden. Ist die Verarbeitung personenbezogener Daten erforderlich und besteht für eine solche Verarbeitung keine gesetzliche Grundlage, holen wir generell eine Einwilligung der betroffenen Person ein.
                            </p>
                            <p className="mt-4">
                                Die Verarbeitung personenbezogener Daten, beispielsweise des Namens, der Anschrift, E-Mail-Adresse oder Telefonnummer einer betroffenen Person, erfolgt stets im Einklang mit der Datenschutz-Grundverordnung und in Übereinstimmung mit den für BrainStorm Werbeagentur geltenden landesspezifischen Datenschutzbestimmungen. Mittels dieser Datenschutzerklärung möchte unser Verein die Öffentlichkeit über Art, Umfang und Zweck der von uns erhobenen, genutzten und verarbeiteten personenbezogenen Daten informieren. Ferner werden betroffene Personen mittels dieser Datenschutzerklärung über die ihnen zustehenden Rechte aufgeklärt.
                            </p>
                            <p className="mt-4">
                                BrainStorm Werbeagentur hat als für die Verarbeitung Verantwortlicher zahlreiche technische und organisatorische Maßnahmen umgesetzt, um einen möglichst lückenlosen Schutz der über diese Internetseite verarbeiteten personenbezogenen Daten sicherzustellen. Dennoch können Internetbasierte Datenübertragungen grundsätzlich Sicherheitslücken aufweisen, sodass ein absoluter Schutz nicht gewährleistet werden kann. Aus diesem Grund steht es jeder betroffenen Person frei, personenbezogene Daten auch auf alternativen Wegen, beispielsweise telefonisch, an uns zu übermitteln.
                            </p>
                        </section>

                        <section className="bg-white p-8 sm:p-12 rounded-2xl not-prose text-[#1C1C1C] shadow-xs">
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-8 border-b border-[#1C1C1C]/10 pb-4">Verantwortlicher</h2>
                            <div className="grid sm:grid-cols-2 gap-10">
                                <div>
                                    <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">Anschrift</h3>
                                    <p className="text-lg text-[#1C1C1C]/85 leading-relaxed font-medium">
                                        BrainStorm Werbeagentur<br />
                                        Am Ziegelfeld 8<br />
                                        3353 Seitenstetten
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-[11px] font-bold text-[#1C1C1C]/70 uppercase tracking-widest mb-4">Kontakt</h3>
                                    <p className="text-lg text-[#1C1C1C]/85 leading-relaxed">
                                        E-Mail: <a href="mailto:info@brainstorm-werbeagentur.at" className="text-[#1C1C1C] underline font-bold hover:text-[#1C1C1C]/80">info@brainstorm-werbeagentur.at</a><br />
                                        Tel: <a href="tel:+436605203171" className="text-[#1C1C1C] underline font-bold hover:text-[#1C1C1C]/80">0660/5203171</a>
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">1. Begriffsbestimmungen</h2>
                            <p className="mb-6">Die Datenschutzerklärung der „BrainStorm Werbeagentur“ beruht auf den Begrifflichkeiten, die durch den Europäischen Richtlinien- und Verordnungsgeber beim Erlass der Datenschutz-Grundverordnung (DS-GVO) verwendet wurden. Wir verwenden unter anderem die folgenden Begriffe:</p>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">a) Personenbezogene Daten</h3>
                                    <p>Alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">b) Betroffene Person</h3>
                                    <p>Jede identifizierte oder identifizierbare natürliche Person, deren personenbezogene Daten verarbeitet werden.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">c) Verarbeitung</h3>
                                    <p>Jeder mit oder ohne Hilfe automatisierter Verfahren ausgeführte Vorgang im Zusammenhang mit personenbezogenen Daten.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">d) Einwilligung</h3>
                                    <p>Jede freiwillig für den bestimmten Fall in informierter Weise und unmissverständlich abgegebene Willensbekundung.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">2. Cookies</h2>
                            <p>
                                Die Internetseiten der „BrainStorm Werbeagentur“ verwenden Cookies. Cookies sind Textdateien, welche über einen Internetbrowser auf einem Computersystem abgelegt und gespeichert werden. Durch den Einsatz von Cookies kann BrainStorm Werbeagentur den Nutzern dieser Internetseite nutzerfreundlichere Services bereitstellen.
                            </p>
                            <p className="mt-4">
                                Die betroffene Person kann die Setzung von Cookies durch unsere Internetseite jederzeit mittels einer entsprechenden Einstellung des genutzten Internetbrowsers verhindern und damit der Setzung von Cookies dauerhaft widersprechen.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">3. Erfassung von allgemeinen Daten und Informationen</h2>
                            <p>
                                Unsere Internetseite erfasst mit jedem Aufruf eine Reihe von allgemeinen Daten und Informationen, die in den Logfiles des Servers gespeichert werden. Erfasst werden können Browsertypen, Betriebssystem, IP-Adresse, Datum und Uhrzeit des Zugriffs sowie sonstige ähnliche Daten zur Gefahrenabwehr im Falle von Angriffen.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">4. Kontaktmöglichkeit</h2>
                            <p>
                                Sofern eine betroffene Person per E-Mail oder über ein Kontaktformular den Kontakt mit uns aufnimmt, werden die übermittelten personenbezogenen Daten automatisch gespeichert. Diese Daten werden für Zwecke der Bearbeitung oder der Kontaktaufnahme gespeichert. Es erfolgt keine Weitergabe dieser Daten an Dritte.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">5. Rechte der betroffenen Person</h2>
                            <div className="grid sm:grid-cols-2 gap-8">
                                <div className="p-6 bg-white rounded-2xl shadow-xs">
                                    <h3 className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Recht auf Auskunft</h3>
                                    <p className="text-sm italic text-[#1C1C1C]/70">Sie haben das Recht, jederzeit unentgeltliche Auskunft über Ihre gespeicherten Daten zu erhalten.</p>
                                </div>
                                <div className="p-6 bg-white rounded-2xl shadow-xs">
                                    <h3 className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Recht auf Berichtigung</h3>
                                    <p className="text-sm italic text-[#1C1C1C]/70">Sie können die unverzügliche Berichtigung unrichtiger Daten verlangen.</p>
                                </div>
                                <div className="p-6 bg-white rounded-2xl shadow-xs">
                                    <h3 className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Recht auf Löschung</h3>
                                    <p className="text-sm italic text-[#1C1C1C]/70">Sie haben das Recht auf Löschung Ihrer Daten (Recht auf Vergessenwerden).</p>
                                </div>
                                <div className="p-6 bg-white rounded-2xl shadow-xs">
                                    <h3 className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Recht auf Widerspruch</h3>
                                    <p className="text-sm italic text-[#1C1C1C]/70">Sie können jederzeit gegen die Verarbeitung Widerspruch einlegen.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">6. Analyse-Tools & Drittanbieter</h2>
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Google Analytics</h3>
                                    <p className="text-sm text-[#1C1C1C]/70">Wir nutzen Google Analytics (mit Anonymisierungsfunktion) zur Analyse der Besucherströme. Betreibergesellschaft ist Google Inc., USA. Sie können die Erfassung durch Installation eines Browser-Add-Ons verhindern.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Google AdWords</h3>
                                    <p className="text-sm text-[#1C1C1C]/70">Wir setzen Google AdWords zur Bewerbung unserer Seite ein. Dabei werden Conversion-Cookies verwendet, die nach 30 Tagen verfallen.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Facebook</h3>
                                    <p className="text-sm text-[#1C1C1C]/70">Auf dieser Seite sind Komponenten von Facebook integriert. Durch den Aufruf von Seiten mit Facebook-Plugins kann Facebook Informationen über Ihren Besuch erhalten.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">KI-Assistentin „Susi KI“ (Google Gemini API)</h3>
                                    <p className="text-sm text-[#1C1C1C]/70">Wir nutzen auf unserer Website den interaktiven KI-Assistenten „Susi KI“ (Text- und Voice-Chat) zur Beantwortung von Anfragen und zur automatisierten Terminbuchung. Bei Nutzung dieses Dienstes werden Ihre eingegebenen Texte, Audiodaten (bei Nutzung des Voice-Assistentens) sowie eventuell angegebene Termindaten (Name, E-Mail-Adresse, Terminwunsch) an die Google Gemini API übertragen, um die Anfrage zu verarbeiten. Betreibergesellschaft ist Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und unseres berechtigten Interesses an einem effizienten Kundenservice (Art. 6 Abs. 1 lit. f DSGVO). Die übermittelten Daten werden laut Google nicht zur Verbesserung oder zum Training der Modelle verwendet, wenn der Zugriff über die geschäftliche Programmierschnittstelle (API) erfolgt.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Weitere Dienste</h3>
                                    <p className="text-sm text-[#1C1C1C]/70">Wir setzen zur Optimierung unserer Services Dienste wie Agendize (Terminvereinbarung), Wipe Analytics (Web-Analyse) sowie golocal/Meinungsmeister (Reputations-Widget) ein.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div></div>
            </main>

            <Footer />
        </div>
    );
}
