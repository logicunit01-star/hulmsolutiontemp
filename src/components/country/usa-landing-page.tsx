import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  BarChart3,
  Building2,
  Coffee,
  CreditCard,
  Package,
  Percent,
  ScanBarcode,
  Scissors,
  Shirt,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Store,
  Truck,
  Users,
  Utensils,
  Wine,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { FaqDetails, faqPageSchema, type FaqDetailsItem } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { UsaForm } from "@/components/country/usa-form";
import { contactInfo, CORRECT_ADDRESS } from "@/lib/contact-info";
import { SITE_URL } from "@/lib/seo/page-seo";

const REGISTER_URL = "https://app.hulmsolutions.com/Register";

const PAGE_URL = `${SITE_URL}/pos-software-usa/`;
const META_TITLE = "Cloud Based POS System for Small Business in USA | HulmPOS";
const META_DESCRIPTION =
  "Cloud based POS system in USA for retail stores, restaurants, bars and salons. Get best POS system for small business free trial now.";

const heroBadges = [
  "50 states",
  "USD pricing",
  "Sales tax by location",
  "Any browser or touch screen",
  "Offline mode · syncs when online",
  "Multi-location",
  "No card needed",
];

const businessTiles = [
  { label: "Retail stores", href: "#retail", icon: ShoppingBag },
  { label: "Restaurants", href: "#restaurants-bars", icon: Utensils },
  { label: "Bars", href: "#restaurants-bars", icon: Wine },
  { label: "Coffee shops", href: "#restaurants-bars", icon: Coffee },
  { label: "Food trucks", href: "#restaurants-bars", icon: Truck },
  { label: "Salons", href: "#salons", icon: Scissors },
];

const howToChoosePoints = [
  { label: "Total monthly cost:", text: "software fee plus card processing and hardware." },
  { label: "Your devices:", text: "works on a touch screen POS system, tablet, laptop or phone you own." },
  { label: "Inventory by location:", text: "live stock and low-stock alerts." },
  { label: "Industry tools:", text: "tables and tips, appointments, or product variants." },
  {
    label: "Backup plan:",
    text: "offline mode keeps billing going if the internet drops and syncs your data automatically when online.",
  },
  { label: "Support:", text: "a real person by phone or chat." },
];

const features = [
  {
    title: "Fast checkout",
    description:
      "Barcode scanning, discounts, held orders, split tenders and receipts by print, text or email.",
    icon: Zap,
  },
  {
    title: "Live inventory",
    description:
      "Stock by location, low-stock alerts, purchase orders and spreadsheet import and export.",
    icon: Package,
  },
  {
    title: "Sales tax by location",
    description: "Set the rates for each store. Every sale is saved with its tax.",
    icon: Percent,
  },
  {
    title: "Customers and loyalty",
    description: "Purchase history, customer profiles and reward points for repeat shoppers.",
    icon: Users,
  },
  {
    title: "Multi-location control",
    description:
      "Run stores in more than one state from one dashboard, with staff roles and limits.",
    icon: Building2,
  },
  {
    title: "Reports",
    description: "Sales, margins, best sellers, cashier performance and expenses, on any device.",
    icon: BarChart3,
  },
];

const saleSteps = [
  {
    step: "1. Scan",
    description: "Scan or tap items on any touch screen.",
    icon: ScanBarcode,
  },
  {
    step: "2. Pay",
    description: "Take payment on your card terminal.",
    icon: CreditCard,
  },
  {
    step: "3. Tax",
    description: "Sales tax applies for that store.",
    icon: Percent,
  },
  {
    step: "4. Report",
    description: "Stock and sales update in your dashboard.",
    icon: BarChart3,
  },
];

const retailSubVerticals = [
  {
    title: "Grocery store POS",
    description: "Fast barcode lines, weighed items and live stock for high-volume shelves.",
    icon: ShoppingBasket,
  },
  {
    title: "Convenience store POS",
    description: "Quick tenders, low-stock alerts and shift totals for busy counters.",
    icon: Store,
  },
  {
    title: "Supermarket point of sale system",
    description: "Multiple registers, many SKUs and branch-wise reports.",
    icon: ShoppingCart,
  },
  {
    title: "Liquor store POS system",
    description: "SKU-heavy inventory with case and single-unit pricing.",
    icon: Wine,
  },
  {
    title: "Furniture point of sale",
    description: "Deposits, showroom stock and delivery details on the order.",
    icon: Armchair,
  },
  {
    title: "Boutiques and clothing",
    description: "Size and color variants, labels and exchanges.",
    icon: Shirt,
  },
];

const retailChipLinks = [
  { label: "Retail store POS", href: "/industries/retail-store/" },
  { label: "Clothing store POS", href: "/industries/clothing-store/" },
  { label: "Furniture POS", href: "/industries/furniture-store/" },
  { label: "Inventory management", href: "/inventory-management/" },
  { label: "Purchase orders", href: "/purchase-orders/" },
];

const hospitalityCards = [
  {
    title: "Restaurant POS system",
    href: "/industries/restaurant-pos/",
    description:
      "Full-service and quick-service flows for any POS system restaurant team: tables, courses, takeaway and delivery.",
    bullets: ["Item modifiers and special requests", "Split checks and tips", "Kitchen tickets"],
    icon: Utensils,
  },
  {
    title: "Bar POS system",
    href: "/industries/restaurant-pos/",
    description: "Fast reorders, split checks and shift totals for busy nights.",
    bullets: ["Open tabs and repeat rounds", "Bartender and server reports"],
    icon: Wine,
  },
  {
    title: "Coffee shop POS system",
    href: "/industries/cafe/",
    description:
      "A coffee shop point of sale system built for the morning line: quick buttons, modifiers and loyalty.",
    bullets: ["One-tap drinks and add-ons", "Reward points for regulars"],
    icon: Coffee,
  },
  {
    title: "Food truck POS system",
    href: "/mobile-pos/",
    description:
      "Runs on a phone or tablet with a small menu, fast checkout, and offline mode that syncs your data automatically when online.",
    bullets: ["Short menu, quick tender", "Daily sales summary"],
    icon: Truck,
  },
];

const hospitalityChipLinks = [
  { label: "Restaurant POS system", href: "/industries/restaurant-pos/" },
  { label: "Coffee shop POS system", href: "/industries/cafe/" },
  { label: "Mobile POS", href: "/mobile-pos/" },
  { label: "Order management", href: "/order-management/" },
];

// Exact 50-state grid placement (11 columns x 8 rows) matching the U.S. tile map
const US_STATES_MAP: ReadonlyArray<{
  code: string;
  name: string;
  row: number;
  col: number;
  noStateTax?: boolean;
}> = [
  { code: "AK", name: "Alaska", row: 1, col: 1, noStateTax: true },
  { code: "ME", name: "Maine", row: 1, col: 11 },
  { code: "VT", name: "Vermont", row: 2, col: 10 },
  { code: "NH", name: "New Hampshire", row: 2, col: 11, noStateTax: true },
  { code: "WA", name: "Washington", row: 3, col: 1 },
  { code: "ID", name: "Idaho", row: 3, col: 2 },
  { code: "MT", name: "Montana", row: 3, col: 3, noStateTax: true },
  { code: "ND", name: "North Dakota", row: 3, col: 4 },
  { code: "MN", name: "Minnesota", row: 3, col: 5 },
  { code: "IL", name: "Illinois", row: 3, col: 6 },
  { code: "WI", name: "Wisconsin", row: 3, col: 7 },
  { code: "MI", name: "Michigan", row: 3, col: 8 },
  { code: "NY", name: "New York", row: 3, col: 9 },
  { code: "RI", name: "Rhode Island", row: 3, col: 10 },
  { code: "MA", name: "Massachusetts", row: 3, col: 11 },
  { code: "OR", name: "Oregon", row: 4, col: 1, noStateTax: true },
  { code: "NV", name: "Nevada", row: 4, col: 2 },
  { code: "WY", name: "Wyoming", row: 4, col: 3 },
  { code: "SD", name: "South Dakota", row: 4, col: 4 },
  { code: "IA", name: "Iowa", row: 4, col: 5 },
  { code: "IN", name: "Indiana", row: 4, col: 6 },
  { code: "OH", name: "Ohio", row: 4, col: 7 },
  { code: "PA", name: "Pennsylvania", row: 4, col: 8 },
  { code: "NJ", name: "New Jersey", row: 4, col: 9 },
  { code: "CT", name: "Connecticut", row: 4, col: 10 },
  { code: "CA", name: "California", row: 5, col: 1 },
  { code: "UT", name: "Utah", row: 5, col: 2 },
  { code: "CO", name: "Colorado", row: 5, col: 3 },
  { code: "NE", name: "Nebraska", row: 5, col: 4 },
  { code: "MO", name: "Missouri", row: 5, col: 5 },
  { code: "KY", name: "Kentucky", row: 5, col: 6 },
  { code: "WV", name: "West Virginia", row: 5, col: 7 },
  { code: "VA", name: "Virginia", row: 5, col: 8 },
  { code: "MD", name: "Maryland", row: 5, col: 9 },
  { code: "DE", name: "Delaware", row: 5, col: 10, noStateTax: true },
  { code: "AZ", name: "Arizona", row: 6, col: 2 },
  { code: "NM", name: "New Mexico", row: 6, col: 3 },
  { code: "KS", name: "Kansas", row: 6, col: 4 },
  { code: "AR", name: "Arkansas", row: 6, col: 5 },
  { code: "TN", name: "Tennessee", row: 6, col: 6 },
  { code: "NC", name: "North Carolina", row: 6, col: 7 },
  { code: "SC", name: "South Carolina", row: 6, col: 8 },
  { code: "OK", name: "Oklahoma", row: 7, col: 4 },
  { code: "LA", name: "Louisiana", row: 7, col: 5 },
  { code: "MS", name: "Mississippi", row: 7, col: 6 },
  { code: "AL", name: "Alabama", row: 7, col: 7 },
  { code: "GA", name: "Georgia", row: 7, col: 8 },
  { code: "HI", name: "Hawaii", row: 8, col: 1 },
  { code: "TX", name: "Texas", row: 8, col: 4 },
  { code: "FL", name: "Florida", row: 8, col: 8 },
];

const compareCards = [
  {
    name: "Hulm POS",
    highlighted: true,
    summary:
      "Flat monthly plans from $25. Runs in any browser with offline mode; when online, your data syncs automatically. Card payments through your payment provider. 1-month free trial, no card.",
  },
  {
    name: "Square",
    highlighted: false,
    summary:
      "Free plan, Plus at $49 and Premium at $149 per location per month. No locked-in contracts. Offline payments are stored for 24 hours.",
  },
  {
    name: "Loyverse",
    highlighted: false,
    summary:
      "Free core POS with optional paid add-ons. Runs on phones and tablets and records sales offline. Card payments need an integrated provider online.",
  },
  {
    name: "Odoo POS",
    highlighted: false,
    summary:
      "Web-based POS on any browser with offline mode, part of a wider business suite. A good fit if you also want accounting and ERP.",
  },
];

const feeBars = [
  { label: "Square Free", price: "$0", widthPercent: 4, isHulm: false },
  { label: "Square Plus", price: "$49", widthPercent: 33, isHulm: false },
  { label: "Lightspeed Basic", price: "$89", widthPercent: 60, isHulm: false },
  { label: "Square Premium", price: "$149", widthPercent: 100, isHulm: false },
  { label: "Hulm POS", price: "$25", widthPercent: 17, isHulm: true },
];

const pricingPlans = [
  {
    name: "STARTER",
    badge: null,
    priceLabel: "$25",
    cadence: "month",
    capacity: "1 user · 1 location",
    features: [
      "POS billing and cash management",
      "Offline mode (syncs data when online)",
      "Basic inventory",
      "Customer records and reports",
      "Phone and WhatsApp support",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: `${REGISTER_URL}?plan=starter`,
    external: true,
  },
  {
    name: "GROWTH",
    badge: "Best value",
    priceLabel: "$50",
    cadence: "month",
    capacity: "5 users · 2 locations",
    features: [
      "Everything in Starter",
      "CRM and loyalty",
      "Vendor and purchase management",
      "Advanced reporting",
    ],
    highlighted: true,
    ctaLabel: "Start free trial",
    ctaHref: `${REGISTER_URL}?plan=growth`,
    external: true,
  },
  {
    name: "BUSINESS",
    badge: null,
    priceLabel: "$100",
    cadence: "month",
    capacity: "10 users · 5 locations",
    features: [
      "Everything in Growth",
      "Accounting dashboards",
      "Automation and API",
      "Multi-location view",
    ],
    highlighted: false,
    ctaLabel: "Start free trial",
    ctaHref: `${REGISTER_URL}?plan=business`,
    external: true,
  },
  {
    name: "ENTERPRISE",
    badge: null,
    priceLabel: "Custom",
    cadence: "",
    capacity: "Tailored rollout",
    features: [
      "Custom deployment scope",
      "Dedicated account manager",
      "SLA options",
      "Rollout planning",
    ],
    highlighted: false,
    ctaLabel: "Book a demo",
    ctaHref: "/book-a-demo/?plan=enterprise",
    external: false,
  },
];

const onboardingSteps = [
  {
    number: "1",
    title: "Start your free trial",
    description: "Register, verify your email and choose the apps you need. No card.",
  },
  {
    number: "2",
    title: "Set up with our team",
    description:
      "Add products, locations and sales tax rates. Import your catalog from a spreadsheet.",
  },
  {
    number: "3",
    title: "Take your first sale",
    description:
      "Scan, take payments through your provider and watch live sales and stock.",
  },
];

const directoryLogos = [
  {
    name: "Product Hunt",
    href: "https://www.producthunt.com/products/hulm-solutions-pos",
    src: "/images/home/trusted/product-hunt.webp",
    alt: "Hulm POS on Product Hunt",
    width: 260,
    height: 61,
    className: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "GoodFirms",
    href: "https://www.goodfirms.co/software/hulm-pos",
    src: "/images/home/trusted/goodfirms-partner.webp",
    alt: "GoodFirms Partner Badge - Hulm POS",
    width: 200,
    height: 225,
    className: "h-9 sm:h-10 w-auto object-contain",
  },
  {
    name: "SoftwareSuggest",
    href: "https://www.softwaresuggest.com/hulm-pos",
    src: "/images/home/trusted/softwaresuggest.svg",
    alt: "SoftwareSuggest Software Review - Hulm POS",
    width: 145,
    height: 46,
    className: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "SaaSworthy",
    href: "https://www.saasworthy.com/product/hulm-pos",
    src: "/images/home/trusted/saasworthy.svg",
    alt: "SaaSworthy Software Review - Hulm POS",
    width: 176,
    height: 38,
    className: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "SourceForge",
    href: "https://sourceforge.net/software/product/Hulm-POS/",
    src: "/images/home/trusted/sourceforge.svg",
    alt: "SourceForge Software Review - Hulm POS",
    width: 653,
    height: 103,
    className: "h-5 sm:h-6 w-auto object-contain",
  },
];

const usaCaseStudies = [
  {
    title: "Cupcake Queen Bakery, Doha",
    industry: "BAKERY & CONFECTIONERY",
    metric: "100% Branch Sync",
    summary:
      "Replaced disconnected branch registers and a WhatsApp order book across 4 branches with one cloud POS for custom cakes, deposits, and perishable stock control.",
    href: "/pos-case-studies/cupcake-queen-bakery-pos-qatar/",
  },
  {
    title: "CarePlus Pharmacy, Islamabad",
    industry: "PHARMACY & HEALTHCARE",
    metric: "45% Less Expiry Loss",
    summary:
      "Tracked 6,500+ pharmaceutical SKUs with batch and expiry alerts, dual box-and-strip unit pricing, and faster prescription checkout during evening clinic peaks.",
    href: "/pos-case-studies/careplus-pharmacy-pos-islamabad/",
  },
  {
    title: "Smash & Grill, Islamabad",
    industry: "RESTAURANT & QSR",
    metric: "75s Ticket Firing",
    summary:
      "Unified dine-in, takeaway, and delivery aggregator orders onto one terminal with Kitchen Display Systems (KDS) and automated recipe-level ingredient deduction.",
    href: "/pos-case-studies/smash-and-grill-burger-pos-islamabad/",
  },
  {
    title: "Farhan Caterers, Karachi",
    industry: "CATERING & HOSPITALITY",
    metric: "3x Event Capacity",
    summary:
      "Moved from a diary and spreadsheets to Hulm POS for advance event bookings, guest-count ingredient costing, and automated billing.",
    href: "/pos-case-studies/farhan-caterers-pos-karachi/",
  },
];

// Exact 12 FAQs — rendered visibly in <FaqDetails> AND mirrored word-for-word in FAQPage JSON-LD
export const usaFaqs: FaqDetailsItem[] = [
  {
    q: "What is a cloud based POS system?",
    a: "A cloud based POS system stores sales, stock and customer data online instead of on one computer. You log in from any browser to ring up sales, check inventory and view reports across locations. If the internet drops, built-in offline mode lets you keep billing and syncs the data automatically when online.",
  },
  {
    q: "What is the best POS system for small business?",
    a: "One that is cloud based, billed monthly, easy to learn and covers checkout, inventory, sales tax and reports. Hulm POS fits that for retail, restaurants, bars, coffee shops and salons, from $25 per month.",
  },
  {
    q: "What is the best POS system for a retail store?",
    a: "Look for barcode scanning, product variants, live stock by location, purchase orders and low-stock alerts. Hulm covers these for boutiques, grocery, convenience, liquor, supermarket and furniture stores.",
  },
  {
    q: "What is the best POS for a restaurant?",
    a: "A restaurant POS system should handle tables, modifiers, split checks, tips and kitchen tickets without slowing service. Compare those features and total monthly cost. Hulm offers a 1-month free trial to test them.",
  },
  {
    q: "Do you have a bar, coffee shop or food truck POS system?",
    a: "Yes. The same cloud POS works as a bar POS system, a coffee shop POS system and a food truck POS system, using a phone, tablet or touch screen, even through signal gaps on the road.",
  },
  {
    q: "Is there a salon POS system?",
    a: "Yes. Hulm records the stylist, services, product sales and tips on one ticket, with client history and staff commissions.",
  },
  {
    q: "How does Hulm handle sales tax in the USA?",
    a: "U.S. sales tax is set by states and local jurisdictions. You set the rates for each store during setup, and every sale is saved with its tax. Confirm rates and rules with your accountant.",
  },
  {
    q: "How much does a small business POS system cost?",
    a: "Hulm plans start at $25 per month with a 1-month free trial and no card. Card processing fees are set by your payment provider, and hardware is optional.",
  },
  {
    q: "Do I need a touch screen POS system?",
    a: "No. Hulm runs in a modern browser, so a touch screen, iPad, Android tablet, laptop or phone all work. Add a receipt printer, scanner or cash drawer if your counter needs them.",
  },
  {
    q: "Can I accept card payments?",
    a: "Yes. Chip (EMV) and contactless payments run through your payment provider and terminal, and Hulm records each payment against the sale. Confirm your provider with our team before rollout.",
  },
  {
    q: "Can I switch from Square, Clover or another POS?",
    a: "Yes. Export your product catalog as a spreadsheet and import it into Hulm. Our team helps with setup so you can go live on a quiet day.",
  },
  {
    q: "Is a cloud POS secure?",
    a: "Hulm runs over encrypted HTTPS connections, and user roles control staff access. Card payments are handled by your payment provider. Ask our team for current security details.",
  },
];

export function UsaLandingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: "en-US",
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
          { "@type": "ListItem", position: 2, name: "POS Software USA", item: PAGE_URL },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#softwareapplication`,
        name: "Hulm POS",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Point of sale software",
        operatingSystem: "Web, iOS, Android",
        url: PAGE_URL,
        description: META_DESCRIPTION,
        areaServed: { "@type": "Country", name: "United States" },
        offers: [
          {
            "@type": "Offer",
            name: "Starter Plan",
            price: "25",
            priceCurrency: "USD",
            url: `${PAGE_URL}#pricing`,
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth Plan",
            price: "50",
            priceCurrency: "USD",
            url: `${PAGE_URL}#pricing`,
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Business Plan",
            price: "100",
            priceCurrency: "USD",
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
          sameAs: [
            "https://www.linkedin.com/company/hulm-solutions/",
            "https://www.producthunt.com/products/hulm-solutions-pos",
            "https://www.goodfirms.co/software/hulm-pos",
          ],
        },
      },
      faqPageSchema(usaFaqs, `${PAGE_URL}#faq`),
    ],
  };

  return (
    <div className="relative flex flex-col min-h-screen bg-white text-slate-900">
      <JsonLd data={schema} />

      {/* 1. TOP ANNOUNCEMENT STRIP */}
      <div className="bg-[#081A35] text-white py-2.5 px-4 text-center text-xs sm:text-[13px] font-medium border-b border-white/10">
        1-month free trial &middot; No credit card &middot; Month-to-month plans &middot; Setup help by phone, chat and WhatsApp
      </div>

      {/* 2. HERO SECTION — Starry Navy & Bottom Stripes */}
      <section className="relative overflow-hidden bg-[#0E2850] text-white py-12 sm:py-16 lg:py-20">
        {/* Staggered 5-pointed star field across the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='84' viewBox='0 0 96 84'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpolygon points='24,8 27.06,16.79 36.36,16.98 28.95,22.61 31.64,31.52 24,26.2 16.36,31.52 19.05,22.61 11.64,16.98 20.94,16.79'/%3E%3Cpolygon points='72,50 75.06,58.79 84.36,58.98 76.95,64.61 79.64,73.52 72,68.2 64.36,73.52 67.05,64.61 59.64,58.98 68.94,58.79'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "96px 84px",
          }}
        />
        {/* Subtle red & navy horizontal stripes band along the bottom of the hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-32"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, rgba(168, 28, 42, 0.55) 0px, rgba(168, 28, 42, 0.55) 14px, rgba(11, 33, 68, 0.35) 14px, rgba(11, 33, 68, 0.35) 28px)",
          }}
        />

        <Container className="relative z-10 max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-7 lg:pr-6">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#071734]/70 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-slate-200 mb-0">
                  POS SYSTEM USA &middot; POINT OF SALE SOFTWARE FOR SMALL BUSINESS
                </p>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.15] tracking-[-0.025em] text-white max-w-2xl">
                Cloud Based POS System for U.S. Small Businesses
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-100 max-w-xl font-normal mb-0">
                Hulm is a cloud based POS system and point of sale software in the USA for retail stores, restaurants, bars, coffee shops and salons. Check out customers on any touch screen, track inventory live, set sales tax by location and see every store in one dashboard. Plans from $25 per month.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold rounded-lg px-7 text-sm shadow-md transition-colors"
                >
                  <a href="#trial-form">Start 1-month free trial</a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] bg-[#081A36]/75 hover:bg-white/15 text-white border-white/40 hover:border-white font-semibold rounded-lg px-7 text-sm backdrop-blur-xs transition-colors"
                >
                  <Link href="/book-a-demo/">Book a live demo</Link>
                </Button>
              </div>

              {/* Hero Proof Pills */}
              <ul className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 max-w-xl">
                {heroBadges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-full border border-white/25 bg-[#081A36]/70 backdrop-blur-xs px-3.5 py-1.5 text-xs font-medium text-slate-100"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Trial Signup Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                id="trial-form"
                className="w-full max-w-[440px] rounded-2xl bg-white text-slate-900 p-6 sm:p-7 shadow-[0_24px_60px_-12px_rgba(4,12,28,0.65)] border border-slate-200 border-t-[5px] border-t-[#B91C1C]"
              >
                <UsaForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. BUILT FOR U.S. BUSINESSES */}
      <Section className="py-10 sm:py-12 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-4">
            BUILT FOR U.S. BUSINESSES
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {businessTiles.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 min-h-[56px] rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-[#0F2749] hover:border-[#0F2749] hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  <Icon className="w-5 h-5 text-[#0F2749] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. SXO QUICK-ANSWER BLOCK */}
      <Section className="py-10 sm:py-14 bg-white">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10 space-y-6 sm:space-y-8">
          <div className="rounded-2xl border border-[#CBD8EA] bg-[#EEF3F9] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2749] tracking-tight mb-3">
              What is the best POS system for a small business?
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mb-5">
              The best POS system for a small business is cloud based, easy to learn and billed monthly without a long contract. It should handle fast checkout, inventory, sales tax by location, customer records and reports on a touch screen, tablet or phone, and it should grow when you open a second store. Hulm POS covers all of this from $25 per month with a 1-month free trial.
            </p>

            <h3 className="text-base sm:text-lg font-bold text-[#0F2749] mb-3">
              How to choose the best small business point of sale
            </h3>
            <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5 marker:font-bold marker:text-[#0F2749]">
              {howToChoosePoints.map((pt) => (
                <li key={pt.label}>
                  <strong className="text-[#0F2749]">{pt.label}</strong> {pt.text}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-[#CBD8EA] bg-[#EEF3F9] p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-bold text-[#0F2749] mb-2">
              What is point of sale system software?
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 mb-0">
              Point of sale system software is the program that rings up sales, records payments from your card terminal, tracks inventory and keeps a history of every transaction. A cloud based POS system stores that data online, so you can see sales and stock from any device.
            </p>
          </div>
        </Container>
      </Section>

      {/* 6. FEATURES + 4-STEP SALE FLOW + SAMPLE RECEIPT */}
      <Section className="py-12 sm:py-16 bg-slate-50 border-y border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-4xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              FEATURES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-3">
              Cloud based POS system features for U.S. stores
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-0">
              Hulm works as an electronic point of sale system in any browser. Use a touch screen POS system, an iPad or Android tablet, a laptop or a phone. Cloud-based POS USA merchants can also add a receipt printer, barcode scanner and cash drawer, and rely on offline mode to keep ringing up sales and sync data when back online.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-12">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#EEF3F9] border border-[#CBD8EA]/70 text-[#0F2749] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[#0F2749] mb-0">{feat.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* How a sale moves through Hulm */}
          <div className="pt-2">
            <h3 className="text-lg sm:text-xl font-bold text-[#0F2749] mb-5">
              How a sale moves through Hulm
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left side: 4 steps in a 2x2 grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {saleSteps.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-lg bg-[#EEF3F9] text-[#0F2749] mb-3.5 flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="text-base font-bold text-[#0F2749] mb-1.5">{item.step}</div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right side: Realistic thermal POS receipt */}
              <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
                <div className="w-full max-w-[350px]">
                  <div className="relative bg-white border border-slate-200 rounded-t-lg px-6 pt-6 pb-7 shadow-[0_16px_40px_-12px_rgba(15,39,73,0.16)] font-mono text-xs text-slate-800">
                    {/* Thermal receipt header */}
                    <div className="text-center pb-4 border-b border-dashed border-slate-300">
                      <div className="font-sans text-sm font-extrabold uppercase tracking-wider text-[#0F2749]">
                        Main Street Market
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Register 2 &middot; POS Receipt #1042
                      </div>
                    </div>

                    {/* Itemized lines */}
                    <div className="py-3.5 space-y-2 border-b border-dashed border-slate-300">
                      <div className="flex items-center justify-between gap-4">
                        <span>Item A x2</span>
                        <span className="tabular-nums font-medium">$24.00</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>Item B x1</span>
                        <span className="tabular-nums font-medium">$11.50</span>
                      </div>
                    </div>

                    {/* Subtotal, tax & tip */}
                    <div className="py-3.5 space-y-2 border-b border-dashed border-slate-300 text-slate-600">
                      <div className="flex items-center justify-between gap-4">
                        <span>Subtotal</span>
                        <span className="tabular-nums">$35.50</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>Sales tax (8.25%)</span>
                        <span className="tabular-nums">$2.93</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>Tip (18%)</span>
                        <span className="tabular-nums">$6.39</span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="py-3.5 flex items-center justify-between gap-4 text-sm font-bold text-[#0F2749] border-b border-dashed border-slate-300">
                      <span className="font-sans uppercase tracking-wide">Total</span>
                      <span className="tabular-nums text-base">$44.82</span>
                    </div>

                    {/* Payment & receipt footer */}
                    <div className="pt-3.5 text-center space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>Card (EMV / Tap)</span>
                        <span className="font-semibold text-[#167c70]">Approved</span>
                      </div>
                      {/* Decorative receipt barcode strip */}
                      <div
                        aria-hidden="true"
                        className="mx-auto h-7 w-40 opacity-75"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(to right, #0F2749 0px, #0F2749 2px, transparent 2px, transparent 4px, #0F2749 4px, #0F2749 5px, transparent 5px, transparent 8px, #0F2749 8px, #0F2749 11px, transparent 11px, transparent 13px)",
                        }}
                      />
                      <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500 mb-0">
                        Thank you for your business
                      </p>
                    </div>

                    {/* Serrated paper bottom edge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 right-0 -bottom-2 h-2.5"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #ffffff 50%, transparent 50%), linear-gradient(225deg, #ffffff 50%, transparent 50%)",
                        backgroundSize: "12px 10px",
                        backgroundRepeat: "repeat-x",
                      }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 text-center mt-4 mb-0">
                    Sample layout only. Tax rates are set per location in your account.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 7. RETAIL SECTION */}
      <Section id="retail" className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-4xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              RETAIL
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-3">
              POS system for retail store: inventory, tax and multiple locations
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-0">
              A{" "}
              <Link
                href="/industries/retail-store/"
                className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
              >
                POS system for retail store
              </Link>{" "}
              owners lives or dies on inventory accuracy. Hulm scans barcodes, tracks stock in every location, flags low items and moves stock between stores. If you are comparing the best POS system for retail, check for product variants, purchase orders, vendor records and clear reports.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-7">
            {retailSubVerticals.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#EEF3F9] border border-[#CBD8EA]/70 text-[#0F2749] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[#0F2749] mb-0">{card.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            {retailChipLinks.map((chip) => (
              <Link
                key={chip.href + chip.label}
                href={chip.href}
                className="inline-flex items-center min-h-[48px] px-4 rounded-full border border-[#0F2749]/30 bg-white text-xs sm:text-sm font-semibold text-[#0F2749] hover:border-[#0F2749] hover:bg-slate-50 transition-colors"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. RESTAURANTS, BARS AND COFFEE SHOPS */}
      <Section id="restaurants-bars" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-4xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              RESTAURANTS, BARS AND COFFEE SHOPS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-3">
              Cloud based restaurant POS for restaurants, bars, cafes and food trucks
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-0">
              A{" "}
              <Link
                href="/industries/restaurant-pos/"
                className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
              >
                restaurant POS system
              </Link>{" "}
              has to be fast at the counter and clear in the kitchen. Hulm&apos;s cloud based restaurant POS handles table, takeaway and delivery orders, modifiers, split bills, tips and kitchen tickets. Looking for the best restaurant POS? Compare speed, kitchen flow, tip handling and monthly cost, not just hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-7">
            {hospitalityCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#EEF3F9] border border-[#CBD8EA]/70 text-[#0F2749] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2749] mb-0">
                      <Link href={card.href} className="hover:text-[#B91C1C] transition-colors">
                        {card.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                    {card.description}
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4 marker:text-[#0F2749]">
                    {card.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3">
            {hospitalityChipLinks.map((chip) => (
              <Link
                key={chip.href + chip.label}
                href={chip.href}
                className="inline-flex items-center min-h-[48px] px-4 rounded-full border border-[#0F2749]/30 bg-white text-xs sm:text-sm font-semibold text-[#0F2749] hover:border-[#0F2749] hover:bg-slate-50 transition-colors"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. SALONS AND SERVICES */}
      <Section id="salons" className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-4xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              SALONS AND SERVICES
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-3">
              Salon POS system for appointments, products and tips
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-6">
              A{" "}
              <Link
                href="/industries/salon-pos/"
                className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
              >
                salon POS system
              </Link>{" "}
              should take payment, record the stylist, sell products and add tips in one step. Hulm keeps client history, staff commissions and retail stock together so the front desk stays quick.
            </p>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[48px] rounded-lg border-[#0F2749] text-[#0F2749] hover:bg-slate-50 font-semibold px-6 text-sm"
            >
              <Link href="/industries/salon-pos/">Salon POS system details</Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* 10. PAYMENTS, SALES TAX & 50-STATE U.S. GRID */}
      <Section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Side: Heading + Card payments & Sales tax */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
                  PAYMENTS AND SALES TAX
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-0">
                  Card payments and sales tax, explained plainly
                </h2>
              </div>

              <div className="space-y-5">
                <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#EEF3F9] border border-[#CBD8EA]/70 text-[#0F2749] flex items-center justify-center shrink-0">
                      <CreditCard className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2749] mb-0">
                      Card payments
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                    Chip (EMV) and contactless payments run through your payment provider and terminal. Hulm records each payment against the sale. Confirm your supported provider and terminal with our team before rollout.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#EEF3F9] border border-[#CBD8EA]/70 text-[#0F2749] flex items-center justify-center shrink-0">
                      <Percent className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F2749] mb-0">
                      Sales tax
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                    U.S. sales tax is set by state and local jurisdictions, so rates differ by store. You set the rates for each location with our team, and every sale keeps its tax. Confirm rates with your accountant.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: 50-State Grid Map */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-2xs">
                <h3 className="text-base sm:text-lg font-bold text-[#0F2749] text-center mb-5">
                  One POS for stores in any U.S. state
                </h3>

                {/* Mobile: clean 5-column responsive grid (fits within viewport without horizontal swipe) */}
                <div className="grid grid-cols-5 gap-1.5 sm:hidden">
                  {US_STATES_MAP.map((st) => (
                    <div
                      key={st.code}
                      title={`${st.name}${st.noStateTax ? " (No statewide sales tax)" : ""}`}
                      aria-label={`${st.name}${st.noStateTax ? ", no statewide sales tax" : ""}`}
                      className={`h-10 rounded-md flex items-center justify-center text-xs font-bold text-white ${
                        st.noStateTax ? "bg-[#B91C1C]" : "bg-[#0F2749]"
                      }`}
                    >
                      {st.code}
                    </div>
                  ))}
                </div>

                {/* Tablet/Desktop: Geographic 11-column U.S. tile map */}
                <div className="hidden sm:grid grid-cols-11 gap-1.5">
                  {US_STATES_MAP.map((st) => (
                    <div
                      key={st.code}
                      style={{ gridColumnStart: st.col, gridRowStart: st.row }}
                      title={`${st.name}${st.noStateTax ? " (No statewide sales tax)" : ""}`}
                      aria-label={`${st.name}${st.noStateTax ? ", no statewide sales tax" : ""}`}
                      className={`h-9 xl:h-10 rounded-md flex items-center justify-center text-[11px] font-bold text-white shadow-2xs ${
                        st.noStateTax ? "bg-[#B91C1C]" : "bg-[#0F2749]"
                      }`}
                    >
                      {st.code}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                  <span
                    aria-hidden="true"
                    className="w-3 h-3 rounded-xs bg-[#B91C1C] shrink-0 mt-0.5"
                  />
                  <span>
                    No statewide sales tax (AK, DE, MT, NH, OR). Other states set their own rates, and local taxes can add more. Whether you run one POS in USA retail or multiple branches, Hulm saves the rate you set for each store.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 11. COMPARE SECTION */}
      <Section id="compare" className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-4xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              COMPARE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-2">
              Best POS systems USA: Hulm vs Square, Loyverse and Odoo
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mb-1">
              Point of sale systems USA owners shortlist most often start free. Here is how they differ.
            </p>
            <p className="text-xs text-slate-500 mb-0">
              Competitor details checked from their public pages, December 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-10">
            {compareCards.map((col) => (
              <article
                key={col.name}
                className={`rounded-xl p-5 sm:p-6 ${
                  col.highlighted
                    ? "border-2 border-[#B91C1C] bg-white shadow-sm"
                    : "border border-slate-200 bg-slate-50/60"
                }`}
              >
                <h3 className="text-base font-bold text-[#0F2749] mb-2">{col.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                  {col.summary}
                </p>
              </article>
            ))}
          </div>

          {/* Monthly software fee per location (no swipe table — responsive stacked bars) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7">
            <h3 className="text-base sm:text-lg font-bold text-[#0F2749] mb-1">
              Monthly software fee per location
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Published software fees only, December 2026. Card processing is extra on every platform.
            </p>

            <div className="space-y-3.5">
              {feeBars.map((bar) => (
                <div
                  key={bar.label}
                  className="grid grid-cols-1 sm:grid-cols-[150px_1fr_88px] items-center gap-1.5 sm:gap-4"
                >
                  <span
                    className={`text-xs sm:text-sm ${
                      bar.isHulm ? "font-bold text-[#0F2749]" : "font-medium text-slate-700"
                    }`}
                  >
                    {bar.label}
                  </span>
                  <div className="h-4 w-full rounded-full bg-slate-200/70 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        bar.isHulm
                          ? "bg-[#B91C1C] bg-[repeating-linear-gradient(-45deg,#B91C1C,#B91C1C_8px,#991B1B_8px,#991B1B_16px)]"
                          : "bg-[#0F2749]"
                      }`}
                      style={{ width: `${bar.widthPercent}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs sm:text-sm sm:text-right font-bold tabular-nums ${
                      bar.isHulm ? "text-[#B91C1C]" : "text-[#0F2749]"
                    }`}
                  >
                    {bar.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 12. PRICING IN USD */}
      <Section id="pricing" className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-3xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              PRICING IN USD
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-2">
              Cloud POS pricing for small business, no hidden fees
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 mb-0">
              Month-to-month plans. Add locations and users as you grow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {pricingPlans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-xl p-5 sm:p-6 flex flex-col justify-between bg-white ${
                  plan.highlighted
                    ? "border-2 border-[#B91C1C] shadow-md"
                    : "border border-slate-200 shadow-2xs"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                      {plan.name}
                    </span>
                    {plan.badge ? (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#B91C1C] text-white">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-2xl font-extrabold text-[#0F2749] tracking-tight">
                      {plan.priceLabel}
                    </span>
                    {plan.cadence ? (
                      <span className="text-xs font-medium text-slate-500">/{plan.cadence}</span>
                    ) : null}
                  </div>

                  <p className="mt-1.5 text-xs text-slate-600 font-medium mb-0">{plan.capacity}</p>

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-[13px] text-slate-700 leading-snug list-disc pl-4 marker:text-[#0F2749]">
                    {plan.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    asChild
                    variant={plan.highlighted ? "default" : "outline"}
                    className={
                      plan.highlighted
                        ? "w-full min-h-[48px] h-12 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold text-sm"
                        : "w-full min-h-[48px] h-12 rounded-lg border-[#0F2749] text-[#0F2749] hover:bg-slate-50 font-semibold text-sm"
                    }
                  >
                    {plan.external ? (
                      <a href={plan.ctaHref} target="_blank" rel="noopener noreferrer">
                        {plan.ctaLabel}
                      </a>
                    ) : (
                      <Link href={plan.ctaHref}>{plan.ctaLabel}</Link>
                    )}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-0">
            Prices in USD, excluding applicable sales tax. Card processing fees are set by your payment provider. Month-to-month plans; confirm contract and cancellation terms with our team.{" "}
            <Link
              href="/pricing/"
              className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
            >
              See the full plan comparison
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* 13. START SELLING IN 3 STEPS */}
      <Section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-6">
            Start selling in 3 steps
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {onboardingSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs"
              >
                <div className="w-8 h-8 rounded-full bg-[#0F2749] text-white text-xs font-bold flex items-center justify-center mb-3">
                  {step.number}
                </div>
                <h3 className="text-base font-bold text-[#0F2749] mb-1.5">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-0">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 14. ABOUT HULM, LISTED ON LOGOS & CASE STUDIES */}
      <Section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="max-w-3xl mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              ABOUT HULM
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749] mb-3">
              Who builds Hulm POS
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-0">
              Hulm POS is built by{" "}
              <a
                href="https://logic-unit.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
              >
                Logic-unit
              </a>
              , a software company based in Karachi, Pakistan, serving merchants who use our point of sale software in USA, the Gulf and South Asia. Reach our onboarding team via{" "}
              <Link
                href="/contact/"
                className="font-semibold text-[#0F2749] hover:text-[#B91C1C]"
              >
                contact page
              </Link>
              , email ({contactInfo.email}) or WhatsApp ({contactInfo.phoneDisplay}).
            </p>
          </div>

          {/* 1. Listed on: showing logos */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F2749]">
                Listed on
              </span>
              <span className="text-xs text-slate-500">
                Featured across software review platforms &amp; directories
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              {directoryLogos.map((dir) => (
                <a
                  key={dir.name}
                  href={dir.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={dir.name}
                  aria-label={`${dir.name} - Hulm POS`}
                  className="inline-flex items-center justify-center min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white shadow-2xs hover:border-[#0F2749]/40 hover:shadow-xs transition-all"
                >
                  <Image
                    src={dir.src}
                    alt={dir.alt}
                    width={dir.width}
                    height={dir.height}
                    unoptimized={dir.src.endsWith(".svg")}
                    loading="lazy"
                    className={dir.className}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Showing case studies (matching site case study card style) */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-1">
                CASE STUDIES
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F2749] mb-0">
                See Hulm in action (case studies from other markets)
              </h3>
            </div>
            <Link
              href="/pos-case-studies/"
              className="inline-flex items-center gap-1.5 min-h-[48px] text-xs sm:text-sm font-semibold text-[#0F2749] hover:text-[#B91C1C]"
            >
              <span>All case studies</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {usaCaseStudies.map((cs) => (
              <article
                key={cs.href}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-2xs hover:border-[#0F2749]/45 transition-colors"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C] mb-0">
                    CASE STUDY &middot; {cs.industry}
                  </p>
                  <h4 className="mt-2.5 text-lg font-bold text-[#0F2749] leading-snug">
                    {cs.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 mb-0">
                    {cs.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-[#0F2749] bg-white border border-slate-200 px-3 py-1 rounded-full whitespace-nowrap shrink-0">
                    {cs.metric}
                  </span>
                  <Link
                    href={cs.href}
                    className="inline-flex items-center gap-1.5 min-h-[48px] text-sm font-semibold text-[#0F2749] hover:text-[#B91C1C] whitespace-nowrap shrink-0"
                  >
                    <span>Read the case study</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-500 mb-0">
            Reviewed by{" "}
            <Link
              href="/author/"
              className="text-slate-600 hover:text-[#0F2749]"
            >
              Hulm Solutions Editorial Team
            </Link>
            . Updated December 2026.{" "}
            <Link
              href="/editorial-policy/"
              className="text-slate-600 hover:text-[#0F2749]"
            >
              Editorial Policy
            </Link>
          </p>
        </Container>
      </Section>

      {/* 15. FAQ SECTION (12 FAQs matching FAQPage JSON-LD word-for-word) */}
      <Section id="faq" className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="mb-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B91C1C] mb-2">
              FAQ
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2749]">
              POS system USA: frequently asked questions
            </h2>
          </div>

          <FaqDetails items={usaFaqs} />
        </Container>
      </Section>

      {/* 16. BOTTOM CONVERSION CTA */}
      <section className="bg-[#0C2344] text-white py-12 sm:py-16">
        <Container className="max-w-6xl pl-6 pr-5 sm:pl-10 sm:pr-8 lg:pl-12 lg:pr-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2">
              Ready to run your U.S. stores on one cloud POS?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-6">
              1 month free. No credit card. Month-to-month plans.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="min-h-[48px] bg-[#B91C1C] hover:bg-[#991B1B] text-white font-bold rounded-lg px-7 text-sm"
              >
                <a href={REGISTER_URL} target="_blank" rel="noopener noreferrer">
                  <span>Start free trial</span>
                  <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-[48px] bg-transparent hover:bg-white/10 text-white border-white/40 hover:border-white font-semibold rounded-lg px-7 text-sm"
              >
                <Link href="/book-a-demo/">Book a live demo</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
