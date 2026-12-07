"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/contact-info";
import { submitLead } from "@/lib/submit-lead";
import { COUNTRY_CODES, DEFAULT_COUNTRY, formatPhoneWithCountryCode } from "@/lib/country-codes";
import { track } from "@/lib/track";

const inputClass =
  "w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-[#0F2A26] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#167c70] focus:border-transparent transition-all shadow-2xs";

const businessTypes = [
  "Retail store",
  "Pharmacy / medical store",
  "Restaurant / cafe",
  "Clothing store",
  "Bakery",
  "Electronics / mobile shop",
  "Wholesale / distribution",
  "Other",
];

export interface CityDemoFormProps {
  city: string;
  citySlug: string;
  teamLabel?: string;
}

export function CityDemoForm({
  city,
  citySlug,
  teamLabel = `${city} team`,
}: CityDemoFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "failed">("idle");
  const [hasStarted, setHasStarted] = useState(false);
  const [showOtherCountries, setShowOtherCountries] = useState(false);
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY.iso);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const selectedCountry = COUNTRY_CODES.find((c) => c.iso === countryIso) || DEFAULT_COUNTRY;
  const formTrackName = `${citySlug}_demo_form`;

  const handleFocus = () => {
    if (!hasStarted) {
      setHasStarted(true);
      track("demo_form_start", { form: formTrackName, page_path: window.location.pathname });
    }
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg("");

    const form = new FormData(event.currentTarget);
    const name = String(form.get("fullName") || "").trim();
    const rawPhone = String(form.get("phone") || "").trim();
    const businessType = String(form.get("businessType") || "").trim();

    if (!name || name.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    const cleanPhone = rawPhone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      setErrorMsg("Please enter a valid WhatsApp number.");
      return;
    }
    if (!businessType) {
      setErrorMsg("Please select your business type.");
      return;
    }

    const fullPhone = formatPhoneWithCountryCode(rawPhone, selectedCountry.dial_code);

    setStatus("sending");
    track("demo_form_submit", {
      form: formTrackName,
      business_type: businessType,
      page_path: window.location.pathname,
    });

    const ok = await submitLead({
      name,
      phone: fullPhone,
      industry: businessType,
      message: `City: ${city}\nBusiness type: ${businessType}`,
      source: "demo",
    });

    if (ok) {
      setStatus("success");
      return;
    }

    const fallback = whatsappUrl(
      `Hi Hulm, I want to try POS software in ${city} free for 90 days.\nName: ${name}\nPhone: ${fullPhone}\nBusiness type: ${businessType}`
    );
    setFallbackUrl(fallback);
    setStatus("failed");
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-[#167c70]/25 bg-[#F4F9F8] p-8 text-center shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#167c70]/10 text-[#167c70]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-[#0F2A26]">Demo Request Received</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
          Thank you for reaching out. Our {teamLabel} will reply on WhatsApp shortly.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            variant="outline"
            className="rounded-xl border-[#167c70] text-[#167c70] hover:bg-[#167c70]/10"
          >
            <a
              href={whatsappUrl(`Hi Hulm, I just submitted the ${city} demo request. Please connect with me.`)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={16} className="mr-2" /> Connect on WhatsApp Now
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
          Try POS software in {city} free for 90 days
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          No card. We reply on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor={`${citySlug}-name`} className="block text-xs font-semibold text-[#0F2A26] mb-1.5">
            Full name
          </label>
          <input
            id={`${citySlug}-name`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            onFocus={handleFocus}
            className={inputClass}
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor={`${citySlug}-phone`} className="block text-xs font-semibold text-[#0F2A26]">
              WhatsApp number
            </label>
            <button
              type="button"
              onClick={() => setShowOtherCountries(!showOtherCountries)}
              className="text-[11px] text-[#167c70] hover:underline focus:outline-none cursor-pointer"
            >
              {showOtherCountries ? "Default (+92 PK)" : "Other country?"}
            </button>
          </div>

          <div className="flex gap-2">
            {showOtherCountries && (
              <div className="relative w-32 shrink-0">
                <select
                  value={countryIso}
                  onChange={(e) => setCountryIso(e.target.value)}
                  aria-label="Country Dial Code"
                  className={`${inputClass} pr-7 appearance-none cursor-pointer`}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.iso} value={c.iso}>
                      {c.iso} ({c.dial_code})
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-3.5 h-4 w-4 text-zinc-400" />
              </div>
            )}
            <input
              id={`${citySlug}-phone`}
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+92 3XX XXXXXXX"
              onFocus={handleFocus}
              className={`${inputClass} flex-1`}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${citySlug}-type`} className="block text-xs font-semibold text-[#0F2A26] mb-1.5">
            Business type
          </label>
          <div className="relative">
            <select
              id={`${citySlug}-type`}
              name="businessType"
              required
              defaultValue={businessTypes[0]}
              onFocus={handleFocus}
              className={`${inputClass} appearance-none pr-8 cursor-pointer`}
            >
              {businessTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-3.5 h-4 w-4 text-zinc-400" />
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-lg p-2.5">
            {errorMsg}
          </p>
        )}

        {status === "failed" && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <p className="font-semibold">Unable to submit right now.</p>
            <p className="mt-1">
              Please connect directly via WhatsApp:{" "}
              <a
                href={fallbackUrl || whatsappUrl(`Hi Hulm, I want to book a POS demo for my ${city} business.`)}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#167c70] hover:text-[#0F2A26] transition-colors"
              >
                Click here to chat on WhatsApp
              </a>
            </p>
          </div>
        )}

        <Button
          type="submit"
          disabled={status === "sending"}
          className="w-full h-12 rounded-xl bg-[#F2B544] hover:bg-[#e5a632] text-[#0F2A26] font-bold text-sm shadow-xs transition-colors"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : (
            "Request free demo"
          )}
        </Button>
      </form>
    </div>
  );
}
