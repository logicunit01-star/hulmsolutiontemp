"use client";

import React, { useState } from "react";
import { ArrowRight, Store } from "lucide-react";

import { INTEGRATION_ITEMS, STATUS_LABELS } from "./integration-data";
import {
  IntegrationIcon,
  statusBadgeClasses,
  statusDotClasses,
} from "./integration-icons";

const HUB_NODES = INTEGRATION_ITEMS.slice(0, 8);
const CENTER = 200;
const RADIUS = 142;

export function IntegrationHubDiagram() {
  const [selectedId, setSelectedId] = useState<string>(HUB_NODES[0].id);

  const selectedItem =
    HUB_NODES.find((item) => item.id === selectedId) ?? HUB_NODES[0];

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/15 via-lime/15 to-transparent blur-2xl"
      />
      <div className="relative rounded-2xl border border-line bg-background-muted p-5 shadow-elevation-2 sm:p-6">
        {/* Top Bar */}
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs font-semibold uppercase tracking-wider text-text">
              Connected POS Hub
            </span>
          </div>
          <span className="rounded-full border border-primary/25 bg-white px-2.5 py-0.5 text-xs font-semibold text-primary">
            1 sale → all tools
          </span>
        </div>

        {/* Hub Canvas */}
        <div className="relative mx-auto aspect-square w-full max-w-[390px]">
          <svg
            viewBox="0 0 400 400"
            role="img"
            aria-label="Hulm POS at the centre, linked to tax, accounting, payments, online store, delivery, loyalty, inventory and messaging"
            className="h-full w-full"
          >
            {/* Soft Outer Orbit Ring */}
            <circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              className="stroke-line"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            {/* Connector Lines */}
            {HUB_NODES.map((node, index) => {
              const angle = (index * Math.PI) / 4 - Math.PI / 2;
              const x = Number((CENTER + RADIUS * Math.cos(angle)).toFixed(2));
              const y = Number((CENTER + RADIUS * Math.sin(angle)).toFixed(2));
              const isSelected = node.id === selectedItem.id;
              const isSoon = node.status === "soon";

              return (
                <line
                  key={node.id}
                  x1={x}
                  y1={y}
                  x2={CENTER}
                  y2={CENTER}
                  className={`${isSoon ? "" : "hulm-hub-line"} ${
                    isSelected
                      ? "stroke-ink"
                      : isSoon
                        ? "stroke-zinc-300"
                        : "stroke-primary"
                  }`}
                  strokeWidth={isSelected ? "3" : "2"}
                  strokeDasharray={isSoon ? "4 6" : undefined}
                  strokeOpacity={isSelected ? "1" : isSoon ? "0.7" : "0.6"}
                />
              );
            })}
          </svg>

          {/* Centre Hulm POS Hub */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 flex h-[96px] w-[96px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-lime bg-ink text-center text-white shadow-elevation-2 sm:h-[110px] sm:w-[110px]"
            aria-hidden="true"
          >
            <Store className="mb-1 h-5 w-5 text-lime sm:h-6 sm:w-6" />
            <span className="font-heading text-xs font-bold leading-tight sm:text-sm">
              Hulm POS
            </span>
          </div>

          {/* 8 Satellite Nodes */}
          {HUB_NODES.map((node, index) => {
            const angle = (index * Math.PI) / 4 - Math.PI / 2;
            const x = CENTER + RADIUS * Math.cos(angle);
            const y = CENTER + RADIUS * Math.sin(angle);
            const leftPct = `${((x / 400) * 100).toFixed(2)}%`;
            const topPct = `${((y / 400) * 100).toFixed(2)}%`;
            const isSelected = node.id === selectedItem.id;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                aria-label={`${node.title} — ${STATUS_LABELS[node.status]}`}
                style={{ left: leftPct, top: topPct }}
                className={`group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-1.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-w-[74px] sm:px-2.5 sm:py-2 ${
                  isSelected
                    ? "z-20 scale-105 border-ink bg-ink text-white shadow-elevation-2"
                    : "z-10 border-line bg-white text-text shadow-xs hover:border-primary hover:shadow-sm"
                }`}
              >
                <span
                  className={`mb-0.5 flex h-6 w-6 items-center justify-center rounded-lg sm:h-7 sm:w-7 ${
                    isSelected
                      ? "bg-lime/20 text-lime"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <IntegrationIcon
                    icon={node.icon}
                    className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                  />
                </span>
                <span className="whitespace-nowrap text-[10px] font-bold leading-none sm:text-[11px]">
                  {node.hubLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Node Readout */}
        <div className="mt-3 rounded-xl border border-line bg-white p-3.5 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <IntegrationIcon icon={selectedItem.icon} className="h-4 w-4" />
              </span>
              <div>
                <p className="mb-0 text-sm font-bold text-text">
                  {selectedItem.title}
                </p>
                <p className="mb-0 text-xs text-text-muted">
                  {selectedItem.flowFrom} → {selectedItem.flowTo}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadgeClasses(
                  selectedItem.status
                )}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${statusDotClasses(
                    selectedItem.status
                  )}`}
                  aria-hidden="true"
                />
                {STATUS_LABELS[selectedItem.status]}
              </span>
              <a
                href={`#${selectedItem.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-ink"
              >
                Details
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
