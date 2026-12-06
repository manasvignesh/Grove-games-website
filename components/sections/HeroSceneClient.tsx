"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function HeroSceneClient() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaLayerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const onVisibility = () => {
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [reducedMotion]);

  // Subtle GPU cinema depth drift on desktop as visitor scrolls past the hero
  useEffect(() => {
    if (reducedMotion) return;

    const desktopMq = window.matchMedia("(min-width: 768px)");
    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const el = mediaLayerRef.current;
      if (!el) return;

      if (!desktopMq.matches) {
        el.style.transform = "";
        return;
      }

      const vh = window.innerHeight || 900;
      const y = Math.min(Math.max(window.scrollY, 0), vh * 1.15);
      const progress = Math.min(1, y / vh);
      const offset = Math.round(y * 0.25 * 10) / 10;
      const zoom = 1.03 + progress * 0.06;
      const dim = 1 - progress * 0.35;
      el.style.transform = `translate3d(0, ${offset}px, 0) scale(${zoom.toFixed(3)})`;
      el.style.opacity = dim.toFixed(3);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktopMq.addEventListener("change", updateParallax);

    return () => {
      window.removeEventListener("scroll", onScroll);
      desktopMq.removeEventListener("change", updateParallax);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div className="relative aspect-video w-full overflow-hidden md:absolute md:inset-0 md:aspect-auto md:h-full">
      <div ref={mediaLayerRef} className="h-full w-full will-change-transform">
        {reducedMotion ? (
          <Image
            src="/images/scenes/home-master.webp"
            alt="Pixel-art Indian valley with historic fort, Hanuman statue and saffron flag, railway viaduct train, riverside ghats, agricultural fields, and Grove Games studio treehouse"
            fill
            priority
            sizes="100vw"
            className="pixelated object-cover object-center"
          />
        ) : (
          <video
            ref={videoRef}
            src="/videos/hero-loop.mp4?v=1080p"
            poster="/images/scenes/home-master.webp"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* Quiet top scrim behind navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#041419]/75 to-transparent"
      />

      {/* Quiet bottom scrim for lower-third headline readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#061B22] via-[#061B22]/65 to-transparent md:h-[44%]"
      />
    </div>
  );
}
