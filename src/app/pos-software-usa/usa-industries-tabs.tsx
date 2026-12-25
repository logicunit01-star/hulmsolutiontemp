"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  Coffee,
  Scissors,
  Shirt,
  ShoppingBasket,
  ShoppingCart,
  Store,
  Truck,
  Utensils,
  Wine,
} from "lucide-react";

type TabId = "retail" | "restaurant-cafe" | "salon";

const TABS: ReadonlyArray<{ id: TabId; label: string }> = [
  { id: "retail", label: "Retail" },
  { id: "restaurant-cafe", label: "Restaurant & cafe" },
  { id: "salon", label: "Salon" },
];

const retailSubVerticals = [
  {
    title: "Grocery store POS",
    description:
      "Grocery POS software built for fast barcode lines, weighed items and live stock for high-volume shelves.",
    icon: ShoppingBasket,
  },
  {
    title: "Convenience store POS",
    description: "Quick tenders, low-stock alerts and shift totals for busy counters.",
    icon: Store,
  },
  {
    title: "Supermarket point of sale system",
    description: "Multiple registers, many SKUs and branch-wise reports.",
    icon: ShoppingCart,
  },
  {
    title: "Liquor store POS system",
    description:
      "Liquor store POS software for SKU-heavy inventory with case and single-unit pricing.",
    icon: Wine,
  },
  {
    title: "Furniture point of sale",
    description:
      "Furniture store POS software for deposits, showroom stock and delivery details on the order.",
    icon: Armchair,
  },
  {
    title: "Boutiques and clothing",
    description: "Size and color variants, labels and exchanges.",
    icon: Shirt,
  },
];

const retailChipLinks = [
  { label: "Retail store POS", href: "/industries/retail-store/" },
  { label: "Clothing store POS", href: "/industries/clothing-store/" },
  { label: "Furniture POS", href: "/industries/furniture-store/" },
  { label: "Pharmacy POS software", href: "/industries/pharmacy-store/" },
  { label: "Inventory management", href: "/inventory-management/" },
  { label: "Purchase orders", href: "/purchase-orders/" },
];

const hospitalityCards = [
  {
    title: "Restaurant POS system",
    href: "/industries/restaurant-pos/",
    description:
      "Full-service and quick-service flows for your restaurant team: tables, courses, takeaway and delivery.",
    bullets: ["Item modifiers and special requests", "Split checks and tips", "Kitchen tickets"],
    icon: Utensils,
  },
  {
    title: "Bar POS system",
    href: "/industries/restaurant-pos/",
    description: "Fast reorders, split checks and shift totals for busy nights.",
    bullets: ["Open tabs and repeat rounds", "Bartender and server reports"],
    icon: Wine,
  },
  {
    title: "Coffee shop POS system",
    href: "/industries/cafe/",
    description:
      "Coffee shop POS software built for the morning line: quick buttons, modifiers and loyalty.",
    bullets: ["One-tap drinks and add-ons", "Reward points for regulars"],
    icon: Coffee,
  },
  {
    title: "Food truck POS system",
    href: "/mobile-pos/",
    description:
      "Runs on a phone or tablet with a small menu, fast checkout, and offline mode that syncs your data automatically when online.",
    bullets: ["Short menu, quick tender", "Daily sales summary"],
    icon: Truck,
  },
];

const hospitalityChipLinks = [
  { label: "Restaurant POS system", href: "/industries/restaurant-pos/" },
  { label: "Cafe POS software", href: "/industries/cafe/" },
  { label: "Mobile POS", href: "/mobile-pos/" },
  { label: "Order management", href: "/order-management/" },
];

/**
 * Accessible tabs using hidden="until-found" + beforematch sync so all three
 * industry panels (all copy, H3 headings, and internal links) stay in the SSR
 * HTML DOM, searchable via Find in Page, and navigable with keyboard arrows.
 */
export function UsaIndustriesTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("retail");
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    retail: null,
    "restaurant-cafe": null,
    salon: null,
  });
  const panelRefs = useRef<Record<TabId, HTMLDivElement | null>>({
    retail: null,
    "restaurant-cafe": null,
    salon: null,
  });

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    for (const tab of TABS) {
      const panel = panelRefs.current[tab.id];
      if (!panel) continue;
      if (activeTab === tab.id) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      const onBeforeMatch = () => {
        setActiveTab(tab.id);
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    }
    return () => cleanups.forEach((fn) => fn());
  }, [activeTab]);

  const selectTab = (id: TabId, focus = false) => {
    setActiveTab(id);
    const btn = tabRefs.current[id];
    if (btn) {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focus) btn.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = TABS.findIndex((t) => t.id === activeTab);
    let nextIndex = -1;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex !== -1) {
      e.preventDefault();
      selectTab(TABS[nextIndex].id, true);
    }
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Industries served by Hulm POS"
        onKeyDown={handleKeyDown}
        className="usa-tablist mb-6"
      >
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`usa-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectTab(tab.id)}
              className="usa-tab"
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="usa-tabpanels">
        {/* Panel 1: Retail */}
        <div
          ref={(el) => {
            panelRefs.current.retail = el;
          }}
          id="retail"
          role="tabpanel"
          aria-labelledby="usa-tab-retail"
          className="usa-tabpanel"
        >
          <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 md:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <h3 className="text-[22px] font-bold tracking-tight text-[#0F2A26] md:text-[26px]">
                  POS system for retail store: inventory, tax and multiple locations
                </h3>
                <p className="mt-3 mb-0 max-w-3xl text-[#243834]">
                  A retail POS depends on inventory accuracy. Hulm scans barcodes, tracks stock in every location, flags low items and moves stock between stores. If you are comparing the best{" "}
                  <Link
                    href="/industries/retail-store/"
                    className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    POS system for retail store
                  </Link>{" "}
                  teams, check for product variants, purchase orders, vendor records and clear reports. Hulm also serves pharmacies with{" "}
                  <Link
                    href="/industries/pharmacy-store/"
                    className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    pharmacy POS software
                  </Link>{" "}
                  for barcode checkout, stock alerts and customer records.
                </p>
              </div>
              <figure className="overflow-hidden rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] lg:col-span-5">
                <Image
                  src="/images/industries/retail.webp"
                  alt="Modern boutique retail store counter with register setup and organized shelving"
                  width={1264}
                  height={848}
                  loading="lazy"
                  sizes="(max-width: 1023px) calc(100vw - 80px), 440px"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="usa-caption border-t border-[#E4E2DA] px-3.5 py-2 text-[#52605C]">
                  Example retail store counter environment.
                </figcaption>
              </figure>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {retailSubVerticals.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#E4E2DA] bg-[#F7F6F2] p-5"
                  >
                    <div className="mb-2.5 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#167C70] border border-[#E4E2DA]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mb-0 text-[18px] font-bold leading-snug text-[#0F2A26]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="usa-small mb-0 text-[#3E4F4B]">{card.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {retailChipLinks.map((chip) => (
                <Link
                  key={chip.href + chip.label}
                  href={chip.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#0F2A26]/25 bg-white px-4 text-[15px] font-semibold text-[#0F2A26] transition-colors hover:border-[#167C70] hover:text-[#167C70]"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Restaurant & cafe */}
        <div
          ref={(el) => {
            panelRefs.current["restaurant-cafe"] = el;
          }}
          id="restaurants-bars"
          role="tabpanel"
          aria-labelledby="usa-tab-restaurant-cafe"
          hidden
          className="usa-tabpanel"
        >
          <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 md:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <h3 className="text-[22px] font-bold tracking-tight text-[#0F2A26] md:text-[26px]">
                  Cloud based restaurant POS for restaurants, bars, cafes and food trucks
                </h3>
                <p className="mt-3 mb-0 max-w-3xl text-[#243834]">
                  A{" "}
                  <Link
                    href="/industries/restaurant-pos/"
                    className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    restaurant POS system
                  </Link>{" "}
                  has to be fast at the counter and clear in the kitchen. Hulm&apos;s cloud based restaurant POS handles table, takeaway and delivery orders, modifiers, split bills, tips and kitchen tickets. Comparing the best restaurant POS software? Check speed, kitchen flow, tip handling and monthly cost, not just hardware.
                </p>
              </div>
              <figure className="overflow-hidden rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] lg:col-span-5">
                <Image
                  src="/images/industries/cafe.webp"
                  alt="Coffee shop and cafe counter with espresso equipment ready for service"
                  width={1024}
                  height={683}
                  loading="lazy"
                  sizes="(max-width: 1023px) calc(100vw - 80px), 440px"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="usa-caption border-t border-[#E4E2DA] px-3.5 py-2 text-[#52605C]">
                  Example cafe POS software counter-service environment.
                </figcaption>
              </figure>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
              {hospitalityCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-[#E4E2DA] bg-[#F7F6F2] p-5"
                  >
                    <div className="mb-2.5 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#167C70] border border-[#E4E2DA]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mb-0 text-[18px] font-bold leading-snug text-[#0F2A26]">
                        <Link href={card.href} className="hover:text-[#167C70]">
                          {card.title}
                        </Link>
                      </h3>
                    </div>
                    <p className="usa-small mb-3 text-[#3E4F4B]">{card.description}</p>
                    <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-[#243834] marker:text-[#167C70]">
                      {card.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {hospitalityChipLinks.map((chip) => (
                <Link
                  key={chip.href + chip.label}
                  href={chip.href}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#0F2A26]/25 bg-white px-4 text-[15px] font-semibold text-[#0F2A26] transition-colors hover:border-[#167C70] hover:text-[#167C70]"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 3: Salon */}
        <div
          ref={(el) => {
            panelRefs.current.salon = el;
          }}
          id="salons"
          role="tabpanel"
          aria-labelledby="usa-tab-salon"
          hidden
          className="usa-tabpanel"
        >
          <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 md:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EEF7F5] text-[#167C70]">
                    <Scissors className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mb-0 text-[22px] font-bold tracking-tight text-[#0F2A26] md:text-[26px]">
                    Salon POS system for appointments, products and tips
                  </h3>
                </div>
                <p className="mt-3 max-w-3xl text-[#243834]">
                  A{" "}
                  <Link
                    href="/industries/salon-pos/"
                    className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    salon POS system
                  </Link>{" "}
                  should take payment, record the stylist, sell products and add tips in one step. Hulm works as salon POS software and beauty salon POS software that keeps client history, staff commissions and retail stock together so the front desk stays quick.
                </p>
                <div className="mt-6">
                  <Link
                    href="/industries/salon-pos/"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#0F2A26] bg-white px-6 text-[16px] font-semibold text-[#0F2A26] transition-colors hover:bg-[#F7F6F2]"
                  >
                    Salon POS system details
                  </Link>
                </div>
              </div>
              <figure className="overflow-hidden rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] lg:col-span-5">
                <Image
                  src="/images/industries/salon.webp"
                  alt="Bright modern hair salon interior with stylist assisting a client"
                  width={1024}
                  height={683}
                  loading="lazy"
                  sizes="(max-width: 1023px) calc(100vw - 80px), 440px"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="usa-caption border-t border-[#E4E2DA] px-3.5 py-2 text-[#52605C]">
                  Example salon front-desk and service environment.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
