import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ChevronRight,
  CloudOff,
  Coffee,
  CreditCard,
  Gem,
  Globe,
  Languages,
  PackageCheck,
  Pill,
  Printer,
  ReceiptText,
  Scissors,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Users,
  Utensils,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FaqDetails, faqPageSchema, type FaqDetailsItem } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { UaeForm } from "@/components/country/uae-form";
import { contactInfo, CORRECT_ADDRESS, whatsappUrl } from "@/lib/contact-info";
import { SITE_URL } from "@/lib/seo/page-seo";

const PAGE_URL = `${SITE_URL}/pos-software-uae/`;
const REGISTER_URL = contactInfo.signupUrl;
const WHATSAPP_DEMO_URL = whatsappUrl(
  "Hello Hulm team, I'd like to book a live demo for Hulm POS in the UAE (/pos-software-uae/)."
);

export const UAE_META_TITLE = "POS Software UAE | POS System Dubai – Free 1-Month Trial";
export const UAE_META_DESCRIPTION =
  "Hulm is POS software UAE businesses can start in minutes: AED billing from AED 119/mo, 5% VAT invoices, Arabic/English receipts, offline mode and multi-branch control.";

const heroCheckmarks = [
  "No credit card",
  "From AED 119/mo",
  "VAT-ready invoices",
  "Works offline",
  "Arabic interface",
] as const;

const quickStats = [
  { value: "AED 119", label: "per month starter", isArabic: false },
  { value: "5%", label: "UAE VAT fields", isArabic: false },
  { value: "عربي", label: "Arabic interface", isArabic: true },
  { value: "Offline", label: "keeps selling", isArabic: false },
  { value: "7", label: "Emirates, one dashboard", isArabic: false },
  { value: "1 month", label: "free, no card", isArabic: false },
] as const;

const whyCloudCards = [
  {
    title: "Faster checkout",
    description:
      "Scan, discount, split tender and print in seconds, even at Friday-night and Ramadan peaks.",
    icon: Zap,
    tone: "bg-amber-50 text-amber-700 border-amber-200/80",
  },
  {
    title: "Live stock",
    description:
      "Low-stock alerts, transfers between branches and reorder triggers keep shelves full.",
    icon: PackageCheck,
    tone: "bg-emerald-50 text-[#167c70] border-emerald-200/80",
  },
  {
    title: "VAT without the maths",
    description:
      "5% VAT applied per product with the fields the FTA expects on a tax invoice.",
    icon: ReceiptText,
    tone: "bg-teal-50 text-[#154233] border-teal-200/80",
  },
  {
    title: "Run it from anywhere",
    description:
      "Check today’s sales from your phone in Marina, Deira or Al Reem.",
    icon: Smartphone,
    tone: "bg-stone-100 text-[#0F2A26] border-stone-200",
  },
] as const;

const counterCapabilities = [
  {
    arabicLabel: "يعمل بدون إنترنت",
    title: "Offline mode: keep billing when the internet drops",
    description:
      "Cashiers keep selling during outages in malls, basements, pop-ups and busy kitchens. Sales are stored on the device and sync to your dashboard once the connection returns.",
    bullets: [
      "No lost sales or queue stoppages",
      "Live stock and reports update after sync",
      "Ideal for events, markets and food trucks",
    ],
    icon: CloudOff,
  },
  {
    arabicLabel: "واجهة باللغة العربية",
    title: "Arabic language interface for every team member",
    description:
      "Switch the POS screen between Arabic and English per user. Right-to-left layout, Arabic product names and bilingual receipts suit UAE shops, restaurants and salons.",
    bullets: [
      "Full RTL Arabic interface",
      "Arabic/English product names and receipts",
      "Faster training for Arabic-speaking staff",
    ],
    icon: Languages,
  },
] as const;

const uaeIndustries = [
  {
    title: "POS System for Retail Store",
    description:
      "A POS system for retail store owners needs barcode checkout, size/colour variants, returns and exchanges, loyalty points and branch stock transfers. Hulm handles thousands of SKUs and multi-currency pricing for fashion, grocery, electronics and gift shops.",
    linkLabel: "Retail POS",
    href: "/industries/retail-store/",
    icon: ShoppingBag,
  },
  {
    title: "Restaurant POS System Software",
    description:
      "Restaurant POS system software should speed up the floor, not slow it. Hulm restaurant POS software gives table layouts, kitchen order tickets (KOT), modifiers, split bills and ingredient-level stock. The best POS system for restaurant and cafe teams is one waiters learn in an hour.",
    linkLabel: "Restaurant POS",
    href: "/industries/restaurant-pos/",
    icon: Utensils,
  },
  {
    title: "Salon POS Software Dubai",
    description:
      "Our salon POS software Dubai owners use covers appointments, service and product billing, staff commissions, packages and client history in one screen.",
    linkLabel: "Salon POS",
    href: "/industries/salon-pos/",
    icon: Scissors,
  },
  {
    title: "Cafes & Bakeries",
    description:
      "Counter orders, modifiers, scale support and waste tracking for fresh stock.",
    linkLabel: "Cafe POS",
    href: "/industries/cafe/",
    icon: Coffee,
  },
  {
    title: "Pharmacies & Groceries",
    description:
      "Batch and expiry tracking, fast barcode scanning and supplier purchase orders.",
    linkLabel: "Pharmacy POS",
    href: "/industries/pharmacy-store/",
    icon: Pill,
  },
  {
    title: "Jewellery & Luxury",
    description:
      "Metal-rate repricing, making charges and high-value item logs.",
    linkLabel: "Jewellery POS",
    href: "/industries/jewellery-shop/",
    icon: Gem,
  },
] as const;

const uaeFeatures = [
  {
    title: "AED billing & multi-currency",
    description:
      "Prices, receipts and reports in dirhams, with other currencies when tourists pay.",
    icon: CreditCard,
  },
  {
    title: "Arabic language interface",
    description:
      "Full RTL Arabic screens plus Arabic/English receipts for your printer.",
    icon: Languages,
  },
  {
    title: "Offline billing",
    description:
      "Keep selling without internet; data syncs when you reconnect.",
    icon: CloudOff,
  },
  {
    title: "Inventory & purchase orders",
    description:
      "Real-time counts, reorder alerts, vendor ledgers and bulk import/export.",
    icon: Boxes,
  },
  {
    title: "Customer CRM & loyalty",
    description:
      "Purchase history and reward points that bring repeat footfall.",
    icon: Users,
  },
  {
    title: "Roles & shift control",
    description:
      "Cashier permissions, shift reports and performance tracking.",
    icon: ShieldCheck,
  },
  {
    title: "Reports & profit insights",
    description:
      "Sales velocity, margins and branch comparisons on any device.",
    icon: BarChart3,
  },
  {
    title: "Works with your hardware",
    description:
      "Receipt printers, barcode scanners, cash drawers and tablets.",
    linkLabel: "POS hardware",
    href: "/pos-hardware/",
    icon: Printer,
  },
  {
    title: "Mobile POS",
    description:
      "Take orders and payments on the floor or at the door.",
    linkLabel: "Mobile POS",
    href: "/mobile-pos/",
    icon: Smartphone,
  },
] as const;

const complianceMilestones = [
  { date: "1 Jul 2026", detail: "Voluntary e-invoicing opens" },
  { date: "30 Oct 2026", detail: "AED 50m+ businesses appoint an ASP" },
  { date: "1 Jan 2027", detail: "Mandatory for AED 50m+ revenue" },
  { date: "31 Mar 2027", detail: "Smaller businesses appoint an ASP" },
  { date: "1 Jul 2027", detail: "Mandatory for under AED 50m revenue" },
] as const;

const uaePricingPlans = [
  {
    name: "STARTER",
    badge: null,
    price: "119",
    cadence: "/month",
    capacity: "1 user · 1 branch",
    features: [
      "POS billing and cash management",
      "Offline billing with auto cloud-sync",
      "5% UAE VAT & Arabic/English receipts",
      "Basic inventory",
      "Customer records and reports",
      "WhatsApp support",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: `${REGISTER_URL}?plan=starter`,
  },
  {
    name: "GROWTH",
    badge: "MOST POPULAR",
    price: "219",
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
    ctaHref: `${REGISTER_URL}?plan=growth`,
  },
  {
    name: "BUSINESS",
    badge: null,
    price: "349",
    cadence: "/month",
    capacity: "10 users · 5 branches",
    features: [
      "Everything in Growth",
      "Accounting dashboards",
      "Automation workflows",
      "API integrations",
      "Multi-branch Emirates view",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: `${REGISTER_URL}?plan=business`,
  },
] as const;

const onboardingSteps = [
  {
    number: "1",
    title: "Create your free account",
    description: "Register in 2 minutes. No credit card needed.",
  },
  {
    number: "2",
    title: "Add products & branches",
    description:
      "Import your catalogue from a spreadsheet and set AED prices and VAT.",
  },
  {
    number: "3",
    title: "Start selling",
    description:
      "Open on a tablet or laptop, connect a printer and scanner, and bill your first customer.",
  },
] as const;

const comparisonRows = [
  {
    criterion: "Pricing model",
    hulm: "Monthly SaaS subscription",
    traditional: "Upfront licence plus server",
  },
  {
    criterion: "Setup time",
    hulm: "Minutes in a browser",
    traditional: "Days to weeks on site",
  },
  {
    criterion: "UAE VAT & AED",
    hulm: "Built in",
    traditional: "Varies by vendor",
  },
  {
    criterion: "Arabic language interface",
    hulm: "Full Arabic + English",
    traditional: "Often an add-on",
  },
  {
    criterion: "Multi-branch view",
    hulm: "One live dashboard",
    traditional: "Manual consolidation",
  },
  {
    criterion: "Remote access",
    hulm: "Any device, anywhere",
    traditional: "Usually in store only",
  },
  {
    criterion: "Internet outage",
    hulm: "Works offline, syncs later",
    traditional: "Depends on setup",
  },
] as const;

export const uaeFaqs: FaqDetailsItem[] = [
  {
    q: "What is the best POS system in UAE?",
    a: "The best POS system in UAE bills in AED, prints 5% VAT tax invoices, supports Arabic/English receipts, tracks stock live and manages every branch from one dashboard. Hulm POS covers all of these and starts free for 1 month.",
  },
  {
    q: "How much does POS software in Dubai cost?",
    a: "Cloud POS software in Dubai runs on a monthly subscription, while traditional systems add upfront licence and server costs. Hulm plans in the UAE start at AED 119 per month (Starter), AED 219 per month (Growth) and AED 349 per month (Business), excluding 5% VAT, with a 1-month free trial.",
    link: { label: "Pricing plans", href: "/pricing/" },
  },
  {
    q: "Does Hulm support UAE VAT invoices?",
    a: "Yes. You can configure the VAT fields the Federal Tax Authority requires and apply the standard 5% rate per product. Confirm invoice details with your tax adviser.",
  },
  {
    q: "What is the best POS system for a restaurant in Dubai?",
    a: "Look for table layouts, KOT, split billing, modifiers and live ingredient stock. Hulm restaurant POS software includes these and runs on a tablet or laptop.",
    link: { label: "Restaurant POS", href: "/industries/restaurant-pos/" },
  },
  {
    q: "Do you have salon POS software in Dubai?",
    a: "Yes. Appointments, service billing, staff commissions and client history are covered. Book a demo to see the salon workflow.",
    link: { label: "Salon POS", href: "/industries/salon-pos/" },
  },
  {
    q: "Which POS system for a retail store should I pick?",
    a: "Choose one with barcode scanning, variants, returns, loyalty and multi-branch stock. Hulm covers these for fashion, grocery and electronics stores.",
    link: { label: "Retail store POS", href: "/industries/retail-store/" },
  },
  {
    q: "Does the UAE e-invoicing mandate affect my POS?",
    a: "B2B e-invoicing runs through FTA-accredited providers on Peppol. Businesses with AED 50 million or more in revenue start 1 January 2027, others 1 July 2027. Talk to us about your integration path.",
  },
  {
    q: "Can I use Hulm in Abu Dhabi, Sharjah and other Emirates?",
    a: "Yes. Hulm works in any browser, and branches in different Emirates share one dashboard.",
  },
  {
    q: "Does Hulm POS work offline?",
    a: "Yes. Hulm works offline, so your team can keep billing when the internet drops. Sales sync to your dashboard when the connection returns.",
  },
  {
    q: "Is there an Arabic POS interface?",
    a: "Yes. Hulm has a full Arabic language interface with right-to-left layout, and you can run it in English too.",
  },
  {
    q: "What hardware do I need?",
    a: "Any PC, laptop or tablet, plus an optional receipt printer, barcode scanner and cash drawer. Card payments use your bank’s terminal.",
    link: { label: "POS hardware compatibility", href: "/pos-hardware/" },
  },
  {
    q: "How do I start the free trial?",
    a: "Register, verify your email, choose your apps and log in. No credit card is required, and you can book a WhatsApp demo at any time.",
  },
];

const exploreLinks = [
  { label: "POS features", href: "/features/" },
  { label: "Inventory", href: "/inventory-management/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "ZATCA (KSA)", href: "/zatca/" },
  { label: "Qatar", href: "/pos-software-qatar/" },
  { label: "Saudi Arabia", href: "/pos-software-ksa/" },
] as const;

const emiratePins = [
  { name: "Abu Dhabi", cx: 162, cy: 175, lx: 162, ly: 202, anchor: "middle" as const },
  { name: "Dubai", cx: 234, cy: 108, lx: 222, ly: 129, anchor: "end" as const },
  { name: "Sharjah", cx: 251, cy: 96, lx: 264, ly: 99, anchor: "start" as const },
  { name: "Ras Al Khaimah", cx: 277, cy: 64, lx: 288, ly: 58, anchor: "start" as const },
  { name: "Fujairah", cx: 306, cy: 104, lx: 306, ly: 126, anchor: "middle" as const },
] as const;

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#167c70] mb-2">
      {children}
    </p>
  );
}

function UaeEmiratesMap() {
  return (
    <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-4 sm:p-6 shadow-xs">
      <svg
        viewBox="0 0 380 265"
        role="img"
        aria-label="Map of the United Arab Emirates showing Dubai, Abu Dhabi, Sharjah, Ras Al Khaimah, and Fujairah"
        className="w-full h-auto max-h-[290px]"
      >
        <path
          d="M 28 198 L 88 228 L 194 236 L 266 206 L 298 156 L 318 142 L 328 106 L 316 74 L 298 46 L 274 58 L 244 88 L 210 112 L 154 146 L 86 164 Z"
          fill="#EAF2EE"
          stroke="#154233"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {emiratePins.map((pin) => (
          <g key={pin.name}>
            <circle cx={pin.cx} cy={pin.cy} r="9" fill="#C8A138" fillOpacity="0.22" />
            <circle
              cx={pin.cx}
              cy={pin.cy}
              r="5.5"
              fill="#C8A138"
              stroke="#0F2A26"
              strokeWidth="1.5"
            />
            <text
              x={pin.lx}
              y={pin.ly}
              textAnchor={pin.anchor}
              className="fill-[#0F2A26] text-[11px] font-semibold"
              style={{ fontFamily: "var(--font-sans)" }}
            >
              {pin.name}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-3 text-center text-xs text-zinc-500 mb-0">
        Cloud-synced across all 7 Emirates from one central dashboard
      </p>
    </div>
  );
}

function ArabicOfflinePosPreview() {
  return (
    <div
      aria-label="Preview of Hulm POS Arabic and AED checkout screen"
      className="w-full max-w-[400px] rounded-2xl border border-[#167c70]/25 bg-[#0F2A26] p-4 sm:p-5 shadow-xl text-white"
    >
      {/* Top status bar */}
      <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-white/12">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8A138]/18 border border-[#C8A138]/40 px-2.5 py-1 text-[11px] font-semibold text-[#F5D26B]">
          <span className="h-2 w-2 rounded-full bg-[#F5D26B]" aria-hidden="true" />
          Offline mode
        </span>
        <span lang="ar" dir="rtl" className="text-xs sm:text-sm font-bold text-white/95">
          نقطة البيع &middot; دبي
        </span>
      </div>

      {/* Itemized lines */}
      <div className="py-3.5 space-y-2.5 text-xs sm:text-[13px] border-b border-white/12">
        <div className="flex items-center justify-between gap-4">
          <span className="tabular-nums font-medium text-white/90">AED 26.00</span>
          <span lang="ar" dir="rtl" className="text-white/95 font-medium">
            قهوة عربية &times; 2
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="tabular-nums font-medium text-white/90">AED 15.00</span>
          <span lang="ar" dir="rtl" className="text-white/95 font-medium">
            كرواسون &times; 1
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="tabular-nums font-medium text-white/90">AED 10.00</span>
          <span lang="ar" dir="rtl" className="text-white/95 font-medium">
            عصير طازج &times; 1
          </span>
        </div>
      </div>

      {/* VAT row */}
      <div className="py-2.5 flex items-center justify-between gap-4 text-xs text-white/75 border-b border-white/12">
        <span className="tabular-nums">AED 2.57</span>
        <span lang="ar" dir="rtl">
          ضريبة القيمة المضافة 5%
        </span>
      </div>

      {/* Total & Pay action */}
      <div className="pt-3.5 flex items-center justify-between gap-3">
        <div>
          <div lang="ar" dir="rtl" className="text-[11px] text-white/70">
            الإجمالي
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-white tabular-nums tracking-tight">
            AED 54.00
          </div>
        </div>
        <div
          lang="ar"
          dir="rtl"
          className="inline-flex items-center justify-center rounded-xl bg-[#167c70] border border-[#7AE582]/35 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs"
        >
          دفع &middot; Pay
        </div>
      </div>
    </div>
  );
}

export function UaeLandingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: UAE_META_TITLE,
        description: UAE_META_DESCRIPTION,
        inLanguage: "en-AE",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/home/hero-pos-terminal.webp`,
        },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/pos-software-uae/` },
          { "@type": "ListItem", position: 3, name: "United Arab Emirates", item: PAGE_URL },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#softwareapplication`,
        name: "Hulm POS",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Point of sale software",
        operatingSystem: "Web browser, iOS, Android",
        url: PAGE_URL,
        description: UAE_META_DESCRIPTION,
        areaServed: {
          "@type": "Country",
          name: "United Arab Emirates",
        },
        availableLanguage: ["English", "Arabic"],
        featureList: [
          "AED native billing and multi-currency support",
          "5% UAE FTA VAT tax invoice configuration",
          "Full RTL Arabic and English bilingual interface",
          "Offline billing with automatic cloud sync",
          "Multi-branch UAE dashboard",
          "Retail, restaurant, salon, cafe, pharmacy and jewellery workflows",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "Starter Plan",
            price: "119",
            priceCurrency: "AED",
            url: `${PAGE_URL}#pricing`,
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth Plan",
            price: "219",
            priceCurrency: "AED",
            url: `${PAGE_URL}#pricing`,
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Business Plan",
            price: "349",
            priceCurrency: "AED",
            url: `${PAGE_URL}#pricing`,
            availability: "https://schema.org/InStock",
          },
        ],
        provider: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Hulm Solutions",
          url: `${SITE_URL}/`,
          address: {
            "@type": "PostalAddress",
            streetAddress: CORRECT_ADDRESS.streetAddress,
            addressLocality: CORRECT_ADDRESS.addressLocality,
            addressRegion: CORRECT_ADDRESS.addressRegion,
            postalCode: CORRECT_ADDRESS.postalCode,
            addressCountry: CORRECT_ADDRESS.addressCountry,
          },
        },
      },
      faqPageSchema(uaeFaqs, `${PAGE_URL}#faq`),
    ],
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-x-clip bg-white text-[#0F2A26] pb-16 md:pb-0">
      <JsonLd data={schema} />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0F2A26] text-white border-b-2 border-[#C8A138]/70 py-10 sm:py-14 lg:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        <Container className="relative z-10 max-w-6xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-white/75 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors py-1">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/45 shrink-0" aria-hidden="true" />
            <span className="text-white/75">Locations</span>
            <ChevronRight className="w-3.5 h-3.5 text-white/45 shrink-0" aria-hidden="true" />
            <span className="text-white font-medium inline-flex items-center gap-1.5">
              <span aria-hidden="true">🇦🇪</span>
              <span>United Arab Emirates</span>
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              <p className="inline-block text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#E5C158] mb-0">
                BUILT FOR DUBAI &middot; ABU DHABI &middot; SHARJAH
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] tracking-tight text-white mb-0">
                POS Software in Dubai &amp; UAE &ndash; Cloud Point of Sale for Retail, Restaurants &amp; Salons
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-xl font-normal mb-0">
                Hulm is POS software UAE businesses can start in minutes: bill in AED, print 5% VAT invoices, issue Arabic/English receipts and run every branch from one dashboard. It works offline and comes with a full Arabic language interface. Plans start at{" "}
                <strong className="font-semibold text-[#E5C158]">AED 119/month</strong>, with no server needed.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] bg-[#C8A138] hover:bg-[#d8b146] text-[#0F2A26] font-bold rounded-lg px-6 text-sm shadow-sm transition-colors"
                >
                  <a href="#trial-form">Start 1-Month Free Trial</a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] bg-white hover:bg-[#FAF9F5] text-[#0F2A26] border-white font-semibold rounded-lg px-6 text-sm shadow-sm transition-colors"
                >
                  <Link
                    href={WHATSAPP_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#167c70]" />
                    <span>Book a Live Demo on WhatsApp</span>
                  </Link>
                </Button>
              </div>

              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-[13px] font-medium text-white/85">
                {heroCheckmarks.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#7AE582] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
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
                <UaeForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. SXO QUICK ANSWER & 6-METRIC STAT STRIP */}
      <Section className="py-10 sm:py-12 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-6xl flex flex-col gap-6">
          <div className="rounded-2xl border border-[#C6D8CF] border-l-4 border-l-[#167c70] bg-[#EAF2EE]/75 p-5 sm:p-7">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#0F2A26] mb-0">
              <strong className="font-bold">What is the best POS system in UAE?</strong>{" "}
              The best POS system in UAE bills in AED, prints FTA-compliant 5% VAT tax invoices, supports Arabic/English receipts, tracks stock in real time and controls every branch from one cloud dashboard. Hulm POS delivers all of this from AED 119 per month, with a 1-month free trial.
            </p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] px-3 py-4 text-center"
              >
                <dt className="order-2 mt-1 text-[11px] sm:text-xs font-medium text-zinc-600">
                  {stat.label}
                </dt>
                <dd
                  lang={stat.isArabic ? "ar" : undefined}
                  dir={stat.isArabic ? "rtl" : undefined}
                  className="text-lg sm:text-xl font-extrabold text-[#154233] tracking-tight"
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      {/* 3. WHY CLOUD POS */}
      <Section className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <SectionEyebrow>WHY CLOUD</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              Point of Sale Software in UAE: Why Dubai Businesses Are Moving to Cloud POS
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
              Dubai&rsquo;s malls, Abu Dhabi supermarkets and Sharjah cafes share the same pain: slow queues, stock that never matches the shelf and VAT done by hand. A cloud <strong className="text-[#0F2A26]">point of sale software UAE</strong> owners can open on any tablet, laptop or phone fixes all three, with no server, no licence fee and no IT visit.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {whyCloudCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-6 shadow-2xs flex flex-col"
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${card.tone}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F2A26] mb-2">{card.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-0">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 4. COVERAGE: ALL 7 EMIRATES */}
      <Section className="py-12 sm:py-16 bg-[#F7F6F2] border-y border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div>
                <SectionEyebrow>COVERAGE</SectionEyebrow>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug mb-0">
                  POS System UAE-Wide: One Dashboard for Every Emirate
                </h2>
              </div>

              <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
                Whether you need a <strong className="text-[#0F2A26]">POS system Dubai</strong> shops trust or <strong className="text-[#0F2A26]">POS Dubai</strong> for a second outlet in Abu Dhabi, Hulm runs in any browser with internet. Manage branches in different Emirates, set AED prices once and compare outlets side by side.
              </p>

              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed mb-0">
                <strong className="text-[#0F2A26]">Serving:</strong> Dubai &middot; Abu Dhabi &middot; Sharjah &middot; Ajman &middot; Ras Al Khaimah &middot; Fujairah &middot; Umm Al Quwain
              </p>
            </div>

            <div className="lg:col-span-6">
              <UaeEmiratesMap />
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. BUILT FOR UAE COUNTERS: OFFLINE + ARABIC RTL */}
      <Section className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-8 sm:mb-10">
            <div className="lg:col-span-7 max-w-2xl">
              <SectionEyebrow>BUILT FOR UAE COUNTERS</SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
                POS Software That Works Offline, in Arabic and English
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
                Dubai trade does not stop when Wi-Fi drops, and your team should not have to learn English first. Hulm POS software works offline and ships with a full Arabic language interface.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <ArabicOfflinePosPreview />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {counterCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl bg-[#0F2A26] text-white p-6 sm:p-8 shadow-md border border-[#167c70]/30 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-[#7AE582]">
                        <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                      </span>
                      <span
                        lang="ar"
                        dir="rtl"
                        className="text-xs sm:text-sm font-semibold text-[#E5C158]"
                      >
                        {item.arabicLabel}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-3">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-5">
                      {item.description}
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-white/90 list-disc pl-4 marker:text-[#7AE582]">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 6. INDUSTRIES */}
      <Section className="py-12 sm:py-16 bg-[#F7F6F2] border-y border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <SectionEyebrow>INDUSTRIES</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              POS Software for Every UAE Business
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {uaeIndustries.map((ind) => {
              const Icon = ind.icon;
              return (
                <article
                  key={ind.title}
                  className="rounded-2xl border border-[#E4E2DA] bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2EE] border border-[#C6D8CF] text-[#154233] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-2">
                      {ind.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4">
                      {ind.description}
                    </p>
                  </div>

                  <Link
                    href={ind.href}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#154233] hover:text-[#167c70] w-fit"
                  >
                    <span>{ind.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 7. FEATURES */}
      <Section className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <SectionEyebrow>FEATURES</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              POS Software Features Built for the UAE Market
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {uaeFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-[#0F2A26] leading-snug">
                        {feat.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-0">
                      {feat.description}
                    </p>
                  </div>

                  {"href" in feat && feat.href ? (
                    <Link
                      href={feat.href}
                      className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#154233] hover:text-[#167c70] w-fit"
                    >
                      <span>{feat.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 8. UAE VAT & E-INVOICING ROADMAP */}
      <Section className="py-12 sm:py-16 bg-[#F7F6F2] border-y border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <SectionEyebrow>COMPLIANCE</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              UAE VAT &amp; E-Invoicing Roadmap for Your POS
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
              Hulm lets you configure the FTA VAT fields on every tax invoice. For B2B sales, the UAE is moving to Peppol e-invoicing through{" "}
              <strong className="text-[#0F2A26]">FTA-accredited service providers (ASPs)</strong>, so we map your setup with you before rollout. Confirm exact obligations with your tax adviser.
            </p>
          </div>

          {/* Responsive Timeline: vertical rail on mobile, 5-column horizontal track on lg+ */}
          <ol className="relative pl-6 lg:pl-0 border-l-2 border-[#C8A138] lg:border-l-0 lg:border-t-2 lg:pt-6 grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-5">
            {complianceMilestones.map((item) => (
              <li key={item.date} className="relative">
                {/* Mobile left-rail marker */}
                <span
                  aria-hidden="true"
                  className="lg:hidden absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full bg-[#C8A138] ring-4 ring-[#F7F6F2]"
                />
                {/* Desktop top-rail marker */}
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute left-0 -top-[31px] h-3.5 w-3.5 rounded-full bg-[#C8A138] ring-4 ring-[#F7F6F2]"
                />
                <div className="text-sm font-extrabold text-[#9A7414]">{item.date}</div>
                <p className="mt-1 text-xs sm:text-sm text-[#0F2A26] font-medium leading-snug mb-0">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-7 text-xs text-zinc-500 leading-relaxed mb-0">
            Source: UAE Ministry of Finance / FTA announcements, as reported Dec 2026. Check{" "}
            <a
              href="https://mof.gov.ae/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-700 hover:text-[#0F2A26]"
            >
              mof.gov.ae
            </a>{" "}
            for updates.
          </p>
        </Container>
      </Section>

      {/* 9. GET STARTED IN 3 STEPS */}
      <Section className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <SectionEyebrow>GET STARTED</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              Start Using Hulm POS in the UAE in 3 Steps
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {onboardingSteps.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-6 shadow-2xs"
              >
                <div className="w-8 h-8 rounded-full bg-[#154233] text-white text-xs font-bold flex items-center justify-center mb-3.5">
                  {step.number}
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-0">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 10. COMPARE CHECKLIST */}
      <Section className="py-12 sm:py-16 bg-[#F7F6F2] border-y border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-7 sm:mb-8">
            <SectionEyebrow>COMPARE</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              How to Choose the Best Point of Sale System in UAE
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
              Use this checklist to compare any <strong className="text-[#0F2A26]">best POS system in UAE</strong> shortlist, including ours.
            </p>
          </div>

          {/* Mobile Stacked Comparison Cards (< md) — prevents cramped horizontal scrolling */}
          <div className="md:hidden space-y-3">
            {comparisonRows.map((row) => (
              <article
                key={row.criterion}
                className="rounded-xl border border-[#E4E2DA] bg-white p-4 shadow-2xs space-y-2.5"
              >
                <h3 className="text-sm font-bold text-[#0F2A26]">{row.criterion}</h3>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="rounded-lg bg-[#EAF2EE] border border-[#C6D8CF] px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#154233]">
                      Hulm cloud POS
                    </span>
                    <span className="font-bold text-[#0F2A26]">{row.hulm}</span>
                  </div>
                  <div className="rounded-lg bg-[#FAF9F5] border border-[#E4E2DA] px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Traditional on-premise POS
                    </span>
                    <span className="text-zinc-700">{row.traditional}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop / Tablet Semantic Table (md+) */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Comparison between Hulm cloud POS and traditional on-premise POS in the UAE
              </caption>
              <thead>
                <tr className="border-b border-[#E4E2DA] bg-[#FAF9F5]">
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-600 w-1/3"
                  >
                    What to check
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#154233] bg-[#EAF2EE] w-1/3"
                  >
                    Hulm cloud POS
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-600 w-1/3"
                  >
                    Traditional on-premise POS
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.criterion} className="border-b border-zinc-100 last:border-0">
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-medium text-zinc-700"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-6 py-4 text-sm font-bold text-[#0F2A26] bg-[#EAF2EE]/45">
                      {row.hulm}
                    </td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{row.traditional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 11. PRICING IN AED */}
      <Section id="pricing" className="py-12 sm:py-16 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <SectionEyebrow>PRICING IN AED</SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
                Simple Monthly POS Pricing in AED
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-600 leading-relaxed mb-0">
                No setup fees and no lock-in contracts. All prices exclude 5% UAE VAT.
              </p>
            </div>
            <span lang="ar" dir="rtl" className="text-xs sm:text-sm font-semibold text-[#8C6B1D]">
              الأسعار بالدرهم الإماراتي
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {uaePricingPlans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between bg-white transition-shadow ${
                  plan.highlighted
                    ? "border-2 border-[#154233] shadow-lg"
                    : "border border-[#E4E2DA] shadow-2xs"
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
                    <span className="text-3xl font-extrabold text-[#0F2A26] tracking-tight whitespace-nowrap tabular-nums">
                      AED {plan.price}
                    </span>
                    <span className="text-xs font-medium text-zinc-500 whitespace-nowrap">
                      {plan.cadence}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-zinc-600 font-medium mb-0">{plan.capacity}</p>

                  <ul className="mt-5 pt-4 border-t border-zinc-100 space-y-2.5 text-xs sm:text-sm text-zinc-700 leading-snug list-disc pl-4 marker:text-[#154233]">
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3">
                  <Button
                    asChild
                    size="lg"
                    variant={plan.highlighted ? "default" : "outline"}
                    className={
                      plan.highlighted
                        ? "w-full min-h-[48px] rounded-lg bg-[#C8A138] hover:bg-[#d8b146] text-[#0F2A26] font-bold text-sm"
                        : "w-full min-h-[48px] rounded-lg border-[#154233] text-[#154233] hover:bg-[#EAF2EE] font-semibold text-sm"
                    }
                  >
                    <a href={plan.ctaHref} target="_blank" rel="noopener noreferrer">
                      {plan.ctaLabel}
                    </a>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-[13px] text-zinc-600 leading-relaxed mb-0">
            All plans include a 1-month free trial, no credit card required, WhatsApp onboarding and cancel anytime. Running 6+ branches in the UAE?{" "}
            <a
              href={WHATSAPP_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#154233] underline underline-offset-4 hover:text-[#167c70]"
            >
              Chat on WhatsApp for Enterprise pricing
            </a>{" "}
            or{" "}
            <Link
              href="/pricing/"
              className="font-semibold text-[#154233] underline underline-offset-4 hover:text-[#167c70]"
            >
              compare all plan features
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* 12. FAQ SECTION */}
      <Section id="faq" className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8">
            <SectionEyebrow>FAQ</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] leading-snug">
              POS Software UAE: Frequently Asked Questions
            </h2>
          </div>

          <FaqDetails items={uaeFaqs} openFirst={true} />
        </Container>
      </Section>

      {/* 13. BOTTOM CONVERSION CTA + EXPLORE LINKS */}
      <Section className="py-12 sm:py-16 bg-[#F7F6F2] border-t border-[#E4E2DA]">
        <Container className="max-w-6xl flex flex-col gap-8">
          <div className="rounded-3xl bg-[#0F2A26] text-white px-6 py-10 sm:px-12 sm:py-12 text-center shadow-xl border border-[#C8A138]/40">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
              Ready to Run Your UAE Business on Better POS Software?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Join businesses billing faster, tracking stock live and staying VAT-ready with Hulm.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="min-h-[48px] bg-[#C8A138] hover:bg-[#d8b146] text-[#0F2A26] font-bold rounded-lg px-7 text-sm shadow-sm transition-colors"
              >
                <Link href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                  Start Free Trial
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-[48px] bg-white hover:bg-[#FAF9F5] text-[#0F2A26] border-white font-semibold rounded-lg px-7 text-sm shadow-sm transition-colors"
              >
                <Link
                  href={WHATSAPP_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#167c70]" />
                  <span>Chat on WhatsApp</span>
                </Link>
              </Button>
            </div>
          </div>

          <nav
            aria-label="Explore related POS pages"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-600"
          >
            <span className="font-semibold text-[#0F2A26] mr-1 inline-flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#167c70]" aria-hidden="true" />
              Explore:
            </span>
            {exploreLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[44px] px-3 py-1.5 rounded-full border border-[#E4E2DA] bg-white text-[#154233] font-medium hover:border-[#167c70] hover:text-[#167c70] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </Section>
    </div>
  );
}
