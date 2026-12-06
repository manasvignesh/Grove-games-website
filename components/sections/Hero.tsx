import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HeroParallaxLayer } from "@/components/sections/HeroParallaxLayer";
import { HeroSceneClient } from "@/components/sections/HeroSceneClient";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex flex-col overflow-hidden bg-[#061B22] pt-[4.5rem] md:min-h-[100svh] md:justify-end md:pt-0"
    >
      {/* Full-bleed looping valley artwork */}
      <HeroSceneClient />

      {/* Lower-third content on calm dark scrim */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-6 pb-8 sm:px-8 md:pb-12 lg:px-12 xl:px-16">
        <HeroParallaxLayer>
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-xl animate-fade-in-up">
              <p className="text-sm font-medium text-[#FFB547] [text-shadow:0_1px_10px_rgba(4,20,25,0.9)]">
                Independent game studio in India
              </p>

              <h1
                id="hero-heading"
                className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F2ECE1] [text-shadow:0_2px_18px_rgba(4,20,25,0.9)]"
              >
                Everyday India.
                <span className="block text-[#FFB547]">Playable worlds.</span>
              </h1>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#D8E2DE] sm:text-base [text-shadow:0_1px_12px_rgba(4,20,25,0.95)]">
                We turn familiar moments, places, and everyday routines into
                original games.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/games"
                  className="inline-flex items-center gap-2 rounded-md bg-[#FFB547] px-5 py-2.5 text-sm font-medium text-[#061B22] transition-colors duration-150 hover:bg-[#FFD486]"
                >
                  <span>Explore games</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>

                <Link
                  href="/studio"
                  className="inline-flex items-center rounded-md border border-white/25 bg-[#061B22]/75 px-5 py-2.5 text-sm font-medium text-[#F2ECE1] transition-colors duration-150 hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  About the studio
                </Link>
              </div>
            </div>

            <a
              href="#games-showcase"
              aria-label="Scroll to games"
              className="hidden items-center gap-1.5 text-xs font-medium text-[#C6D0CD] transition-colors hover:text-[#FFB547] md:inline-flex"
            >
              <span>Scroll</span>
              <ChevronDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </HeroParallaxLayer>
      </div>
    </section>
  );
}
