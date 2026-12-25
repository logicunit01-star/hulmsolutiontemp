"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const REGISTER_URL = "https://app.hulmsolutions.com/Register";
const SIGNIN_URL = "https://app.hulmsolutions.com/";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
] as const;

function UsaLogoMark() {
  return (
    <span className="relative block shrink-0 w-[138px] h-[44px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo/hulm-logo.svg"
        alt="Hulm POS"
        width={138}
        height={44}
        className="block h-full w-auto"
      />
      <span className="absolute left-[33px] top-[34px] whitespace-nowrap font-sans text-[9.5px] font-semibold leading-none tracking-[0.005em] text-[#167C70]">
        Making Every Sale Seamless
      </span>
    </span>
  );
}

export function UsaHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const trigger = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b bg-white/98 backdrop-blur-sm transition-colors duration-200 ${
          isScrolled ? "border-[#E4E2DA] shadow-xs" : "border-[#E4E2DA]/60"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
          <a
            href="#top"
            aria-label="Hulm POS — back to top"
            className="flex min-h-[44px] shrink-0 items-center rounded-lg pr-2"
          >
            <UsaLogoMark />
          </a>

          <nav aria-label="USA page navigation" className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center px-1 text-[15px] font-medium text-[#0F2A26] transition-colors hover:text-[#167C70]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={SIGNIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-2 text-[15px] font-medium text-[#0F2A26] transition-colors hover:text-[#167C70]"
            >
              Sign in
            </a>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track-location="usa_header"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#167C70] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#125F57]"
            >
              Start free trial
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="usa-mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D5D2C8] bg-white text-[#0F2A26] transition-colors hover:bg-[#F7F6F2] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-[90] h-dvh w-full lg:hidden">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="absolute inset-0 h-full w-full bg-[#0F2A26]/50 backdrop-blur-xs"
          />
          <div
            ref={panelRef}
            id="usa-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-labelledby="usa-mobile-menu-title"
            className="absolute inset-y-0 right-0 flex h-full w-full max-w-[320px] flex-col border-l border-[#E4E2DA] bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[#E4E2DA] px-4 py-3">
              <a
                href="#top"
                onClick={closeMenu}
                aria-label="Hulm POS — back to top"
                className="flex min-h-[44px] items-center"
              >
                <UsaLogoMark />
              </a>
              <h2 id="usa-mobile-menu-title" className="sr-only">
                Navigation menu
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#0F2A26] hover:bg-[#F7F6F2]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile page navigation" className="flex-1 overflow-y-auto p-4">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="flex min-h-[48px] items-center rounded-lg px-4 text-[17px] font-medium text-[#0F2A26] transition-colors hover:bg-[#F7F6F2] hover:text-[#167C70]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 space-y-3 border-t border-[#E4E2DA] bg-[#F7F6F2] p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                data-track-location="usa_mobile_menu"
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#167C70] px-4 text-[16px] font-semibold text-white transition-colors hover:bg-[#125F57]"
              >
                Start free trial
              </a>
              <a
                href={SIGNIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[#0F2A26]/30 bg-white px-4 text-[16px] font-semibold text-[#0F2A26] transition-colors hover:border-[#0F2A26]"
              >
                Sign in
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
