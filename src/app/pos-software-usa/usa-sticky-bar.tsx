"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contactInfo, whatsappUrl } from "@/lib/contact-info";

/**
 * Mobile-only sticky bar with Start free trial + WhatsApp.
 * Appears once the visitor scrolls past the hero buttons so the initial
 * above-the-fold view stays unobstructed; route CSS adds matching bottom
 * padding to [data-usa-page] so footer content is never covered.
 */
export function UsaStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.usaSticky = visible ? "on" : "off";
    return () => {
      delete document.documentElement.dataset.usaSticky;
    };
  }, [visible]);

  return (
    <aside
      aria-label="Quick actions"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#E4E2DA] bg-white/95 px-4 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] shadow-[0_-6px_20px_rgba(15,42,38,0.08)] backdrop-blur-sm transition-transform duration-200 md:hidden ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        <a
          href={contactInfo.signupUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          data-track-location="usa_sticky_mobile"
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-lg bg-[#167C70] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#125F57]"
        >
          Start free trial
        </a>
        <a
          href={whatsappUrl("Hi Hulm, I'm interested in Hulm POS for my US business. (Page: /pos-software-usa/)")}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          data-track-location="usa_sticky_mobile"
          aria-label="Chat with Hulm on WhatsApp"
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#0F2A26]/30 bg-white px-4 text-[15px] font-semibold text-[#0F2A26] transition-colors hover:border-[#0F2A26]"
        >
          <WhatsAppIcon size={18} className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </aside>
  );
}
