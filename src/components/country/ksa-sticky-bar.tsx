"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function KsaStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar once user scrolls past 300px
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Quick actions"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-zinc-200/90 px-3.5 py-2.5 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] transition-transform duration-300"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <Link
          href="https://app.hulmsolutions.com/Register"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 bg-[#0F2A26] hover:bg-[#167c70] text-white text-xs sm:text-sm font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
        >
          <span>Start Free Trial</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>

        <Link
          href="https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20inquire%20about%20Hulm%20POS%20in%20Saudi%20Arabia%20(pos-software-ksa)"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-11 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-semibold rounded-xl flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all"
        >
          <WhatsAppIcon className="w-4 h-4 brightness-0 invert" size={16} />
          <span>WhatsApp Demo</span>
        </Link>
      </div>
    </aside>
  );
}
