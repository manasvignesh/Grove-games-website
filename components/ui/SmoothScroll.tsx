"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

const LUXURY_EASE = (t: number) => 1 - Math.pow(1 - t, 3.5);

/**
 * Smoothly scroll to a selector, element, or vertical pixel offset using the
 * active weighted Lenis instance when available.
 */
export function scrollPageTo(target: string | number | HTMLElement) {
  if (activeLenis) {
    activeLenis.scrollTo(target, { duration: 2.15, easing: LUXURY_EASE });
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
 * Provides deep, unhurried inertial smooth scrolling via Lenis (`lerp: 0.02`,
 * `wheelMultiplier: 0.35`) with soft-clamped wheel impulses and smoothed
 * scroll-velocity lag (`--scroll-lag`) for tactile weight across grids.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.02,
      wheelMultiplier: 0.35,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.028,
      touchMultiplier: 0.66,
      anchors: {
        duration: 2.15,
        easing: LUXURY_EASE,
      },
      virtualScroll: (data) => {
        if (Math.abs(data.deltaY) > 50) {
          data.deltaY = Math.sign(data.deltaY) * 50;
        }
        return true;
      },
    });

    activeLenis = lenis;
    let smoothedLag = 0;
    let rafId = 0;

    lenis.on("scroll", ({ velocity }) => {
      const targetLag = Math.max(-14, Math.min(14, -velocity * 1.15));
      smoothedLag += (targetLag - smoothedLag) * 0.18;
      document.documentElement.style.setProperty(
        "--scroll-lag",
        `${smoothedLag.toFixed(2)}px`,
      );
    });

    const raf = (time: number) => {
      lenis.raf(time);
      if (Math.abs(lenis.velocity) < 0.02 && Math.abs(smoothedLag) > 0.02) {
        smoothedLag *= 0.92;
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
