"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollPageTo } from "@/components/ui/SmoothScroll";

interface Waypoint {
  id: string;
  label: string;
}

const waypoints: readonly Waypoint[] = [
  { id: "hero-heading", label: "Top" },
  { id: "games-showcase", label: "Games" },
  { id: "studio", label: "Studio" },
  { id: "news-preview-heading", label: "News" },
] as const;

/**
 * Compact desktop right-gutter scroll progress gauge and section waypoint rail.
 * Keeps labels hover-only so it fits cleanly inside the viewport margin without
 * touching page cards at 1280px–1440px widths.
 */
export function ScrollCompass() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("hero-heading");

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setProgress(ratio);

      const triggerY = window.scrollY + window.innerHeight * 0.42;
      let current = waypoints[0].id;
      for (const wp of waypoints) {
        const el = document.getElementById(wp.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (triggerY >= top) {
            current = wp.id;
          }
        }
      }
      setActiveId(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const jumpTo = (id: string) => {
    if (id === "hero-heading") {
      scrollPageTo(0);
      return;
    }
    scrollPageTo(`#${id}`);
  };

  return (
    <aside
      aria-label="Page section navigation"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
    >
      {/* Compact diamond waypoint indicators with hover-only tooltips */}
      <nav aria-label="Section waypoints" className="flex flex-col items-center gap-2.5">
        {waypoints.map((wp) => {
          const active = activeId === wp.id;
          return (
            <button
              key={wp.id}
              type="button"
              onClick={() => jumpTo(wp.id)}
              aria-current={active ? "location" : undefined}
              aria-label={`Jump to ${wp.label}`}
              className="group relative flex h-5 w-5 items-center justify-center focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 whitespace-nowrap rounded-sm border border-white/15 bg-[#041419] px-2 py-0.5 text-[11px] font-medium text-[#F2ECE1] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              >
                {wp.label}
              </span>
              <span
                aria-hidden="true"
                className={`block transition-[transform,background-color,border-color] duration-200 ${
                  active
                    ? "h-2 w-2 rotate-45 bg-[#FFB547]"
                    : "h-1.5 w-1.5 rotate-45 border border-[#9AB0AC]/60 bg-transparent group-hover:border-[#FFB547]"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Vertical fill bar + compact percentage */}
      <div className="flex flex-col items-center gap-1.5">
        <div
          aria-hidden="true"
          className="relative h-20 w-[2px] overflow-hidden rounded-full bg-white/10"
        >
          <div
            style={{ transform: `scaleY(${progress})` }}
            className="h-full w-full origin-top bg-[#FFB547] will-change-transform"
          />
        </div>
        <span className="text-[10px] font-medium tabular-nums text-[#9AB0AC]">
          {Math.round(progress * 100)}%
        </span>
      </div>

      {/* Quick Back-to-Top button once scrolled */}
      <button
        type="button"
        onClick={() => scrollPageTo(0)}
        aria-label="Scroll back to top"
        className={`flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-[#0A2229] text-[#C6D0CD] transition-[opacity,border-color,color] duration-200 hover:border-[#FFB547] hover:text-[#FFB547] ${
          progress > 0.18
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </aside>
  );
}
