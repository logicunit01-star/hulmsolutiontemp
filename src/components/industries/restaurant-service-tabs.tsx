"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Bike, Check, ShoppingBag, Utensils } from "lucide-react";

import type { ServiceTabItem } from "@/lib/industries/restaurant-data";

const tabIcons = {
  utensils: Utensils,
  "shopping-bag": ShoppingBag,
  bike: Bike,
} as const;

export function RestaurantServiceTabs({ tabs }: { tabs: ServiceTabItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const baseId = useId();

  // Upgrade inactive panels to hidden="until-found" on the client (React 19 SSR
  // serializes boolean hidden as hidden="") and sync tab selection on Find-in-page.
  useEffect(() => {
    const cleanups: (() => void)[] = [];
    panelRefs.current.forEach((panel, idx) => {
      if (!panel) return;
      if (idx === activeIndex) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      const onBeforeMatch = () => {
        setActiveIndex(idx);
        tabRefs.current[idx]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    });
    return () => cleanups.forEach((fn) => fn());
  }, [activeIndex]);

  const selectTab = (index: number, focus = false) => {
    setActiveIndex(index);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focus) btn.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const count = tabs.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((activeIndex + 1) % count, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((activeIndex - 1 + count) % count, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(count - 1, true);
    }
  };

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Restaurant service styles"
        onKeyDown={handleKeyDown}
        className="flex overflow-x-auto border-b border-line scrollbar-none"
      >
        {tabs.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          const Icon = tabIcons[tab.icon];
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(idx)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border-b-[3px] px-5 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-[15px] ${
                isSelected
                  ? "border-primary text-ink"
                  : "border-transparent text-text-muted hover:text-ink"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${isSelected ? "text-primary" : "text-text-muted"}`}
                aria-hidden="true"
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panels share one grid cell with no gap so hidden="until-found" panels take no space. */}
      <div className="mt-6 grid">
        {tabs.map((tab, idx) => {
          const isSelected = idx === activeIndex;
          const Icon = tabIcons[tab.icon];
          return (
            <div
              key={tab.id}
              ref={(el) => {
                panelRefs.current[idx] = el;
              }}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              tabIndex={isSelected ? 0 : undefined}
              hidden={!isSelected}
              className="col-start-1 row-start-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-2xl"
            >
              {/* All visual padding, border, and background live on the inner wrapper. */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
                <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {tab.badge}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-ink sm:text-2xl">
                      {tab.label}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-text-muted sm:text-base">
                      {tab.summary}
                      {tab.link ? (
                        <Link
                          href={tab.link.href}
                          className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
                        >
                          {tab.link.label}
                        </Link>
                      ) : null}
                      {tab.summaryAfter ?? null}
                    </p>
                  </div>
                  <ul className="space-y-3 rounded-xl border border-line bg-paper p-5">
                    {tab.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm font-medium text-ink"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
