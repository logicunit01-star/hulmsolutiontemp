"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/submit-lead";
import { decorateSignupUrl, track } from "@/lib/track";
import { COUNTRY_CODES, formatPhoneWithCountryCode } from "@/lib/country-codes";

interface KsaFormProps {
  formHeading?: string;
  formSubheading?: string;
}

const SAUDI_COUNTRY = COUNTRY_CODES.find((c) => c.iso === "SA") || {
  iso: "SA",
  name: "Saudi Arabia",
  dial_code: "+966",
  flag: "🇸🇦",
  placeholder: "50 123 4567",
};

export function KsaForm({
  formHeading = "Start selling with Hulm POS in Saudi Arabia today",
  formSubheading = "14 days free. No credit card. Setup help on WhatsApp, 9 AM to 6 PM Riyadh time.",
}: KsaFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    industry: "Retail and supermarket",
  });

  const [countryIso, setCountryIso] = useState(SAUDI_COUNTRY.iso);
  const selectedCountry = COUNTRY_CODES.find((c) => c.iso === countryIso) || SAUDI_COUNTRY;

  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const finalPhone = formatPhoneWithCountryCode(formData.phone, selectedCountry.dial_code);

    await submitLead(
      {
        source: "final_cta",
        name: formData.name,
        phone: finalPhone,
        industry: formData.industry,
        company_website: honeypot,
      },
      8000
    );

    track("trial_start_click", { location: "ksa_form", industry: formData.industry, country: "SA" });

    const signupUrl = "https://app.hulmsolutions.com/Register";
    window.location.href = decorateSignupUrl(signupUrl, {
      name: formData.name,
      phone: finalPhone,
      industry: formData.industry,
    });
  };

  return (
    <div className="bg-white">
      <div className="mb-5">
        <div className="flex items-center justify-between gap-4 mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#154233]">
            FREE TRIAL
          </span>
          <span lang="ar" dir="rtl" className="text-xs font-semibold text-[#8C6B1D]">
            ابدأ تجربتك المجانية
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A26] tracking-tight leading-snug">
          {formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 font-normal leading-relaxed">
          {formSubheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-4">
        {/* Invisible honeypot */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="ksa-cta-website">Company website</label>
          <input
            id="ksa-cta-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full name */}
        <div>
          <label htmlFor="ksa-name" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Full name
          </label>
          <input
            type="text"
            required
            id="ksa-name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-11 px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#154233] focus:ring-2 focus:ring-[#154233]/15 outline-none transition-all"
          />
        </div>

        {/* 2. WhatsApp number */}
        <div>
          <label htmlFor="ksa-phone" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            WhatsApp number
          </label>
          <div className="flex h-11 w-full rounded-lg bg-white border border-zinc-300 focus-within:border-[#154233] focus-within:ring-2 focus-within:ring-[#154233]/15 transition-all overflow-hidden">
            <div className="relative flex items-center shrink-0 border-r border-zinc-200 bg-zinc-50 hover:bg-zinc-100 transition-colors px-3 cursor-pointer">
              <span className="text-xs sm:text-sm font-medium text-zinc-900 flex items-center gap-1.5 pointer-events-none select-none">
                <span className="text-base leading-none">{selectedCountry.flag}</span>
                <span className="font-semibold">{selectedCountry.dial_code}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </span>
              <select
                aria-label="Country Code"
                value={countryIso}
                onChange={(e) => setCountryIso(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-sm"
              >
                <option value="SA">🇸🇦 +966 — Saudi Arabia</option>
                <option value="AE">🇦🇪 +971 — United Arab Emirates</option>
                <option value="QA">🇶🇦 +974 — Qatar</option>
                <option value="KW">🇰🇼 +965 — Kuwait</option>
                <option value="BH">🇧🇭 +973 — Bahrain</option>
                <option value="OM">🇴🇲 +968 — Oman</option>
                {COUNTRY_CODES.filter((c) => !["SA", "AE", "QA", "KW", "BH", "OM"].includes(c.iso)).map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.flag} {c.dial_code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="tel"
              required
              id="ksa-phone"
              placeholder="+966 5X XXX XXXX"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="h-full w-full px-3.5 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
            />
          </div>
        </div>

        {/* 3. Business type */}
        <div>
          <label htmlFor="ksa-industry" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Business type
          </label>
          <div className="relative">
            <select
              id="ksa-industry"
              required
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 focus:border-[#154233] focus:ring-2 focus:ring-[#154233]/15 outline-none transition-all appearance-none pr-10 cursor-pointer"
            >
              <option value="Retail and supermarket">Retail and supermarket</option>
              <option value="Restaurants and cafes">Restaurants and cafes</option>
              <option value="Pharmacies">Pharmacies</option>
              <option value="Jewellery and gold shops">Jewellery and gold shops</option>
              <option value="Clothing and abaya stores">Clothing and abaya stores</option>
              <option value="Salons and spas">Salons and spas</option>
              <option value="Bakery">Bakery</option>
              <option value="Other business">Other business</option>
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <Button
            type="submit"
            disabled={sending}
            className="w-full h-11 rounded-lg bg-[#C8A138] hover:bg-[#b8922f] text-[#0F2A26] text-sm font-bold shadow-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{sending ? "Setting up your trial…" : "Create my free account"}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
