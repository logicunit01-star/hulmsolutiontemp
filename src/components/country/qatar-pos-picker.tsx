"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Pill, ShoppingBag, Utensils } from "lucide-react";

type PickerTabId = "restaurant" | "pharmacy" | "retail";

interface PickerOption {
  id: PickerTabId;
  label: string;
  heading: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  href: string;
  icon: PickerTabId;
}

const PICKER_OPTIONS: readonly PickerOption[] = [
  {
    id: "restaurant",
    label: "Restaurant",
    heading: "Restaurant POS software in Qatar",
    description:
      "Dine-in service needs table control and a clear link between the floor and the kitchen. Look for restaurant management software that offers:",
    bullets: [
      "Table layouts, split bills and kitchen order tickets",
      "Modifiers, menu control and ingredient-level stock",
      "Best-seller, peak-hour and cashier reports",
    ],
    ctaLabel: "See restaurant POS",
    href: "/industries/restaurant-pos/",
    icon: "restaurant",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    heading: "Pharmacy POS software in Qatar",
    description:
      "Pharmacies need accurate batch control, pack-and-strip billing and fast counter lookup. Good pharmacy software should offer:",
    bullets: [
      "Counter billing by pack, strip or single unit",
      "Expiry alerts, batch tracking and distributor ledgers",
      "Goods received, return notes and live stock reports",
    ],
    ctaLabel: "See pharmacy POS",
    href: "/industries/pharmacy-store/",
    icon: "pharmacy",
  },
  {
    id: "retail",
    label: "Retail",
    heading: "Retail POS in Qatar",
    description:
      "Shops win on stock accuracy and fast scanning. Good retail software should handle:",
    bullets: [
      "Barcode checkout, size and colour variants, exchanges",
      "Stock by branch, purchase orders and supplier records",
      "Customer history and loyalty points",
    ],
    ctaLabel: "See retail POS",
    href: "/industries/retail-store/",
    icon: "retail",
  },
];

function TabIcon({ kind }: { kind: PickerOption["icon"] }) {
  if (kind === "restaurant") return <Utensils className="w-4 h-4 shrink-0" aria-hidden="true" />;
  if (kind === "pharmacy") return <Pill className="w-4 h-4 shrink-0" aria-hidden="true" />;
  return <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />;
}

/**
 * Interactive business-type POS picker for Qatar.
 * All three panels remain rendered in the SSR HTML (hidden via `hidden` when inactive)
 * so search engines and AI crawlers index Restaurant, Pharmacy, and Retail copy equally.
 */
export function QatarPosPicker() {
  const [activeId, setActiveId] = useState<PickerTabId>("restaurant");
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % PICKER_OPTIONS.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + PICKER_OPTIONS.length) % PICKER_OPTIONS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = PICKER_OPTIONS.length - 1;
    else return;

    e.preventDefault();
    const next = PICKER_OPTIONS[nextIndex];
    setActiveId(next.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Choose your business type"
        className="flex flex-wrap gap-2.5 my-5"
      >
        {PICKER_OPTIONS.map((item, idx) => {
          const selected = activeId === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 sm:px-5 py-2.5 rounded-full text-sm font-bold border-2 transition-colors cursor-pointer ${
                selected
                  ? "bg-[#8a1538] border-[#8a1538] text-white shadow-sm"
                  : "bg-white border-[#eadde2] text-[#1d1519] hover:border-[#8a1538]/50 hover:bg-[#faf3f5]"
              }`}
            >
              <TabIcon kind={item.icon} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {PICKER_OPTIONS.map((item) => {
        const isSelected = activeId === item.id;
        return (
          <div
            key={item.id}
            id={`${baseId}-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${item.id}`}
            hidden={!isSelected}
            className="rounded-2xl border border-[#eadde2] bg-gradient-to-br from-white to-[#faf3f5] p-5 sm:p-7 shadow-xs"
          >
            <h3 className="text-lg sm:text-xl font-bold text-[#1d1519] mb-2">
              {item.heading}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-4">
              {item.description}
            </p>
            <ul className="space-y-2.5 mb-6">
              {item.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#1d1519]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1f9d55] text-white"
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="text-[#4a3e45]">{bullet}</span>
                </li>
              ))}
            </ul>
            <Link
              href={item.href}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-[#8a1538] hover:bg-[#5f0e27] text-white text-sm font-bold shadow-sm transition-colors"
            >
              <span>{item.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        );
      })}
    </div>
  );
}
