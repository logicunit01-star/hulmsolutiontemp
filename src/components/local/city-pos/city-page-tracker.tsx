"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

export interface CityPageTrackerProps {
  citySlug: string;
}

export function CityPageTracker({ citySlug }: CityPageTrackerProps) {
  useEffect(() => {
    const pricingEl = document.getElementById("pricing-section");
    let hasTrackedPricing = false;

    let observer: IntersectionObserver | null = null;
    if (pricingEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasTrackedPricing) {
              hasTrackedPricing = true;
              track("pricing_view", {
                section: `${citySlug}_pricing`,
                page_path: window.location.pathname,
              });
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(pricingEl);
    }

    const handleToggle = (e: Event) => {
      const target = e.target as HTMLDetailsElement | null;
      if (target && target.tagName === "DETAILS" && target.open) {
        const questionEl = target.querySelector("summary h3");
        const question = questionEl?.textContent?.trim() || "FAQ Question";
        track("faq_open", {
          question,
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("toggle", handleToggle, true);

    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const location = anchor.getAttribute("data-track-location") || `${citySlug}_page`;
      const label = (anchor.textContent || "").trim().slice(0, 80);

      if (/app\.hulmsolutions\.com\/Register/i.test(href)) {
        track("trial_click", {
          label,
          location,
          page_path: window.location.pathname,
        });
      } else if (href.includes("wa.me/")) {
        track("whatsapp_click", {
          label,
          location,
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener("click", handleClick, { capture: true });

    return () => {
      if (observer) observer.disconnect();
      document.removeEventListener("toggle", handleToggle, true);
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [citySlug]);

  return null;
}
