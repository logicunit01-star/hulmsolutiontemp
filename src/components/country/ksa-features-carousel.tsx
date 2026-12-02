"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface KsaFeatureItem {
  readonly title: string;
  readonly description: string;
}

interface KsaFeaturesCarouselProps {
  items: readonly KsaFeatureItem[];
}

export function KsaFeaturesCarousel({ items }: KsaFeaturesCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    if (!scrollRef.current) return;
    const clamped = Math.max(0, Math.min(index, items.length - 1));
    const container = scrollRef.current;
    const cardEl = container.children[clamped] as HTMLElement | undefined;
    if (cardEl) {
      const containerRect = container.getBoundingClientRect();
      const cardRect = cardEl.getBoundingClientRect();
      const targetScrollLeft =
        container.scrollLeft +
        (cardRect.left - containerRect.left) -
        container.clientWidth / 2 +
        cardEl.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: "smooth",
      });
      setActiveIndex(clamped);
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollCenter = container.scrollLeft + container.clientWidth / 2;

    let closest = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const childCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(scrollCenter - childCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  return (
    <div>
      {/* Track: Swipeable carousel on mobile (< sm), 2-col on tablet (sm:), 3-col on desktop (lg:) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex sm:grid gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none scroll-smooth px-4 -mx-4 sm:px-0 sm:mx-0 sm:grid-cols-2 lg:grid-cols-3 touch-pan-x items-stretch"
      >
        {items.map((feature, idx) => (
          <div
            key={feature.title}
            className="w-[84vw] max-w-[330px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center rounded-xl border border-[#E4E2DA] bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-base font-bold text-[#0F2A26]">{feature.title}</h3>
                <span className="sm:hidden text-[11px] font-semibold text-[#8C6B1D] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Navigation Controls */}
      <div className="sm:hidden mt-3 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous feature"
          className="h-9 w-9 rounded-full border border-[#E4E2DA] bg-white grid place-items-center text-zinc-600 disabled:opacity-35 disabled:cursor-not-allowed hover:bg-zinc-50 transition-colors shadow-2xs"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-1.5">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Go to feature ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? "w-6 bg-[#154233]"
                    : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-zinc-500">
            {activeIndex + 1} of {items.length} &bull; Swipe to explore
          </span>
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          disabled={activeIndex === items.length - 1}
          aria-label="Next feature"
          className="h-9 w-9 rounded-full border border-[#E4E2DA] bg-white grid place-items-center text-zinc-600 disabled:opacity-35 disabled:cursor-not-allowed hover:bg-zinc-50 transition-colors shadow-2xs"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
