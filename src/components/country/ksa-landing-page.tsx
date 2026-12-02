import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { KsaForm } from "@/components/country/ksa-form";
import { KsaStickyBar } from "@/components/country/ksa-sticky-bar";
import { KsaFeaturesCarousel } from "@/components/country/ksa-features-carousel";
import {
  HomeIndustriesCarousel,
  type IndustryItem,
} from "@/components/home/HomeIndustriesCarousel";

const verifiedGoogleReview = {
  ratingSummary: "5.0 on Google (9 reviews)",
  ratingValue: "5.0",
  reviewCount: "9",
  quote:
    "After a successful free trial, I now run my entire business on HulmPOS because it is simple, affordable, and incredibly easy to use.",
  author: "Muhammad Rizwan",
  business: "Retail & Wholesale",
};

const WHATSAPP_DEMO_URL =
  "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20book%20a%20live%20demo%20for%20Saudi%20Arabia%20(pos-software-ksa)";
const WHATSAPP_CHECKLIST_URL =
  "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20please%20send%20me%20the%20ZATCA%20Setup%20Checklist%20for%20Saudi%20Arabia";
const WHATSAPP_ENTERPRISE_URL =
  "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20inquire%20about%20the%20Enterprise%20plan%20for%20Saudi%20Arabia";
const REGISTER_URL = "https://app.hulmsolutions.com/Register";

const heroBadges = [
  "SAR billing",
  "15% VAT",
  "Arabic and English receipts",
  "Works with mada terminals",
  "No card needed",
];

const zatcaPoints = [
  {
    label: "Invoice types:",
    text: "standard (B2B) and simplified (B2C) tax invoices with QR code and required fields.",
  },
  {
    label: "Fatoora connection support:",
    text: "we guide onboarding, credentials and validation before activation.",
  },
  {
    label: "VAT set once:",
    text: "15% applied per product and shown on every invoice.",
  },
  {
    label: "Scope confirmed up front:",
    text: "readiness depends on your ZATCA registration, so we confirm it before rollout.",
  },
];

const features = [
  {
    title: "Fast checkout",
    description:
      "Scan barcodes, apply discounts, split payments, hold orders and print in seconds, even at Ramadan and Eid peaks.",
  },
  {
    title: "Live inventory",
    description:
      "Stock by branch, low-stock alerts, batch and expiry tracking, and spreadsheet import and export.",
  },
  {
    title: "ZATCA-ready invoicing",
    description: "QR code, VAT lines and Arabic and English receipt layouts.",
  },
  {
    title: "Multi-branch control",
    description:
      "Riyadh, Jeddah, Dammam or any city from one login, with staff roles deciding who sees what.",
  },
  {
    title: "Reports and loyalty",
    description:
      "Sales, margins, best sellers, cashier performance, expenses, plus customer history and reward points.",
  },
  {
    title: "Cloud access 24/7",
    description: "Check your shop from phone, tablet or laptop.",
  },
  {
    title: "Offline billing with auto cloud-sync",
    description:
      "Keep billing if the internet drops, with invoices and stock queued safely and synced to the cloud once reconnected.",
  },
  {
    title: "Customer and sales history",
    description:
      "View customer profiles, past invoices, credit balances, returns and full order history from one screen.",
  },
  {
    title: "Purchase and vendor management",
    description:
      "Create purchase orders, receive stock by supplier, track vendor dues and control restock costs.",
  },
];

const industries: IndustryItem[] = [
  {
    title: "Retail and supermarkets",
    description: "Barcodes, customer ledger, purchase orders",
    href: "/industries/retail-store/",
    image: "/images/industries/retail.webp",
    alt: "Retail and supermarket POS software in Saudi Arabia",
  },
  {
    title: "Restaurants and cafes",
    description: "Tables, kitchen tickets, split bills",
    href: "/industries/restaurant-pos/",
    image: "/images/industries/restaurant.webp",
    alt: "Restaurant and cafe POS software in Saudi Arabia",
  },
  {
    title: "Pharmacies",
    description: "Batch, expiry, packs and units",
    href: "/industries/pharmacy-store/",
    image: "/images/industries/pharmacy.webp",
    alt: "Pharmacy POS software in Saudi Arabia",
  },
  {
    title: "Jewellery and gold shops",
    description: "Gold rates, karat weights, making charges",
    href: "/industries/jewellery-shop/",
    image: "/images/industries/jewelry.webp",
    alt: "Jewellery and gold shop POS software in Saudi Arabia",
  },
  {
    title: "Clothing and abaya stores",
    description: "Size and colour variants, barcode labels",
    href: "/industries/clothing-store/",
    image: "/images/industries/clothing.webp",
    alt: "Clothing and abaya store POS software in Saudi Arabia",
  },
  {
    title: "Salons and spas",
    description: "Appointments and staff commission",
    href: "/industries/salon-pos/",
    image: "/images/industries/salon.webp",
    alt: "Salon and spa POS software in Saudi Arabia",
  },
];

const comparisonColumns = [
  {
    title: "HULM CLOUD POS",
    highlighted: true,
    items: [
      "Monthly plan from SAR 110",
      "Phone, tablet or PC",
      "Updates include ZATCA changes",
      "Multi-branch view built in",
      "Supported ZATCA workflow",
      "Offline billing with auto cloud-sync (keep a hotspot for live sync)",
    ],
  },
  {
    title: "ON-PREMISE POS",
    highlighted: false,
    items: [
      "High licence and server cost",
      "Usually one location",
      "Updates often paid or manual",
      "Extra setup for branches",
      "ZATCA depends on vendor",
      "Can work without internet",
    ],
  },
  {
    title: "MANUAL OR EXCEL",
    highlighted: false,
    items: [
      "Low cost, costly in errors",
      "One device",
      "No updates",
      "Hard across branches",
      "Not a ZATCA e-invoice",
      "No internet needed",
    ],
  },
];

const pricingPlans = [
  {
    name: "STARTER",
    badge: null,
    price: "110",
    cadence: "/month",
    capacity: "1 user · 1 branch",
    features: [
      "POS billing and cash management",
      "Offline billing with auto cloud-sync",
      "Basic inventory",
      "Customer records and reports",
      "ZATCA integration available",
      "WhatsApp support",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=starter",
  },
  {
    name: "GROWTH",
    badge: "MOST POPULAR",
    price: "179",
    cadence: "/month",
    capacity: "5 users · 2 branches",
    features: [
      "Everything in Starter",
      "CRM and loyalty",
      "Vendor and purchase management",
      "Order management and advanced reports",
      "Priority WhatsApp support",
    ],
    highlighted: true,
    ctaLabel: "Start free trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=growth",
  },
  {
    name: "BUSINESS",
    badge: null,
    price: "269",
    cadence: "/month",
    capacity: "10 users · 5 branches",
    features: [
      "Everything in Growth",
      "Accounting dashboards",
      "Automation workflows",
      "API integrations",
      "Multi-branch operational view",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=business",
  },
  {
    name: "ENTERPRISE",
    badge: null,
    price: "Custom",
    cadence: "",
    capacity: "Tailored users and branches",
    features: [
      "Custom deployment scope",
      "Custom modules",
      "Dedicated account manager",
      "SLA options",
      "Rollout planning",
    ],
    highlighted: false,
    ctaLabel: "Book a demo",
    ctaHref: WHATSAPP_ENTERPRISE_URL,
  },
];

const steps = [
  {
    number: "1",
    title: "Start your free trial",
    description: "Create an account in two minutes. No card. Works in any browser.",
  },
  {
    number: "2",
    title: "Set up with our team",
    description:
      "Add products, 15% VAT and branches. We guide your ZATCA e-invoice setup on WhatsApp.",
  },
  {
    number: "3",
    title: "Sell and grow",
    description: "Scan, print compliant receipts and watch live branch reports.",
  },
];

const ksaFaqs = [
  {
    question: "What is the best POS software in Saudi Arabia?",
    answer:
      "One that supports ZATCA Phase 2 e-invoicing, SAR billing with 15% VAT, Arabic and English receipts, live inventory and multi-branch reports. Hulm POS combines these in one cloud system with a 14-day free trial.",
  },
  {
    question: "Does Hulm POS support ZATCA Phase 2 e-invoicing?",
    answer:
      "Yes. Hulm supports the Phase 2 workflow, including QR codes, required invoice fields and Fatoora connection support. Readiness depends on your ZATCA registration and credentials, so we confirm setup before go-live.",
  },
  {
    question: "How much does POS software cost in Saudi Arabia?",
    answer:
      "Cloud POS usually runs on a monthly subscription. Hulm starts at SAR 110 per month, excluding 15% VAT, with a 14-day free trial. Printers and scanners are extra and optional.",
  },
  {
    question: "Can I use Hulm in Arabic?",
    answer:
      "Hulm supports bilingual Arabic and English invoice layouts, so receipts show clear itemised lines to your customers.",
  },
  {
    question: "How is VAT handled?",
    answer:
      "You set VAT per product during setup. Hulm applies the rate and shows it on every invoice. The standard rate in Saudi Arabia is 15%. Confirm product-specific rules with your tax adviser.",
  },
  {
    question: "Can I manage Riyadh, Jeddah and Dammam branches from one account?",
    answer:
      "Yes. One dashboard shows stock, sales and staff activity for every branch, and user roles control access.",
  },
  {
    question: "Does Hulm work with mada and card payments?",
    answer:
      "Hulm works alongside the card terminal from your bank or payment provider, which handles mada and card payments.",
  },
  {
    question: "What hardware do I need?",
    answer:
      "A PC, laptop or tablet with a modern browser. Add a receipt printer, barcode scanner or cash drawer as your counter needs.",
  },
  {
    question: "What if my internet goes down?",
    answer:
      "Hulm includes Offline billing with auto cloud-sync, so your counter can keep creating bills if the internet drops and sync them once reconnected. Keep a mobile hotspot as backup for live ZATCA reporting.",
  },
  {
    question: "Is Hulm a good POS for a small business in KSA?",
    answer:
      "Yes. Start on one device, pay monthly and add branches later. No special hardware beyond a browser device and a receipt printer.",
  },
];

function SectionHeader({
  eyebrow,
  arabicLabel,
  heading,
  subtitle,
}: {
  eyebrow: string;
  arabicLabel: string;
  heading: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#154233]">
          {eyebrow}
        </span>
        <span lang="ar" dir="rtl" className="text-xs font-semibold text-[#8C6B1D]">
          {arabicLabel}
        </span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
        {heading}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{subtitle}</p>
      ) : null}
    </div>
  );
}

export function KsaLandingPage() {
  const faqItems = ksaFaqs.map((item) => ({ q: item.question, a: item.answer }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://hulmsolutions.com/pos-software-ksa/#webpage",
        url: "https://hulmsolutions.com/pos-software-ksa/",
        name: "POS Software in Saudi Arabia | ZATCA-Ready Cloud POS | Hulm",
        description:
          "Cloud point of sale software for Saudi businesses with SAR billing, ZATCA Phase 2 e-invoicing support, live inventory and multi-branch reporting.",
        inLanguage: "en-SA",
        isPartOf: { "@id": "https://hulmsolutions.com/#website" },
        about: { "@id": "https://hulmsolutions.com/#organization" },
        breadcrumb: {
          "@id": "https://hulmsolutions.com/pos-software-ksa/#breadcrumb",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://hulmsolutions.com/pos-software-ksa/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://hulmsolutions.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Saudi Arabia",
            item: "https://hulmsolutions.com/pos-software-ksa/",
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://hulmsolutions.com/pos-software-ksa/#softwareapplication",
        name: "Hulm POS",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Point of sale software",
        operatingSystem: "Web browser",
        url: "https://hulmsolutions.com/pos-software-ksa/",
        description:
          "Cloud point of sale software for Saudi businesses with SAR billing, ZATCA Phase 2 e-invoicing support, live inventory and multi-branch reporting.",
        areaServed: {
          "@type": "Country",
          name: "Saudi Arabia",
        },
        offers: [
          {
            "@type": "Offer",
            name: "Starter Plan",
            price: "110",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth Plan",
            price: "179",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Business Plan",
            price: "269",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: verifiedGoogleReview.ratingValue,
          reviewCount: verifiedGoogleReview.reviewCount,
        },
        provider: {
          "@type": "Organization",
          name: "Hulm Solutions",
          url: "https://hulmsolutions.com/",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://hulmsolutions.com/pos-software-ksa/#faq",
        mainEntity: ksaFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden bg-white text-zinc-900">
      <JsonLd data={schema} />

      {/* 1. ZATCA WAVE 25 ANNOUNCEMENT STRIP */}
      <div className="bg-[#C8A138] text-[#0F2A26] py-2 px-4 text-center text-xs sm:text-[13px] font-medium">
        <span>ZATCA Wave 25: Phase 2 e-invoicing deadline is 1 February 2027. </span>
        <a
          href="#zatca-wave-25"
          className="underline underline-offset-2 font-semibold hover:text-[#154233] transition-colors"
        >
          See if you are next
        </a>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#154233] text-white border-b-2 border-[#C8A138] py-12 sm:py-16 lg:py-20">
        {/* Subtle geometric lattice overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0), linear-gradient(45deg, rgba(255,255,255,0.22) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.22) 75%, rgba(255,255,255,0.22))",
            backgroundSize: "36px 36px",
          }}
        />

        <Container className="relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-5">
              <p
                lang="ar"
                dir="rtl"
                className="text-right sm:text-left text-sm sm:text-base font-medium text-[#A8D5BA]"
              >
                نظام نقاط البيع السحابي في المملكة العربية السعودية
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight text-white">
                POS Software in Saudi Arabia: ZATCA-Ready Cloud Point of Sale
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-xl font-normal">
                Hulm is a cloud POS system for Saudi shops, restaurants, pharmacies and salons. Bill in riyals, issue e-invoices that follow ZATCA rules, rely on Offline billing with auto cloud-sync, track stock live and run every branch from one screen. Plans start at SAR 110 per month.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#C8A138] hover:bg-[#b8922f] text-[#0F2A26] font-bold rounded-lg h-11 px-6 text-sm shadow-sm transition-colors"
                >
                  <Link href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                    Start 14-day free trial
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="bg-white hover:bg-[#FAF9F5] text-[#0F2A26] border-white font-semibold rounded-lg h-11 px-6 text-sm shadow-sm transition-colors"
                >
                  <Link href={WHATSAPP_DEMO_URL} target="_blank" rel="noopener noreferrer">
                    Live demo on WhatsApp
                  </Link>
                </Button>
              </div>

              {/* 5 Proof Badges */}
              <ul className="flex flex-wrap items-center gap-2 pt-2">
                {heroBadges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/25 bg-white/8 px-3.5 py-1 text-xs font-medium text-white/90"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Free Trial Signup Form */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                id="trial-form"
                className="w-full max-w-md rounded-2xl bg-white text-[#0F2A26] p-6 sm:p-7 shadow-2xl border border-[#C8A138]/40"
              >
                <KsaForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. QUICK ANSWER SECTION */}
      <Section className="py-12 sm:py-16 bg-[#F5F2EB]">
        <Container className="max-w-6xl">
          <div className="rounded-2xl border border-[#C6D8CF] bg-[#EAF2EE] p-6 sm:p-9">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#154233]">
                QUICK ANSWER
              </span>
              <span lang="ar" dir="rtl" className="text-xs font-semibold text-[#8C6B1D]">
                إجابة سريعة
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A26] tracking-tight mb-3">
              What is the best POS software in Saudi Arabia?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700">
              The best POS software for a Saudi business issues ZATCA Phase 2 e-invoices, bills in SAR with 15% VAT, prints Arabic and English receipts, tracks inventory live and manages several branches from one dashboard. Hulm POS is a cloud point of sale system that covers all five—plus Offline billing with auto cloud-sync—from SAR 110 per month with a 14-day free trial and no credit card.
            </p>
          </div>
        </Container>
      </Section>

      {/* 4. ZATCA WAVE 25 SECTION */}
      <Section id="zatca-wave-25" className="py-14 sm:py-18 bg-white">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Dark Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#154233] text-white p-6 sm:p-8 shadow-md">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E0B84C]">
                  ZATCA WAVE 25
                </span>
                <span lang="ar" dir="rtl" className="text-xs font-medium text-[#A8D5BA]">
                  الفوترة الإلكترونية – المرحلة الثانية
                </span>
              </div>

              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-white">
                Is your business next for ZATCA Phase 2?
              </h2>

              <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#E0B84C]">
                1 February 2027
              </p>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-white/85">
                Taxpayers whose VAT-subject revenue exceeded SAR 187,500 in any year from 2022 to 2025 must connect to the Fatoora platform by this date. ZATCA announced Wave 25 on 24 July 2026 and notifies each targeted taxpayer ahead of the deadline.
              </p>

              <p className="mt-5 text-xs leading-relaxed text-white/80">
                Check your wave on the{" "}
                <a
                  href="https://zatca.gov.sa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#E0B84C] hover:text-white transition-colors"
                >
                  official ZATCA announcement
                </a>{" "}
                or with a licensed tax adviser.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A26] tracking-tight mb-4">
                How Hulm helps you get ready
              </h2>

              <ul className="space-y-3 text-sm sm:text-[15px] text-zinc-700 leading-relaxed list-disc pl-5 marker:text-[#154233]">
                {zatcaPoints.map((point) => (
                  <li key={point.label}>
                    <strong className="text-[#0F2A26]">{point.label}</strong> {point.text}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#C8A138] hover:bg-[#b8922f] text-[#0F2A26] font-bold rounded-lg h-11 px-5 text-sm shadow-xs transition-colors"
                >
                  <Link href={WHATSAPP_CHECKLIST_URL} target="_blank" rel="noopener noreferrer">
                    Get the ZATCA checklist
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-[#154233] text-[#154233] hover:bg-[#EAF2EE] font-semibold rounded-lg h-11 px-5 text-sm transition-colors"
                >
                  <Link href="/zatca/">ZATCA POS details</Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. FEATURES SECTION */}
      <Section className="py-14 sm:py-18 bg-[#F5F2EB]">
        <Container className="max-w-6xl">
          <SectionHeader
            eyebrow="FEATURES"
            arabicLabel="المميزات"
            heading="All-in-one POS and inventory system for Saudi businesses"
          />

          <KsaFeaturesCarousel items={features} />

          <p className="mt-6 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
            Works with the printers, scanners and cash drawers you choose. Card and mada payments run on your bank or payment provider terminal alongside Hulm.
          </p>
        </Container>
      </Section>

      {/* 6. INDUSTRIES SECTION */}
      <Section className="py-14 sm:py-18 bg-white">
        <Container className="max-w-6xl">
          <SectionHeader
            eyebrow="INDUSTRIES"
            arabicLabel="القطاعات"
            heading="POS for your business type in KSA"
          />

          <div className="-mt-6">
            <HomeIndustriesCarousel items={industries} />
          </div>
        </Container>
      </Section>

      {/* 7. COMPARISON SECTION */}
      <Section className="py-14 sm:py-18 bg-[#F5F2EB]">
        <Container className="max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] mb-6">
            Cloud POS vs traditional point of sale in KSA
          </h2>

          <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-7">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {comparisonColumns.map((col) => (
                <div
                  key={col.title}
                  className={
                    col.highlighted
                      ? "rounded-xl border-2 border-[#154233] bg-[#EAF2EE] p-5 sm:p-6"
                      : "rounded-xl border border-[#E4E2DA] bg-white p-5 sm:p-6"
                  }
                >
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                      col.highlighted ? "text-[#154233]" : "text-zinc-600"
                    }`}
                  >
                    {col.title}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-700 leading-relaxed list-disc pl-4 marker:text-zinc-500">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. PRICING SECTION */}
      <Section id="pricing" className="py-14 sm:py-18 bg-white">
        <Container className="max-w-6xl">
          <SectionHeader
            eyebrow="PRICING IN SAR"
            arabicLabel="الأسعار بالريال السعودي"
            heading="Simple monthly pricing in SAR"
            subtitle="No setup fees and no lock-in. All prices exclude 15% VAT."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-shadow ${
                  plan.highlighted
                    ? "bg-white border-2 border-[#154233] shadow-md"
                    : "bg-white border border-[#E4E2DA] shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#154233]">
                      {plan.name}
                    </span>
                    {plan.badge ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#C8A138] text-[#0F2A26]">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#0F2A26] tracking-tight whitespace-nowrap">
                      {plan.price === "Custom" ? "Custom" : `SAR ${plan.price}`}
                    </span>
                    {plan.cadence ? (
                      <span className="text-xs font-medium text-zinc-500 whitespace-nowrap">
                        {plan.cadence}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 text-xs text-zinc-600 font-medium">{plan.capacity}</p>

                  <ul className="mt-4 pt-4 border-t border-zinc-100 space-y-2 text-xs text-zinc-700 leading-snug list-disc pl-4 marker:text-[#154233]">
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3">
                  <Button
                    asChild
                    size="default"
                    variant={plan.highlighted ? "default" : "outline"}
                    className={
                      plan.highlighted
                        ? "w-full h-10 rounded-lg bg-[#C8A138] hover:bg-[#b8922f] text-[#0F2A26] font-bold text-xs sm:text-sm"
                        : "w-full h-10 rounded-lg border-[#154233] text-[#154233] hover:bg-[#EAF2EE] font-semibold text-xs sm:text-sm"
                    }
                  >
                    <Link href={plan.ctaHref} target="_blank" rel="noopener noreferrer">
                      {plan.ctaLabel}
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-[13px] text-zinc-600">
            All plans: 14-day free trial, no card, WhatsApp onboarding, cancel anytime.
          </p>
        </Container>
      </Section>

      {/* 9. GO LIVE IN 3 STEPS */}
      <Section className="py-14 sm:py-18 bg-[#F5F2EB]">
        <Container className="max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] mb-6">
            Go live in 3 steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#E4E2DA] bg-white p-5 sm:p-6 shadow-2xs"
              >
                <div className="w-7 h-7 rounded-full bg-[#154233] text-white text-xs font-bold flex items-center justify-center mb-3">
                  {step.number}
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 10. PROOF SECTION */}
      <Section className="py-14 sm:py-18 bg-white">
        <Container className="max-w-6xl">
          <SectionHeader
            eyebrow="PROOF"
            arabicLabel="قصص العملاء"
            heading="Results from Gulf businesses on Hulm"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Left Case Study Card */}
            <article className="rounded-2xl border border-[#C6D8CF] bg-[#EAF2EE] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#154233] mb-2">
                  REGIONAL CASE STUDY &middot; BAKERY
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F2A26] mb-2">
                  Cupcake Queen runs 4 branches on Hulm POS
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  Custom cake orders, deposits and multi-branch stock sync across every register, with bilingual tax receipts.
                </p>
              </div>
              <Link
                href="/pos-case-studies/cupcake-queen-bakery-pos-qatar/"
                className="mt-5 inline-block text-xs sm:text-sm font-semibold text-[#154233] underline underline-offset-4 hover:text-[#0F2A26]"
              >
                Read the GCC bakery case study
              </Link>
            </article>

            {/* Right Customer Reviews Card (verified Google review data) */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C6B1D] mb-2">
                  CUSTOMER REVIEWS
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#0F2A26] mb-2">
                  {verifiedGoogleReview.ratingSummary}
                </h3>
                <blockquote className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  &ldquo;{verifiedGoogleReview.quote}&rdquo;
                </blockquote>
              </div>
              <p className="mt-5 text-xs font-semibold text-zinc-600">
                {verifiedGoogleReview.author} &middot; {verifiedGoogleReview.business}
              </p>
            </article>
          </div>
        </Container>
      </Section>

      {/* 11. FAQ SECTION */}
      <Section id="faq" className="py-14 sm:py-18 bg-[#F5F2EB]">
        <Container className="max-w-6xl">
          <SectionHeader
            eyebrow="FAQ"
            arabicLabel="الأسئلة الشائعة"
            heading="POS software in Saudi Arabia: FAQ"
          />

          <FaqDetails items={faqItems} />
        </Container>
      </Section>

      {/* 12. BOTTOM CONVERSION CTA */}
      <Section className="py-14 sm:py-20 bg-white">
        <Container className="max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl bg-[#154233] text-white border border-[#C8A138]/50 shadow-2xl px-6 py-10 sm:px-12 sm:py-14 text-center">
            {/* Subtle geometric lattice overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0), linear-gradient(45deg, rgba(255,255,255,0.22) 25%, transparent 25%, transparent 75%, rgba(255,255,255,0.22) 75%, rgba(255,255,255,0.22))",
                backgroundSize: "36px 36px",
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#C8A138]/40 bg-white/10 px-4 py-1 text-xs font-semibold text-[#E0B84C] mb-5">
                <span className="uppercase tracking-wider">Ready for ZATCA Phase 2</span>
                <span aria-hidden="true" className="text-white/40">&bull;</span>
                <span lang="ar" dir="rtl" className="text-[#A8D5BA]">
                  جاهز للفوترة الإلكترونية
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Bill in SAR, stay ZATCA-ready, and go live today
              </h2>

              <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl mx-auto">
                Start your Saudi cloud POS in two minutes with Arabic and English receipts, 15% VAT built in, Offline billing with auto cloud-sync, and hands-on WhatsApp onboarding during Riyadh hours (9 AM &ndash; 6 PM).
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#A8D5BA] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E0B84C] shrink-0" />
                  14-day free trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E0B84C] shrink-0" />
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E0B84C] shrink-0" />
                  Live WhatsApp setup
                </span>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-[#C8A138] hover:bg-[#b8922f] text-[#0F2A26] font-bold rounded-xl h-12 px-7 text-sm shadow-md transition-colors"
                >
                  <Link href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                    <span>Start 14-day free trial</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-white hover:bg-[#FAF9F5] text-[#0F2A26] border-white font-semibold rounded-xl h-12 px-7 text-sm shadow-md transition-colors"
                >
                  <Link
                    href={WHATSAPP_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Book a demo on WhatsApp</span>
                  </Link>
                </Button>
              </div>

              <p className="mt-5 text-xs text-white/65">
                Plans start at SAR 110/month &middot; Works in any browser &middot; Cancel anytime
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* STICKY MOBILE CONVERSION BAR */}
      <KsaStickyBar />
    </div>
  );
}
