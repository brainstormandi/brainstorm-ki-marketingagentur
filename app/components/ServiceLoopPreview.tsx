"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface ServiceLoopPreviewProps {
  videoSrc: string;
  posterSrc: string;
  alt: string;
  /** Controlled playback state (optional when autoPlayInView is enabled) */
  active?: boolean;
  /** Automatically play loop while visible in viewport (service pages) */
  autoPlayInView?: boolean;
  /** Optional wrapper classes */
  className?: string;
}

const ServiceLoopPreview = ({
  videoSrc,
  posterSrc,
  alt,
  active,
  autoPlayInView = false,
  className = "",
}: ServiceLoopPreviewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedRef = useRef(false);

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [ready, setReady] = useState(false);

  // Track viewport visibility when self-driven on dedicated service pages
  useEffect(() => {
    if (!autoPlayInView) return;
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.25 },
    );

    io.observe(container);
    return () => io.disconnect();
  }, [autoPlayInView]);

  const shouldPlay =
    typeof active === "boolean" ? active && !userPaused : autoPlayInView && inView && !userPaused;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const handlePlaying = () => {
      if (!cancelled) {
        setReady(true);
      }
    };

    const handleCanPlay = () => {
      if (!cancelled && video.readyState >= 2) {
        setReady(true);
      }
    };

    video.addEventListener("playing", handlePlaying);
    video.addEventListener("canplay", handleCanPlay);

    if (shouldPlay) {
      if (!loadedRef.current) {
        loadedRef.current = true;
        video.src = videoSrc;
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {
          // Autoplay guard on restricted mobile browsers: poster stays visible
        });
      }
    } else if (loadedRef.current) {
      video.pause();
    }

    return () => {
      cancelled = true;
      video.removeEventListener("playing", handlePlaying);
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [shouldPlay, videoSrc]);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-[#181817] border border-white/12 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] ${className}`}
    >
      {/* Crisp poster always rendered underneath (zero flash, zero initial MP4 fetch) */}
      <Image
        src={posterSrc}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 56vw"
        className="object-cover select-none block"
      />

      {/* Lazy looping HyperFrames video */}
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

      {/* Accessible play/pause toggle positioned bottom-right to avoid overlapping top badges */}
      <button
        type="button"
        onClick={() => setUserPaused((prev) => !prev)}
        aria-label={shouldPlay ? "Animation pausieren" : "Animation abspielen"}
        aria-pressed={!shouldPlay}
        className="absolute bottom-3 right-3 h-8 px-2.5 rounded-full flex items-center gap-1.5 backdrop-blur-sm bg-[#1C1C1C]/80 border border-white/20 text-white/90 hover:border-[#F7C429]/70 hover:text-[#F7C429] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7C429]"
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

export default ServiceLoopPreview;
