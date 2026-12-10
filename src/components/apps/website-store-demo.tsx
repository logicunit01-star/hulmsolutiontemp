"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Globe,
  Package,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";

type DemoProduct = {
  id: string;
  name: string;
  stock: number;
};

const INITIAL_PRODUCTS: DemoProduct[] = [
  { id: "kurta", name: "Kurta", stock: 8 },
  { id: "sneakers", name: "Sneakers", stock: 5 },
  { id: "handbag", name: "Handbag", stock: 3 },
];

export function WebsiteStoreDemo() {
  const [products, setProducts] = useState<DemoProduct[]>(INITIAL_PRODUCTS);
  const [isLive, setIsLive] = useState(false);
  const [justPublished, setJustPublished] = useState(false);
  const [lastChangedId, setLastChangedId] = useState<string | null>(null);
  const [message, setMessage] = useState("Step 1: tap “Publish to website”.");

  const kurtaStock = products[0]?.stock ?? 0;
  const canTransact = isLive && kurtaStock > 0;

  const handlePublish = () => {
    setIsLive(true);
    setJustPublished(true);
    setLastChangedId(null);
    setMessage("Published. Now sell a kurta in the shop or order one online.");
  };

  const handleSell = (source: "shop" | "online") => {
    if (!canTransact) return;
    const nextStock = Math.max(0, kurtaStock - 1);
    setProducts((prev) =>
      prev.map((item, idx) => (idx === 0 ? { ...item, stock: nextStock } : item))
    );
    setJustPublished(false);
    setLastChangedId("kurta");

    const prefix =
      source === "shop" ? "Shop sale" : "Online order received in POS";
    setMessage(`${prefix}: kurta stock is now ${nextStock} on both screens.`);
  };

  const handleReset = () => {
    setProducts(INITIAL_PRODUCTS);
    setIsLive(false);
    setJustPublished(false);
    setLastChangedId(null);
    setMessage("Step 1: tap “Publish to website”.");
  };

  const stockBadgeStyle = (stock: number, highlighted: boolean) => {
    if (stock === 0) {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }
    if (highlighted) {
      return "bg-lime/35 text-ink border-primary/40";
    }
    return "bg-primary/10 text-primary border-primary/20";
  };

  return (
    <div className="website-store-demo-widget rounded-2xl border border-line bg-white p-5 sm:p-8 shadow-elevation-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {/* Left Phone: Your Hulm POS */}
        <div className="flex flex-col justify-between rounded-[28px] border-[6px] border-ink bg-background-muted p-4 sm:p-5 shadow-elevation-1">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-lime">
                  <Store className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-text leading-tight">
                    Your Hulm POS
                  </h3>
                  <p className="mb-0 text-xs font-medium text-text-muted">
                    Counter inventory
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isLive ? "bg-primary hulm-live-dot" : "bg-text-muted/50"
                  }`}
                />
                {isLive ? "Synced" : "Ready"}
              </span>
            </div>

            <div className="space-y-2.5 min-h-[164px]">
              {products.map((item) => {
                const isChanged = lastChangedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between rounded-xl border bg-white px-3.5 py-2.5 transition-colors duration-300 ${
                      isChanged
                        ? "border-primary ring-1 ring-primary/25"
                        : "border-line"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-text">
                      <Package
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                      {item.name}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums transition-colors ${stockBadgeStyle(
                        item.stock,
                        isChanged
                      )}`}
                    >
                      {item.stock} left
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 pt-3 border-t border-line">
            <button
              type="button"
              onClick={handlePublish}
              disabled={isLive}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary active:scale-[0.98] disabled:cursor-default disabled:opacity-45 cursor-pointer"
            >
              <Sparkles className="h-4 w-4 text-lime" aria-hidden="true" />
              <span>{isLive ? "Published" : "Publish to website"}</span>
            </button>
            <button
              type="button"
              onClick={() => handleSell("shop")}
              disabled={!canTransact}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-lime px-4 py-2.5 text-sm font-bold text-ink transition-all hover:bg-lime/85 active:scale-[0.98] disabled:cursor-default disabled:opacity-40 cursor-pointer"
            >
              <span>Sell 1 in shop</span>
            </button>
          </div>
        </div>

        {/* Right Phone: yourshop.mywebsite.pk */}
        <div className="flex flex-col justify-between rounded-[28px] border-[6px] border-ink bg-white p-4 sm:p-5 shadow-elevation-1">
          <div>
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-text leading-tight">
                    yourshop.mywebsite.pk
                  </h3>
                  <p className="mb-0 text-xs font-medium text-text-muted">
                    Online storefront
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                  isLive
                    ? "border-primary/25 bg-primary/10 text-primary"
                    : "border-border bg-background-muted text-text-muted"
                }`}
              >
                {isLive ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Live
                  </>
                ) : (
                  "Draft"
                )}
              </span>
            </div>

            <div className="min-h-[164px]">
              {!isLive ? (
                <div className="flex h-[164px] flex-col items-center justify-center rounded-xl border border-dashed border-line bg-background-muted px-4 text-center">
                  <ShoppingBag
                    className="mb-2 h-6 w-6 text-text-muted/60"
                    aria-hidden="true"
                  />
                  <p className="mb-0 text-sm font-semibold text-text">
                    Your online store is empty.
                  </p>
                  <p className="mb-0 mt-1 text-xs text-text-muted">
                    Tap “Publish to website” in your POS to push items live.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {products.map((item, idx) => {
                    const isChanged = lastChangedId === item.id;
                    return (
                      <div
                        key={item.id}
                        style={
                          justPublished
                            ? { animationDelay: `${idx * 0.22}s` }
                            : undefined
                        }
                        className={`flex items-center justify-between rounded-xl border bg-background-muted px-3.5 py-2.5 transition-colors duration-300 ${
                          justPublished ? "hulm-store-pop" : ""
                        } ${
                          isChanged
                            ? "border-primary ring-1 ring-primary/25"
                            : "border-line"
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-semibold text-text">
                          <ShoppingBag
                            className="h-4 w-4 text-primary"
                            aria-hidden="true"
                          />
                          {item.name}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums transition-colors ${stockBadgeStyle(
                            item.stock,
                            isChanged
                          )}`}
                        >
                          {item.stock} left
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 pt-3 border-t border-line">
            <button
              type="button"
              onClick={() => handleSell("online")}
              disabled={!canTransact}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98] disabled:cursor-default disabled:opacity-40 cursor-pointer"
            >
              <span>Order 1 online</span>
            </button>
          </div>
        </div>
      </div>

      {/* Animated Sync Wire */}
      <div className="my-5" aria-hidden="true">
        <div className="h-2.5 w-full overflow-hidden rounded-full border border-primary/20 bg-primary/5 p-[1px]">
          <div
            className={`h-full w-full rounded-full ${
              isLive ? "hulm-sync-wire-active" : "bg-line/70"
            }`}
          />
        </div>
      </div>

      {/* Live Status Message + Reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-line bg-background-muted px-4 py-3.5">
        <p
          aria-live="polite"
          className="mb-0 text-sm sm:text-base font-medium text-text"
        >
          {message}
        </p>
        {isLive && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex shrink-0 items-center gap-1.5 self-start sm:self-auto rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold text-text transition-colors hover:border-primary hover:text-primary cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset demo
          </button>
        )}
      </div>

      <p className="mb-0 mt-3 text-xs text-text-muted">
        Illustration with sample products, not a real Hulm screen.
      </p>
    </div>
  );
}
