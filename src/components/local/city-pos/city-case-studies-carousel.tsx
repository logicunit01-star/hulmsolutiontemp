"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface CityCaseStudyItem {
  readonly title: string;
  readonly industry: string;
  readonly metric: string;
  readonly summary: string;
  readonly href: string;
}

interface CityCaseStudiesCarouselProps {
  eyebrow: string;
  heading: string;
  items: readonly CityCaseStudyItem[];
}

export function CityCaseStudiesCarousel({
  eyebrow,
  heading,
  items,
}: CityCaseStudiesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    const cardEl = container.children[clamped] as HTMLElement | undefined;
    if (cardEl) {
      container.scrollTo({
        left: cardEl.offsetLeft,
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollLeft = container.scrollLeft;

    let closest = 0;
    let minDistance = Infinity;
    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  const stepBy = (delta: number) => {
    const next = (activeIndex + delta + items.length) % items.length;
    scrollToCard(next);
  };

  const isTwoUpDesktop = items.length <= 2;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#167c70]">
            {eyebrow}
          </p>
          <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#0F2A26]">
            {heading}
          </h3>
        </div>

        <div className={`flex items-center gap-2 ${isTwoUpDesktop ? "md:hidden" : ""}`}>
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous case study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DA] bg-white text-[#0F2A26] hover:border-[#167c70] hover:text-[#167c70] shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next case study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E2DA] bg-white text-[#0F2A26] hover:border-[#167c70] hover:text-[#167c70] shadow-2xs transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none scroll-smooth touch-pan-x"
      >
        {items.map((cs) => (
          <article
            key={cs.href}
            className={`w-[86vw] max-w-[360px] md:w-[calc(50%-10px)] md:max-w-none ${
              isTwoUpDesktop ? "lg:w-[calc(50%-10px)]" : "lg:w-[calc(33.333%-13.333px)]"
            } shrink-0 snap-start flex flex-col justify-between rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 shadow-2xs hover:border-[#167c70]/50 transition-colors`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#167c70]">
                  CASE STUDY &middot; {cs.industry}
                </p>
              </div>
              <h4 className="mt-2.5 text-lg font-bold text-[#0F2A26] leading-snug">
                {cs.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                {cs.summary}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E4E2DA]/80 flex items-center justify-between gap-3">
              <span className="text-[11px] font-bold text-[#0F2A26] bg-white border border-[#E4E2DA] px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
                {cs.metric}
              </span>
              <Link
                href={cs.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#167c70] underline underline-offset-4 hover:text-[#0F2A26] whitespace-nowrap shrink-0"
              >
                Read the case study <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className={`mt-4 flex items-center justify-center gap-1.5 ${isTwoUpDesktop ? "md:hidden" : ""}`}>
        {items.map((cs, idx) => (
          <button
            key={cs.href}
            type="button"
            onClick={() => scrollToCard(idx)}
            aria-label={`View ${cs.title}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeIndex ? "w-6 bg-[#167c70]" : "w-2 bg-zinc-300 hover:bg-zinc-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
