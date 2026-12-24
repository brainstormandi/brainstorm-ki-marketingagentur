"use client";
import React, { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { CONTACT_INFO } from '../constants';
import { INQUIRY_PACKAGES } from '../data/pricingData';
import { Mail, Phone, MessageCircle, Calendar, CheckCircle2, ArrowRight, X, Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

function ContactChannels() {
    const searchParams = useSearchParams();
    const paketParam = searchParams.get('paket') || '';
    const selectedPackage = INQUIRY_PACKAGES[paketParam] || '';
    const rawCalc = searchParams.get('kalkulation') || '';
    const customCalculation = rawCalc.trim().slice(0, 260);
    const selectedSummary = customCalculation || selectedPackage;

    const whatsappPhone = CONTACT_INFO.phone.replace(/\D/g, '');
    const whatsappMessage = selectedSummary
        ? `Hallo Andi! Ich interessiere mich für: ${selectedSummary}. Wann passt dir ein kurzes Erstgespräch?`
        : 'Hallo Andi! Ich habe eine Frage zu euren Webseiten- & Marketing-Paketen.';
    const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

    const mailHref = selectedSummary
        ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Anfrage: ${selectedSummary}`)}&body=${encodeURIComponent(`Hallo Andi,\n\nich interessiere mich für folgende Auswahl:\n${selectedSummary}\n\nWann passt dir ein kurzes Erstgespräch?\n\nViele Grüße`)}`
        : `mailto:${CONTACT_INFO.email}`;

    return (
        <>
            {selectedSummary && (
                <div className="mb-6 rounded-2xl bg-white border-2 border-[#F7C429] p-4 sm:p-5 flex items-start justify-between gap-4 shadow-xs">
                    <div>
                        <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.14em] text-[#1C1C1C]/70 block mb-1">
                            {customCalculation ? 'Deine Projekt-Kalkulation' : 'Ausgewähltes Paket'}
                        </span>
                        <p className="font-[var(--font-vollkorn)] font-bold text-lg text-[#1C1C1C] leading-snug">
                            {selectedSummary}
                        </p>
                    </div>
                    <Link
                        href="/kontakt"
                        className="inline-flex items-center gap-1 text-sm font-[var(--font-inter)] font-semibold text-[#1C1C1C]/70 hover:text-[#1C1C1C] shrink-0 underline underline-offset-4"
                        aria-label="Paketauswahl zurücksetzen"
                    >
                        <X className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Zurücksetzen</span>
                    </Link>
                </div>
            )}

            <div className="pt-6 border-t border-[#1C1C1C]/10 flex flex-col gap-3">
                <p className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-wider text-[#1C1C1C]/70 mb-1">
                    Lieber direkt sprechen oder schreiben?
                </p>

                {/* 1. Button: Telefon (GELB) */}
                <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                    className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
                >
                    <Phone className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_INFO.phone}</span>
                </a>

                {/* 2. Button: WhatsApp (WEISS MIT DUNKLER KONTUR) */}
                <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-white text-[#1C1C1C] border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
                >
                    <MessageCircle className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Direkt per WhatsApp schreiben</span>
                </a>

                {/* 3. Button: E-Mail (ANTHRAZIT / DUNKEL) */}
                <a
                    href={mailHref}
                    className="w-full py-3.5 px-3 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[14px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap tracking-tight sm:tracking-normal"
                >
                    <Mail className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_INFO.email}</span>
                </a>
            </div>
        </>
    );
}

function ContactChannelsFallback() {
    const whatsappPhone = CONTACT_INFO.phone.replace(/\D/g, '');
    const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent('Hallo Andi! Ich habe eine Frage zu euren Webseiten- & Marketing-Paketen.')}`;
    return (
        <div className="pt-6 border-t border-[#1C1C1C]/10 flex flex-col gap-3">
            <p className="font-[var(--font-inter)] text-sm font-bold uppercase tracking-wider text-[#1C1C1C]/70 mb-1">
                Lieber direkt sprechen oder schreiben?
            </p>
            <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
            >
                <Phone className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phone}</span>
            </a>
            <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-white text-[#1C1C1C] border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
            >
                <MessageCircle className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Direkt per WhatsApp schreiben</span>
            </a>
            <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-full py-3.5 px-3 sm:px-6 rounded-xl font-[var(--font-inter)] font-bold text-[14px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap tracking-tight sm:tracking-normal"
            >
                <Mail className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
            </a>
        </div>
    );
}

const Contact = () => {
    return (
        <section id="kontakt" className="scroll-mt-20 bg-[#EDE7DB] py-20 md:py-28 lg:py-32 relative">
            <div id="contact" className="sr-only" aria-hidden="true" />
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">

                {/* ── EXACT 50 / 50 BALANCED 2-COLUMN GRID (BOTTOM FLUSH ALIGNED) ── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">

                    {/* ── LEFT: HEADER & DIRECT CONTACT CHANNELS (50%) ── */}
                    <ScrollReveal animation="reveal-right" className="w-full h-full flex flex-col">
                        <div className="bg-transparent flex flex-col justify-between h-full">
                            <div>
                                <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#1C1C1C]/70 mb-4 block">
                                    KONTAKT &amp; ERSTGESPRÄCH
                                </span>
                                <h2
                                    className="font-[var(--font-vollkorn)] font-semibold text-[#1C1C1C] leading-tight mb-5"
                                    style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
                                >
                                    15 Minuten, die deinem Betrieb <span className="text-underline-yellow">Zeit und Kunden</span> bringen.
                                </h2>

                                <p className="font-[var(--font-inter)] text-[#1C1C1C]/80 text-base md:text-[17px] leading-relaxed mb-5">
                                    Kein Verkaufsdruck, kein Fachchinesisch. Wir werfen gemeinsam einen Blick auf deinen aktuellen Auftritt und zeigen dir die 2–3 Hebel, mit denen du sofort Zeit sparst und mehr Anfragen gewinnst.
                                </p>

                                <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-[15px] md:text-base leading-relaxed mb-6">
                                    <strong className="font-semibold text-[#1C1C1C]">Vor-Ort-Besuch oder Video-Call?</strong> Betriebe in{' '}
                                    <Link href="/werbeagentur-amstetten" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Webdesign Amstetten</Link> und{' '}
                                    <Link href="/werbeagentur-steyr" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Steyr</Link> besuche ich auf Wunsch gerne persönlich vor Ort. Alle weiteren Regionen – wie{' '}
                                    <Link href="/werbeagentur-linz" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Webdesign &amp; SEO Linz</Link>,{' '}
                                    <Link href="/werbeagentur-perg" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Perg</Link>,{' '}
                                    <Link href="/werbeagentur-st-poelten" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">St. Pölten</Link>,{' '}
                                    <Link href="/werbeagentur-salzburg" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Salzburg</Link> und{' '}
                                    <Link href="/werbeagentur-wien" className="text-[#1C1C1C]/80 underline decoration-[#1C1C1C]/20 underline-offset-4 hover:decoration-[#F7C429] hover:text-[#1C1C1C] transition-colors">Werbeagentur Wien</Link> – betreuen wir bequem und effizient per Video-Call.
                                </p>
                            </div>

                            <Suspense fallback={<ContactChannelsFallback />}>
                                <ContactChannels />
                            </Suspense>
                        </div>
                    </ScrollReveal>

                    {/* ── RIGHT: FOCUSED BOOKING CARD (50%, BÜNDIG MIT LINKS) ── */}
                    <ScrollReveal animation="reveal-left" delay={150} className="w-full h-full flex flex-col">
                        <div className="bg-white p-6 sm:p-8 md:p-9 rounded-2xl border border-[#1C1C1C]/10 shadow-[0_10px_30px_-10px_rgba(28,28,28,0.06)] flex flex-col justify-between h-full">

                            <div>
                                {/* Card Header with calendar icon & status */}
                                <div className="flex items-center justify-between mb-6 pb-5 border-b border-[#1C1C1C]/10">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-[#F7C429] flex items-center justify-center shrink-0">
                                            <Calendar className="w-5 h-5 text-[#1C1C1C]" aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-[var(--font-vollkorn)] font-bold text-lg text-[#1C1C1C] leading-none mb-1">
                                                Online-Kalender
                                            </h3>
                                            <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/60">
                                                15 Minuten Erstgespräch
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 font-[var(--font-inter)] text-sm font-bold uppercase tracking-wider text-[#1C1C1C]/60">
                                        <span className="relative flex h-2 w-2" aria-hidden="true">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                                        </span>
                                        Termine frei
                                    </div>
                                </div>

                                {/* Personal Contact Highlight Block */}
                                <div className="rounded-xl bg-[#F5EFE6] border border-[#1C1C1C]/8 p-4 sm:p-5 mb-6 flex items-center gap-4">
                                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F7C429] shrink-0 bg-[#EDE7DB]">
                                        <Image
                                            src="/bilder/andreas-sturm-profil.jpg"
                                            alt="Andi Sturm – Gründer & Geschäftsführer der BrainStorm KI Werbeagentur"
                                            fill
                                            className="object-cover object-top"
                                            sizes="56px"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="font-[var(--font-inter)] text-xs font-bold uppercase tracking-[0.14em] text-[#1C1C1C]/65 block mb-0.5">
                                            Dein direkter Ansprechpartner
                                        </span>
                                        <p className="font-[var(--font-vollkorn)] font-bold text-[17px] text-[#1C1C1C] leading-snug">
                                            Andi Sturm – Gründer &amp; Geschäftsführer
                                        </p>
                                        <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/75 mt-0.5">
                                            32 Jahre Erfahrung – kein Callcenter, kein Verkaufsdruck.
                                        </p>
                                    </div>
                                </div>

                                {/* Structured 3-Step Mini-Agenda */}
                                <div className="mb-6">
                                    <p className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#1C1C1C]/65 mb-3.5">
                                        Was wir in 15 Minuten klären
                                    </p>
                                    <div className="space-y-3.5">
                                        <div className="flex items-start gap-3.5">
                                            <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-[15px] sm:text-base leading-relaxed">
                                                <strong className="font-bold text-[#1C1C1C]">Kurzer Ist-Check:</strong> Wir schauen live auf deine aktuelle Website und Google-Sichtbarkeit.
                                            </p>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-[15px] sm:text-base leading-relaxed">
                                                <strong className="font-bold text-[#1C1C1C]">Konkreter Fahrplan:</strong> Du erfährst direkt, wo du aktuell Kunden oder Zeit verlierst.
                                            </p>
                                        </div>
                                        <div className="flex items-start gap-3.5">
                                            <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                            <p className="font-[var(--font-inter)] text-[#1C1C1C]/75 text-[15px] sm:text-base leading-relaxed">
                                                <strong className="font-bold text-[#1C1C1C]">Ehrliche Einschätzung:</strong> Klare Fixpreis-Empfehlung &amp; Zeitplan – 100 % unverbindlich.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Area: Trust Strip + CTA-Button (unten bündig) */}
                            <div>
                                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-2 py-3 px-4 rounded-xl bg-[#F5EFE6]/80 border border-[#1C1C1C]/8 mb-5 font-[var(--font-inter)] text-sm font-medium text-[#1C1C1C]/80">
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1C1C]">
                                        <Star className="w-4 h-4 fill-[#F7C429] text-[#F7C429] shrink-0" aria-hidden="true" />
                                        5,0 Google
                                    </span>
                                    <span>Video-Call oder vor Ort</span>
                                    <span>100 % kostenlos</span>
                                </div>

                                <div className="pt-5 border-t border-[#1C1C1C]/10 flex flex-col gap-2.5">
                                    <a
                                        href={CONTACT_INFO.calendly}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary w-full py-3.5 sm:py-4 px-4 sm:px-6 text-center text-[15px] sm:text-base md:text-lg font-bold flex items-center justify-center gap-2 sm:gap-3 shadow-sm hover:-translate-y-0.5 transition-all whitespace-normal sm:whitespace-nowrap leading-snug"
                                    >
                                        <span className="sm:hidden">15-Min.-Gespräch sichern</span>
                                        <span className="hidden sm:inline">Jetzt 15-Minuten-Gespräch sichern</span>
                                        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                                    </a>
                                    <p className="font-[var(--font-inter)] text-sm text-[#1C1C1C]/65 text-center font-medium">
                                        Wähle direkt deinen Wunschtermin im Kalender
                                    </p>
                                </div>
                            </div>

                        </div>
                    </ScrollReveal>

                </div>
            </div>
        </section>
    );
};

export default Contact;
