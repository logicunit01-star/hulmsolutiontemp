"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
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
  formSubheading = "Join businesses that run sales, stock and reports on one cloud POS. 14 days free. No credit card.",
}: KsaFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    phone: "",
    email: "",
    industry: "",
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
        businessName: formData.businessName,
        phone: finalPhone,
        email: formData.email,
        industry: formData.industry,
        company_website: honeypot,
      },
      8000
    );

    track("trial_start_click", { location: "ksa_form", industry: formData.industry, country: "SA" });

    const signupUrl = "https://app.hulmsolutions.com/Register";
    window.location.href = decorateSignupUrl(signupUrl, {
      name: formData.name,
      business: formData.businessName,
      phone: finalPhone,
      email: formData.email,
      industry: formData.industry,
    });
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-[28px] p-6 sm:p-8 lg:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-white/20">
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0F2A26] tracking-tight">
          {formHeading}
        </h3>
        <p className="text-sm text-zinc-600 mt-1.5 font-normal leading-relaxed">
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

        {/* 1. Name & 2. Business Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="ksa-name" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Your Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              id="ksa-name"
              placeholder="e.g. Fahad Al-Otaibi"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-12 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#167c70] focus:ring-3 focus:ring-[#167c70]/15 outline-none transition-all"
            />
          </div>
          <div>
            <label htmlFor="ksa-business" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Business Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              id="ksa-business"
              placeholder="e.g. Al-Riyadh Retail & Cafe"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              className="w-full h-12 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#167c70] focus:ring-3 focus:ring-[#167c70]/15 outline-none transition-all"
            />
          </div>
        </div>

        {/* 3. WhatsApp Number & Email (Optional) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="ksa-phone" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              WhatsApp Number <span className="text-rose-500">*</span>
            </label>
            <div className="flex h-12 w-full rounded-xl bg-zinc-50 border border-zinc-200 focus-within:bg-white focus-within:border-[#167c70] focus-within:ring-3 focus-within:ring-[#167c70]/15 transition-all overflow-hidden">
              <div className="relative flex items-center shrink-0 border-r border-zinc-200 bg-zinc-100/60 hover:bg-zinc-200/60 transition-colors px-3 cursor-pointer">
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
                placeholder={selectedCountry.placeholder}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-full w-full px-3.5 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ksa-email" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Email Address <span className="text-zinc-400 font-normal">(Optional)</span>
            </label>
            <input
              type="email"
              id="ksa-email"
              placeholder="name@business.sa"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-12 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#167c70] focus:ring-3 focus:ring-[#167c70]/15 outline-none transition-all"
            />
          </div>
        </div>

        {/* 4. Industry */}
        <div>
          <label htmlFor="ksa-industry" className="block text-xs font-semibold text-zinc-700 mb-1.5">
            Industry <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <select
              id="ksa-industry"
              required
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              className="w-full h-12 px-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-900 focus:bg-white focus:border-[#167c70] focus:ring-3 focus:ring-[#167c70]/15 outline-none transition-all appearance-none pr-10 cursor-pointer"
            >
              <option value="">Select your business type</option>
              <option value="retail">Retail Store & Supermarket</option>
              <option value="restaurant">Restaurant / Cafe</option>
              <option value="pharmacy">Pharmacy Store</option>
              <option value="bakery">Bakery & Sweets</option>
              <option value="clothing">Clothing & Abaya Store</option>
              <option value="salon">Salon & Spa</option>
              <option value="jewelry">Jewellery & Gold Shop</option>
              <option value="electric">Electric & Electronics</option>
              <option value="furniture">Furniture & Home Decor</option>
              <option value="other">Other Business</option>
            </select>
            <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={sending}
            className="w-full h-12 sm:h-13 rounded-xl bg-[#167c70] hover:bg-[#125f57] text-white text-base font-semibold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <span>{sending ? "Setting up your trial…" : "Create My Free Account"}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-zinc-500 font-medium">
          <span>🔒 14-day free trial</span>
          <span>•</span>
          <span>No credit card needed</span>
          <span>•</span>
          <span>WhatsApp setup help</span>
        </div>

        <p className="text-center text-[11px] text-zinc-400 pt-1">
          Support hours: 9:00 AM – 6:00 PM (Riyadh Time, AST) &bull;{" "}
          <Link href="/terms-and-conditions/" className="underline hover:text-[#167c70]">
            Terms
          </Link>{" "}
          &bull;{" "}
          <Link href="/privacy-policy/" className="underline hover:text-[#167c70]">
            Privacy Policy
          </Link>
        </p>
      </form>
    </div>
  );
}
