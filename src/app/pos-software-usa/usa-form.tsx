"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { submitLead } from "@/lib/submit-lead";
import { decorateSignupUrl, track } from "@/lib/track";
import { COUNTRY_CODES, formatPhoneWithCountryCode } from "@/lib/country-codes";

interface UsaFormProps {
  formHeading?: string;
  formSubheading?: string;
  headingAs?: "h2" | "h3";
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
  formSubheading = "1 month free. No credit card required. Reply by email and WhatsApp.",
  headingAs = "h2",
}: UsaFormProps) {
  const HeadingTag = headingAs;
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
        <HeadingTag id="usa-trial-form-heading" className="text-[22px] font-bold leading-snug tracking-tight text-[#0F2A26]">
          {formHeading}
        </HeadingTag>
        <p className="usa-small mt-1.5 mb-0 text-[#3E4F4B]">
          {formSubheading}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        method="POST"
        action="/api/lead/"
        aria-labelledby="usa-trial-form-heading"
        className="relative space-y-4"
      >
        {/* Hidden spam-trap honeypot */}
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="usa-cta-website">Company website</label>
          <input
            id="usa-cta-website"
            name="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full name */}
        <div>
          <label htmlFor="usa-name" className="mb-1.5 block text-[14px] font-semibold text-[#0F2A26]">
            Full name
          </label>
          <input
            type="text"
            required
            id="usa-name"
            name="name"
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="usa-input min-h-[48px] w-full rounded-lg border border-[#76817E] bg-white px-3.5 text-[16px] text-[#0F2A26] placeholder:text-[#667370] transition-colors focus:border-[#167C70] focus:ring-2 focus:ring-[#167C70]/20"
          />
        </div>

        {/* 2. Work email */}
        <div>
          <label htmlFor="usa-email" className="mb-1.5 block text-[14px] font-semibold text-[#0F2A26]">
            Work email
          </label>
          <input
            type="email"
            required
            id="usa-email"
            name="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            placeholder="you@business.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="usa-input min-h-[48px] w-full rounded-lg border border-[#76817E] bg-white px-3.5 text-[16px] text-[#0F2A26] placeholder:text-[#667370] transition-colors focus:border-[#167C70] focus:ring-2 focus:ring-[#167C70]/20"
          />
        </div>

        {/* 3. Phone */}
        <div>
          <label htmlFor="usa-phone" className="mb-1.5 block text-[14px] font-semibold text-[#0F2A26]">
            Phone
          </label>
          <div className="flex min-h-[48px] w-full overflow-hidden rounded-lg border border-[#76817E] bg-white transition-colors focus-within:border-[#167C70] focus-within:ring-2 focus-within:ring-[#167C70]/20">
            <div className="relative flex shrink-0 cursor-pointer items-center border-r border-[#D5D2C8] bg-[#F7F6F2] px-3 transition-colors hover:bg-[#ECEAE2]">
              <span className="pointer-events-none flex select-none items-center gap-1.5 text-[15px] font-semibold text-[#0F2A26]">
                {selectedCountry.iso === "US" ? (
                  <svg
                    viewBox="0 0 24 16"
                    className="h-3.5 w-5 shrink-0 rounded-[2px] border border-zinc-200/80"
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
                <span>{selectedCountry.dial_code}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#3E4F4B]" aria-hidden="true" />
              </span>
              <select
                aria-label="Country code"
                value={countryIso}
                onChange={(e) => setCountryIso(e.target.value)}
                className="absolute inset-0 h-full w-full cursor-pointer text-[16px] opacity-0"
              >
                <option value="US">US +1 - United States</option>
                <option value="CA">CA +1 - Canada</option>
                {COUNTRY_CODES.filter((c) => !["US", "CA"].includes(c.iso)).map((c) => (
                  <option key={c.iso} value={c.iso}>
                    {c.flag} {c.dial_code} - {c.name}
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
              enterKeyHint="next"
              placeholder="(555) 000-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="usa-input min-h-[48px] w-full bg-transparent px-3.5 text-[16px] text-[#0F2A26] placeholder:text-[#667370]"
            />
          </div>
        </div>

        {/* 4. Business type */}
        <div>
          <label htmlFor="usa-industry" className="mb-1.5 block text-[14px] font-semibold text-[#0F2A26]">
            Business type
          </label>
          <div className="relative">
            <select
              id="usa-industry"
              name="industry"
              required
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="usa-input min-h-[48px] w-full cursor-pointer appearance-none rounded-lg border border-[#76817E] bg-white px-3.5 pr-10 text-[16px] text-[#0F2A26] transition-colors focus:border-[#167C70] focus:ring-2 focus:ring-[#167C70]/20"
            >
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3E4F4B]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Submit button */}
        <div className="pt-1">
          <button
            type="submit"
            disabled={sending}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#167C70] px-5 text-[16px] font-bold text-white shadow-xs transition-colors hover:bg-[#125F57] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {sending ? "Setting up your trial..." : "Create my free account"}
          </button>
        </div>

        <p role="status" aria-live="polite" className="sr-only">
          {sending ? "Submitting your trial request and redirecting to registration." : ""}
        </p>

        <p className="usa-caption mb-0 text-center text-[#3E4F4B]">
          By continuing you agree to the{" "}
          <Link href="/privacy-policy/" className="font-medium text-[#0F2A26] underline underline-offset-2 hover:text-[#167C70]">
            privacy policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
