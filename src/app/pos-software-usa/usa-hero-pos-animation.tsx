"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Coffee, Cookie, Pause, Play, Wifi } from "lucide-react";
import counterImg from "./usa-pos-counter.jpg";

type StepIndex = 0 | 1 | 2 | 3;

const STEPS: ReadonlyArray<{
  index: StepIndex;
  code: string;
  label: string;
  mobileLabel: string;
  durationMs: number;
}> = [
  { index: 0, code: "01", label: "Scan", mobileLabel: "Scan", durationMs: 3600 },
  { index: 1, code: "02", label: "Tax & tip", mobileLabel: "Tax", durationMs: 2600 },
  { index: 2, code: "03", label: "Card pay", mobileLabel: "Pay", durationMs: 2800 },
  { index: 3, code: "04", label: "Receipt & sync", mobileLabel: "Sync", durationMs: 4200 },
];

const PRODUCTS = [
  {
    id: "latte",
    name: "Latte x2",
    price: "$11.00",
    barcode: "048210",
    icon: Coffee,
  },
  {
    id: "muffin",
    name: "Muffin",
    price: "$4.00",
    barcode: "048295",
    icon: Cookie,
  },
] as const;

/**
 * Minimal, editorial 4-step interactive US POS checkout animation.
 * - Full process: 01 Scan real product cards on the mat -> 02 Store tax & tip
 *   -> 03 Contactless card tap & approval -> 04 Receipt print & cloud sync.
 * - Matches exact sample receipt math ($18.94).
 * - Respects prefers-reduced-motion (renders completed step 4 cleanly).
 */
export function UsaHeroPosAnimation() {
  const [step, setStep] = useState<StepIndex>(0);
  const [phase, setPhase] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setIsPlaying(false);
        setStep(3);
        setPhase(2);
      }
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Advance through all 4 checkout steps automatically while playing
  useEffect(() => {
    if (reducedMotion || !isPlaying) return;
    const timer = window.setTimeout(() => {
      setStep((prev) => ((prev + 1) % 4) as StepIndex);
    }, STEPS[step].durationMs);
    return () => window.clearTimeout(timer);
  }, [step, isPlaying, reducedMotion]);

  // Sub-step timing inside Step 0 (scan item 1 -> item 2 -> done) and Step 2 (tap -> approved)
  useEffect(() => {
    if (reducedMotion || !isPlaying) return;
    const t0 = window.setTimeout(() => setPhase(0), 0);
    const t1 = window.setTimeout(() => setPhase(1), 1150);
    const t2 = window.setTimeout(() => setPhase(2), 2350);
    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [step, isPlaying, reducedMotion]);

  const handleSelectStep = (idx: StepIndex) => {
    setStep(idx);
    setPhase(2);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next && step === 3) {
        setStep(0);
        setPhase(0);
      }
      return next;
    });
  };

  // Derived states for crisp synchronized visuals across all 4 hardware touchpoints
  const scannedCount =
    step > 0 ? 2 : phase === 0 ? 0 : phase === 1 ? 1 : 2;
  const activeScanIdx: 0 | 1 | null =
    step === 0 ? (phase === 0 ? 0 : phase === 1 ? 1 : null) : null;
  const activeProduct =
    activeScanIdx !== null ? PRODUCTS[activeScanIdx] : step === 0 ? PRODUCTS[1] : null;
  const showScanMat = step === 0;
  const showTaxHighlight = step === 1;
  const cardTapping = step === 2 && phase === 0;
  const isApproved = step === 3 || (step === 2 && phase >= 1);
  const isPrinting = step === 3;

  const subtotalText =
    scannedCount === 0 ? "$0.00" : scannedCount === 1 ? "$11.00" : "$15.00";
  const displayTotal = step >= 1 ? "$18.94" : subtotalText;

  const statusLine =
    step === 0
      ? activeScanIdx === 0
        ? "Scanning Latte x2 (code 048210) — adding to cart"
        : activeScanIdx === 1
        ? "Latte x2 added · Scanning Muffin (code 048295)"
        : "2 items scanned — subtotal $15.00"
      : step === 1
      ? "Applying store sales tax (8.25% · $1.24) and tip (18% · $2.70)"
      : step === 2
      ? isApproved
        ? "Contactless card approved — $18.94 paid"
        : "Customer taps card on EMV terminal..."
      : "Receipt printed · stock updated, sales tax saved, dashboard synced";

  const progressPct = ((step + 1) / 4) * 100;

  return (
    <div className="usa-pos-demo mx-auto w-full">
      {/* Frameless minimal hero stage */}
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0B211E] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.65)]">
        <Image
          src={counterImg}
          alt="US retail and cafe checkout counter showing scanning, sales tax calculation, contactless card payment, and thermal receipt printing"
          width={1344}
          height={756}
          priority
          fetchPriority="high"
          sizes="(max-width: 1023px) calc(100vw - 32px), 740px"
          className="block aspect-[16/9] w-full object-cover"
        />

        {/* Subtle product-scanning overlay directly on the black counter mat during Step 01 */}
        {showScanMat && activeProduct ? (
          <div
            aria-hidden="true"
            key={activeProduct.id + (activeScanIdx === null ? "-done" : "-scan")}
            className="usa-scan-product pointer-events-none absolute left-[8.5%] top-[62.5%] w-[21.5%] min-w-[84px] rounded-lg border border-white/80 bg-white/97 p-[1.2%] text-[#0F2A26] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between gap-1">
              <div className="flex min-w-0 items-center gap-1">
                <span className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-sm bg-[#EEF7F5] text-[#167C70] sm:h-[20px] sm:w-[20px]">
                  <activeProduct.icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </span>
                <span className="truncate text-[clamp(6px,0.78vw,9.5px)] font-bold leading-none">
                  {activeProduct.name}
                </span>
              </div>
              <span className="tabular-nums shrink-0 text-[clamp(6px,0.75vw,9px)] font-bold text-[#167C70]">
                {activeScanIdx === null ? "✓" : activeProduct.price}
              </span>
            </div>

            {/* Crisp barcode with sweeping laser scan line (no random floating red dot!) */}
            <div className="relative mt-[6%] overflow-hidden rounded-[2px] bg-[#FAF9F5] px-[6%] py-[4%]">
              <div
                className="h-[10px] w-full opacity-85 sm:h-[13px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to right, #0F2A26 0px, #0F2A26 1.5px, transparent 1.5px, transparent 3px, #0F2A26 3px, #0F2A26 4px, transparent 4px, transparent 6px, #0F2A26 6px, #0F2A26 8px, transparent 8px, transparent 10px)",
                }}
              />
              {activeScanIdx !== null ? (
                <div className="usa-laser-sweep pointer-events-none absolute inset-x-0 h-[1.5px]" />
              ) : null}
            </div>

            <div className="mt-[4%] flex items-center justify-between text-[clamp(4.5px,0.58vw,7px)] leading-none text-[#52605C]">
              <span className="font-mono">{activeProduct.barcode}</span>
              <span className="font-bold text-[#167C70]">
                {activeScanIdx === null ? "Added to cart" : "Scanning..."}
              </span>
            </div>
          </div>
        ) : null}

        {/* Monitor inner screen overlay — pixel-accurate inside bezel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[35.8%] top-[43.2%] flex h-[30.1%] w-[28.4%] flex-col overflow-hidden rounded-[5px] bg-white font-sans text-[#0F2A26]"
        >
          <div className="flex shrink-0 items-center justify-between bg-[#0F2A26] px-[4%] py-[2%] text-white">
            <span className="text-[clamp(5.5px,0.82vw,9.5px)] font-bold leading-none tracking-tight">
              Hulm POS
            </span>
            <span className="flex items-center gap-1 text-[clamp(4.5px,0.62vw,7.5px)] leading-none text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7AE582]" />
              <span>Reg 1</span>
            </span>
          </div>

          {/* Mobile compact monitor display (<640px) */}
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-center sm:hidden">
            <div className="text-[5px] font-bold uppercase tracking-wider text-[#167C70]">
              {step === 3
                ? "Synced ✓"
                : step === 2
                ? isApproved
                  ? "Paid ✓"
                  : "Tap card"
                : step === 1
                ? "Tax 8.25%"
                : `${scannedCount}/2 scanned`}
            </div>
            <div className="tabular-nums text-[10px] font-extrabold leading-none text-[#0F2A26]">
              {displayTotal}
            </div>
          </div>

          {/* Desktop/tablet crisp 2-column POS register UI */}
          <div className="hidden min-h-0 flex-1 grid-cols-12 gap-[3%] p-[3%] sm:grid">
            <div className="col-span-7 flex min-h-0 flex-col justify-between overflow-hidden rounded-[3px] border border-[#E4E2DA] bg-[#FAF9F5] p-[5%]">
              <div className="space-y-[4%]">
                <div className="border-b border-[#E4E2DA] pb-[3%]">
                  <span className="text-[clamp(4.5px,0.6vw,7.2px)] font-bold uppercase leading-none tracking-wider text-[#167C70]">
                    {step === 3
                      ? "Sale complete ✓"
                      : step === 2
                      ? isApproved
                        ? "Payment approved"
                        : "Waiting for card"
                      : step === 1
                      ? "Tax & tip added"
                      : scannedCount === 0
                      ? "Scan to add"
                      : "Adding items"}
                  </span>
                </div>

                {scannedCount >= 1 ? (
                  <div className="usa-demo-fade flex items-center justify-between gap-1 whitespace-nowrap text-[clamp(5.2px,0.72vw,8.8px)] leading-tight">
                    <span className="font-medium text-[#0F2A26]">Latte x2</span>
                    <span className="tabular-nums font-semibold">$11.00</span>
                  </div>
                ) : (
                  <div className="rounded-[2px] border border-dashed border-[#C7C4B8] px-1 py-[3%] text-center text-[clamp(4.5px,0.55vw,6.8px)] text-[#64748B]">
                    Ready to scan
                  </div>
                )}

                {scannedCount >= 2 ? (
                  <div className="usa-demo-fade flex items-center justify-between gap-1 whitespace-nowrap text-[clamp(5.2px,0.72vw,8.8px)] leading-tight">
                    <span className="font-medium text-[#0F2A26]">Muffin</span>
                    <span className="tabular-nums font-semibold">$4.00</span>
                  </div>
                ) : scannedCount === 1 ? (
                  <div className="h-[1px] w-full bg-[#E4E2DA]" />
                ) : null}
              </div>

              <div
                className={`whitespace-nowrap rounded-[2px] border-t border-[#E4E2DA] px-0.5 pt-[3%] text-[clamp(4.2px,0.56vw,6.8px)] leading-none ${
                  showTaxHighlight
                    ? "bg-[#EEF7F5] py-[2.5%] font-bold text-[#167C70]"
                    : "text-[#52605C]"
                }`}
              >
                {step >= 1 ? "Tax 8.25% · Tip 18%" : "Subtotal before tax"}
              </div>
            </div>

            <div className="col-span-5 flex min-h-0 flex-col justify-between rounded-[3px] border border-[#E4E2DA] bg-white p-[5%]">
              <div>
                <div className="text-[clamp(4.2px,0.56vw,6.8px)] uppercase leading-none tracking-wider text-[#52605C]">
                  {step >= 1 ? "Total" : "Subtotal"}
                </div>
                <div className="tabular-nums mt-[2%] text-[clamp(7.5px,1.3vw,14.5px)] font-extrabold leading-none text-[#0F2A26]">
                  {displayTotal}
                </div>
                {step >= 1 ? (
                  <div className="mt-[4%] whitespace-nowrap text-[clamp(4px,0.5vw,6.2px)] leading-none text-[#52605C]">
                    Tax $1.24 · Tip $2.70
                  </div>
                ) : null}
              </div>

              <div
                className={`flex items-center justify-center whitespace-nowrap rounded-[3px] px-1 py-[6%] text-[clamp(4.5px,0.62vw,7.6px)] font-bold leading-none transition-colors ${
                  isApproved
                    ? "bg-[#167C70] text-white"
                    : step === 2
                    ? "bg-[#0F2A26] text-[#7AE582]"
                    : showTaxHighlight
                    ? "bg-[#EEF7F5] text-[#0F2A26]"
                    : "bg-[#F1F5F4] text-[#52605C]"
                }`}
              >
                {isApproved
                  ? "Approved ✓"
                  : step === 2
                  ? "Tap card..."
                  : step === 1
                  ? "Charge $18.94"
                  : "Scan items"}
              </div>
            </div>
          </div>
        </div>

        {/* Contactless card tap visual gliding down during Step 03 */}
        <div
          aria-hidden="true"
          className={`usa-tap-card pointer-events-none absolute left-[66.5%] top-[53.5%] flex h-[10.5%] w-[8.8%] flex-col justify-between rounded-[5px] border border-[#7AE582]/40 bg-gradient-to-br from-[#164A40] to-[#0F2A26] p-[0.7%] shadow-[0_12px_22px_rgba(0,0,0,0.45)] ${
            cardTapping ? "is-tapping" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="h-[35%] w-[22%] rounded-[1.5px] bg-[#E9C46A]/85" />
            <Wifi className="h-2.5 w-2.5 rotate-90 text-[#7AE582] sm:h-3 sm:w-3" />
          </div>
          <div className="font-mono text-[clamp(3.5px,0.48vw,6px)] tracking-widest text-white/80">
            •••• 4021
          </div>
        </div>

        {/* EMV card terminal screen overlay */}
        <div
          aria-hidden="true"
          className="usa-terminal-screen pointer-events-none absolute left-[69.8%] top-[70.4%] flex h-[4.5%] w-[5.2%] items-center justify-center rounded-[3px]"
        >
          <span
            className={`whitespace-nowrap text-[clamp(3.8px,0.52vw,6.8px)] font-bold tracking-wide transition-colors ${
              isApproved
                ? "text-[#7AE582]"
                : step === 2
                ? "usa-pulse text-[#FCEBA4]"
                : "text-slate-400"
            }`}
          >
            {isApproved ? "PAID ✓" : step === 2 ? "TAP" : "••••"}
          </span>
        </div>

        {/* Thermal printer sliding receipt (clipped cleanly at top slot) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[78.9%] top-[16.5%] h-[54.8%] w-[10.0%] overflow-hidden"
        >
          <div
            className={`usa-printed-receipt mx-auto flex w-[94%] flex-col rounded-t-[2px] bg-white px-[7%] pt-[9%] pb-[14%] font-mono text-[#0F2A26] shadow-[0_8px_18px_rgba(0,0,0,0.35)] ${
              isPrinting ? "is-printing" : ""
            }`}
          >
            <div className="border-b border-dashed border-[#CBD5E1] pb-[6%] text-center">
              <div className="font-sans text-[clamp(4px,0.58vw,7.5px)] font-extrabold uppercase leading-tight text-[#0F2A26]">
                Main St. Cafe
              </div>
              <div className="whitespace-nowrap text-[clamp(3px,0.38vw,5px)] text-[#64748B]">
                SAMPLE RECEIPT
              </div>
            </div>

            <div className="space-y-[5%] border-b border-dashed border-[#CBD5E1] py-[7%] text-[clamp(3.2px,0.44vw,5.8px)] leading-none">
              <div className="flex justify-between gap-0.5 whitespace-nowrap">
                <span>Latte x2</span>
                <span className="tabular-nums font-semibold">$11.00</span>
              </div>
              <div className="flex justify-between gap-0.5 whitespace-nowrap">
                <span>Muffin</span>
                <span className="tabular-nums font-semibold">$4.00</span>
              </div>
            </div>

            <div className="space-y-[4%] border-b border-dashed border-[#CBD5E1] py-[6%] text-[clamp(3px,0.4vw,5.3px)] leading-none text-[#475569]">
              <div className="flex justify-between gap-0.5 whitespace-nowrap">
                <span>Subtotal</span>
                <span className="tabular-nums">$15.00</span>
              </div>
              <div className="flex justify-between gap-0.5 whitespace-nowrap">
                <span>Tax 8.25%</span>
                <span className="tabular-nums">$1.24</span>
              </div>
              <div className="flex justify-between gap-0.5 whitespace-nowrap">
                <span>Tip 18%</span>
                <span className="tabular-nums">$2.70</span>
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-0.5 whitespace-nowrap py-[6%] font-sans text-[clamp(3.6px,0.54vw,7px)] font-extrabold leading-none text-[#0F2A26]">
              <span>TOTAL</span>
              <span className="tabular-nums">$18.94</span>
            </div>

            <div className="whitespace-nowrap text-center text-[clamp(3px,0.38vw,5px)] font-bold text-[#167C70]">
              PAID · CARD
            </div>
            <div
              className="mx-auto mt-[6%] h-[8px] w-4/5 opacity-75 sm:h-[11px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #0F2A26 0px, #0F2A26 1.5px, transparent 1.5px, transparent 3px, #0F2A26 3px, #0F2A26 4px, transparent 4px, transparent 6px)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Minimal single hairline timeline directly on the dark hero canvas (NO boxed cards!) */}
      <div className="mt-4">
        <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div
            aria-hidden="true"
            className="h-full bg-[#7AE582] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div
            role="group"
            aria-label="Checkout process steps"
            className="grid flex-1 grid-cols-4 gap-1 sm:flex sm:items-center sm:gap-6"
          >
            {STEPS.map((s) => {
              const active = step === s.index;
              const done = step > s.index;
              return (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => handleSelectStep(s.index)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 px-1 text-[12px] font-semibold transition-colors sm:justify-start sm:px-0 sm:text-[14px] ${
                    active
                      ? "text-[#7AE582]"
                      : done
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {done ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#7AE582]" aria-hidden="true" />
                  ) : (
                    <span className="font-mono text-[11px] opacity-80">{s.code}</span>
                  )}
                  <span className="sm:hidden">{s.mobileLabel}</span>
                  <span className="hidden whitespace-nowrap sm:inline">{s.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause checkout demo" : "Play checkout demo"}
            aria-pressed={!isPlaying}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 text-slate-200 transition-colors hover:border-[#7AE582] hover:text-[#7AE582]"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* One-line live readout */}
        <div className="mt-1 flex flex-col gap-1 border-t border-white/10 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p role="status" aria-live="polite" className="mb-0 text-[14px] text-slate-100">
            {statusLine}
          </p>
          <span className="shrink-0 text-[12px] text-slate-400">
            Sample checkout values
          </span>
        </div>
      </div>
    </div>
  );
}
