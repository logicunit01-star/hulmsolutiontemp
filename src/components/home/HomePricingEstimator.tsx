"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

type TierKey = "starter" | "growth" | "business" | "enterprise";
type CountryCode = "PK" | "SA" | "AE" | "QA" | "US";

interface TierConfig {
  name: string;
  pillPrice: string;
  priceLabel: string;
  cadence: string;
  capacity: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  external: boolean;
}

interface CountryPricingConfig {
  code: CountryCode;
  country: string;
  headingCountry: string;
  phraseCountry: string;
  currency: string;
  pageHref: string;
  pageLinkLabel: string;
  unitLabel: { singular: string; plural: string };
  trialNote: string;
  tiers: Record<TierKey, TierConfig>;
}

export interface HomePricingEstimatorProps {
  eyebrow: string;
  heading: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
  starterBullets: readonly string[];
  hideCountrySelector?: boolean;
  onSecondaryClick?: () => void;
}

const REGISTER_URL = "https://app.hulmsolutions.com/Register";
const KSA_WHATSAPP_ENTERPRISE_URL =
  "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20inquire%20about%20the%20Enterprise%20plan%20for%20Saudi%20Arabia";
const UAE_WHATSAPP_ENTERPRISE_URL =
  "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20book%20a%20live%20demo%20for%20Hulm%20POS%20in%20the%20UAE%20(/pos-software-uae/).";

const TIER_ORDER: TierKey[] = ["starter", "growth", "business", "enterprise"];

const TIER_SNAP: Record<TierKey, { users: number; branches: number }> = {
  starter: { users: 1, branches: 1 },
  growth: { users: 5, branches: 2 },
  business: { users: 10, branches: 5 },
  enterprise: { users: 12, branches: 6 },
};

function buildCountryConfigs(
  pkStarterBullets: readonly string[],
  pkFallbackHref: string,
  pkFallbackLabel: string
): Record<CountryCode, CountryPricingConfig> {
  // Filter out the capacity bullet ("1 user · 1 branch") from the checklist since it's shown in the capacity pill
  const pkStarterFeatures = pkStarterBullets.filter(
    (b) => !/^\d+\s+user/i.test(b.trim())
  );

  return {
    PK: {
      code: "PK",
      country: "Pakistan",
      headingCountry: "Pakistan",
      phraseCountry: "Pakistan",
      currency: "PKR",
      pageHref: pkFallbackHref || "/pricing/",
      pageLinkLabel: pkFallbackLabel || "See pricing",
      unitLabel: { singular: "branch", plural: "branches" },
      trialNote: "1-month free trial • Instant activation",
      tiers: {
        starter: {
          name: "Starter",
          pillPrice: "2,500",
          priceLabel: "PKR 2,500",
          cadence: "/month",
          capacity: "1 user · 1 branch",
          features: pkStarterFeatures,
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=starter`,
          external: true,
        },
        growth: {
          name: "Growth",
          pillPrice: "5,500",
          priceLabel: "PKR 5,500",
          cadence: "/month",
          capacity: "Up to 5 users · 2 branches",
          features: [
            "Everything in Starter, up to 2 branches",
            "Customer CRM and loyalty",
            "Vendor and purchase management",
            "Order management & advanced reporting",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=growth`,
          external: true,
        },
        business: {
          name: "Business",
          pillPrice: "11,000",
          priceLabel: "PKR 11,000",
          cadence: "/month",
          capacity: "Up to 10 users · 5 branches",
          features: [
            "Everything in Growth, up to 5 branches",
            "Accounting dashboards & automation",
            "API integrations & multi-branch view",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=business`,
          external: true,
        },
        enterprise: {
          name: "Enterprise",
          pillPrice: "Quote",
          priceLabel: "Custom",
          cadence: "",
          capacity: "Tailored users & branches",
          features: [
            "Custom deployment & module development",
            "Dedicated account manager & SLA options",
            "Rollout planning with the Hulm team",
          ],
          ctaLabel: "Book a demo",
          ctaHref: "/contact/?plan=enterprise",
          external: false,
        },
      },
    },
    SA: {
      code: "SA",
      country: "Saudi Arabia",
      headingCountry: "Saudi Arabia",
      phraseCountry: "Saudi Arabia",
      currency: "SAR",
      pageHref: "/pos-software-ksa/#pricing",
      pageLinkLabel: "KSA pricing details",
      unitLabel: { singular: "branch", plural: "branches" },
      trialNote: "1-month free trial • Excludes 15% VAT",
      tiers: {
        starter: {
          name: "Starter",
          pillPrice: "SAR 110",
          priceLabel: "SAR 110",
          cadence: "/month",
          capacity: "1 user · 1 branch",
          features: [
            "POS billing & cash management",
            "Offline billing with auto cloud-sync",
            "Basic inventory, customers & reports",
            "ZATCA integration available",
            "WhatsApp support",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=starter`,
          external: true,
        },
        growth: {
          name: "Growth",
          pillPrice: "SAR 179",
          priceLabel: "SAR 179",
          cadence: "/month",
          capacity: "Up to 5 users · 2 branches",
          features: [
            "Everything in Starter",
            "CRM and loyalty",
            "Vendor and purchase management",
            "Order management & advanced reports",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=growth`,
          external: true,
        },
        business: {
          name: "Business",
          pillPrice: "SAR 269",
          priceLabel: "SAR 269",
          cadence: "/month",
          capacity: "Up to 10 users · 5 branches",
          features: [
            "Everything in Growth",
            "Accounting dashboards & automation",
            "API integrations & multi-branch view",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=business`,
          external: true,
        },
        enterprise: {
          name: "Enterprise",
          pillPrice: "Quote",
          priceLabel: "Custom",
          cadence: "",
          capacity: "Tailored users & branches",
          features: [
            "Custom deployment scope & custom modules",
            "Dedicated account manager & SLA options",
            "Rollout planning",
          ],
          ctaLabel: "Book a demo",
          ctaHref: KSA_WHATSAPP_ENTERPRISE_URL,
          external: true,
        },
      },
    },
    AE: {
      code: "AE",
      country: "United Arab Emirates",
      headingCountry: "UAE",
      phraseCountry: "the UAE",
      currency: "AED",
      pageHref: "/pos-software-uae/#pricing",
      pageLinkLabel: "UAE pricing details",
      unitLabel: { singular: "branch", plural: "branches" },
      trialNote: "1-month free trial • Excludes 5% UAE VAT",
      tiers: {
        starter: {
          name: "Starter",
          pillPrice: "AED 119",
          priceLabel: "AED 119",
          cadence: "/month",
          capacity: "1 user · 1 branch",
          features: [
            "POS billing & cash management",
            "Offline billing with auto cloud-sync",
            "5% UAE VAT & Arabic/English receipts",
            "Basic inventory, customers & reports",
            "WhatsApp support",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=starter`,
          external: true,
        },
        growth: {
          name: "Growth",
          pillPrice: "AED 219",
          priceLabel: "AED 219",
          cadence: "/month",
          capacity: "Up to 5 users · 2 branches",
          features: [
            "Everything in Starter",
            "CRM and loyalty",
            "Vendor and purchase management",
            "Order management & advanced reports",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=growth`,
          external: true,
        },
        business: {
          name: "Business",
          pillPrice: "AED 349",
          priceLabel: "AED 349",
          cadence: "/month",
          capacity: "Up to 10 users · 5 branches",
          features: [
            "Everything in Growth",
            "Accounting dashboards & automation",
            "API integrations & multi-branch Emirates view",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=business`,
          external: true,
        },
        enterprise: {
          name: "Enterprise",
          pillPrice: "Quote",
          priceLabel: "Custom",
          cadence: "",
          capacity: "6+ branches · Tailored",
          features: [
            "Custom rollout for 6+ branches in the UAE",
            "Custom modules & API integrations",
            "Dedicated WhatsApp onboarding & support",
          ],
          ctaLabel: "Chat on WhatsApp",
          ctaHref: UAE_WHATSAPP_ENTERPRISE_URL,
          external: true,
        },
      },
    },
    QA: {
      code: "QA",
      country: "Qatar",
      headingCountry: "Qatar",
      phraseCountry: "Qatar",
      currency: "QAR",
      pageHref: "/pos-software-qatar/#pricing",
      pageLinkLabel: "Qatar pricing details",
      unitLabel: { singular: "branch", plural: "branches" },
      trialNote: "Free trial available • Cancel anytime",
      tiers: {
        starter: {
          name: "Starter",
          pillPrice: "QAR 99",
          priceLabel: "QAR 99",
          cadence: "/month",
          capacity: "1 user · 1 branch",
          features: [
            "POS billing & cash management",
            "Basic inventory management",
            "Customer records & sales reports",
            "Arabic/English receipts & GTA e-invoice ready",
            "24/7 WhatsApp support",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=starter`,
          external: true,
        },
        growth: {
          name: "Growth",
          pillPrice: "QAR 199",
          priceLabel: "QAR 199",
          cadence: "/month",
          capacity: "Up to 5 users · 2 branches",
          features: [
            "Everything in Starter",
            "Customer CRM and loyalty",
            "Vendor and purchase management",
            "Order management & advanced reporting",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=growth`,
          external: true,
        },
        business: {
          name: "Business",
          pillPrice: "QAR 349",
          priceLabel: "QAR 349",
          cadence: "/month",
          capacity: "Up to 10 users · 5 branches",
          features: [
            "Everything in Growth",
            "Accounting dashboards & automation",
            "API integrations & multi-branch view",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=business`,
          external: true,
        },
        enterprise: {
          name: "Enterprise",
          pillPrice: "Quote",
          priceLabel: "Custom",
          cadence: "",
          capacity: "Tailored users & branches",
          features: [
            "Custom deployment scope & module development",
            "Dedicated account manager & SLA options",
            "Rollout planning with the Hulm team",
          ],
          ctaLabel: "Book a demo",
          ctaHref: "/contact/?plan=enterprise",
          external: false,
        },
      },
    },
    US: {
      code: "US",
      country: "United States",
      headingCountry: "the USA",
      phraseCountry: "the United States",
      currency: "USD",
      pageHref: "/pos-software-usa/#pricing",
      pageLinkLabel: "US pricing details",
      unitLabel: { singular: "location", plural: "locations" },
      trialNote: "Month-to-month plans • Excludes sales tax",
      tiers: {
        starter: {
          name: "Starter",
          pillPrice: "$25",
          priceLabel: "$25",
          cadence: "/month",
          capacity: "1 user · 1 location",
          features: [
            "POS billing & cash management",
            "Offline mode (syncs data when online)",
            "Basic inventory & customer records",
            "Phone and WhatsApp support",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=starter`,
          external: true,
        },
        growth: {
          name: "Growth",
          pillPrice: "$50",
          priceLabel: "$50",
          cadence: "/month",
          capacity: "Up to 5 users · 2 locations",
          features: [
            "Everything in Starter",
            "CRM and loyalty",
            "Vendor and purchase management",
            "Advanced reporting",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=growth`,
          external: true,
        },
        business: {
          name: "Business",
          pillPrice: "$100",
          priceLabel: "$100",
          cadence: "/month",
          capacity: "Up to 10 users · 5 locations",
          features: [
            "Everything in Growth",
            "Accounting dashboards",
            "Automation and API",
            "Multi-location view",
          ],
          ctaLabel: "Start free trial",
          ctaHref: `${REGISTER_URL}?plan=business`,
          external: true,
        },
        enterprise: {
          name: "Enterprise",
          pillPrice: "Quote",
          priceLabel: "Custom",
          cadence: "",
          capacity: "Tailored rollout",
          features: [
            "Custom deployment scope",
            "Dedicated account manager",
            "SLA options & rollout planning",
          ],
          ctaLabel: "Book a demo",
          ctaHref: "/book-a-demo/?plan=enterprise",
          external: false,
        },
      },
    },
  };
}

const COUNTRY_LIST: { code: CountryCode; label: string; currency: string }[] = [
  { code: "PK", label: "Pakistan", currency: "PKR" },
  { code: "SA", label: "Saudi Arabia", currency: "SAR" },
  { code: "AE", label: "United Arab Emirates", currency: "AED" },
  { code: "QA", label: "Qatar", currency: "QAR" },
  { code: "US", label: "United States", currency: "USD" },
];

export function HomePricingEstimator({
  eyebrow,
  heading,
  description,
  ctaHref,
  ctaLabel,
  starterBullets,
  hideCountrySelector = false,
  onSecondaryClick,
}: HomePricingEstimatorProps) {
  const usersInputId = useId();
  const branchesInputId = useId();
  const countryListboxId = useId();

  const [countryCode, setCountryCode] = useState<CountryCode>("PK");
  const [countryMenuOpen, setCountryMenuOpen] = useState<boolean>(false);
  const [users, setUsers] = useState<number>(1);
  const [branches, setBranches] = useState<number>(1);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!countryMenuOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setCountryMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCountryMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [countryMenuOpen]);

  const configs = buildCountryConfigs(starterBullets, ctaHref, ctaLabel);
  const activeCountry = configs[countryCode];

  const activeTierKey: TierKey =
    users <= 1 && branches <= 1
      ? "starter"
      : users <= 5 && branches <= 2
        ? "growth"
        : users <= 10 && branches <= 5
          ? "business"
          : "enterprise";

  const activeTier = activeCountry.tiers[activeTierKey];

  const usersPct = ((users - 1) / (15 - 1)) * 100;
  const branchesPct = ((branches - 1) / (8 - 1)) * 100;

  const displayHeading =
    countryCode === "PK"
      ? heading
      : `POS software price in ${activeCountry.headingCountry}`;

  const displayDescription =
    countryCode === "PK"
      ? description
      : `Hulm POS software price in ${activeCountry.phraseCountry} starts at ${activeCountry.tiers.starter.priceLabel} per month. Compare what is included and choose the plan that fits your locations and team.`;

  const unitSingular = activeCountry.unitLabel.singular;
  const unitPlural = activeCountry.unitLabel.plural;

  return (
    <div className="hulm-pricing-calculator-widget relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#dce7e3] bg-white p-4 sm:p-7 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-8 lg:p-9 shadow-[0_24px_70px_-25px_rgba(21,40,37,0.12)]">
      {/* Subtle decorative top accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#167c70] to-transparent"
      />

      {/* Left Column: Existing Copy, Country Selector, Sliders & Tier Selector */}
      <div className="flex flex-col justify-between gap-3 sm:gap-4">
        <div>
          {/* Top row: Eyebrow + Country selector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#167c70]/20 bg-[#167c70]/8 px-3 py-1 text-xs font-semibold text-[#167c70]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>

            {!hideCountrySelector ? (
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-semibold text-zinc-500 hidden sm:inline">
                  Country:
                </span>
                <div className="relative" ref={countryDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setCountryMenuOpen((prev) => !prev)}
                    aria-label="Select country for pricing"
                    aria-haspopup="listbox"
                    aria-expanded={countryMenuOpen}
                    aria-controls={countryListboxId}
                    className="flex h-8 w-auto min-w-[168px] items-center justify-between gap-2 rounded-full border border-[#dce7e3] bg-[#FAF9F5] px-3 py-1 text-xs font-semibold text-[#0F2A26] shadow-2xs transition-colors hover:border-[#167c70]/40 focus:outline-none focus:ring-2 focus:ring-[#167c70] focus:ring-offset-1 cursor-pointer whitespace-nowrap"
                  >
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Globe className="h-3.5 w-3.5 text-[#167c70] shrink-0" aria-hidden="true" />
                      <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-[#167c70]/10 text-[10px] font-bold text-[#167c70]">
                        {activeCountry.code}
                      </span>
                      <span>{activeCountry.country}</span>
                      <span className="text-zinc-400">({activeCountry.currency})</span>
                    </span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
                        countryMenuOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {countryMenuOpen ? (
                    <ul
                      id={countryListboxId}
                      role="listbox"
                      aria-label="Select country"
                      className="absolute left-0 sm:left-auto sm:right-0 mt-1.5 w-60 rounded-xl border border-[#dce7e3] bg-white p-1 shadow-lg z-40"
                    >
                      {COUNTRY_LIST.map((item) => {
                        const isSelected = item.code === countryCode;
                        return (
                          <li
                            key={item.code}
                            role="option"
                            aria-selected={isSelected}
                            tabIndex={0}
                            onClick={() => {
                              setCountryCode(item.code);
                              setCountryMenuOpen(false);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setCountryCode(item.code);
                                setCountryMenuOpen(false);
                              }
                            }}
                            className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs font-medium cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-[#F0FDF9] text-[#0F2A26] font-semibold"
                                : "text-zinc-700 hover:bg-[#FAF9F5]"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                              <span className="inline-flex h-4 w-5 items-center justify-center rounded bg-[#167c70]/10 text-[10px] font-bold text-[#167c70]">
                                {item.code}
                              </span>
                              <span>{item.label}</span>
                              <span className="text-zinc-400">({item.currency})</span>
                            </span>
                            {isSelected ? (
                              <Check className="h-3.5 w-3.5 text-[#167c70] shrink-0" aria-hidden="true" />
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>

          <h2
            data-eyebrow={eyebrow}
            className="mt-2.5 text-xl font-bold tracking-tight text-[#0F2A26] text-balance sm:text-2xl lg:text-[28px] lg:leading-[1.2]"
          >
            {displayHeading}
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-600 max-w-xl">
            {displayDescription}
          </p>

          {/* 3 Value Pillars (compact row preserving existing homepage content) */}
          <div className="mt-2.5 sm:mt-3 grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-3 border-t border-zinc-100 pt-2 sm:pt-2.5">
            <div className="flex items-center sm:items-start gap-2">
              <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md bg-[#167c70]/10 text-[#167c70]">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F2A26] leading-tight">Quick Setup</p>
                <p className="text-[11px] leading-snug text-zinc-500">
                  Be up and running same day with onboarding.
                </p>
              </div>
            </div>
            <div className="flex items-center sm:items-start gap-2">
              <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md bg-[#167c70]/10 text-[#167c70]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F2A26] leading-tight">No Hidden Costs</p>
                <p className="text-[11px] leading-snug text-zinc-500">
                  Transparent monthly billing with no setup penalties.
                </p>
              </div>
            </div>
            <div className="flex items-center sm:items-start gap-2">
              <div className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md bg-[#167c70]/10 text-[#167c70]">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F2A26] leading-tight">Scales With You</p>
                <p className="text-[11px] leading-snug text-zinc-500">
                  Add counters, registers, and branches as you grow.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-2 sm:space-y-2.5">
          {/* Staff who need a login */}
          <div className="rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] px-3.5 py-2.5 sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
              <label
                htmlFor={usersInputId}
                className="text-xs sm:text-sm font-bold text-[#0F2A26] cursor-pointer"
              >
                Staff who need a login
              </label>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#0F2A26] text-[#7AE582]">
                {users}&nbsp;{users === 1 ? "user" : "users"}
              </span>
            </div>
            <input
              id={usersInputId}
              type="range"
              min={1}
              max={15}
              value={users}
              onChange={(e) => setUsers(Number(e.target.value))}
              className="hulm-range-slider"
              style={{ "--range-pct": `${usersPct}%` } as React.CSSProperties}
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1.5">
              <span>1</span>
              <span>5</span>
              <span>10</span>
              <span>15+</span>
            </div>
          </div>

          {/* Branches */}
          <div className="rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] px-3.5 py-2.5 sm:px-4 sm:py-3">
            <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
              <label
                htmlFor={branchesInputId}
                className="text-xs sm:text-sm font-bold text-[#0F2A26] cursor-pointer"
              >
                {countryCode === "US" ? "Locations" : "Branches"}
              </label>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#0F2A26] text-[#7AE582]">
                {branches}&nbsp;{branches === 1 ? unitSingular : unitPlural}
              </span>
            </div>
            <input
              id={branchesInputId}
              type="range"
              min={1}
              max={8}
              value={branches}
              onChange={(e) => setBranches(Number(e.target.value))}
              className="hulm-range-slider"
              style={{ "--range-pct": `${branchesPct}%` } as React.CSSProperties}
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-400 mt-1.5">
              <span>1</span>
              <span>2</span>
              <span>5</span>
              <span>8+</span>
            </div>
          </div>
        </div>

        {/* 4-Tier Pill Strip */}
        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Plan tiers">
          {TIER_ORDER.map((key) => {
            const tier = activeCountry.tiers[key];
            const isActive = activeTierKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setUsers(TIER_SNAP[key].users);
                  setBranches(TIER_SNAP[key].branches);
                }}
                aria-pressed={isActive}
                className={`hpc-tier-pill ${isActive ? "is-active" : ""} rounded-xl border p-2 text-center transition-all cursor-pointer`}
              >
                <span className="block text-[11px] font-bold leading-tight">{tier.name}</span>
                <span className="block text-[10px] font-mono opacity-80 mt-0.5 truncate">
                  {tier.pillPrice}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Dark Recommended Plan Card (like image) */}
      <div className="mt-4 lg:mt-0 rounded-2xl bg-[#0F2A26] text-white p-4 sm:p-6 flex flex-col justify-between border border-[#167c70]/40 shadow-lg">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7AE582]">
              Recommended Hulm Plan
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white/10 text-white/90 whitespace-nowrap shrink-0">
              {activeTier.capacity}
            </span>
          </div>

          <h3
            className="text-[21px] sm:text-[28px] font-extrabold text-white tracking-tight leading-tight"
            aria-live="polite"
          >
            {activeTier.name}:{" "}
            {activeTier.priceLabel === "Custom"
              ? "Custom pricing"
              : `${activeTier.priceLabel}${activeTier.cadence}`}
          </h3>

          <p className="text-xs sm:text-sm text-white/75 mt-1 mb-0">
            Sized for {users} staff {users === 1 ? "login" : "logins"} across {branches}{" "}
            {branches === 1 ? unitSingular : unitPlural}.
          </p>
          <p className="text-[11px] text-white/60 mt-1 mb-3 sm:mb-4">
            Billed monthly &bull; Cancel or change plans anytime
          </p>

          <div className="border-t border-white/15 pt-3 sm:pt-3.5 mb-4 sm:mb-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/60 mb-2">
              Included in this tier
            </p>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-white/90">
              {activeTier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check
                    className="h-4 w-4 shrink-0 text-[#7AE582] stroke-[2.5] mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          {activeTier.external ? (
            <a
              href={activeTier.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center rounded-full bg-[#7AE582] hover:bg-[#8ef095] text-[#0F2A26] font-bold text-sm px-6 py-3 transition-all shadow-sm"
            >
              <span>{activeTier.ctaLabel}</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={activeTier.ctaHref}
              className="w-full inline-flex items-center justify-center rounded-full bg-[#7AE582] hover:bg-[#8ef095] text-[#0F2A26] font-bold text-sm px-6 py-3 transition-all shadow-sm"
            >
              <span>{activeTier.ctaLabel}</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          )}

          <p className="text-[11px] text-white/70 mt-3 mb-0 leading-relaxed text-center">
            {activeCountry.trialNote}.{" "}
            {onSecondaryClick ? (
              <button
                type="button"
                onClick={onSecondaryClick}
                className="underline font-semibold text-[#7AE582] hover:text-white ml-1 cursor-pointer"
              >
                {activeCountry.pageLinkLabel}
              </button>
            ) : (
              <Link
                href={activeCountry.pageHref}
                className="underline font-semibold text-[#7AE582] hover:text-white ml-1"
              >
                {activeCountry.pageLinkLabel}
              </Link>
            )}
            {countryCode !== "PK" ? (
              <>
                {" · "}
                <Link
                  href="/pricing/"
                  className="underline font-semibold text-white/80 hover:text-white"
                >
                  All plans
                </Link>
              </>
            ) : null}
          </p>
        </div>
      </div>
    </div>
  );
}
