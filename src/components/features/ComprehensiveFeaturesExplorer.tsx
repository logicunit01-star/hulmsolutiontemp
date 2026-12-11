"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FolderTree,
  Hash,
  History,
  Inbox,
  LayoutDashboard,
  Package,
  PackageCheck,
  PackagePlus,
  Pause,
  Pencil,
  Play,
  Printer,
  ReceiptText,
  RotateCcw,
  ScanBarcode,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Tags,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserCog,
  UserPlus,
  Users,
  Warehouse,
} from "lucide-react";

import { MODULE_SIMULATIONS } from "./moduleSimulations";

export interface CapabilityItem {
  readonly title: string;
  readonly description: string;
}

export interface ModuleItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly capabilities: readonly CapabilityItem[];
}

interface ComprehensiveFeaturesExplorerProps {
  eyebrow?: string;
  heading: string;
  description: string;
  modules: readonly ModuleItem[];
}

type IconComponent = React.ComponentType<{ className?: string }>;

const moduleIcons: Record<string, IconComponent> = {
  "smart-pos-dashboard": LayoutDashboard,
  "sales-history": ReceiptText,
  "customer-management": Users,
  "product-management": Package,
  "category-management": Tags,
  "inventory-management": Warehouse,
  "low-stock-alerts": AlertTriangle,
  "data-import-export": ArrowDownUp,
  "hardware-compatibility": Printer,
  "staff-roles": ShieldCheck,
};

const flowIconsByModule: Record<string, readonly [IconComponent, IconComponent, IconComponent]> = {
  "smart-pos-dashboard": [ShoppingCart, ScanBarcode, Search],
  "sales-history": [Hash, TrendingUp, History],
  "customer-management": [UserPlus, Pencil, Search],
  "product-management": [PackagePlus, Search, SlidersHorizontal],
  "category-management": [FolderTree, Search, Hash],
  "inventory-management": [PackageCheck, Pencil, Eye],
  "low-stock-alerts": [BellRing, TrendingDown, AlertTriangle],
  "data-import-export": [Package, FolderTree, Users],
  "hardware-compatibility": [Printer, ScanBarcode, Inbox],
  "staff-roles": [UserCheck, UserCog, ShieldCheck],
};

export function ComprehensiveFeaturesExplorer({
  eyebrow = "Core Modules",
  heading,
  description,
  modules,
}: ComprehensiveFeaturesExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCapIndex, setActiveCapIndex] = useState(0);
  const [isAutoTour, setIsAutoTour] = useState(false);
  const [simulatedKey, setSimulatedKey] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeModule = modules[activeIndex];
  const capCount = activeModule?.capabilities.length ?? 0;

  // Optional user-toggled Auto-Tour cycles smoothly through the active module's capabilities
  useEffect(() => {
    if (!isAutoTour || capCount <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveCapIndex((prev) => (prev + 1) % capCount);
      setSimulatedKey(null);
    }, 3200);
    return () => clearInterval(timer);
  }, [isAutoTour, capCount, activeIndex]);

  if (modules.length === 0) return null;

  const selectTab = (index: number, focusTab = false) => {
    const bounded = (index + modules.length) % modules.length;
    setActiveIndex(bounded);
    setActiveCapIndex(0);
    setSimulatedKey(null);
    const tabEl = tabRefs.current[bounded];
    tabEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    if (focusTab) {
      tabEl?.focus();
    }
  };

  const selectCapability = (capIdx: number) => {
    setIsAutoTour(false);
    setActiveCapIndex(capIdx);
    setSimulatedKey(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab(index + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab(index - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(modules.length - 1, true);
    }
  };

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70]">
          <Sparkles className="h-3.5 w-3.5 text-[#25A18E]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] text-balance sm:text-3xl lg:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
          {description}
        </p>
      </div>

      {/* Full Feature Heading Tabs Bar */}
      <div className="sticky top-[68px] z-30 mb-6 rounded-2xl border border-[#E4E2DA] bg-white/95 p-2 shadow-sm backdrop-blur-md lg:top-[76px]">
        <div
          role="tablist"
          aria-label="POS Feature Modules"
          className="flex items-center gap-1.5 overflow-x-auto scrollbar-none px-1 py-0.5 md:flex-wrap md:justify-center"
        >
          {modules.map((mod, idx) => {
            const isActive = activeIndex === idx;
            const num = String(idx + 1).padStart(2, "0");
            const TabIcon = moduleIcons[mod.id] || LayoutDashboard;
            return (
              <button
                key={mod.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`feature-tab-${mod.id}`}
                aria-selected={isActive}
                aria-controls={`feature-panel-${mod.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-[#167c70] bg-[#167c70] text-white shadow-xs"
                    : "border-[#E4E2DA] bg-[#FAF9F5] text-zinc-700 hover:border-[#167c70]/45 hover:bg-white hover:text-[#0F2A26]"
                }`}
              >
                <TabIcon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    isActive ? "text-[#7AE582]" : "text-[#167c70]"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`font-mono text-[11px] ${
                    isActive ? "text-[#7AE582]" : "text-[#167c70]"
                  }`}
                >
                  {num}
                </span>
                <span>{mod.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels: all panels rendered in HTML for SEO crawlability */}
      <div>
        {modules.map((mod, idx) => {
          const isActive = activeIndex === idx;
          const Icon = moduleIcons[mod.id] || LayoutDashboard;
          const flowIcons = flowIconsByModule[mod.id] || [ShoppingCart, ScanBarcode, Search];
          const num = String(idx + 1).padStart(2, "0");
          const modSim = MODULE_SIMULATIONS[mod.id];

          const safeCapIdx = isActive ? Math.min(activeCapIndex, mod.capabilities.length - 1) : 0;
          const activeCap = mod.capabilities[safeCapIdx] || mod.capabilities[0];
          const simKey = `${mod.id}::${activeCap.title}`;
          const isExecuted = simulatedKey === simKey;
          const capSim = modSim?.capabilities[activeCap.title] ?? {
            actionText: "Run Step",
            beforeState: activeCap.description,
            afterState: `${activeCap.title} completed cleanly.`,
            metricBadge: "Live Ready",
          };

          // Sliding 3-node window so clicking ANY capability lights up a node in the visualizer
          const totalCaps = mod.capabilities.length;
          const windowStart = totalCaps <= 3 ? 0 : Math.min(Math.max(0, safeCapIdx - 1), totalCaps - 3);
          const flowWindow = mod.capabilities.slice(windowStart, windowStart + 3);

          return (
            <div
              key={mod.id}
              id={`feature-panel-${mod.id}`}
              role="tabpanel"
              aria-labelledby={`feature-tab-${mod.id}`}
              hidden={!isActive}
              className={isActive ? "block" : "hidden"}
            >
              <article className="rounded-2xl border border-[#167c70]/35 bg-white p-5 shadow-md sm:p-7">
                {/* Active Module Header + Prev/Next Controls */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E2DA]/80 pb-5">
                  <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#167c70] text-white shadow-xs">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#167c70]/15 bg-[#167c70]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#167c70]">
                          Module {num} of {String(modules.length).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-semibold text-zinc-500">
                          {mod.capabilities.length} interactive capabilities
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold leading-snug text-[#0F2A26] sm:text-2xl">
                        {mod.title}
                      </h3>
                    </div>
                  </div>

                  {/* Quick Prev / Next Module Switcher */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectTab(idx - 1)}
                      aria-label="Previous module"
                      className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E4E2DA] bg-[#FAF9F5] text-zinc-700 transition-colors hover:border-[#167c70] hover:bg-white hover:text-[#167c70]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectTab(idx + 1)}
                      aria-label="Next module"
                      className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#E4E2DA] bg-[#FAF9F5] text-zinc-700 transition-colors hover:border-[#167c70] hover:bg-white hover:text-[#167c70]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Module Description */}
                <p className="mt-5 mb-5 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {mod.description}
                </p>

                {/* Interactive Live POS Workflow Stage */}
                <div className="mb-6 overflow-hidden rounded-2xl border border-[#167c70]/30 bg-gradient-to-br from-[#0F2A26] via-[#113731] to-[#167C70] p-4 text-white shadow-sm sm:p-6">
                  {/* Top Workspace Controls */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                        <span
                          className={`absolute inline-flex h-full w-full rounded-full bg-[#7AE582] opacity-75 ${
                            isAutoTour || isExecuted ? "animate-ping" : ""
                          }`}
                        />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#7AE582]" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-white/90 sm:text-xs">
                        {modSim?.workspaceLabel ?? mod.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7AE582]">
                        Step {safeCapIdx + 1} / {mod.capabilities.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsAutoTour((v) => !v)}
                        aria-pressed={isAutoTour}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white/20"
                      >
                        {isAutoTour ? (
                          <>
                            <Pause className="h-3 w-3 text-[#7AE582]" aria-hidden="true" />
                            <span>Pause tour</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 text-[#7AE582]" aria-hidden="true" />
                            <span>Auto tour</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clickable 3-Node Animated Pipeline */}
                  <div className="mb-5 flex items-center justify-between gap-2 sm:gap-4">
                    {flowWindow.map((cap, stepIdx) => {
                      const realIdx = windowStart + stepIdx;
                      const isStepActive = realIdx === safeCapIdx;
                      const StepIcon = flowIcons[stepIdx % flowIcons.length];
                      return (
                        <React.Fragment key={cap.title}>
                          <button
                            type="button"
                            onClick={() => selectCapability(realIdx)}
                            className={`group flex min-w-0 flex-1 cursor-pointer flex-col items-center rounded-xl px-2 py-2 text-center transition-all duration-200 ${
                              isStepActive
                                ? "bg-white/12 ring-1 ring-[#7AE582]/60"
                                : "opacity-75 hover:bg-white/6 hover:opacity-100"
                            }`}
                          >
                            <div
                              style={{ animationDelay: `${stepIdx * 0.3}s` }}
                              className={`hulm-viz-bob mb-2 flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 sm:h-11 sm:w-11 ${
                                isStepActive
                                  ? "scale-105 border-[#7AE582] bg-[#7AE582] text-[#0F2A26] shadow-[0_0_20px_rgba(122,229,130,0.4)]"
                                  : "border-[#7AE582]/35 bg-[#7AE582]/15 text-[#7AE582]"
                              }`}
                            >
                              <StepIcon className="h-5 w-5" aria-hidden="true" />
                            </div>
                            <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-white sm:text-xs">
                              {cap.title}
                            </span>
                          </button>
                          {stepIdx < flowWindow.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="hulm-viz-wire h-1 w-5 shrink-0 rounded-full sm:w-10 md:w-14"
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Live Interactive Action Console */}
                  <div className="rounded-xl border border-white/15 bg-[#0B201D]/80 p-3.5 sm:p-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-[#7AE582] sm:text-sm">
                            {activeCap.title}
                          </span>
                          <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/85">
                            {capSim.metricBadge}
                          </span>
                        </div>
                        <p
                          aria-live="polite"
                          className="mt-1 mb-0 flex items-center gap-2 font-mono text-xs text-white/90 sm:text-[13px]"
                        >
                          {isExecuted ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                              <span className="text-[#7AE582]">{capSim.afterState}</span>
                            </>
                          ) : (
                            <span>{capSim.beforeState}</span>
                          )}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {isExecuted ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setSimulatedKey(null)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Reset</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => selectCapability((safeCapIdx + 1) % mod.capabilities.length)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#7AE582] px-3.5 py-2 text-xs font-bold text-[#0F2A26] transition-all hover:bg-white active:scale-[0.98]"
                            >
                              <span>Next feature</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              setIsAutoTour(false);
                              setSimulatedKey(simKey);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#7AE582] px-4 py-2 text-xs font-bold text-[#0F2A26] shadow-xs transition-all hover:bg-white active:scale-[0.98]"
                          >
                            <span>Try: {capSim.actionText}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clickable Capabilities Selector Grid */}
                <div className="mb-2 flex items-center justify-between px-0.5">
                  <span className="text-xs font-semibold text-zinc-500">
                    Click any capability below to preview it live above
                  </span>
                </div>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {mod.capabilities.map((cap, capIdx) => {
                    const isCapActive = isActive && capIdx === safeCapIdx;
                    return (
                      <li key={cap.title} className="flex">
                        <button
                          type="button"
                          onClick={() => selectCapability(capIdx)}
                          aria-pressed={isCapActive}
                          className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border p-3.5 text-left text-sm leading-snug transition-all duration-150 ${
                            isCapActive
                              ? "border-[#167c70] bg-white ring-2 ring-[#167c70]/15 shadow-xs"
                              : "border-[#E4E2DA]/85 bg-[#FAF9F5] hover:border-[#167c70]/40 hover:bg-white"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isCapActive
                                ? "bg-[#167c70] text-white"
                                : "bg-[#167c70]/12 text-[#167c70]"
                            }`}
                          >
                            <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 text-zinc-700">
                            <span className="flex items-center justify-between gap-2">
                              <strong className="font-bold text-[#0F2A26]">
                                {cap.title}:
                              </strong>
                              {isCapActive && (
                                <span className="shrink-0 rounded-full bg-[#167c70]/10 px-2 py-0.5 text-[10px] font-bold text-[#167c70]">
                                  Live
                                </span>
                              )}
                            </span>{" "}
                            <span className="text-zinc-600">{cap.description}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
}
