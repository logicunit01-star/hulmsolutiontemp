"use client";

import { useEffect } from "react";

function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

function findAnchorTarget(rawHash: string): Element | null {
  const rawId = rawHash.slice(1);
  if (!rawId) return null;

  let decodedId = rawId;
  try {
    decodedId = decodeURIComponent(rawId);
  } catch {
    // Keep rawId if percent-encoding is malformed.
  }

  return (
    document.getElementById(decodedId) ??
    document.querySelector(`[name="${CSS.escape(decodedId)}"]`)
  );
}

/**
 * Intercepts same-page anchor (#id) clicks across the whole site so section
 * tabs, jump pills, and table-of-contents links scroll smoothly to their target
 * without appending a #fragment to the browser URL.
 */
export function HashScrollHandler() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const targetNode = event.target as Node | null;
      const targetElement =
        targetNode instanceof Element ? targetNode : targetNode?.parentElement ?? null;
      const anchor = targetElement?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("download")) return;

      const linkTarget = anchor.getAttribute("target");
      if (linkTarget && linkTarget.toLowerCase() !== "_self") return;

      const rawHref = anchor.getAttribute("href")?.trim() || "";
      if (!rawHref.includes("#")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.hash.length <= 1) return;

      const isSamePage =
        url.origin === window.location.origin &&
        normalizePath(url.pathname) === normalizePath(window.location.pathname) &&
        url.search === window.location.search;

      if (!isSamePage) return;

      const target = findAnchorTarget(url.hash);
      const isTopAlias = !target && url.hash.slice(1).toLowerCase() === "top";
      if (!target && !isTopAlias) return;

      event.preventDefault();

      const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";

      if (isTopAlias) {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      if (!target) return;

      const scrollMarginTop = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      if (scrollMarginTop > 0 || target.getClientRects().length === 0) {
        target.scrollIntoView({ behavior, block: "start" });
      } else {
        // Sections without scroll-mt-* still need clearance below the sticky header.
        const header = document.querySelector("header");
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        const targetTop = window.scrollY + target.getBoundingClientRect().top - headerHeight - 16;
        window.scrollTo({ top: Math.max(0, targetTop), behavior });
      }

      // Keep keyboard focus synced on Enter activation without showing a pointer focus ring.
      if (event.detail === 0 && target instanceof HTMLElement) {
        const hadTabIndex = target.hasAttribute("tabindex");
        if (!hadTabIndex) {
          target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
        if (!hadTabIndex) {
          target.addEventListener(
            "blur",
            () => {
              target.removeAttribute("tabindex");
            },
            { once: true }
          );
        }
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
