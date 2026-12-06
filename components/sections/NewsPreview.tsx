import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ParallaxWindow } from "@/components/ui/ParallaxWindow";
import { ScrollSettle } from "@/components/ui/ScrollSettle";
import { newsArticles } from "@/data/news";

export function NewsPreview() {
  const [leadArticle, ...secondaryArticles] = newsArticles;

  return (
    <section
      aria-labelledby="news-preview-heading"
      className="border-t border-white/10 bg-[#061B22] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollSettle>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="news-preview-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F2ECE1] sm:text-4xl"
              >
                News and updates
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9AB0AC] sm:text-base">
                Development stories, playtest notes, and announcements from the
                studio.
              </p>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FFB547] transition-colors hover:text-[#FFD486]"
            >
              <span>All articles</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </ScrollSettle>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured lead dispatch */}
          {leadArticle && (
            <ScrollSettle delayMs={60} className="lg:col-span-7">
              <Link
                href={`/news/${leadArticle.slug}`}
                data-cursor-label="Read"
                className="cursor-target group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0A2229] transition-colors duration-150 hover:border-[#FFB547]/60"
              >
                <ParallaxWindow rangePx={14} className="aspect-[16/9] w-full bg-[#041419]">
                  <Image
                    src={leadArticle.coverImage}
                    alt={leadArticle.coverAlt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </ParallaxWindow>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#9AB0AC]">
                      <span className="text-[#FFB547]">{leadArticle.category}</span>
                      <span aria-hidden="true"> &middot; </span>
                      <span>{leadArticle.date}</span>
                      <span aria-hidden="true"> &middot; </span>
                      <span>{leadArticle.readTime}</span>
                    </p>
                    <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#F2ECE1] transition-colors group-hover:text-[#FFB547] sm:text-2xl">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#C6D0CD] sm:text-base">
                      {leadArticle.excerpt}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFB547]">
                    <span>Read article</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </ScrollSettle>
          )}

          {/* Compact secondary articles */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondaryArticles.map((article, idx) => (
              <ScrollSettle
                key={article.slug}
                delayMs={(idx + 1) * 90}
                className="flex-1"
              >
                <Link
                  href={`/news/${article.slug}`}
                  data-cursor-label="Read"
                  className="cursor-target group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0A2229] transition-colors duration-150 hover:border-[#FFB547]/60 sm:flex-row"
                >
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#041419] sm:aspect-auto sm:w-44">
                    <Image
                      src={article.coverImage}
                      alt={article.coverAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-center p-5">
                    <p className="text-xs font-medium text-[#9AB0AC]">
                      <span className="text-[#FFB547]">{article.category}</span>
                      <span aria-hidden="true"> &middot; </span>
                      <span>{article.date}</span>
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-[#F2ECE1] transition-colors group-hover:text-[#FFB547]">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9AB0AC]">
                      {article.excerpt}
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
