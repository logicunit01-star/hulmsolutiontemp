import React from "react";
import {
  ArrowRight,
  BarChart3,
  Cloud,
  CreditCard,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";

/**
 * Pure server-rendered visual graphics (zero client JS) for /pos-software-usa/.
 * Explains how Hulm's cloud POS, payments, and multi-store pricing work at a glance.
 */

export function UsaBrowserFrame({
  urlLabel = "app.hulmsolutions.com",
  children,
}: {
  urlLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#D8D5CB] bg-white shadow-[0_12px_36px_-18px_rgba(15,42,38,0.18)]">
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-[#EAE8E1] bg-[#FAF9F5] px-4 py-2.5"
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D5CB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D5CB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D8D5CB]" />
        </div>
        <div className="mx-auto flex h-6 max-w-[220px] flex-1 items-center justify-center rounded-md border border-[#E4E2DA] bg-white px-3 font-sans text-[11px] font-medium text-[#52605C]">
          {urlLabel}
        </div>
        <div className="w-10 shrink-0" />
      </div>
      {children}
    </div>
  );
}

export function UsaHowItWorksDiagram() {
  const nodes = [
    {
      step: "01",
      title: "Ring up on your device",
      detail: "Open Hulm in a browser on a touch screen, tablet, laptop, or phone.",
      icon: MonitorSmartphone,
    },
    {
      step: "02",
      title: "Synced in the cloud",
      detail:
        "Sales, store tax rates, and live stock stay up to date. Offline mode keeps billing going if the internet drops and syncs automatically when online.",
      icon: Cloud,
    },
    {
      step: "03",
      title: "One owner dashboard",
      detail: "Check daily sales, best sellers, staff roles, and every store from one login.",
      icon: BarChart3,
    },
  ] as const;

  return (
    <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <p className="usa-eyebrow mb-0 text-[#167C70]">How cloud POS works</p>
        <p className="usa-caption mb-0 text-[#3E4F4B]">Three simple parts, zero server room</p>
      </div>

      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.step} className="relative flex flex-col">
              <div className="flex h-full flex-col rounded-xl border border-[#E4E2DA] bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[13px] font-bold tracking-wider text-[#52605C]">
                    {node.step}
                  </span>
                </div>
                <p className="mb-1.5 text-[18px] font-bold text-[#0F2A26]">{node.title}</p>
                <p className="usa-small mb-0 text-[#3E4F4B]">{node.detail}</p>
              </div>
              {index < nodes.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-5 top-1/2 z-10 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8D5CB] bg-white text-[#167C70]"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function UsaPaymentsDiagram() {
  return (
    <div className="rounded-2xl border border-[#E4E2DA] bg-white p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="usa-eyebrow mb-0 text-[#167C70]">How a card sale flows</p>
        <p className="usa-caption mb-0 text-[#3E4F4B]">Clear split between software and payment terminal</p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 md:gap-6">
        <div className="flex flex-col rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#167C70] border border-[#E4E2DA]">
            <MonitorSmartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">1. Your browser device</p>
          <p className="usa-small mb-0 text-[#3E4F4B]">
            Builds the order, applies the store&apos;s sales tax rate, and records the payment method.
          </p>
        </div>

        <div className="flex flex-col rounded-xl border border-[#C6E2DC] bg-[#EEF7F5] p-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#167C70] border border-[#C6E2DC]">
            <CreditCard className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">2. Your card terminal</p>
          <p className="usa-small mb-0 text-[#243834]">
            Chip (EMV) and contactless payments run through your chosen payment provider and terminal.
          </p>
        </div>

        <div className="flex flex-col rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#167C70] border border-[#E4E2DA]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">3. Saved in Hulm</p>
          <p className="usa-small mb-0 text-[#3E4F4B]">
            Sale, tax line, and stock count update immediately over encrypted HTTPS connections.
          </p>
        </div>
      </div>
    </div>
  );
}

export function UsaSampleReceipt() {
  return (
    <div className="flex flex-col items-center lg:items-end">
      <div className="w-full max-w-[360px]">
        <div className="relative rounded-t-2xl border border-[#D8D5CB] bg-white px-6 pt-6 pb-8 font-mono text-[14px] text-[#0F2A26] shadow-[0_18px_45px_-20px_rgba(15,42,38,0.22)]">
          <div className="border-b border-dashed border-[#C7C4B8] pb-4 text-center">
            <span className="mb-2.5 inline-block rounded-full bg-[#EEF7F5] px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.12em] text-[#167C70]">
              Sample receipt
            </span>
            <div className="font-sans text-[17px] font-bold text-[#0F2A26]">
              Main Street Cafe
            </div>
            <div className="mt-0.5 text-[12px] text-[#52605C]">
              Register 1 &middot; Sample #1042
            </div>
          </div>

          <div className="space-y-2.5 border-b border-dashed border-[#C7C4B8] py-4">
            <div className="flex items-center justify-between gap-4">
              <span>Latte x2</span>
              <span className="tabular-nums font-semibold">$11.00</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Muffin</span>
              <span className="tabular-nums font-semibold">$4.00</span>
            </div>
          </div>

          <div className="space-y-2 border-b border-dashed border-[#C7C4B8] py-4 text-[#3E4F4B]">
            <div className="flex items-center justify-between gap-4">
              <span>Subtotal</span>
              <span className="tabular-nums">$15.00</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Tax 8.25%</span>
              <span className="tabular-nums">$1.24</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Tip 18%</span>
              <span className="tabular-nums">$2.70</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#C7C4B8] py-4 text-[16px] font-bold text-[#0F2A26]">
            <span className="font-sans uppercase tracking-wide">Total</span>
            <span className="tabular-nums text-[20px]">$18.94</span>
          </div>

          <div className="pt-4 text-center">
            <div
              aria-hidden="true"
              className="mx-auto mb-2.5 h-6 w-36 opacity-70"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #0F2A26 0px, #0F2A26 2px, transparent 2px, transparent 4px, #0F2A26 4px, #0F2A26 5px, transparent 5px, transparent 8px, #0F2A26 8px, #0F2A26 11px, transparent 11px, transparent 13px)",
              }}
            />
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#52605C]">
              Thank you
            </span>
          </div>

          <div
            aria-hidden="true"
            className="usa-receipt-edge pointer-events-none absolute inset-x-0 -bottom-[9px] h-[10px]"
          />
        </div>
        <p className="usa-caption mt-5 mb-0 text-center text-[#3E4F4B]">
          Sample receipt for illustration only. Tax and tip rates are set per store in your account.
        </p>
      </div>
    </div>
  );
}

export function UsaMultiStoreCostChart() {
  const groups = [
    {
      label: "2 locations (monthly published software fee)",
      max: 298,
      bars: [
        { name: "Hulm Growth (5 users)", value: "$50", pct: Math.round((50 / 298) * 100), highlight: true },
        { name: "Square Plus", value: "$98", pct: Math.round((98 / 298) * 100), highlight: false },
        { name: "Square Premium", value: "$298", pct: 100, highlight: false },
      ],
    },
    {
      label: "5 locations (monthly published software fee)",
      max: 745,
      bars: [
        { name: "Hulm Business (10 users)", value: "$100", pct: Math.round((100 / 745) * 100), highlight: true },
        { name: "Square Plus", value: "$245", pct: Math.round((245 / 745) * 100), highlight: false },
        { name: "Square Premium", value: "$745", pct: 100, highlight: false },
      ],
    },
  ] as const;

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
      {groups.map((group) => (
        <div
          key={group.label}
          className="rounded-2xl border border-[#E4E2DA] bg-white p-6"
        >
          <p className="mb-4 text-[16px] font-bold text-[#0F2A26]">{group.label}</p>
          <div className="space-y-4">
            {group.bars.map((bar) => (
              <div key={bar.name}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[15px]">
                  <span className={bar.highlight ? "font-bold text-[#0F2A26]" : "font-medium text-[#3E4F4B]"}>
                    {bar.name}
                  </span>
                  <span
                    className={`tabular-nums font-bold ${
                      bar.highlight ? "text-[#167C70]" : "text-[#0F2A26]"
                    }`}
                  >
                    {bar.value}/mo
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-3 w-full overflow-hidden rounded-full bg-[#ECEAE2]"
                >
                  <div
                    className={`h-full rounded-full ${
                      bar.highlight ? "bg-[#167C70]" : "bg-[#0F2A26]/75"
                    }`}
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
