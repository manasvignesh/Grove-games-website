"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxWindowProps {
  children: ReactNode;
  className?: string;
  rangePx?: number;
}

/**
 * Turns a clipped image frame into a subtle vertical parallax viewport
 * synced smoothly with scroll position.
 */
export function ParallaxWindow({
  children,
  className = "",
  rangePx = 18,
}: ParallaxWindowProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const center = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
      const shift = Math.round(-progress * rangePx * 10) / 10;
      inner.style.transform = `translate3d(0, ${shift}px, 0) scale(1.08)`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [rangePx]);

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform"
        style={{ transform: "scale(1.08)" }}
      >
        {children}
      </div>
    </div>
  );
}
