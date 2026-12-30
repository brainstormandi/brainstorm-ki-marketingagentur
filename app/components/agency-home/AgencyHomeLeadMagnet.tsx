"use client";

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import ScrollScrubVideo, { type SeekRequest } from '../ScrollScrubVideo';

const SCAN_STAGES = [
  { id: 'technik', num: '01', label: 'Ladezeit', range: [0.0, 0.38], seekTime: 2.2 },
  { id: 'seo-geo', num: '02', label: 'SEO & GEO', range: [0.38, 0.68], seekTime: 4.2 },
  { id: 'conversion', num: '03', label: 'Conversion', range: [0.68, 1.01], seekTime: 6.9 },
] as const;

const VIDEO_DURATION_ESTIMATE = 8.0;

const PROOF_BADGES = ['100 % kostenlos', 'Antwort in 24h', '3 konkrete Hebel'] as const;

// Ambrel × Orvante styled #gratis-check section reusing ScrollScrubVideo & /api/lead-magnet.
export default function AgencyHomeLeadMagnet() {
  const [progress, setProgress] = useState(0);
  const [seekRequest, setSeekRequest] = useState<SeekRequest | null>(null);

  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  // Anti-spam honeypot fields (invisible to humans)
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

    const trimmedUrl = url.trim();
    const normalizedUrl = trimmedUrl
      ? trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')
        ? trimmedUrl
        : `https://${trimmedUrl}`
      : '';

    try {
      const res = await fetch('/api/lead-magnet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetUrl: normalizedUrl,
          clientEmail: email.trim(),
          clientPhone: phone.trim(),
          company_fax: honeypotFax,
          hp_check: honeypotCheck,
          loadedAt,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (res.ok && data.success) {
        setSuccess(true);
        setUrl('');
        setEmail('');
        setPhone('');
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
      className="scroll-mt-24 bg-[#11100E]/72 text-[#F5EFE6] py-20 sm:py-24 px-4 sm:px-6 md:px-10 relative"
    >
      <div id="website-check" className="sr-only" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-2 sm:px-6 md:px-12">
        {/* Panel Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10 pb-2">
          <div className="max-w-2xl">
            <span className="font-[var(--font-geist)] text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F7C429] mb-2.5 block">
              Kostenloser Webseiten- &amp; KI-Check · Analyse in 24h
            </span>
            <h2
              className="font-[var(--font-geist)] font-semibold text-[#F5EFE6] leading-[1.06] tracking-[-0.03em]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.85rem)' }}
            >
              Ist deine Webseite dein bester{' '}
              <span className="text-[#F7C429]">Verkäufer</span> – oder dein teuerster Fehler?
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {PROOF_BADGES.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#161513]/82 px-3 py-1.5 font-[var(--font-geist)] text-[12px] font-semibold text-[#F5EFE6]/85 whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#F7C429] shrink-0" aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: HyperFrames Scan Animation + Gold Phase Buttons */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <ScrollScrubVideo
              desktopSrc="/video/webseiten-check-scan-desktop.mp4"
              mobileSrc="/video/webseiten-check-scan-mobile.mp4"
              posterSrc="/video/webseiten-check-scan-poster.webp"
              alt="Live-Scan Animation des BrainStorm KI Webseiten-Checks: Ladezeit, SEO & GEO sowie Conversion-Pfad"
              seekRequest={seekRequest}
              onProgressChange={handleProgressChange}
              className="border-transparent bg-[#11100E]"
            />

            <div className="mt-5">
              <div
                className="h-[3px] w-full rounded-xl bg-white/10 overflow-hidden mb-3.5"
                aria-hidden="true"
              >
                <div
                  className="h-full bg-[#F7C429] rounded-xl transition-[width] duration-150 ease-linear"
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
                      className={`group flex flex-col items-start sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 min-h-[54px] sm:min-h-[46px] px-3 py-2.5 rounded-xl border text-left font-[var(--font-geist)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] ${
                        isActive
                          ? 'bg-[#F7C429]/14 border-[#F7C429]/75 text-[#F5EFE6]'
                          : isCompleted
                            ? 'bg-[#1B1916]/90 border-transparent text-[#F5EFE6]/90 hover:border-[#F7C429]/60'
                            : 'bg-[#161513]/80 border-transparent text-[#F5EFE6]/76 hover:border-[#F7C429]/60 hover:text-[#F5EFE6]'
                      }`}
                    >
                      <span
                        className={`font-[var(--font-geist)] text-[11px] font-bold px-1.5 py-0.5 rounded-lg shrink-0 tabular-nums transition-colors ${
                          isActive
                            ? 'bg-[#F7C429] text-[#11100E]'
                            : isCompleted
                              ? 'bg-[#F7C429]/22 text-[#F7C429]'
                              : 'bg-white/10 text-[#F5EFE6]/76'
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span className="font-[var(--font-geist)] text-[12px] sm:text-[14px] font-semibold leading-tight whitespace-normal sm:truncate">
                        {stage.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Editorial Form Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-[#161513]/84 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="font-[var(--font-geist)] text-[14.5px] sm:text-[15px] leading-relaxed text-[#F5EFE6]/78 mb-6">
                  <strong className="text-[#F5EFE6] font-semibold">Kein 50-seitiger PDF-Ballast:</strong>{' '}
                  Du erhältst{' '}
                  <strong className="text-[#F5EFE6] font-semibold">3 konkrete Hebel</strong>, wo deine Webseite heute Kunden verliert – und wie wir das{' '}
                  <strong className="text-[#F5EFE6] font-semibold">in wenigen Tagen beheben</strong>.
                </p>

                {success ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-2xl border border-[#F7C429]/45 bg-[#F7C429]/10 p-7 text-center"
                  >
                    <CheckCircle2 className="w-10 h-10 text-[#F7C429] mx-auto mb-3.5" aria-hidden="true" />
                    <h3 className="font-[var(--font-geist)] text-xl font-bold text-[#F5EFE6] mb-2">
                      Anfrage erfolgreich!
                    </h3>
                    <p className="font-[var(--font-geist)] text-[#F5EFE6]/80 text-[15px] leading-relaxed mb-5">
                      Wir haben dir soeben eine automatische Bestätigung per E-Mail gesendet – Andi Sturm meldet sich persönlich innerhalb von 24 Stunden mit deiner Ersteinschätzung.
                    </p>
                    <Link
                      href="/kontakt"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-sm px-5 py-3 transition-colors no-underline"
                    >
                      <span>Lieber direkt 15 Minuten sprechen? Termin wählen</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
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

                    <div>
                      <label
                        htmlFor="lm-url"
                        className="block font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#F5EFE6]/70 mb-1.5"
                      >
                        Deine Webseite (optional)
                      </label>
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
                        placeholder="z. B. meine-seite.at (leer lassen, falls noch keine vorhanden)"
                        className="w-full rounded-xl bg-[#1B1916] border border-transparent text-[#F5EFE6] caret-[#F7C429] px-4 py-3.5 placeholder:text-[#F5EFE6]/55 font-[var(--font-geist)] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lm-email"
                        className="block font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#F5EFE6]/70 mb-1.5"
                      >
                        E-Mail für die Analyse *
                      </label>
                      <input
                        id="lm-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="deine@email.at"
                        required
                        className="w-full rounded-xl bg-[#1B1916] border border-transparent text-[#F5EFE6] caret-[#F7C429] px-4 py-3.5 placeholder:text-[#F5EFE6]/55 font-[var(--font-geist)] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lm-phone"
                        className="block font-[var(--font-geist)] text-[12px] font-bold uppercase tracking-[0.14em] text-[#F5EFE6]/70 mb-1.5"
                      >
                        Telefon / WhatsApp (optional)
                      </label>
                      <input
                        id="lm-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="send"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="z. B. +43 660 ... (für schnelle Rückfragen)"
                        className="w-full rounded-xl bg-[#1B1916] border border-transparent text-[#F5EFE6] caret-[#F7C429] px-4 py-3.5 placeholder:text-[#F5EFE6]/55 font-[var(--font-geist)] text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] focus-visible:border-[#F7C429] transition-colors"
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
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full bg-[#F7C429] text-[#11100E] hover:bg-[#FFF3C9] font-[var(--font-geist)] font-bold text-[15px] min-h-[50px] py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-[0_14px_34px_-14px_rgba(247,196,41,0.55)]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Wird gesendet …</span>
                        </>
                      ) : (
                        <>
                          <span className="sm:hidden">Webseiten-Check sichern</span>
                          <span className="hidden sm:inline">Kostenlosen Webseiten-Check sichern</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-4 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] font-[var(--font-geist)] text-[#F5EFE6]/76">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#F7C429] shrink-0" aria-hidden="true" />
                  <span>Persönlich geprüft von Andi Sturm · Kein Spam</span>
                </span>
                <Link
                  href="/datenschutz"
                  className="underline decoration-white/30 underline-offset-4 hover:text-[#F7C429] hover:decoration-[#F7C429] transition-colors shrink-0"
                >
                  Datenschutz
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
