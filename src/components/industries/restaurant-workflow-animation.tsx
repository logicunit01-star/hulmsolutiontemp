"use client";

import { useEffect, useState } from "react";
import {
  Check,
  ChefHat,
  Flame,
  Pause,
  Play,
  ReceiptText,
  UtensilsCrossed,
} from "lucide-react";

const STAGE_DURATION_MS = 4200;

const STAGES = [
  {
    id: "order",
    stepLabel: "Order taken",
    eyebrow: "POS · TABLE ENTRY",
    title: "Table 7, dine-in (sample)",
    badge: "Waiter #04",
  },
  {
    id: "kitchen",
    stepLabel: "Kitchen",
    eyebrow: "KITCHEN · MAIN LINE",
    title: "KOT #042 routed live",
    badge: "3 stations",
  },
  {
    id: "served",
    stepLabel: "Served",
    eyebrow: "READY SCREEN · PASS",
    title: "Table 7 ready & served",
    badge: "75 sec",
  },
  {
    id: "paid",
    stepLabel: "Paid",
    eyebrow: "CHECKOUT · SYNCED",
    title: "Bill closed & posted",
    badge: "INV #1042",
  },
] as const;

const ORDER_ITEMS = [
  { qty: "2 ×", name: "Zinger burger", note: "no mayo", price: "PKR 1,300" },
  { qty: "1 ×", name: "Chicken karahi", note: "half", price: "PKR 1,650" },
  { qty: "3 ×", name: "Soft drink", note: "", price: "PKR 570" },
] as const;

const KITCHEN_STATIONS = [
  {
    station: "Grill Station",
    item: "2 × Zinger burger (no mayo)",
    status: "Firing",
    progressClass: "w-[82%] bg-primary",
  },
  {
    station: "Karahi Line",
    item: "1 × Chicken karahi (half)",
    status: "Cooking",
    progressClass: "w-[68%] bg-teal-logo",
  },
  {
    station: "Cold Bar",
    item: "3 × Soft drink",
    status: "Ready",
    progressClass: "w-full bg-lime",
  },
] as const;

const FLOOR_TABLES = [
  { label: "T6", state: "Free" },
  { label: "T7", state: "Served", active: true },
  { label: "T8", state: "Occupied" },
] as const;

const SYNC_CONFIRMATIONS = [
  "Stock deducted",
  "Accounts posted",
  "Shift updated",
] as const;

export function RestaurantWorkflowAnimation() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    syncPreference();
    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  const effectivelyPaused = isPaused || isHovered || prefersReducedMotion;

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setTimeout(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
      setCycleKey((prev) => prev + 1);
    }, STAGE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [stageIndex, effectivelyPaused, cycleKey]);

  const selectStage = (idx: number) => {
    setStageIndex(idx);
    setCycleKey((prev) => prev + 1);
  };

  const currentStage = STAGES[stageIndex];

  return (
    <div
      data-paused={effectivelyPaused ? "true" : "false"}
      aria-label="Animated Restaurant POS workflow from order placement to kitchen management and payment"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rpos-workflow-card overflow-hidden rounded-2xl border border-line bg-white shadow-elevation-2"
    >
      {/* Top dark ticket header bar */}
      <div className="flex items-center justify-between gap-3 border-b-4 border-lime bg-ink px-5 py-4 text-white sm:px-6">
        <div className="min-w-0">
          <p className="mb-0 text-[11px] font-semibold uppercase tracking-widest text-lime">
            {currentStage.eyebrow}
          </p>
          <p className="mb-0 mt-1 truncate text-base font-bold text-white sm:text-lg">
            {currentStage.title}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
            <span
              className={`h-2 w-2 rounded-full ${
                effectivelyPaused ? "bg-white/50" : "bg-lime"
              }`}
              aria-hidden="true"
            />
            {currentStage.badge}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? "Play workflow animation" : "Pause workflow animation"}
            title={isPaused ? "Play" : "Pause"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            {isPaused ? (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Stage progress indicator wire */}
      <div className="h-1 w-full overflow-hidden bg-paper" aria-hidden="true">
        <div
          key={`progress-${cycleKey}-${effectivelyPaused ? "p" : "r"}`}
          className={`rpos-progress-fill h-full w-full ${
            stageIndex === 3 ? "bg-lime" : "bg-primary"
          }`}
        />
      </div>

      {/* Animated stage body (fixed min-height prevents layout shift) */}
      <div className="flex min-h-[268px] flex-col justify-between bg-white px-5 py-4 sm:px-6">
        {stageIndex === 0 && (
          <div key={`stage-0-${cycleKey}`} className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Order check · Dine-in
                </span>
                <span className="rounded-full bg-paper px-2.5 py-0.5 font-semibold text-primary">
                  Modifiers saved
                </span>
              </div>

              <div className="divide-y divide-dashed divide-line">
                {ORDER_ITEMS.map((item, idx) => (
                  <div
                    key={item.name}
                    style={{ "--stagger": `${idx * 120}ms` } as React.CSSProperties}
                    className="rpos-anim-item flex items-center justify-between gap-3 py-3 text-sm text-ink"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="shrink-0 font-mono text-xs font-bold text-primary">
                        {item.qty}
                      </span>
                      <span className="truncate font-semibold">{item.name}</span>
                      {item.note ? (
                        <span className="shrink-0 rounded bg-paper px-2 py-0.5 text-[11px] font-semibold text-ink-soft">
                          {item.note}
                        </span>
                      ) : null}
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-ink-soft">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-2.5">
              <div>
                <p className="mb-0 text-[11px] font-medium text-text-muted">
                  Running subtotal
                </p>
                <p className="mb-0 font-mono text-sm font-bold text-ink">
                  PKR 3,520
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-lime">
                <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
                Sending KOT
              </span>
            </div>
          </div>
        )}

        {stageIndex === 1 && (
          <div key={`stage-1-${cycleKey}`} className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <Flame className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Auto-split to kitchen stations
                </span>
                <span className="font-mono font-semibold text-primary">KOT #042</span>
              </div>

              <div className="space-y-3">
                {KITCHEN_STATIONS.map((row, idx) => (
                  <div
                    key={row.station}
                    style={{ "--stagger": `${idx * 140}ms` } as React.CSSProperties}
                    className="rpos-anim-item rounded-xl border border-line bg-paper/70 px-3.5 py-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-ink">{row.station}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          row.status === "Ready"
                            ? "bg-lime/40 text-ink"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                    <p className="mb-2 mt-0.5 text-xs text-text-muted">{row.item}</p>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white ring-1 ring-line">
                      <div
                        style={{ "--stagger": `${idx * 180 + 120}ms` } as React.CSSProperties}
                        className={`rpos-anim-bar h-full rounded-full ${row.progressClass}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {stageIndex === 2 && (
          <div key={`stage-2-${cycleKey}`} className="flex flex-1 flex-col justify-between">
            <div>
              {/* Mini live table status strip */}
              <div className="mb-3 grid grid-cols-3 gap-2">
                {FLOOR_TABLES.map((tbl) => (
                  <div
                    key={tbl.label}
                    className={`rounded-xl border px-3 py-2 text-center transition-colors ${
                      "active" in tbl && tbl.active
                        ? "border-primary bg-primary/10 text-ink"
                        : "border-line bg-paper text-text-muted"
                    }`}
                  >
                    <p className="mb-0 font-mono text-xs font-bold text-ink">{tbl.label}</p>
                    <p
                      className={`mb-0 text-[11px] font-semibold ${
                        "active" in tbl && tbl.active ? "text-primary" : "text-text-muted"
                      }`}
                    >
                      {tbl.state}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-dashed divide-line">
                {ORDER_ITEMS.map((item, idx) => (
                  <div
                    key={item.name}
                    style={{ "--stagger": `${idx * 110}ms` } as React.CSSProperties}
                    className="rpos-anim-item flex items-center justify-between gap-3 py-2.5 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{ "--stagger": `${idx * 110 + 140}ms` } as React.CSSProperties}
                        className="rpos-anim-pop flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                      >
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span className="font-semibold text-ink">
                        {item.qty} {item.name}
                      </span>
                    </div>
                    <span className="rounded-full bg-lime/35 px-2.5 py-0.5 text-[11px] font-bold text-ink">
                      Served
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-primary/20 bg-background-muted px-4 py-2.5 text-xs">
              <span className="font-semibold text-ink">All items plated &amp; served</span>
              <span className="font-mono font-bold text-primary">Order → Pass: 75s</span>
            </div>
          </div>
        )}

        {stageIndex === 3 && (
          <div key={`stage-3-${cycleKey}`} className="flex flex-1 flex-col justify-between">
            <div className="rpos-anim-receipt rounded-xl border border-line bg-paper p-4 shadow-xs">
              <div className="flex items-center justify-between border-b border-dashed border-line pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-lime">
                    <ReceiptText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="mb-0 text-xs font-bold text-ink">Receipt #INV-1042</p>
                    <p className="mb-0 text-[11px] text-text-muted">Table 7 · Dine-in</p>
                  </div>
                </div>
                <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Paid · Cash / Card
                </span>
              </div>

              <div className="space-y-1.5 py-2.5 text-xs">
                <div className="flex justify-between text-text-muted">
                  <span>Subtotal (6 items)</span>
                  <span className="font-mono font-medium text-ink">PKR 3,520</span>
                </div>
                <div className="flex justify-between text-text-muted">
                  <span>Tax (NTN on receipt)</span>
                  <span className="font-mono font-medium text-ink">Included</span>
                </div>
                <div className="flex justify-between border-t border-line pt-2 text-sm font-bold text-ink">
                  <span>Total Collected</span>
                  <span className="font-mono text-primary">PKR 3,520</span>
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-3 sm:gap-2">
              {SYNC_CONFIRMATIONS.map((label, idx) => (
                <div
                  key={label}
                  style={{ "--stagger": `${idx * 100 + 220}ms` } as React.CSSProperties}
                  className="rpos-anim-pop flex items-center justify-center gap-1 rounded-lg border border-primary/20 bg-primary/8 px-2 py-1.5 text-center text-[11px] font-semibold text-ink sm:py-2"
                >
                  <Check className="h-3 w-3 shrink-0 text-primary" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive bottom stage stepper */}
      <div
        role="group"
        aria-label="Workflow stages"
        className="flex flex-wrap items-center justify-between gap-1 border-t border-line bg-paper px-3 py-3 sm:px-4"
      >
        {STAGES.map((stage, idx) => {
          const isCurrent = idx === stageIndex;
          const isDone = idx < stageIndex;
          return (
            <div key={stage.id} className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() => selectStage(idx)}
                aria-current={isCurrent ? "step" : undefined}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-3 sm:text-xs ${
                  isCurrent
                    ? "bg-primary text-white shadow-xs"
                    : isDone
                    ? "bg-primary/10 text-primary hover:bg-primary/20"
                    : "text-ink-soft hover:bg-white hover:text-ink"
                }`}
              >
                {stage.stepLabel}
              </button>
              {idx < STAGES.length - 1 ? (
                <span aria-hidden="true" className="text-xs font-bold text-primary/70">
                  →
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
