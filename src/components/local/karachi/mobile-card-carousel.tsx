"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface MobileCardCarouselProps {
  children: ReactNode;
  itemCount: number;
  itemLabel: string;
  gridClassName: string;
  className?: string;
}

export function MobileCardCarousel({
  children,
  itemCount,
  itemLabel,
  gridClassName,
  className = "mt-7",
}: MobileCardCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(index, itemCount - 1));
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
    const container = scrollRef.current;
    if (!container) return;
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
    <div className={className}>
      {/* Mobile Swipe Header */}
      <div className="sm:hidden flex items-center justify-between mb-3 px-1 text-xs text-zinc-500">
        <span className="font-semibold text-[#167c70]">Swipe horizontally</span>
        <span className="text-[11px] font-mono text-zinc-400">
          {activeIndex + 1} of {itemCount} {itemLabel}
        </span>
      </div>

      {/* Horizontal Carousel on Mobile (< sm), Grid on Tablet/Desktop (sm:+) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`flex sm:grid overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 snap-x snap-mandatory scrollbar-none scroll-smooth px-4 -mx-4 sm:px-0 sm:mx-0 touch-pan-x ${gridClassName}`}
      >
        {children}
      </div>

      {/* Mobile Navigation Controls */}
      <div className="sm:hidden mt-4 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => scrollToCard(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label={`Previous ${itemLabel}`}
          className="h-9 w-9 rounded-full border border-[#E4E2DA] bg-white grid place-items-center text-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-50 transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`Go to ${itemLabel} item ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx ? "w-6 bg-[#167c70]" : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToCard(activeIndex + 1)}
          disabled={activeIndex === itemCount - 1}
          aria-label={`Next ${itemLabel}`}
          className="h-9 w-9 rounded-full border border-[#E4E2DA] bg-white grid place-items-center text-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-50 transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
