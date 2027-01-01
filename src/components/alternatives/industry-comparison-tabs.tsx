"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "@/app/pos-alternatives/hulmpos-vs-mintpos/mintpos-comparison.module.css";

export interface IndustryComparisonTab {
  id: string;
  stepNumber: string;
  label: string;
  content: React.ReactNode;
}

/**
 * Accessible tabbed switcher for industry comparisons.
 * Shows only the selected tab panel (no scrollspy or sticky jump bar) while keeping
 * inactive panels in the SSR HTML with hidden="until-found" + beforematch sync so
 * search engines and browser Find-in-page still reach every industry comparison.
 */
export function IndustryComparisonTabs({
  tabs,
}: {
  tabs: readonly IndustryComparisonTab[];
}) {
  const [activeId, setActiveId] = useState<string>(tabs[0]?.id ?? "");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const baseId = useId();

  // Upgrade inactive panels to hidden="until-found" after hydration (React 19 SSR
  // serializes boolean hidden as hidden="").
  useEffect(() => {
    for (const tab of tabs) {
      const panel = panelRefs.current[tab.id];
      if (!panel) continue;
      if (tab.id === activeId) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
    }
  }, [activeId, tabs]);

  // Keep selected tab in sync when browser Find-in-page reveals a hidden panel.
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    for (const tab of tabs) {
      const panel = panelRefs.current[tab.id];
      if (!panel) continue;
      const onBeforeMatch = () => {
        setActiveId(tab.id);
        tabRefs.current[tab.id]?.scrollIntoView({
          block: "nearest",
          inline: "nearest",
        });
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    }
    return () => cleanups.forEach((fn) => fn());
  }, [tabs]);

  // Support deep links like #retail-pos, #restaurant-pos, #pharmacy-pos without
  // mutating the URL when switching tabs.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const match = tabs.find((tab) => tab.id === hash);
      if (!match) return;
      setActiveId(match.id);
      requestAnimationFrame(() => {
        wrapperRef.current?.scrollIntoView({ block: "start" });
      });
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [tabs]);

  const selectTab = (id: string, focus = false) => {
    setActiveId(id);
    const btn = tabRefs.current[id];
    if (btn) {
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
      if (focus) btn.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (tabs.length === 0) return;
    const currentIndex = Math.max(
      0,
      tabs.findIndex((tab) => tab.id === activeId),
    );
    let nextIndex = -1;
    if (e.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== -1) {
      e.preventDefault();
      selectTab(tabs[nextIndex].id, true);
    }
  };

  return (
    <div ref={wrapperRef} className="scroll-mt-24">
      <div className={styles.industryTabsBar}>
        <div
          role="tablist"
          aria-label="Industry comparison sections"
          onKeyDown={handleKeyDown}
          className={styles.industryTabList}
        >
          {tabs.map((tab) => {
            const isSelected = tab.id === activeId;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`${baseId}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                className={styles.industryTab}
              >
                <span className={styles.industryTabNum} aria-hidden="true">
                  {tab.stepNumber}
                </span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panels share a single grid cell with no gap so hidden="until-found" panels occupy zero space. */}
      <div className={styles.industryTabPanels}>
        {tabs.map((tab) => {
          const isSelected = tab.id === activeId;
          return (
            <div
              key={tab.id}
              ref={(el) => {
                panelRefs.current[tab.id] = el;
              }}
              id={tab.id}
              role="tabpanel"
              aria-labelledby={`${baseId}-tab-${tab.id}`}
              hidden={!isSelected}
              className={styles.industryTabPanel}
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
