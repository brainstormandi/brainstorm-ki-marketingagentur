"use client";
import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { CONTACT_INFO } from '../constants';
import { INQUIRY_PACKAGES } from '../data/pricingData';
import {
    Mail,
    Phone,
    MessageCircle,
    Calendar,
    CheckCircle2,
    ArrowRight,
    X,
    Star,
    Send,
    Loader2,
    ShieldCheck,
    ExternalLink,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface ContactProps {
    variant?: 'agency' | 'classic';
}

interface ContactInteractiveProps {
    isAgency: boolean;
    paketParam: string;
    rawCalc: string;
}

function ContactInteractive({ isAgency, paketParam, rawCalc }: ContactInteractiveProps) {
    const selectedPackage = INQUIRY_PACKAGES[paketParam] || '';
    const customCalculation = rawCalc.trim().slice(0, 260);
    const selectedSummary = customCalculation || selectedPackage;
    const defaultMessage = selectedSummary
        ? `Hallo Andi,\n\nich interessiere mich für folgende Auswahl:\n${selectedSummary}\n\nWann passt dir ein kurzes, unverbindliches Erstgespräch?`
        : '';

    const [activeTab, setActiveTab] = useState<'form' | 'calendar'>('form');
    const [showCalendlyEmbed, setShowCalendlyEmbed] = useState(false);

    // Inline contact form state (keyed on paketParam + rawCalc so fresh selections pre-fill immediately)
    const [packageField, setPackageField] = useState(selectedSummary);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState(defaultMessage);
    const [honeypotFax, setHoneypotFax] = useState('');
    const [honeypotCheck, setHoneypotCheck] = useState('');
    const [loadedAt, setLoadedAt] = useState<number>(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        setLoadedAt(Date.now());
    }, []);

    // Smooth-scroll directly to #kontakt whenever arriving with a selected package or calculation
    useEffect(() => {
        if (!paketParam && !rawCalc) return;
        const timer = window.setTimeout(() => {
            const target = document.getElementById('kontakt');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 80);
        return () => window.clearTimeout(timer);
    }, [paketParam, rawCalc]);

    const whatsappPhone = CONTACT_INFO.phone.replace(/\D/g, '');
    const whatsappMessage = selectedSummary
        ? `Hallo Andi! Ich interessiere mich für: ${selectedSummary}. Wann passt dir ein kurzes Erstgespräch?`
        : 'Hallo Andi! Ich habe eine Frage zu euren Webseiten- & Marketing-Paketen.';
    const whatsappHref = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(whatsappMessage)}`;

    const mailHref = selectedSummary
        ? `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(`Anfrage: ${selectedSummary}`)}&body=${encodeURIComponent(`Hallo Andi,\n\nich interessiere mich für folgende Auswahl:\n${selectedSummary}\n\nWann passt dir ein kurzes Erstgespräch?\n\nViele Grüße`)}`
        : `mailto:${CONTACT_INFO.email}`;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage('');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    phone: phone.trim(),
                    packageInfo: packageField.trim(),
                    message: message.trim(),
                    company_fax: honeypotFax,
                    hp_check: honeypotCheck,
                    loadedAt,
                }),
            });
            const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
            if (res.ok && data.success) {
                setSuccess(true);
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
            } else {
                setErrorMessage(data.error || 'Ein Fehler ist aufgetreten. Bitte prüfe deine Angaben.');
            }
        } catch {
            setErrorMessage('Verbindungsfehler. Bitte prüfe deine Internetverbindung oder ruf kurz an.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClasses = isAgency
        ? 'w-full rounded-xl bg-[#1B1916] border border-white/10 text-[#F5EFE6] caret-[#F7C429] px-4 py-3 placeholder:text-[#F5EFE6]/50 font-[var(--font-geist)] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors'
        : 'w-full rounded-xl bg-[#F5EFE6]/65 border border-[#1C1C1C]/15 text-[#1C1C1C] caret-[#1C1C1C] px-4 py-3 placeholder:text-[#1C1C1C]/50 font-[var(--font-geist)] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors';

    const labelClasses = `block font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.14em] mb-1.5 ${
        isAgency ? 'text-[#F5EFE6]/72' : 'text-[#1C1C1C]/72'
    }`;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-stretch">
            {/* ── LEFT: HEADER & DIRECT CONTACT CHANNELS (50%) ── */}
            <ScrollReveal animation="reveal-right" className="w-full h-full flex flex-col">
                <div className="bg-transparent flex flex-col justify-between h-full">
                    <div>
                        <span
                            className={`font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] mb-4 block ${
                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/70'
                            }`}
                        >
                            KONTAKT &amp; ERSTGESPRÄCH
                        </span>
                        <h2
                            className={`font-[var(--font-geist)] font-semibold leading-[1.06] tracking-[-0.03em] mb-5 ${
                                isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                            }`}
                            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
                        >
                            15 Minuten, die deinem Betrieb{' '}
                            <span className={isAgency ? 'text-[#F7C429]' : 'text-underline-yellow'}>
                                Zeit und Kunden
                            </span>{' '}
                            bringen.
                        </h2>

                        <p
                            className={`font-[var(--font-geist)] text-base md:text-[17px] leading-relaxed mb-5 ${
                                isAgency ? 'text-[#F5EFE6]/80' : 'text-[#1C1C1C]/80'
                            }`}
                        >
                            Kein Verkaufsdruck, kein Fachchinesisch. Wir werfen gemeinsam einen Blick auf deinen aktuellen Auftritt und zeigen dir die 2–3 Hebel, mit denen du sofort Zeit sparst und mehr Anfragen gewinnst.
                        </p>

                        <p
                            className={`font-[var(--font-geist)] text-[15px] md:text-base leading-relaxed mb-6 ${
                                isAgency ? 'text-[#F5EFE6]/72' : 'text-[#1C1C1C]/75'
                            }`}
                        >
                            <strong className={`font-semibold ${isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'}`}>
                                Vor-Ort-Besuch oder Video-Call?
                            </strong>{' '}
                            Betriebe in{' '}
                            <Link
                                href="/werbeagentur-amstetten"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Webdesign Amstetten
                            </Link>{' '}
                            und{' '}
                            <Link
                                href="/werbeagentur-steyr"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Steyr
                            </Link>{' '}
                            besuche ich auf Wunsch gerne persönlich vor Ort. Alle weiteren Regionen – wie{' '}
                            <Link
                                href="/werbeagentur-linz"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Webdesign &amp; SEO Linz
                            </Link>
                            ,{' '}
                            <Link
                                href="/werbeagentur-perg"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Perg
                            </Link>
                            ,{' '}
                            <Link
                                href="/werbeagentur-st-poelten"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                St. Pölten
                            </Link>
                            ,{' '}
                            <Link
                                href="/werbeagentur-salzburg"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Salzburg
                            </Link>{' '}
                            und{' '}
                            <Link
                                href="/werbeagentur-wien"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6] decoration-[#F7C429]/65 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/80 decoration-[#1C1C1C]/20 hover:decoration-[#F7C429] hover:text-[#1C1C1C]'
                                }`}
                            >
                                Werbeagentur Wien
                            </Link>{' '}
                            – betreuen wir bequem und effizient per Video-Call.
                        </p>
                    </div>

                    <div>
                        {selectedSummary && (
                            <div
                                className={`mb-6 rounded-2xl p-4 sm:p-5 flex items-start justify-between gap-4 ${
                                    isAgency
                                        ? 'bg-[#1B1916] text-[#F5EFE6] border border-[#F7C429]/40'
                                        : 'bg-white border-2 border-[#F7C429] text-[#1C1C1C] shadow-xs'
                                }`}
                            >
                                <div>
                                    <span
                                        className={`font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.14em] block mb-1 ${
                                            isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/70'
                                        }`}
                                    >
                                        {customCalculation ? 'Deine Projekt-Kalkulation' : 'Ausgewähltes Paket'}
                                    </span>
                                    <p
                                        className={`font-[var(--font-geist)] font-bold text-base sm:text-lg leading-snug ${
                                            isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                                        }`}
                                    >
                                        {selectedSummary}
                                    </p>
                                </div>
                                <Link
                                    href="/kontakt"
                                    className={`inline-flex items-center gap-1 text-sm font-[var(--font-geist)] font-semibold shrink-0 underline underline-offset-4 ${
                                        isAgency
                                            ? 'text-[#F5EFE6]/72 hover:text-[#F7C429]'
                                            : 'text-[#1C1C1C]/70 hover:text-[#1C1C1C]'
                                    }`}
                                    aria-label="Paketauswahl zurücksetzen"
                                >
                                    <X className="w-4 h-4" aria-hidden="true" />
                                    <span className="hidden sm:inline">Zurücksetzen</span>
                                </Link>
                            </div>
                        )}

                        <div
                            className={`pt-4 flex flex-col gap-3 ${
                                isAgency ? '' : 'border-t border-[#1C1C1C]/10'
                            }`}
                        >
                            <p
                                className={`font-[var(--font-geist)] text-xs sm:text-sm font-bold uppercase tracking-[0.16em] mb-1 ${
                                    isAgency ? 'text-[#F5EFE6]/68' : 'text-[#1C1C1C]/70'
                                }`}
                            >
                                Lieber direkt sprechen oder schreiben?
                            </p>

                            {/* 1. Button: Telefon */}
                            <a
                                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                                className={`w-full py-3.5 px-4 sm:px-6 rounded-2xl font-[var(--font-geist)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 transition-all duration-200 cursor-pointer whitespace-nowrap no-underline ${
                                    isAgency
                                        ? 'bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] shadow-[0_14px_34px_-14px_rgba(247,196,41,0.5)]'
                                        : 'bg-[#F7C429] text-[#1C1C1C] border-2 border-[#F7C429] hover:bg-[#1C1C1C] hover:text-[#F7C429] hover:border-[#1C1C1C] shadow-sm'
                                }`}
                            >
                                <Phone className="hidden sm:block w-5 h-5 shrink-0" aria-hidden="true" />
                                <span>{CONTACT_INFO.phone}</span>
                            </a>

                            {/* 2. Button: WhatsApp */}
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`w-full py-3.5 px-4 sm:px-6 rounded-2xl font-[var(--font-geist)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 transition-all duration-200 cursor-pointer whitespace-nowrap no-underline ${
                                    isAgency
                                        ? 'bg-[#161513]/88 text-[#F5EFE6] border border-transparent hover:border-[#F7C429] hover:text-[#F7C429]'
                                        : 'bg-white text-[#1C1C1C] border-2 border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-[#F7C429] shadow-sm'
                                }`}
                            >
                                <MessageCircle className={`hidden sm:block w-5 h-5 shrink-0 ${isAgency ? 'text-[#F7C429]' : ''}`} aria-hidden="true" />
                                <span>Direkt per WhatsApp schreiben</span>
                            </a>

                            {/* 3. Button: E-Mail */}
                            <a
                                href={mailHref}
                                className={`w-full py-3.5 px-3 sm:px-6 rounded-2xl font-[var(--font-geist)] font-bold text-[14px] sm:text-base flex items-center justify-center gap-2.5 sm:gap-3 transition-all duration-200 cursor-pointer whitespace-nowrap tracking-tight sm:tracking-normal no-underline ${
                                    isAgency
                                        ? 'bg-[#161513]/88 text-[#F5EFE6]/90 border border-transparent hover:border-[#F7C429] hover:text-[#F7C429]'
                                        : 'bg-[#1C1C1C] text-white border-2 border-[#1C1C1C] hover:bg-[#F7C429] hover:text-[#1C1C1C] hover:border-[#F7C429] shadow-sm'
                                }`}
                            >
                                <Mail className={`hidden sm:block w-5 h-5 shrink-0 ${isAgency ? 'text-[#F7C429]' : ''}`} aria-hidden="true" />
                                <span>{CONTACT_INFO.email}</span>
                            </a>
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* ── RIGHT: 2-TAB INTERACTIVE CARD (FORM + INLINE CALENDLY) ── */}
            <ScrollReveal animation="reveal-left" delay={150} className="w-full h-full flex flex-col">
                <div
                    className={`p-6 sm:p-8 rounded-2xl flex flex-col justify-between h-full ${
                        isAgency
                            ? 'bg-[#161513]/88 backdrop-blur-md shadow-[0_24px_60px_-28px_rgba(0,0,0,0.72)]'
                            : 'bg-white border border-[#1C1C1C]/10 shadow-[0_10px_30px_-10px_rgba(28,28,28,0.06)]'
                    }`}
                >
                    <div>
                        {/* Tab Switcher */}
                        <div
                            role="tablist"
                            aria-label="Kontaktweg wählen"
                            className={`grid grid-cols-2 gap-1.5 p-1.5 rounded-xl mb-6 ${
                                isAgency ? 'bg-[#11100E]' : 'bg-[#EDE7DB]'
                            }`}
                        >
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'form'}
                                onClick={() => setActiveTab('form')}
                                className={`py-2.5 px-3 rounded-lg font-[var(--font-geist)] text-[13.5px] sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                    activeTab === 'form'
                                        ? 'bg-[#F7C429] text-[#11100E] shadow-xs'
                                        : isAgency
                                            ? 'text-[#F5EFE6]/72 hover:text-[#F5EFE6]'
                                            : 'text-[#1C1C1C]/72 hover:text-[#1C1C1C]'
                                }`}
                            >
                                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>Direkt anfragen</span>
                            </button>
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === 'calendar'}
                                onClick={() => setActiveTab('calendar')}
                                className={`py-2.5 px-3 rounded-lg font-[var(--font-geist)] text-[13.5px] sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                    activeTab === 'calendar'
                                        ? 'bg-[#F7C429] text-[#11100E] shadow-xs'
                                        : isAgency
                                            ? 'text-[#F5EFE6]/72 hover:text-[#F5EFE6]'
                                            : 'text-[#1C1C1C]/72 hover:text-[#1C1C1C]'
                                }`}
                            >
                                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>Online-Kalender</span>
                            </button>
                        </div>

                        {activeTab === 'form' ? (
                            <div>
                                {success ? (
                                    <div
                                        role="status"
                                        aria-live="polite"
                                        className={`rounded-2xl border p-6 sm:p-7 text-center ${
                                            isAgency
                                                ? 'border-[#F7C429]/45 bg-[#F7C429]/10 text-[#F5EFE6]'
                                                : 'border-[#F7C429] bg-[#F5EFE6] text-[#1C1C1C]'
                                        }`}
                                    >
                                        <CheckCircle2 className="w-10 h-10 text-[#F7C429] mx-auto mb-3.5" aria-hidden="true" />
                                        <h3 className="font-[var(--font-geist)] text-xl font-bold mb-2">
                                            Anfrage erfolgreich gesendet!
                                        </h3>
                                        <p
                                            className={`font-[var(--font-geist)] text-[15px] leading-relaxed mb-5 ${
                                                isAgency ? 'text-[#F5EFE6]/82' : 'text-[#1C1C1C]/80'
                                            }`}
                                        >
                                            Danke! Andi Sturm meldet sich persönlich innerhalb eines Werktages – eine Bestätigung ist bereits in deinem Postfach.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('calendar')}
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-sm px-5 py-3 transition-colors cursor-pointer"
                                        >
                                            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            <span>Direkt 15-Min.-Termin reservieren</span>
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-3.5">
                                        {/* Anti-Spam Honeypots */}
                                        <div
                                            style={{
                                                position: 'absolute',
                                                opacity: 0,
                                                zIndex: -1,
                                                width: 0,
                                                height: 0,
                                                overflow: 'hidden',
                                                pointerEvents: 'none',
                                            }}
                                            aria-hidden="true"
                                        >
                                            <label htmlFor="contact_company_fax">Firmen-Fax (leer lassen)</label>
                                            <input
                                                id="contact_company_fax"
                                                type="text"
                                                name="company_fax"
                                                tabIndex={-1}
                                                autoComplete="off"
                                                value={honeypotFax}
                                                onChange={(e) => setHoneypotFax(e.target.value)}
                                            />
                                            <label htmlFor="contact_hp_check">Prüffeld (leer lassen)</label>
                                            <input
                                                id="contact_hp_check"
                                                type="text"
                                                name="hp_check"
                                                tabIndex={-1}
                                                autoComplete="off"
                                                value={honeypotCheck}
                                                onChange={(e) => setHoneypotCheck(e.target.value)}
                                            />
                                        </div>

                                        {packageField && (
                                            <div>
                                                <label htmlFor="cf-package" className={labelClasses}>
                                                    Ausgewähltes Paket / Kalkulation
                                                </label>
                                                <input
                                                    id="cf-package"
                                                    type="text"
                                                    value={packageField}
                                                    onChange={(e) => setPackageField(e.target.value)}
                                                    className={inputClasses}
                                                />
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                            <div>
                                                <label htmlFor="cf-name" className={labelClasses}>
                                                    Dein Name *
                                                </label>
                                                <input
                                                    id="cf-name"
                                                    type="text"
                                                    autoComplete="name"
                                                    required
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="z. B. Maria Huber"
                                                    className={inputClasses}
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="cf-email" className={labelClasses}>
                                                    E-Mail-Adresse *
                                                </label>
                                                <input
                                                    id="cf-email"
                                                    type="email"
                                                    inputMode="email"
                                                    autoComplete="email"
                                                    required
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="deine@email.at"
                                                    className={inputClasses}
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="cf-phone" className={labelClasses}>
                                                Telefon / WhatsApp (optional)
                                            </label>
                                            <input
                                                id="cf-phone"
                                                type="tel"
                                                inputMode="tel"
                                                autoComplete="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="z. B. +43 660 ... (für schnellen Rückruf)"
                                                className={inputClasses}
                                            />
                                        </div>

                                        <div>
                                            <label htmlFor="cf-message" className={labelClasses}>
                                                Kurz zu deinem Vorhaben *
                                            </label>
                                            <textarea
                                                id="cf-message"
                                                rows={3}
                                                required
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                placeholder={
                                                    selectedSummary
                                                        ? 'Kurze Info zu deinem Betrieb, Wunschtermin oder offenen Fragen …'
                                                        : 'Wobei können wir dir helfen? (z. B. neue Website, SEO/Google Maps, Recruiting …)'
                                                }
                                                className={`${inputClasses} resize-y min-h-[96px]`}
                                            />
                                        </div>

                                        {errorMessage && (
                                            <div
                                                role="alert"
                                                className="p-3 bg-red-500/15 border border-red-400/40 rounded-xl text-red-100 text-sm font-[var(--font-geist)] text-center"
                                            >
                                                {errorMessage}
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full py-3.5 sm:py-4 px-5 rounded-2xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-[0_14px_34px_-14px_rgba(247,196,41,0.55)]"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                                    <span>Wird gesendet …</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>Unverbindliche Anfrage senden</span>
                                                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        ) : (
                            <div>
                                {/* Personal Contact Highlight Block */}
                                <div
                                    className={`rounded-xl p-4 mb-5 flex items-center gap-4 ${
                                        isAgency
                                            ? 'bg-[#1B1916]/90'
                                            : 'bg-[#F5EFE6] border border-[#1C1C1C]/8'
                                    }`}
                                >
                                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#F7C429] shrink-0 bg-[#11100E]">
                                        <Image
                                            src="/bilder/andreas-sturm-profil.jpg"
                                            alt="Andi Sturm – Gründer & Geschäftsführer der BrainStorm KI Werbeagentur"
                                            fill
                                            className="object-cover object-top"
                                            sizes="56px"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <span
                                            className={`font-[var(--font-geist)] text-xs font-bold uppercase tracking-[0.14em] block mb-0.5 ${
                                                isAgency ? 'text-[#F7C429]' : 'text-[#1C1C1C]/65'
                                            }`}
                                        >
                                            15 Minuten Erstgespräch
                                        </span>
                                        <p
                                            className={`font-[var(--font-geist)] font-bold text-[16px] leading-snug ${
                                                isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                                            }`}
                                        >
                                            Andi Sturm – Gründer &amp; Geschäftsführer
                                        </p>
                                        <p
                                            className={`font-[var(--font-geist)] text-sm mt-0.5 ${
                                                isAgency ? 'text-[#F5EFE6]/72' : 'text-[#1C1C1C]/75'
                                            }`}
                                        >
                                            Video-Call oder vor Ort · 100 % kostenlos
                                        </p>
                                    </div>
                                </div>

                                {showCalendlyEmbed ? (
                                    <div className="space-y-3">
                                        <iframe
                                            src="https://calendly.com/brainstorm-werbeagentur/15min?hide_landing_page_details=1&hide_gdpr_banner=1"
                                            title="15-Minuten Erstgespräch mit Andi Sturm buchen"
                                            className="w-full h-[620px] rounded-xl bg-white border-0"
                                            loading="lazy"
                                        />
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-[var(--font-geist)]">
                                            <button
                                                type="button"
                                                onClick={() => setShowCalendlyEmbed(false)}
                                                className={`underline underline-offset-4 cursor-pointer ${
                                                    isAgency ? 'text-[#F5EFE6]/65 hover:text-[#F7C429]' : 'text-[#1C1C1C]/65 hover:text-[#1C1C1C]'
                                                }`}
                                            >
                                                Kalender schließen
                                            </button>
                                            <a
                                                href={CONTACT_INFO.calendly}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`inline-flex items-center gap-1 underline underline-offset-4 ${
                                                    isAgency ? 'text-[#F7C429] hover:text-[#FFF3C9]' : 'text-[#1C1C1C] hover:text-[#B58412]'
                                                }`}
                                            >
                                                <span>In neuem Tab öffnen</span>
                                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                            </a>
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <div className="mb-5">
                                            <p
                                                className={`font-[var(--font-geist)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] mb-3 ${
                                                    isAgency ? 'text-[#F5EFE6]/68' : 'text-[#1C1C1C]/65'
                                                }`}
                                            >
                                                Was wir in 15 Minuten klären
                                            </p>
                                            <div className="space-y-3">
                                                <div className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                                    <p
                                                        className={`font-[var(--font-geist)] text-[14.5px] sm:text-[15px] leading-relaxed ${
                                                            isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/75'
                                                        }`}
                                                    >
                                                        <strong className={`font-bold ${isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'}`}>
                                                            Kurzer Ist-Check:
                                                        </strong>{' '}
                                                        Live-Blick auf deine aktuelle Website und Google-Sichtbarkeit.
                                                    </p>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                                    <p
                                                        className={`font-[var(--font-geist)] text-[14.5px] sm:text-[15px] leading-relaxed ${
                                                            isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/75'
                                                        }`}
                                                    >
                                                        <strong className={`font-bold ${isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'}`}>
                                                            Konkreter Fahrplan:
                                                        </strong>{' '}
                                                        Wo du aktuell Kunden, Sichtbarkeit oder Zeit verlierst.
                                                    </p>
                                                </div>
                                                <div className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-[#F7C429] shrink-0 mt-0.5" aria-hidden="true" />
                                                    <p
                                                        className={`font-[var(--font-geist)] text-[14.5px] sm:text-[15px] leading-relaxed ${
                                                            isAgency ? 'text-[#F5EFE6]/78' : 'text-[#1C1C1C]/75'
                                                        }`}
                                                    >
                                                        <strong className={`font-bold ${isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'}`}>
                                                            Ehrliche Einschätzung:
                                                        </strong>{' '}
                                                        Klare Fixpreis-Empfehlung &amp; Zeitplan – unverbindlich.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2.5">
                                            <button
                                                type="button"
                                                onClick={() => setShowCalendlyEmbed(true)}
                                                className="w-full py-3.5 sm:py-4 px-5 rounded-2xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] sm:text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-[0_14px_34px_-14px_rgba(247,196,41,0.55)]"
                                            >
                                                <Calendar className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                                                <span>Kalender hier direkt laden</span>
                                            </button>
                                            <a
                                                href={CONTACT_INFO.calendly}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`w-full py-3 px-4 rounded-xl font-[var(--font-geist)] font-semibold text-sm flex items-center justify-center gap-2 transition-colors no-underline ${
                                                    isAgency
                                                        ? 'bg-[#1B1916] text-[#F5EFE6]/85 hover:text-[#F7C429] border border-white/10'
                                                        : 'bg-[#F5EFE6] text-[#1C1C1C] hover:bg-[#EDE7DB] border border-[#1C1C1C]/12'
                                                }`}
                                            >
                                                <span>In neuem Tab öffnen</span>
                                                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                            </a>
                                        </div>
                                        <p
                                            className={`mt-3 text-center font-[var(--font-geist)] text-xs leading-relaxed ${
                                                isAgency ? 'text-[#F5EFE6]/58' : 'text-[#1C1C1C]/62'
                                            }`}
                                        >
                                            Mit Klick auf „Kalender hier direkt laden“ wird der Buchungskalender von Calendly eingebunden.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Footer Trust Strip */}
                    <div className="pt-4 mt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-[var(--font-geist)]">
                        <span
                            className={`inline-flex items-center gap-1.5 ${
                                isAgency ? 'text-[#F5EFE6]/74' : 'text-[#1C1C1C]/72'
                            }`}
                        >
                            <ShieldCheck className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                            <span>Persönliche Antwort von Andi Sturm · 100 % unverbindlich</span>
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                            <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                    isAgency ? 'text-[#F5EFE6]' : 'text-[#1C1C1C]'
                                }`}
                            >
                                <Star className="w-3.5 h-3.5 fill-[#F7C429] text-[#F7C429] shrink-0" aria-hidden="true" />
                                5,0
                            </span>
                            <Link
                                href="/datenschutz"
                                className={`underline underline-offset-4 transition-colors ${
                                    isAgency
                                        ? 'text-[#F5EFE6]/70 decoration-white/30 hover:text-[#F7C429]'
                                        : 'text-[#1C1C1C]/70 decoration-[#1C1C1C]/30 hover:text-[#1C1C1C]'
                                }`}
                            >
                                Datenschutz
                            </Link>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
}

function ContactSearchParamsWrapper({ isAgency }: { isAgency: boolean }) {
    const searchParams = useSearchParams();
    const paketParam = searchParams.get('paket') || '';
    const rawCalc = searchParams.get('kalkulation') || '';
    return (
        <ContactInteractive
            key={`${paketParam}|${rawCalc}`}
            isAgency={isAgency}
            paketParam={paketParam}
            rawCalc={rawCalc}
        />
    );
}

const Contact = ({ variant = 'agency' }: ContactProps) => {
    const isAgency = variant === 'agency';

    return (
        <section
            id="kontakt"
            className={`scroll-mt-24 relative ${
                isAgency
                    ? 'bg-[#11100E]/74 text-[#F5EFE6] py-20 md:py-24'
                    : 'bg-[#EDE7DB] text-[#1C1C1C] py-20 md:py-28 lg:py-32'
            }`}
        >
            <div id="contact" className="sr-only" aria-hidden="true" />
            <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                <Suspense fallback={<ContactInteractive isAgency={isAgency} paketParam="" rawCalc="" />}>
                    <ContactSearchParamsWrapper isAgency={isAgency} />
                </Suspense>
            </div>
        </section>
    );
};

export default Contact;
