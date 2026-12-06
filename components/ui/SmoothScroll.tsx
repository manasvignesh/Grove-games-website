"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Smoothly scroll to a selector, element, or vertical pixel offset using the
 * active weighted Lenis instance when available.
 */
export function scrollPageTo(target: string | number | HTMLElement) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { duration: 1.85 });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  if (el instanceof HTMLElement) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Provides heavy, unhurried inertial smooth scrolling via Lenis (`lerp: 0.04`,
 * `wheelMultiplier: 0.68`) and exposes smoothed scroll-velocity lag
 * (`--scroll-lag`) for tactile weight across gallery grids while staying
 * native on touch and reduced-motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.04,
      wheelMultiplier: 0.68,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });

    activeLenis = lenis;
    let smoothedLag = 0;
    let rafId = 0;

    lenis.on("scroll", ({ velocity }) => {
      const targetLag = Math.max(-12, Math.min(12, -velocity * 0.72));
      smoothedLag += (targetLag - smoothedLag) * 0.22;
      document.documentElement.style.setProperty(
        "--scroll-lag",
        `${smoothedLag.toFixed(2)}px`,
      );
    });

    const raf = (time: number) => {
      lenis.raf(time);
      if (Math.abs(lenis.velocity) < 0.03 && Math.abs(smoothedLag) > 0.02) {
        smoothedLag *= 0.9;
        if (Math.abs(smoothedLag) <= 0.02) smoothedLag = 0;
        document.documentElement.style.setProperty(
          "--scroll-lag",
          `${smoothedLag.toFixed(2)}px`,
        );
      }
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
      document.documentElement.style.removeProperty("--scroll-lag");
    };
  }, []);

  useEffect(() => {
    if (activeLenis) {
      activeLenis.resize();
    }
  }, [pathname]);

  return null;
}
