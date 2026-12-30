"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import styles from "@/app/pos-alternatives/hulmpos-vs-mintpos/mintpos-comparison.module.css";

export interface IndustryNavItem {
  id: string;
  stepNumber: string;
  label: string;
}

/**
 * Sticky industry jump navigation that keeps all three industry sections visible in the DOM
 * for readers and search engines while highlighting the active section on scroll.
 * Uses CSS scroll-target-group + container scroll-state queries with progressive fallbacks.
 */
export function IndustryStickyNav({ items }: { items: readonly IndustryNavItem[] }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const nav = navRef.current;
    if (!outer || !nav) return;

    const cleanups: Array<() => void> = [];
    const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));

    // 1. Scroll-state sticky visual fallback for browsers without container-type: scroll-state
    const supportsScrollState =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("container-type", "scroll-state");

    if (!supportsScrollState) {
      const topOffset = parseFloat(getComputedStyle(outer).insetBlockStart) || 0;
      const stickyObserver = new IntersectionObserver(
        ([entry]) => {
          outer.classList.toggle("is-stuck", entry.intersectionRatio < 1);
        },
        { threshold: [1], rootMargin: `-${topOffset + 1}px 0px 0px 0px` },
      );
      stickyObserver.observe(outer);
      cleanups.push(() => stickyObserver.disconnect());
    }

    // 2. Scrollspy aria-current sync for visual state and assistive technologies
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const setActive = (activeId: string) => {
      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.setAttribute("aria-current", isActive ? "true" : "false");
      });
    };

    if (items[0]) setActive(items[0].id);

    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => spyObserver.observe(section));
    cleanups.push(() => spyObserver.disconnect());

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [items]);

  return (
    <div ref={outerRef} className={styles.stickyNavOuter}>
      <div className={styles.stickyNavInner}>
        <Container className="flex max-w-5xl items-center justify-between gap-4 py-3">
          <span className="hidden text-xs font-bold uppercase tracking-wider text-[#3e4f4b] sm:inline">
            Jump to industry
          </span>
          <nav
            ref={navRef}
            aria-label="Industry comparison sections"
            className={styles.industryNavList}
          >
            {items.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={styles.industryNavLink}>
                <span className={styles.industryNavNum} aria-hidden="true">
                  {item.stepNumber}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </Container>
      </div>
    </div>
  );
}
