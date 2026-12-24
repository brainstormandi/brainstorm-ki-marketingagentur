"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

export interface SeekRequest {
  /** Target timestamp in seconds inside the video */
  time: number;
  /** Monotonic sequence counter so repeating the same target still triggers a seek */
  seq: number;
}

interface ScrollScrubVideoProps {
  desktopSrc: string;
  mobileSrc: string;
  posterSrc: string;
  alt: string;
  /** Imperative seek trigger when user clicks one of the phase buttons */
  seekRequest?: SeekRequest | null;
  /** Live normalized playback progress (0..1) */
  onProgressChange?: (progress01: number) => void;
  className?: string;
}

const ScrollScrubVideo = ({
  desktopSrc,
  mobileSrc,
  posterSrc,
  alt,
  seekRequest,
  onProgressChange,
  className = "",
}: ScrollScrubVideoProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const onProgressRef = useRef(onProgressChange);
  const loadedRef = useRef(false);
  const pendingSeekRef = useRef<number | null>(null);
  const lastReportedRef = useRef(-1);

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [canPointerSheen, setCanPointerSheen] = useState(false);
  const [sheenVars, setSheenVars] = useState<React.CSSProperties>({});

  useEffect(() => {
    onProgressRef.current = onProgressChange;
  }, [onProgressChange]);

  // Detect fine pointer + reduced motion preference for optional warm spotlight sheen
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanPointerSheen(!rm.matches && fine.matches);
    sync();
    rm.addEventListener("change", sync);
    fine.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
    };
  }, []);

  const reportProgress = useCallback((video: HTMLVideoElement, force = false) => {
    const duration = video.duration || 0;
    if (duration <= 0) return;
    const p = Math.max(0, Math.min(1, video.currentTime / duration));
    if (force || Math.abs(p - lastReportedRef.current) >= 0.008) {
      lastReportedRef.current = p;
      onProgressRef.current?.(p);
    }
  }, []);

  const ensureLoaded = useCallback(
    (video: HTMLVideoElement) => {
      if (loadedRef.current) return;
      loadedRef.current = true;
      const isMobile =
        window.matchMedia("(max-width: 860px)").matches ||
        window.matchMedia("(hover: none) and (pointer: coarse)").matches;
      video.src = isMobile ? mobileSrc : desktopSrc;
    },
    [desktopSrc, mobileSrc],
  );

  // Lazy-load on approach (400px ahead) and auto-play while visible (threshold 0.25)
  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video || !("IntersectionObserver" in window)) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          ensureLoaded(video);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.25 },
    );

    loadObserver.observe(container);
    viewObserver.observe(container);

    return () => {
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [ensureLoaded]);

  // Attach media listeners once (Strict-Mode safe)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const reveal = () => {
      if (!cancelled && video.readyState >= 2) {
        setReady(true);
      }
    };

    const handleLoadedMetadata = () => {
      if (cancelled) return;
      if (pendingSeekRef.current !== null) {
        const target = Math.max(
          0,
          Math.min(pendingSeekRef.current, Math.max((video.duration || 1) - 0.05, 0)),
        );
        pendingSeekRef.current = null;
        try {
          video.currentTime = target;
        } catch {
          // Guard restricted decoders
        }
      }
      reportProgress(video, true);
      reveal();
    };

    const handleTimeUpdate = () => {
      if (!cancelled) reportProgress(video);
    };

    const handleSeeked = () => {
      if (!cancelled) {
        reveal();
        reportProgress(video, true);
      }
    };

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("loadeddata", reveal);
    video.addEventListener("canplay", reveal);
    video.addEventListener("playing", reveal);
    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      cancelled = true;
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("loadeddata", reveal);
      video.removeEventListener("canplay", reveal);
      video.removeEventListener("playing", reveal);
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [reportProgress]);

  const shouldPlay = inView && !userPaused;

  // Drive playback & smooth rAF progress reporting while playing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number | null = null;
    let cancelled = false;

    if (shouldPlay) {
      ensureLoaded(video);
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {
          // Restricted autoplay policy: poster remains crisp, user can press Abspielen
        });
      }

      const tick = () => {
        if (cancelled) return;
        if (!video.paused && video.duration > 0) {
          reportProgress(video);
        }
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    } else if (loadedRef.current) {
      video.pause();
    }

    return () => {
      cancelled = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [shouldPlay, ensureLoaded, reportProgress]);

  // Handle imperative click-to-seek from parent phase buttons (zero page scroll jump)
  useEffect(() => {
    if (!seekRequest) return;
    const video = videoRef.current;
    if (!video) return;

    ensureLoaded(video);

    if (video.readyState >= 1 && video.duration > 0) {
      const clamped = Math.max(0, Math.min(seekRequest.time, Math.max(video.duration - 0.05, 0)));
      try {
        video.currentTime = clamped;
      } catch {
        // Guard restricted decoders
      }
      reportProgress(video, true);
    } else {
      pendingSeekRef.current = seekRequest.time;
    }

    if (!userPaused) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [seekRequest, ensureLoaded, reportProgress, userPaused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canPointerSheen || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setSheenVars({
      ["--sc-mx" as string]: `${(nx * 100).toFixed(1)}%`,
      ["--sc-my" as string]: `${(ny * 100).toFixed(1)}%`,
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      style={sheenVars}
      className={`group relative aspect-video w-full overflow-hidden rounded-2xl bg-[#1C1C1C] border border-white/12 shadow-[0_24px_58px_-20px_rgba(0,0,0,0.68)] ${className}`}
    >
      {/* Crisp start-frame poster underneath (zero flash, zero initial MP4 fetch) */}
      <Image
        src={posterSrc}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 58vw"
        className="object-cover select-none block"
      />

      {/* Auto-playing looping HyperFrames audit scan video */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Subtle warm spotlight sheen on fine pointers */}
      {canPointerSheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(520px circle at var(--sc-mx, 50%) var(--sc-my, 50%), rgba(247, 196, 41, 0.10), transparent 58%)",
          }}
        />
      )}

      {/* Accessible Play/Pause control bottom-right */}
      <button
        type="button"
        onClick={() => setUserPaused((prev) => !prev)}
        aria-label={shouldPlay ? "Animation pausieren" : "Animation abspielen"}
        aria-pressed={!shouldPlay}
        className="absolute bottom-2.5 right-2.5 min-h-[40px] sm:min-h-[36px] px-3 rounded-full flex items-center gap-1.5 backdrop-blur-sm bg-[#1C1C1C]/80 border border-white/20 text-white/90 hover:border-[#F7C429]/70 hover:text-[#F7C429] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429] z-10"
      >
        {shouldPlay ? (
          <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
        ) : (
          <Play className="w-3 h-3 fill-current ml-0.5" aria-hidden="true" />
        )}
        <span className="font-[var(--font-inter)] text-[11px] font-semibold tracking-wide">
          {shouldPlay ? "Pause" : "Abspielen"}
        </span>
      </button>
    </div>
  );
};

export default ScrollScrubVideo;
