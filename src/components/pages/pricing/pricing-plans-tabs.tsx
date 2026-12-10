"use client";

import React, { useId, useRef, useState } from "react";
import { LayoutGrid, SlidersHorizontal } from "lucide-react";
import {
  HomePricingEstimator,
  type HomePricingEstimatorProps,
} from "@/components/home/HomePricingEstimator";

type PricingTabKey = "plans" | "calculator";

interface PricingPlansTabsProps {
  plansPanel: React.ReactNode;
  estimator: Omit<
    HomePricingEstimatorProps,
    "hideCountrySelector" | "onSecondaryClick"
  >;
}

const TABS: readonly {
  key: PricingTabKey;
  label: string;
  badge: string;
}[] = [
  {
    key: "plans",
    label: "Pricing Plans",
    badge: "4 tiers",
  },
  {
    key: "calculator",
    label: "Price Calculator",
    badge: "Find your fit",
  },
];

export function PricingPlansTabs({
  plansPanel,
  estimator,
}: PricingPlansTabsProps) {
  const [activeTab, setActiveTab] = useState<PricingTabKey>("plans");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div>
      {/* Catchy Segmented Tab Bar */}
      <div className="mb-10 sm:mb-12 flex flex-col items-center">
        <div
          role="tablist"
          aria-label="Pricing view options"
          className="inline-flex w-full max-w-md sm:w-auto sm:max-w-none items-center justify-center gap-1.5 rounded-2xl border border-[#dce7e3] bg-[#F7F6F2] p-1.5 shadow-[0_10px_30px_-12px_rgba(15,42,38,0.14)]"
        >
          {TABS.map((tab, idx) => {
            const isActive = activeTab === tab.key;
            const Icon = tab.key === "plans" ? LayoutGrid : SlidersHorizontal;
            const tabId = `${baseId}-tab-${tab.key}`;
            const panelId = `${baseId}-panel-${tab.key}`;

            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`group relative flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 min-h-[46px] text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer select-none touch-manipulation whitespace-nowrap ${
                  isActive
                    ? "bg-[#0F2A26] text-white shadow-[0_8px_20px_-6px_rgba(15,42,38,0.45)]"
                    : "text-[#3E4F4B] hover:bg-white/90 hover:text-[#0F2A26]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    isActive
                      ? "text-[#7AE582]"
                      : "text-[#167c70] group-hover:text-[#0F2A26]"
                  }`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                <span
                  className={`hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide transition-colors ${
                    isActive
                      ? "bg-[#7AE582] text-[#0F2A26]"
                      : tab.key === "calculator"
                        ? "bg-[#167c70]/12 text-[#167c70] border border-[#167c70]/20"
                        : "bg-white/90 text-zinc-500 border border-[#E4E2DA]"
                  }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Pricing Plans */}
      <div
        id={`${baseId}-panel-plans`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-plans`}
        hidden={activeTab !== "plans"}
        className={activeTab !== "plans" ? "hidden" : undefined}
      >
        {plansPanel}
      </div>

      {/* Tab 2: Interactive Calculator (PKR, without country selection) */}
      <div
        id={`${baseId}-panel-calculator`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-calculator`}
        hidden={activeTab !== "calculator"}
        className={activeTab !== "calculator" ? "hidden" : undefined}
      >
        <HomePricingEstimator
          {...estimator}
          hideCountrySelector
          onSecondaryClick={() => setActiveTab("plans")}
        />
      </div>
    </div>
  );
}
