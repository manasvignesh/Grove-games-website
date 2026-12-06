"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollSettleProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  inertia?: "none" | "even" | "odd";
}

/**
 * Smooth entrance settle on viewport arrival combined with subtle optional
 * column-differential scroll velocity inertia (`--scroll-lag`).
 */
export function ScrollSettle({
  children,
  className = "",
  delayMs = 0,
  inertia = "none",
}: ScrollSettleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSettled(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSettled(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const inertiaClass =
    inertia === "even"
      ? "scroll-inertia-even"
      : inertia === "odd"
        ? "scroll-inertia-odd"
        : "";

  return (
    <div className={`${inertiaClass} ${className}`}>
      <div
        ref={ref}
        style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
        className={`h-full transition-[opacity,transform] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          settled ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
