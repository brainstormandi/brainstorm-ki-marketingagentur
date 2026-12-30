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
                                Wir freuen uns sehr über Ihr Interesse an unserer Webseite. Datenschutz hat einen besonders hohen Stellenwert für die BrainStorm KI Werbeagentur (Einzelunternehmen Andreas Sturm). Eine Nutzung der Internetseiten ist grundsätzlich ohne jede Angabe personenbezogener Daten möglich. Sofern eine betroffene Person besondere Services unseres Unternehmens über unsere Internetseite in Anspruch nehmen möchte, könnte jedoch eine Verarbeitung personenbezogener Daten erforderlich werden. Ist die Verarbeitung personenbezogener Daten erforderlich und besteht für eine solche Verarbeitung keine gesetzliche Grundlage, holen wir generell eine Einwilligung der betroffenen Person ein.
                            </p>
                            <p className="mt-4">
                                Die Verarbeitung personenbezogener Daten, beispielsweise des Namens, der Anschrift, E-Mail-Adresse oder Telefonnummer einer betroffenen Person, erfolgt stets im Einklang mit der Datenschutz-Grundverordnung (DSGVO) und in Übereinstimmung mit den für Österreich geltenden Datenschutzbestimmungen. Mittels dieser Datenschutzerklärung möchte unser Unternehmen die Öffentlichkeit über Art, Umfang und Zweck der von uns erhobenen, genutzten und verarbeiteten personenbezogenen Daten informieren. Ferner werden betroffene Personen mittels dieser Datenschutzerklärung über die ihnen zustehenden Rechte aufgeklärt.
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
                                        BrainStorm KI Werbeagentur<br />
                                        Andreas Sturm (Einzelunternehmen)<br />
                                        Am Ziegelfeld 8<br />
                                        3353 Seitenstetten, Österreich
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
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">2. Cookies &amp; lokales Tracking</h2>
                            <p>
                                Diese Website verzichtet derzeit auf Tracking- oder Werbe-Cookies von Drittanbietern. Es werden ausschließlich technisch notwendige Funktionen bereitgestellt, um die Website sicher und stabil auszuliefern.
                            </p>
                            <p className="mt-4">
                                Sie können das Speichern von Cookies in Ihrem Browser jederzeit generell deaktivieren oder einschränken.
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
                            <h2 className="text-2xl font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-6">6. Hosting, Schriften, Formulare &amp; Drittanbieter</h2>
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Hosting &amp; Server-Logfiles (Vercel)</h3>
                                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">Unsere Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf der Seiten werden technisch notwendige Server-Logdaten (u. a. IP-Adresse, Zeitpunkt des Zugriffs, Browsertyp, abgerufene URL) verarbeitet, um Sicherheit und Stabilität zu gewährleisten (Art. 6 Abs. 1 lit. f DSGVO). Die Datenübermittlung in die USA erfolgt auf Grundlage geeigneter Garantien gemäß DSGVO (EU-US Data Privacy Framework / Standardvertragsklauseln).</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Lokale Schriften (Self-Hosted)</h3>
                                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">Alle auf dieser Website verwendeten Schriftarten werden lokal von unserem eigenen Server ausgeliefert. Beim Laden der Seite findet keine Verbindung zu externen Schrift-Servern (wie Google Fonts) und keine Übertragung Ihrer IP-Adresse an Dritte statt.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Kontakt- &amp; Webseiten-Check-Formulare</h3>
                                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">Wenn Sie uns über das Kontaktformular oder das Formular zum kostenlosen Webseiten-Check kontaktieren, verarbeiten wir Ihre angegebenen Daten (z. B. Name, E-Mail-Adresse, optionale Telefonnummer, Website-URL, Nachricht) ausschließlich zur Bearbeitung Ihrer Anfrage sowie zum Versand einer automatischen Bestätigungs-E-Mail (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Eine Weitergabe zu Werbezwecken an Dritte erfolgt nicht.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] mb-2">Terminbuchung über Calendly</h3>
                                    <p className="text-sm text-[#1C1C1C]/75 leading-relaxed">Zur unkomplizierten Vereinbarung eines 15-Minuten-Erstgesprächs bieten wir die Terminbuchung über Calendly LLC, Atlanta, USA, an. Der eingebettete Kalender wird aus Datenschutzgründen erst nach Ihrem aktiven Klick auf „Kalender hier direkt laden“ (oder beim Öffnen des externen Links) geladen. Es gelten die Datenschutzbestimmungen von Calendly (Art. 6 Abs. 1 lit. a bzw. lit. b DSGVO).</p>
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
