"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import ScrollScrubVideo, { type SeekRequest } from './ScrollScrubVideo';

const SCAN_STAGES = [
    { id: 'technik', num: '01', label: 'Ladezeit', range: [0.0, 0.38], seekTime: 2.2 },
    { id: 'seo-geo', num: '02', label: 'SEO & GEO', range: [0.38, 0.68], seekTime: 4.2 },
    { id: 'conversion', num: '03', label: 'Conversion', range: [0.68, 1.01], seekTime: 6.9 },
] as const;

const VIDEO_DURATION_ESTIMATE = 8.0;

// Compact dark conversion section (#gratis-check): auto-playing HyperFrames audit scan
// paired with clickable phase jumps (no sticky scroll runway).
const LeadMagnet = () => {
    const [progress, setProgress] = useState(0);
    const [seekRequest, setSeekRequest] = useState<SeekRequest | null>(null);

    const [url, setUrl] = useState('');
    const [email, setEmail] = useState('');
    // Honeypot fields (hidden from humans, filled by bots)
    const [honeypotFax, setHoneypotFax] = useState('');
    const [honeypotCheck, setHoneypotCheck] = useState('');
    const [loadedAt, setLoadedAt] = useState<number>(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        setLoadedAt(Date.now());
    }, []);

    const handleProgressChange = useCallback((p: number) => {
        setProgress(p);
    }, []);

    const jumpToStage = (seekTime: number) => {
        setProgress(Math.max(0, Math.min(1, seekTime / VIDEO_DURATION_ESTIMATE)));
        setSeekRequest((prev) => ({ time: seekTime, seq: (prev?.seq ?? 0) + 1 }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage('');

        // Normalize URL if protocol is omitted by user
        const normalizedUrl = url.trim().startsWith('http://') || url.trim().startsWith('https://')
            ? url.trim()
            : `https://${url.trim()}`;

        try {
            const res = await fetch('/api/lead-magnet', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    targetUrl: normalizedUrl,
                    clientEmail: email,
                    company_fax: honeypotFax,
                    hp_check: honeypotCheck,
                    loadedAt
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && data.success) {
                setSuccess(true);
                setUrl('');
                setEmail('');
            } else {
                setErrorMessage(data.error || 'Ein Fehler ist aufgetreten. Bitte prüfe deine Angaben.');
            }
        } catch {
            setErrorMessage('Verbindungsfehler. Bitte prüfe deine Internetverbindung.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const activeStageIdx = progress >= 0.68 ? 2 : progress >= 0.38 ? 1 : 0;

    return (
        <section
            id="gratis-check"
            className="scroll-mt-20 bg-[#1C1C1C] py-16 md:py-20 lg:py-24 relative"
        >
            <div id="website-check" className="sr-only" aria-hidden="true" />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

                    {/* ── LEFT: Auto-Playing HyperFrames Scan Animation ── */}
                    <div className="lg:col-span-7 w-full">
                        <ScrollScrubVideo
                            desktopSrc="/video/webseiten-check-scan-desktop.mp4"
                            mobileSrc="/video/webseiten-check-scan-mobile.mp4"
                            posterSrc="/video/webseiten-check-scan-poster.webp"
                            alt="Live-Scan Animation des BrainStorm KI Webseiten-Checks: Ladezeit, SEO & GEO sowie Conversion-Pfad"
                            seekRequest={seekRequest}
                            onProgressChange={handleProgressChange}
                        />

                        {/* Live Progress Rail + Clickable Phase Jumps */}
                        <div className="mt-5">
                            <div className="h-[3px] w-full rounded-full bg-white/10 overflow-hidden mb-3.5" aria-hidden="true">
                                <div
                                    className="h-full bg-[#F7C429] rounded-full transition-[width] duration-150 ease-linear"
                                    style={{ width: `${Math.max(4, Math.round(progress * 100))}%` }}
                                />
                            </div>
                            <div className="grid grid-cols-3 gap-2 sm:gap-3" role="group" aria-label="Scan-Phasen">
                                {SCAN_STAGES.map((stage, idx) => {
                                    const isActive = idx === activeStageIdx;
                                    const isCompleted = idx < activeStageIdx || (idx === 2 && progress >= 0.85);
                                    return (
                                        <button
                                            key={stage.id}
                                            type="button"
                                            onClick={() => jumpToStage(stage.seekTime)}
                                            className={`group flex flex-col items-start sm:flex-row sm:items-center gap-1 sm:gap-2.5 min-h-[54px] sm:min-h-[44px] px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                                                isActive
                                                    ? 'bg-white/10 border-[#F7C429]/70 text-white'
                                                    : isCompleted
                                                    ? 'bg-white/[0.04] border-white/15 text-white/85 hover:border-white/30'
                                                    : 'bg-transparent border-white/10 text-white/55 hover:text-white/85 hover:border-white/25'
                                            }`}
                                        >
                                            <span
                                                className={`font-[var(--font-inter)] text-[11px] font-bold px-1.5 py-0.5 rounded shrink-0 tabular-nums transition-colors ${
                                                    isActive
                                                        ? 'bg-[#F7C429] text-[#1C1C1C]'
                                                        : isCompleted
                                                        ? 'bg-[#34C77B]/20 text-[#6CE3A4]'
                                                        : 'bg-white/10 text-white/65'
                                                }`}
                                            >
                                                {stage.num}
                                            </span>
                                            <span className="font-[var(--font-inter)] text-[12px] sm:text-sm font-semibold leading-tight whitespace-normal sm:truncate">
                                                {stage.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT: Compact Headline + Lead-Magnet Form ── */}
                    <div className="lg:col-span-5 w-full">
                        <ScrollReveal animation="reveal-up">
                            <span className="font-[var(--font-inter)] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#F7C429] mb-3 block">
                                Kostenloser Webseiten-Check
                            </span>
                            <h2
                                className="font-[var(--font-vollkorn)] font-semibold text-white leading-[1.1] mb-4"
                                style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.65rem)' }}
                            >
                                Ist deine Webseite dein bester{' '}
                                <span className="text-underline-yellow">Verkäufer</span> – oder dein teuerster Fehler?
                            </h2>
                        </ScrollReveal>
                        <p className="font-[var(--font-inter)] text-white/80 text-sm sm:text-[15px] leading-relaxed mb-6 max-w-[54ch]">
                            <strong className="text-white font-bold">Kein 50-seitiger technischer PDF-Müll:</strong> Du erhältst <strong className="text-white font-bold">3 konkrete Punkte</strong>, wo deine Seite heute Kunden verliert – und wie du das <strong className="text-white font-bold">in wenigen Tagen behebst</strong>.
                        </p>

                        {success ? (
                            <div role="status" aria-live="polite" className="border border-[#F7C429]/40 bg-[#F7C429]/10 p-8 text-center rounded-2xl">
                                <CheckCircle2 className="w-10 h-10 text-[#F7C429] mx-auto mb-4" aria-hidden="true" />
                                <h3 className="font-[var(--font-vollkorn)] text-xl font-semibold text-white mb-2">Anfrage erfolgreich!</h3>
                                <p className="font-[var(--font-inter)] text-white/80 text-base">Wir haben deine Daten erhalten und melden uns in Kürze mit deiner Analyse.</p>
                            </div>
                        ) : (
                            <form className="bg-white/5 border border-white/10 p-5 sm:p-7 rounded-3xl" onSubmit={handleSubmit}>
                                {/* Anti-Spam Honeypots (100% invisible to humans, auto-filled by automated scrapers/bots) */}
                                <div style={{ position: 'absolute', opacity: 0, zIndex: -1, width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }} aria-hidden="true">
                                    <label htmlFor="company_fax">Firmen-Fax (leer lassen)</label>
                                    <input
                                        id="company_fax"
                                        type="text"
                                        name="company_fax"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={honeypotFax}
                                        onChange={(e) => setHoneypotFax(e.target.value)}
                                    />
                                    <label htmlFor="hp_check">Zusätzliche Prüfung (leer lassen)</label>
                                    <input
                                        id="hp_check"
                                        type="text"
                                        name="hp_check"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        value={honeypotCheck}
                                        onChange={(e) => setHoneypotCheck(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-3.5 mb-5">
                                    <div>
                                        <label htmlFor="lm-url" className="sr-only">Deine Webseite</label>
                                        <input
                                            id="lm-url"
                                            type="text"
                                            inputMode="url"
                                            autoComplete="url"
                                            autoCapitalize="none"
                                            autoCorrect="off"
                                            spellCheck={false}
                                            value={url}
                                            onChange={(e) => setUrl(e.target.value)}
                                            placeholder="z. B. meine-seite.at"
                                            required
                                            className="w-full bg-white/5 border border-white/25 text-white caret-[#F7C429] px-4 py-3.5 placeholder:text-white/60 font-[var(--font-inter)] text-[16px] sm:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="lm-email" className="sr-only">Deine E-Mail für die Analyse</label>
                                        <input
                                            id="lm-email"
                                            type="email"
                                            inputMode="email"
                                            autoComplete="email"
                                            enterKeyHint="send"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Deine E-Mail für die Analyse"
                                            required
                                            className="w-full bg-white/5 border border-white/25 text-white caret-[#F7C429] px-4 py-3.5 placeholder:text-white/60 font-[var(--font-inter)] text-[16px] sm:text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors rounded-xl"
                                        />
                                    </div>
                                </div>

                                {errorMessage && (
                                    <div role="alert" className="mb-4 p-3 bg-red-500/15 border border-red-400/40 rounded-xl text-red-100 text-sm font-[var(--font-inter)] text-center">
                                        {errorMessage}
                                    </div>
                                )}
                                <button disabled={isSubmitting} type="submit" className="w-full btn-primary min-h-[48px] text-[15px] sm:text-base py-3.5 px-4 sm:px-5 flex justify-center items-center gap-2 disabled:opacity-60 !whitespace-nowrap">
                                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                                        <span className="flex items-center justify-center gap-2 text-center">
                                            <span className="sm:hidden">Webseiten-Check sichern</span>
                                            <span className="hidden sm:inline">Kostenlosen Webseiten-Check sichern</span>
                                            <ArrowRight className="w-4 h-4 shrink-0" />
                                        </span>
                                    )}
                                </button>
                                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 pt-4 border-t border-white/10">
                                    {['100% kostenlos', 'Analyse in 24h', 'Keine versteckten Kosten'].map((item) => (
                                        <span key={item} className="flex items-center gap-1.5 font-[var(--font-inter)] text-xs font-semibold text-white/75 uppercase tracking-[0.08em]">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-[#F7C429] shrink-0" aria-hidden="true" /> {item}
                                        </span>
                                    ))}
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LeadMagnet;
