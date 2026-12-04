"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitLead } from "@/lib/submit-lead";
import { decorateSignupUrl, track } from "@/lib/track";
import { COUNTRY_CODES, formatPhoneWithCountryCode } from "@/lib/country-codes";

interface UsaFormProps {
  formHeading?: string;
  formSubheading?: string;
}

const US_COUNTRY = COUNTRY_CODES.find((c) => c.iso === "US") || {
  iso: "US",
  name: "United States",
  dial_code: "+1",
  flag: "🇺🇸",
  placeholder: "(555) 000-0000",
};

const BUSINESS_TYPES = [
  "Retail store",
  "Restaurant",
  "Bar",
  "Coffee shop",
  "Food truck",
  "Salon / spa",
  "Grocery store",
  "Convenience store",
  "Supermarket",
  "Liquor store",
  "Furniture store",
  "Boutique / clothing",
  "Other business",
] as const;

export function UsaForm({
  formHeading = "Start your free trial",
  formSubheading = "14 days free. No credit card. We reply by email and WhatsApp.",
}: UsaFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    industry: "Retail store",
  });

  const [countryIso, setCountryIso] = useState(US_COUNTRY.iso);
  const selectedCountry = COUNTRY_CODES.find((c) => c.iso === countryIso) || US_COUNTRY;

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
        email: formData.email,
        phone: finalPhone,
        industry: formData.industry,
        company_website: honeypot,
      },
      8000
    );

    track("trial_start_click", {
      location: "usa_form",
      industry: formData.industry,
      country: "US",
    });

    const signupUrl = "https://app.hulmsolutions.com/Register";
    window.location.href = decorateSignupUrl(signupUrl, {
      name: formData.name,
      email: formData.email,
      phone: finalPhone,
      industry: formData.industry,
    });
  };

  return (
    <div className="bg-white">
      <div className="mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F2749] tracking-tight leading-snug">
          {formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 font-normal leading-relaxed mb-0">
          {formSubheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative space-y-3.5">
        {/* Invisible honeypot */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor="usa-cta-website">Company website</label>
          <input
            id="usa-cta-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full name */}
        <div>
          <label htmlFor="usa-name" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Full name
          </label>
          <input
            type="text"
            required
            id="usa-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0F2749] focus:ring-2 focus:ring-[#0F2749]/15 outline-none transition-all"
          />
        </div>

        {/* 2. Work email */}
        <div>
          <label htmlFor="usa-email" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Work email
          </label>
          <input
            type="email"
            required
            id="usa-email"
            name="email"
            autoComplete="email"
            placeholder="you@business.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0F2749] focus:ring-2 focus:ring-[#0F2749]/15 outline-none transition-all"
          />
        </div>

        {/* 3. Phone */}
        <div>
          <label htmlFor="usa-phone" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Phone
          </label>
          <div className="flex min-h-[48px] w-full rounded-lg bg-white border border-zinc-300 focus-within:border-[#0F2749] focus-within:ring-2 focus-within:ring-[#0F2749]/15 transition-all overflow-hidden">
            <div className="relative flex items-center shrink-0 border-r border-zinc-200 bg-zinc-50 hover:bg-zinc-100 transition-colors px-3 cursor-pointer">
              <span className="text-xs sm:text-sm font-medium text-zinc-900 flex items-center gap-1.5 pointer-events-none select-none">
                {selectedCountry.iso === "US" ? (
                  <svg
                    viewBox="0 0 24 16"
                    className="w-5 h-3.5 rounded-[2px] shrink-0 border border-zinc-200/80"
                    aria-hidden="true"
                  >
                    <rect width="24" height="16" fill="#FFFFFF" />
                    <rect y="0" width="24" height="1.23" fill="#B22234" />
                    <rect y="2.46" width="24" height="1.23" fill="#B22234" />
                    <rect y="4.92" width="24" height="1.23" fill="#B22234" />
                    <rect y="7.38" width="24" height="1.23" fill="#B22234" />
                    <rect y="9.84" width="24" height="1.23" fill="#B22234" />
                    <rect y="12.3" width="24" height="1.23" fill="#B22234" />
                    <rect y="14.76" width="24" height="1.24" fill="#B22234" />
                    <rect width="10.5" height="8.6" fill="#3C3B6E" />
                  </svg>
                ) : (
                  <span className="text-base leading-none">{selectedCountry.flag}</span>
                )}
                <span className="font-semibold">{selectedCountry.dial_code}</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              </span>
              <select
                aria-label="Country Code"
                value={countryIso}
                onChange={(e) => setCountryIso(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-sm"
              >
                <option value="US">🇺🇸 +1 — United States</option>
                <option value="CA">🇨🇦 +1 — Canada</option>
                {COUNTRY_CODES.filter((c) => !["US", "CA"].includes(c.iso)).map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.flag} {c.dial_code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="tel"
              required
              id="usa-phone"
              name="phone"
              autoComplete="tel-national"
              placeholder="+1 (555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="min-h-[48px] w-full px-3.5 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
            />
          </div>
        </div>

        {/* 4. Business type */}
        <div>
          <label htmlFor="usa-industry" className="block text-xs font-semibold text-zinc-800 mb-1.5">
            Business type
          </label>
          <div className="relative">
            <select
              id="usa-industry"
              name="industry"
              required
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="w-full min-h-[48px] px-3.5 rounded-lg bg-white border border-zinc-300 text-sm text-zinc-900 focus:border-[#0F2749] focus:ring-2 focus:ring-[#0F2749]/15 outline-none transition-all appearance-none pr-10 cursor-pointer"
            >
              {BUSINESS_TYPES.map((type) => (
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
            className="w-full min-h-[48px] h-12 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-bold shadow-xs transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{sending ? "Setting up your trial..." : "Create my free account"}</span>
          </Button>
        </div>

        <p className="text-[11px] text-zinc-500 text-center leading-relaxed mb-0">
          By continuing you agree to the{" "}
          <Link href="/privacy-policy/" className="underline underline-offset-2 text-zinc-700 hover:text-[#0F2749]">
            privacy policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
