import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ParallaxWindow } from "@/components/ui/ParallaxWindow";
import { ScrollSettle } from "@/components/ui/ScrollSettle";
import { gamesCatalogue, getGameBySlug } from "@/data/games";

/**
 * Gallery-first game showcase inspired by Supergiant and Playdead:
 * one generous playable spotlight with inner-frame parallax above an
 * inertia-weighted 8-world painted gallery.
 */
export function GamesShowcase() {
  const flagshipGame = getGameBySlug("water-woman") ?? gamesCatalogue[0];
  const upcomingWorlds = gamesCatalogue.filter(
    (game) => game.slug !== flagshipGame.slug,
  );

  return (
    <section
      id="games-showcase"
      aria-labelledby="worlds-heading"
      className="relative z-10 border-t border-white/10 bg-[#061B22] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Clean section header */}
        <ScrollSettle>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="worlds-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-4xl"
              >
                Our games
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9AB0AC] sm:text-base">
                Original titles shaped by Indian streets, kitchens, ghats, and
                festivals.
              </p>
            </div>

            <Link
              href="/games"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFB547] transition-colors hover:text-[#FFD486]"
            >
              <span>View all {gamesCatalogue.length} games</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </ScrollSettle>

        {/* Flagship Playable Spotlight */}
        <ScrollSettle delayMs={60}>
          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-lg border border-white/10 bg-[#0A2229] lg:grid-cols-12">
            <Link
              href={`/games/${flagshipGame.slug}`}
              data-cursor-label="View"
              className="cursor-target relative aspect-[16/10] w-full overflow-hidden bg-[#041419] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            >
              <ParallaxWindow rangePx={18} className="h-full w-full">
                <Image
                  src={flagshipGame.heroImage}
                  alt={flagshipGame.coverAlt}
                  fill
                  priority
                  style={{ objectPosition: flagshipGame.heroPosition }}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </ParallaxWindow>
            </Link>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#FFB547]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#FFB547]"
                />
                <span>Playable web prototype</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F2ECE1] sm:text-3xl">
                {flagshipGame.title}
              </h3>
              <p className="mt-1 text-sm text-[#9AB0AC]">
                {flagshipGame.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
                {flagshipGame.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {flagshipGame.playUrl && (
                  <a
                    href={flagshipGame.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="Play"
                    className="cursor-target inline-flex items-center gap-1.5 rounded-md bg-[#FFB547] px-5 py-2.5 text-sm font-medium text-[#061B22] transition-colors hover:bg-[#FFD486]"
                  >
                    <span>Play prototype</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={`/games/${flagshipGame.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#061B22] px-5 py-2.5 text-sm font-medium text-[#F2ECE1] transition-colors hover:border-[#FFB547] hover:text-[#FFB547]"
                >
                  <span>Game details</span>
                </Link>
              </div>
            </div>
          </div>
        </ScrollSettle>

        {/* Clean Unobstructed Worlds Gallery with alternating velocity inertia */}
        <div className="mt-14 border-t border-white/10 pt-12">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="font-display text-lg font-medium text-[#F2ECE1]">
              In development
            </h3>
            <span className="text-xs text-[#9AB0AC] tabular-nums">
              {upcomingWorlds.length} worlds
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingWorlds.map((game, idx) => (
              <ScrollSettle
                key={game.slug}
                delayMs={(idx % 4) * 65}
                inertia={idx % 2 === 0 ? "even" : "odd"}
                className="h-full"
              >
                <Link
                  href={`/games/${game.slug}`}
                  data-cursor-label="View"
                  className="cursor-target group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0A2229] transition-colors duration-150 hover:border-[#FFB547]/60"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#041419]">
                    <Image
                      src={game.coverImage}
                      alt={game.coverAlt}
                      fill
                      loading="eager"
                      style={{ objectPosition: game.coverPosition }}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h4 className="font-display text-base font-semibold text-[#F2ECE1] transition-colors group-hover:text-[#FFB547]">
                      {game.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#9AB0AC]">
                      {game.tagline}
                    </p>
                  </div>
                </Link>
              </ScrollSettle>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
