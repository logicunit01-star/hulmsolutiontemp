"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/contact-info";
import { submitLead } from "@/lib/submit-lead";
import { decorateSignupUrl, track } from "@/lib/track";
import { COUNTRY_CODES, formatPhoneWithCountryCode } from "@/lib/country-codes";

interface UaeFormProps {
  formHeading?: string;
  formSubheading?: string;
}

const UAE_COUNTRY = COUNTRY_CODES.find((c) => c.iso === "AE") || {
  iso: "AE",
  name: "United Arab Emirates",
  dial_code: "+971",
  flag: "🇦🇪",
  placeholder: "50 123 4567",
};

const UAE_BUSINESS_TYPES = [
  "Retail store",
  "Restaurant",
  "Salon / spa",
  "Cafe / bakery",
  "Pharmacy / grocery",
  "Jewellery / luxury",
  "Other business",
] as const;

const GCC_ISOS = ["AE", "SA", "QA", "KW", "BH", "OM"] as const;

export function UaeForm({
  formHeading = "Start selling with Hulm POS in the UAE today",
  formSubheading = "90 days free. No credit card. Setup help on WhatsApp, 9 AM to 6 PM Dubai time.",
}: UaeFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    industry: "Retail store",
  });

  const [countryIso, setCountryIso] = useState(UAE_COUNTRY.iso);
  const selectedCountry =
    COUNTRY_CODES.find((c) => c.iso === countryIso) || UAE_COUNTRY;

  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const finalPhone = formatPhoneWithCountryCode(
      formData.phone,
      selectedCountry.dial_code
    );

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

    track("trial_start_click", {
      location: "uae_form",
      industry: formData.industry,
      country: "AE",
    });

    window.location.href = decorateSignupUrl(contactInfo.signupUrl, {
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
          <span
            lang="ar"
            dir="rtl"
            className="text-xs font-semibold text-[#8C6B1D]"
          >
            ابدأ تجربتك المجانية
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A26] tracking-tight leading-snug">
          {formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 font-normal leading-relaxed mb-0">
          {formSubheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
        {/* Invisible honeypot */}
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="uae-cta-website">Company website</label>
          <input
            id="uae-cta-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full name */}
        <div>
          <label
            htmlFor="uae-name"
            className="block text-xs font-semibold text-zinc-800 mb-1.5"
          >
            Full name
          </label>
          <input
            type="text"
            required
            id="uae-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#154233] focus:ring-2 focus:ring-[#154233]/15 outline-none transition-all"
          />
        </div>

        {/* 2. WhatsApp number */}
        <div>
          <label
            htmlFor="uae-phone"
            className="block text-xs font-semibold text-zinc-800 mb-1.5"
          >
            WhatsApp number
          </label>
          <div className="flex min-h-[48px] w-full rounded-lg bg-white border border-zinc-300 focus-within:border-[#154233] focus-within:ring-2 focus-within:ring-[#154233]/15 transition-all overflow-hidden">
            <div className="relative flex items-center shrink-0 border-r border-zinc-200 bg-zinc-50 hover:bg-zinc-100 transition-colors px-3 cursor-pointer">
              <span className="text-xs sm:text-sm font-medium text-zinc-900 flex items-center gap-1.5 pointer-events-none select-none">
                <span className="text-base leading-none">
                  {selectedCountry.flag}
                </span>
                <span className="font-semibold">
                  {selectedCountry.dial_code}
                </span>
                <ChevronDown
                  className="w-3.5 h-3.5 text-zinc-400"
                  aria-hidden="true"
                />
              </span>
              <select
                aria-label="Country Code"
                value={countryIso}
                onChange={(e) => setCountryIso(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-sm"
              >
                <option value="AE">🇦🇪 +971 — United Arab Emirates</option>
                <option value="SA">🇸🇦 +966 — Saudi Arabia</option>
                <option value="QA">🇶🇦 +974 — Qatar</option>
                <option value="KW">🇰🇼 +965 — Kuwait</option>
                <option value="BH">🇧🇭 +973 — Bahrain</option>
                <option value="OM">🇴🇲 +968 — Oman</option>
                {COUNTRY_CODES.filter(
                  (c) =>
                    !GCC_ISOS.includes(c.iso as (typeof GCC_ISOS)[number])
                ).map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.flag} {c.dial_code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="tel"
              required
              id="uae-phone"
              name="phone"
              autoComplete="tel-national"
              placeholder={selectedCountry.placeholder || "50 123 4567"}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="min-h-[48px] w-full px-3.5 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
            />
          </div>
        </div>

        {/* 3. Business type */}
        <div>
          <label
            htmlFor="uae-industry"
            className="block text-xs font-semibold text-zinc-800 mb-1.5"
          >
            Business type
          </label>
          <div className="relative">
            <select
              id="uae-industry"
              name="industry"
              required
              value={formData.industry}
              onChange={(e) =>
                setFormData({ ...formData, industry: e.target.value })
              }
              className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 focus:border-[#154233] focus:ring-2 focus:ring-[#154233]/15 outline-none transition-all appearance-none pr-10 cursor-pointer"
            >
              {UAE_BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <Button
            type="submit"
            disabled={sending}
            className="w-full min-h-[48px] h-12 rounded-lg bg-[#C8A138] hover:bg-[#d8b146] text-[#0F2A26] text-sm font-bold shadow-xs transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {sending ? "Setting up your trial..." : "Create my free account"}
            </span>
          </Button>
        </div>

        <p className="text-[11px] text-zinc-500 text-center leading-relaxed mb-0">
          By continuing you agree to the{" "}
          <Link
            href="/privacy-policy/"
            className="text-zinc-700 hover:text-[#154233]"
          >
            privacy policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
