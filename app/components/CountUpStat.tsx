"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpStatProps {
  target: number;
  prefix?: string;
  decimals?: number;
  durationMs?: number;
}

const CountUpStat = ({
  target,
  prefix = "",
  decimals = 0,
  durationMs = 1150,
}: CountUpStatProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  // SSR-First: always render exact final KPI in server HTML for SEO/GEO & accessibility
  const [display, setDisplay] = useState(() => target.toFixed(decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let rafId: number | null = null;
    let started = false;

    const io = new IntersectionObserver(
      (entries) => {
        if (started || !entries.some((e) => e.isIntersecting)) return;
        started = true;
        io.disconnect();

        let startTime: number | null = null;
        const tick = (now: number) => {
          if (startTime === null) startTime = now;
          const progress = Math.min((now - startTime) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay((target * eased).toFixed(decimals));
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(target.toFixed(decimals));
          }
        };
        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.15 },
    );

    io.observe(el);

    return () => {
      io.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [target, decimals, durationMs]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
    </span>
  );
};

export default CountUpStat;
