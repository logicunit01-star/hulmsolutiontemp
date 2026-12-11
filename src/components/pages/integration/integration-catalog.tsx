"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  FILTER_OPTIONS,
  INTEGRATION_ITEMS,
  STATUS_LABELS,
  type IntegrationStatus,
} from "./integration-data";
import {
  IntegrationIcon,
  statusBadgeClasses,
  statusDotClasses,
} from "./integration-icons";

type FilterValue = "all" | IntegrationStatus;

export function IntegrationCatalog() {
  const [filter, setFilter] = useState<FilterValue>("all");

  const getCount = (key: FilterValue) =>
    key === "all"
      ? INTEGRATION_ITEMS.length
      : INTEGRATION_ITEMS.filter((item) => item.status === key).length;

  return (
    <div>
      {/* Filter Chips */}
      <div
        role="group"
        aria-label="Filter integrations by availability"
        className="mb-8 flex flex-wrap justify-center gap-2.5"
      >
        {FILTER_OPTIONS.map((option) => {
          const isPressed = filter === option.key;
          const count = getCount(option.key);

          return (
            <button
              key={option.key}
              type="button"
              aria-pressed={isPressed}
              onClick={() => setFilter(option.key)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                isPressed
                  ? "border-ink bg-ink text-white shadow-xs"
                  : "border-line bg-white text-text hover:border-primary/50 hover:bg-background-muted"
              }`}
            >
              <span>{option.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${
                  isPressed
                    ? "bg-lime text-ink"
                    : "bg-paper text-ink-soft"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid (all cards stay in initial HTML for SEO; non-matching cards are hidden) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {INTEGRATION_ITEMS.map((item) => {
          const isHidden = filter !== "all" && item.status !== filter;
          const isSoon = item.status === "soon";

          return (
            <article
              key={item.id}
              id={item.id}
              hidden={isHidden}
              className={`lift flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-xs transition-colors hover:border-primary sm:p-7 ${
                isHidden ? "hidden" : ""
              }`}
            >
              <div>
                {/* Card Header: Icon + Status Pill */}
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <IntegrationIcon icon={item.icon} className="h-5 w-5" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusBadgeClasses(
                      item.status
                    )}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${statusDotClasses(
                        item.status
                      )}`}
                      aria-hidden="true"
                    />
                    {STATUS_LABELS[item.status]}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-bold text-text">
                  {item.title}
                </h3>

                {/* Animated Flow Path */}
                <div
                  aria-hidden="true"
                  className="mb-4 flex items-center gap-2.5 rounded-xl border border-line/80 bg-background-muted px-3 py-2 text-xs font-bold text-text"
                >
                  <span className="shrink-0 rounded-md bg-white px-2 py-0.5 shadow-2xs ring-1 ring-line">
                    {item.flowFrom}
                  </span>
                  <span
                    className={`h-1 flex-1 rounded-full ${
                      isSoon
                        ? "hulm-integration-wire-muted"
                        : "hulm-integration-wire"
                    }`}
                  />
                  <span className="shrink-0 rounded-md bg-ink px-2 py-0.5 text-lime">
                    {item.flowTo}
                  </span>
                </div>

                {/* Description */}
                <p className="mb-5 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </div>

              {/* Card Link */}
              <div className="border-t border-line/70 pt-4">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-ink"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
