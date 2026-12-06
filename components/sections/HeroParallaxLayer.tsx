"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gently elevates and fades lower-third hero copy as the visitor scrolls past
 * the top fold, creating multi-plane separation over the receding valley video.
 */
export function HeroParallaxLayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const desktopMq = window.matchMedia("(min-width: 768px)");
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = ref.current;
      if (!el) return;

      if (!desktopMq.matches) {
        el.style.transform = "";
        el.style.opacity = "";
        return;
      }

      const vh = window.innerHeight || 900;
      const y = Math.min(Math.max(window.scrollY, 0), vh);
      const progress = Math.min(1, y / (vh * 0.72));
      const shift = Math.round(-y * 0.14 * 10) / 10;
      const opacity = Math.max(0.12, 1 - progress * 0.88);
      el.style.transform = `translate3d(0, ${shift}px, 0)`;
      el.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktopMq.addEventListener("change", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      desktopMq.removeEventListener("change", update);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={ref} className="will-change-[transform,opacity]">
      {children}
    </div>
  );
}
