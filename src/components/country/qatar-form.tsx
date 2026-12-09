"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/lib/contact-info";
import { submitLead } from "@/lib/submit-lead";
import { decorateSignupUrl, track } from "@/lib/track";
import { COUNTRY_CODES, formatPhoneWithCountryCode } from "@/lib/country-codes";

interface QatarFormProps {
  formHeading?: string;
  formSubheading?: string;
}

const QATAR_COUNTRY = COUNTRY_CODES.find((c) => c.iso === "QA") || {
  iso: "QA",
  name: "Qatar",
  dial_code: "+974",
  flag: "🇶🇦",
  placeholder: "3312 3456",
};

const QATAR_BUSINESS_TYPES = [
  "Restaurant",
  "QSR / Café",
  "Retail shop",
  "Bakery / confectionery",
  "Pharmacy / grocery",
  "Salon / spa",
  "Other business",
] as const;

const GCC_ISOS = ["QA", "SA", "AE", "KW", "BH", "OM"] as const;

/**
 * Hero conversion form for /pos-software-qatar/, pre-selected to Qatar (+974)
 * and wired to the lead submission endpoint + signup URL decoration.
 */
export function QatarForm({
  formHeading = "Start your 1-month free trial in Qatar",
  formSubheading = "No credit card. Set up with help on WhatsApp and test it with real QAR sales.",
}: QatarFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    industry: "Restaurant",
  });

  const [countryIso, setCountryIso] = useState(QATAR_COUNTRY.iso);
  const selectedCountry =
    COUNTRY_CODES.find((c) => c.iso === countryIso) || QATAR_COUNTRY;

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
      location: "qatar_form",
      industry: formData.industry,
      country: "QA",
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
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8a1538]">
            1-MONTH FREE TRIAL
          </span>
          <span
            lang="ar"
            dir="rtl"
            className="text-xs font-semibold text-[#8c6b1d]"
          >
            ابدأ تجربتك المجانية
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1d1519] tracking-tight leading-snug">
          {formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-[#5d5058] mt-1.5 font-normal leading-relaxed mb-0">
          {formSubheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-col gap-4">
        {/* Invisible honeypot */}
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="qatar-cta-website">Company website</label>
          <input
            id="qatar-cta-website"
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
            htmlFor="qatar-name"
            className="block text-xs font-semibold text-[#1d1519] mb-1.5"
          >
            Full name
          </label>
          <input
            type="text"
            required
            id="qatar-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-[#dccbd1] text-base sm:text-sm text-[#1d1519] placeholder:text-zinc-400 focus:border-[#8a1538] focus:ring-2 focus:ring-[#8a1538]/15 outline-none transition-all"
          />
        </div>

        {/* 2. WhatsApp number */}
        <div>
          <label
            htmlFor="qatar-phone"
            className="block text-xs font-semibold text-[#1d1519] mb-1.5"
          >
            WhatsApp number
          </label>
          <div className="flex min-h-[48px] w-full rounded-lg bg-white border border-[#dccbd1] focus-within:border-[#8a1538] focus-within:ring-2 focus-within:ring-[#8a1538]/15 transition-all overflow-hidden">
            <div className="relative flex items-center shrink-0 border-r border-[#eadde2] bg-[#faf3f5] hover:bg-[#f4e7eb] transition-colors px-3 cursor-pointer">
              <span className="text-xs sm:text-sm font-medium text-[#1d1519] flex items-center gap-1.5 pointer-events-none select-none">
                <span className="text-base leading-none">
                  {selectedCountry.flag}
                </span>
                <span className="font-semibold">
                  {selectedCountry.dial_code}
                </span>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#5d5058]"
                  aria-hidden="true"
                />
              </span>
              <select
                aria-label="Country Code"
                value={countryIso}
                onChange={(e) => setCountryIso(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base sm:text-sm"
              >
                <option value="QA">🇶🇦 +974 — Qatar</option>
                <option value="SA">🇸🇦 +966 — Saudi Arabia</option>
                <option value="AE">🇦🇪 +971 — United Arab Emirates</option>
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
              id="qatar-phone"
              name="phone"
              autoComplete="tel-national"
              placeholder={selectedCountry.placeholder || "3312 3456"}
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="min-h-[48px] w-full px-3.5 bg-transparent text-base sm:text-sm text-[#1d1519] placeholder:text-zinc-400 outline-none"
            />
          </div>
        </div>

        {/* 3. Business type */}
        <div>
          <label
            htmlFor="qatar-industry"
            className="block text-xs font-semibold text-[#1d1519] mb-1.5"
          >
            Business type
          </label>
          <div className="relative">
            <select
              id="qatar-industry"
              name="industry"
              required
              value={formData.industry}
              onChange={(e) =>
                setFormData({ ...formData, industry: e.target.value })
              }
              className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-[#dccbd1] text-base sm:text-sm text-[#1d1519] focus:border-[#8a1538] focus:ring-2 focus:ring-[#8a1538]/15 outline-none transition-all appearance-none pr-10 cursor-pointer"
            >
              {QATAR_BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-[#5d5058] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-1">
          <Button
            type="submit"
            disabled={sending}
            className="w-full min-h-[48px] h-12 rounded-xl bg-[#8a1538] hover:bg-[#5f0e27] text-white text-sm font-bold shadow-sm transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {sending ? "Setting up your trial..." : "Start 1-Month Free Trial"}
            </span>
          </Button>
        </div>

        <p className="text-[11px] text-[#5d5058] text-center leading-relaxed mb-0">
          By continuing you agree to the{" "}
          <Link
            href="/privacy-policy/"
            className="text-[#8a1538] underline underline-offset-2 hover:text-[#5f0e27]"
          >
            privacy policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
