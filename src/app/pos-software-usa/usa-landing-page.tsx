import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  CheckCircle2,
  Cloud,
  CreditCard,
  DollarSign,
  ExternalLink,
  History,
  Laptop,
  Layers,
  MessageSquare,
  Monitor,
  Package,
  Percent,
  Receipt,
  ScanBarcode,
  ShoppingBag,
  Smartphone,
  Store,
  Tablet,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";
import { FaqDetails, faqPageSchema, type FaqDetailsItem } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { contactInfo, CORRECT_ADDRESS } from "@/lib/contact-info";
import { SITE_URL } from "@/lib/seo/page-seo";
import { UsaHeader } from "./usa-header";
import { UsaFooter } from "./usa-footer";
import { UsaForm } from "./usa-form";
import { UsaHeroPosAnimation } from "./usa-hero-pos-animation";
import { UsaIndustriesTabs } from "./usa-industries-tabs";
import { UsaStickyBar } from "./usa-sticky-bar";
import { UsaLangSync } from "./usa-lang-sync";
import {
  UsaBrowserFrame,
  UsaHowItWorksDiagram,
  UsaMultiStoreCostChart,
  UsaPaymentsDiagram,
  UsaSampleReceipt,
} from "./usa-visuals";

const REGISTER_URL = "https://app.hulmsolutions.com/Register";
const PAGE_URL = `${SITE_URL}/pos-software-usa/`;
const META_TITLE = "Cloud Based POS System for Small Business in USA | HulmPOS";
const META_DESCRIPTION =
  "Cloud based POS system in USA for retail stores, restaurants, bars and salons. Get best POS system for small business free trial now.";

const keyFacts = [
  { label: "Starting price", value: "$25/mo (1 user, 1 location)" },
  { label: "Free trial", value: "1-month free trial, no credit card required" },
  {
    label: "Devices",
    value: "Works on touch screen, tablet, laptop, or phone in any modern browser",
  },
  {
    label: "Offline mode",
    value:
      "Offline mode keeps billing going if the internet drops and syncs your data automatically when online",
  },
  {
    label: "Card payments",
    value: "Chip (EMV) and contactless payments through your payment provider and terminal",
  },
  { label: "Support", value: "Email and WhatsApp" },
] as const;

const howToChoosePoints = [
  {
    step: "01",
    label: "Total monthly cost:",
    text: "software fee plus card processing and hardware.",
    icon: DollarSign,
  },
  {
    step: "02",
    label: "Your devices:",
    text: "works on a touch screen POS system, tablet, laptop or phone you own.",
    icon: Laptop,
  },
  {
    step: "03",
    label: "Inventory by location:",
    text: "live stock and low-stock alerts.",
    icon: Package,
  },
  {
    step: "04",
    label: "Industry tools:",
    text: "tables and tips, appointments, or product variants.",
    icon: Layers,
  },
  {
    step: "05",
    label: "Backup plan:",
    text: "offline mode keeps billing going if the internet drops and syncs your data automatically when online.",
    icon: WifiOff,
  },
  {
    step: "06",
    label: "Support:",
    text: "a real person by phone or chat.",
    icon: MessageSquare,
  },
] as const;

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
] as const;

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
] as const;

const productScreenshots = [
  {
    src: "/images/product/inventory-stock-screen.webp",
    alt: "Hulm POS inventory management screen displaying total items, low-stock, and out-of-stock counts",
    caption: "Inventory: total items, low-stock alerts, and live quantity updates.",
    width: 1201,
    height: 688,
  },
  {
    src: "/images/product/restaurant-table-management.webp",
    alt: "Hulm POS restaurant table management screen showing free, occupied, and served tables",
    caption: "Tables: check free, occupied, and served tables in real time.",
    width: 1201,
    height: 691,
  },
  {
    src: "/images/product/sales-orders-screen.webp",
    alt: "Hulm POS order management screen listing sales orders with paid and fulfilled status",
    caption: "Orders: every sales order with payment and fulfillment status.",
    width: 800,
    height: 459,
  },
] as const;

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
      "Email and WhatsApp support",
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
    ctaHref: "/contact/?plan=enterprise",
    external: false,
  },
] as const;

const multiStoreCosts = [
  {
    name: "Hulm",
    highlighted: true,
    oneStore: "$25 (1 user)",
    twoStores: "$50 (5 users)",
    fiveStores: "$100 (10 users)",
  },
  {
    name: "Square Plus",
    highlighted: false,
    oneStore: "$49",
    twoStores: "$98",
    fiveStores: "$245",
  },
  {
    name: "Square Premium",
    highlighted: false,
    oneStore: "$149",
    twoStores: "$298",
    fiveStores: "$745",
  },
] as const;

const comparisonRows = [
  {
    name: "Hulm",
    softwareFrom: "$25/mo",
    bestFor: "Small multi-location retail and food",
    pricingLabel: "View USD plans",
    pricingHref: "#pricing",
    external: false,
    highlighted: true,
  },
  {
    name: "Square",
    softwareFrom: "$0",
    bestFor: "Starting with no monthly fee",
    pricingLabel: "Square pricing",
    pricingHref: "https://www.squareup.com/pricing",
    external: true,
    highlighted: false,
  },
  {
    name: "Toast",
    softwareFrom: "$0 Starter Kit, $69 POS plan",
    bestFor: "Restaurants",
    pricingLabel: "Toast pricing",
    pricingHref: "https://pos.toasttab.com/pricing",
    external: true,
    highlighted: false,
  },
  {
    name: "Clover Retail Growth",
    softwareFrom: "$84.95/mo",
    bestFor: "Busy retail counters",
    pricingLabel: "Clover pricing",
    pricingHref: "https://www.clover.com/pricing",
    external: true,
    highlighted: false,
  },
  {
    name: "Shopify POS",
    softwareFrom: "$39/mo plan, POS Pro +$89/location",
    bestFor: "Online-first retail",
    pricingLabel: "Shopify POS pricing",
    pricingHref: "https://www.shopify.com/pos/pricing",
    external: true,
    highlighted: false,
  },
  {
    name: "Lightspeed",
    softwareFrom: "$89/mo billed yearly ($109 monthly)",
    bestFor: "Large catalogs",
    pricingLabel: "Lightspeed pricing",
    pricingHref: "https://www.lightspeedhq.com/pos/retail/pricing/",
    external: true,
    highlighted: false,
  },
  {
    name: "Loyverse",
    softwareFrom: "$0 + paid add-ons",
    bestFor: "Tight budgets",
    pricingLabel: "Loyverse pricing",
    pricingHref: "https://loyverse.com/pricing",
    external: true,
    highlighted: false,
  },
  {
    name: "Odoo",
    softwareFrom: "$0 for one app",
    bestFor: "Wider business suite",
    pricingLabel: "Odoo pricing",
    pricingHref: "https://www.odoo.com/pricing",
    external: true,
    highlighted: false,
  },
] as const;

const switchingSteps = [
  {
    step: "01",
    title: "Export products and customers",
    description:
      "Download your product list and customer directory from Square, Clover, or your current POS as spreadsheet files.",
  },
  {
    step: "02",
    title: "Import into Hulm",
    description:
      "Upload your spreadsheet to bring your catalog and customer records into your Hulm account.",
  },
  {
    step: "03",
    title: "Set tax and staff roles",
    description:
      "Configure sales tax rates for each store location and assign permissions for cashiers, servers, and managers.",
  },
  {
    step: "04",
    title: "Run test sales",
    description:
      "Ring up sample transactions, check receipts, and test stock updates before opening on a quiet day.",
  },
  {
    step: "05",
    title: "Keep old sales history",
    description:
      "Archive exports of past sales, payouts, and tax reports from your previous system for accounting and reference.",
  },
] as const;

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
    alt: "GoodFirms Partner Badge — Hulm POS",
    width: 200,
    height: 225,
    className: "h-9 sm:h-10 w-auto object-contain",
  },
  {
    name: "SoftwareSuggest",
    href: "https://www.softwaresuggest.com/hulm-pos",
    src: "/images/home/trusted/softwaresuggest.svg",
    alt: "SoftwareSuggest — Hulm POS",
    width: 145,
    height: 46,
    className: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "SaaSworthy",
    href: "https://www.saasworthy.com/product/hulm-pos",
    src: "/images/home/trusted/saasworthy.svg",
    alt: "SaaSworthy — Hulm POS",
    width: 176,
    height: 38,
    className: "h-7 sm:h-8 w-auto object-contain",
  },
  {
    name: "SourceForge",
    href: "https://sourceforge.net/software/product/Hulm-POS/",
    src: "/images/home/trusted/sourceforge.svg",
    alt: "SourceForge — Hulm POS",
    width: 653,
    height: 103,
    className: "h-5 sm:h-6 w-auto object-contain",
  },
] as const;

const usaCaseStudies = [
  {
    title: "Cupcake Queen Bakery",
    country: "Qatar",
    locationLabel: "Doha, Qatar (3 locations)",
    industry: "BAKERY & CONFECTIONERY",
    metric: "100% Real-Time Visibility",
    image: "/images/case-studies/cupcake-queen.webp",
    imageAlt: "Cupcake Queen Bakery pastry display case in Doha, Qatar",
    imageWidth: 960,
    imageHeight: 638,
    summary:
      "Replaced disconnected branch registers and a WhatsApp order book across 3 locations with one cloud POS for custom cakes, deposits, and perishable stock control.",
    href: "/pos-case-studies/cupcake-queen-bakery-pos-qatar/",
  },
  {
    title: "Smash & Grill Craft Burgers",
    country: "Pakistan",
    locationLabel: "Islamabad, Pakistan (2 outlets & cloud kitchen)",
    industry: "RESTAURANT & QSR",
    metric: "75s Ticket Firing",
    image: "/images/case-studies/smash-grill-burgers.webp",
    imageAlt: "Dining room table setting representing Smash & Grill restaurant operations in Islamabad, Pakistan",
    imageWidth: 1024,
    imageHeight: 682,
    summary:
      "Unified dine-in, takeaway, and delivery aggregator orders onto one terminal with Kitchen Display Systems (KDS) and recipe-level ingredient deduction.",
    href: "/pos-case-studies/smash-and-grill-burger-pos-islamabad/",
  },
] as const;

// Exact 14 FAQs — rendered visibly in <FaqDetails> AND mirrored word-for-word in FAQPage JSON-LD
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
  {
    q: "Is there a cheaper Square alternative for multiple locations?",
    a: "On published software fees, Hulm Growth is $50 a month for two locations and Square Plus is $98. Square also offers a free plan, and features differ.",
  },
  {
    q: "Where is Hulm located?",
    a: "Hulm is built by Logic-unit in Karachi, Pakistan, and serves US businesses.",
  },
];

export function UsaLandingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Hulm Solutions",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo/hulm-logo-600.png`,
        description:
          "Hulm Solutions builds Hulm POS, cloud-based point of sale software for retail stores, restaurants, bars, coffee shops, pharmacies and salons.",
        email: contactInfo.email,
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
          "https://www.instagram.com/hulmsolutions",
          "https://www.youtube.com/@Hulmsolutions",
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: "en-US",
        dateModified: "2026-12-25",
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
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      faqPageSchema(usaFaqs, `${PAGE_URL}#faq`),
    ],
  };

  return (
    <div id="top" data-usa-page className="relative flex min-h-screen flex-col bg-white text-[#0F2A26]">
      <UsaLangSync />
      <JsonLd data={schema} />

      <a href="#usa-main-content" className="usa-skip-link">
        Skip to content
      </a>

      <UsaHeader />

      <div id="usa-main-content" className="flex-1">
        {/* 1. HERO — Single H1; mobile order: H1, text, buttons, animated US POS scene */}
        <section
          data-usa-dark
          className="usa-hero-surface border-b border-[#183E37] py-12 text-white md:py-16 lg:py-20"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col gap-6 lg:col-span-5">
                <p className="usa-eyebrow mb-0 inline-flex w-fit items-center rounded-lg border border-[#7AE582]/35 bg-[#173C36] px-3.5 py-1.5 tracking-[0.06em] text-[#7AE582]">
                  Point of sale for US small businesses
                </p>

                <h1 className="max-w-xl text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[42px] lg:text-[46px]">
                  POS Software in the USA for Small Businesses
                </h1>

                <p className="mb-0 max-w-xl text-[17px] leading-[1.65] text-slate-100">
                  Hulm is cloud based point of sale software for US retail stores, restaurants, bars, coffee shops and salons. Ring up sales in a browser, track stock by location, set sales tax for each store and see every branch in one dashboard. Plans start at $25 a month with a 1-month free trial and no credit card.
                </p>

                <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <a
                    href="#trial-form"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#167C70] px-7 text-[16px] font-bold text-white shadow-sm ring-1 ring-[#7AE582]/35 transition-colors hover:bg-[#125F57]"
                  >
                    Start free trial
                  </a>
                  <Link
                    href="/contact/"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/35 bg-transparent px-7 text-[16px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    Book a live demo
                  </Link>
                </div>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-[15px] text-slate-200">
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                    <span>From $25/mo in USD</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                    <span>1-month trial, no card</span>
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                    <span>Any modern browser</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7">
                <UsaHeroPosAnimation />
              </div>
            </div>
          </div>
        </section>

        {/* 2. KEY FACTS TABLE + VISUAL "HOW CLOUD POS WORKS" DIAGRAM */}
        <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] space-y-10 px-4 md:px-6 lg:px-8">
            <UsaHowItWorksDiagram />

            <div>
              <div className="mb-6 max-w-3xl">
                <p className="usa-eyebrow mb-2 text-[#167C70]">At a glance</p>
                <h2 className="mb-0 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                  Hulm POS key facts for US small businesses
                </h2>
              </div>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="usa-key-facts-caption"
                className="usa-table-wrap"
              >
                <table className="usa-table usa-table-facts">
                  <caption id="usa-key-facts-caption" className="sr-only">
                    Key facts about Hulm POS software in the United States
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col" className="sm:w-[220px]">
                        Item
                      </th>
                      <th scope="col">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {keyFacts.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 3. AEO / GEO DIRECT ANSWER BLOCK — Visual 2-col editorial layout */}
        <section className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
              <article className="flex flex-col justify-between rounded-2xl border border-[#D8D5CB] bg-white p-6 md:p-8 lg:col-span-8">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#EEF7F5] px-3 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#167C70]" aria-hidden="true" />
                    <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#167C70]">
                      Quick answer
                    </span>
                  </div>

                  <h2 className="mb-4 text-[26px] font-bold tracking-tight text-[#0F2A26] md:text-[32px]">
                    What is the best POS system for a small business?
                  </h2>

                  <p className="mb-8 border-l-4 border-[#167C70] bg-[#FAF9F5] py-4 pr-5 pl-5 text-[17px] leading-[1.65] text-[#243834] rounded-r-xl">
                    The best POS system for a small business is cloud based, easy to learn and billed monthly without a long contract. It should handle fast checkout, inventory, sales tax by location, customer records and reports on a touch screen, tablet or phone, and it should grow when you open a second store. Hulm POS covers all of this from $25 per month with a 1-month free trial.
                  </p>

                  <h3 className="mb-4 text-[20px] font-bold text-[#0F2A26]">
                    How to choose the best small business point of sale
                  </h3>

                  <ol className="grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2">
                    {howToChoosePoints.map((pt) => {
                      const Icon = pt.icon;
                      return (
                        <li
                          key={pt.step}
                          className="usa-card flex flex-col gap-2 rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] p-4"
                        >
                          <div className="flex items-center justify-between">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-[#E4E2DA] text-[#167C70]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="font-mono text-[12px] font-bold text-[#52605C]">
                              {pt.step}
                            </span>
                          </div>
                          <p className="usa-small mb-0 text-[#3E4F4B]">
                            <strong className="text-[#0F2A26]">{pt.label}</strong> {pt.text}
                          </p>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </article>

              <aside
                data-usa-dark
                className="flex flex-col justify-between rounded-2xl border border-[#183E37] bg-[#0F2A26] p-6 text-white md:p-8 lg:col-span-4"
              >
                <div>
                  <p className="usa-eyebrow mb-2 text-[#7AE582]">Definition</p>
                  <h3 className="mb-5 text-[23px] font-bold leading-snug text-white">
                    What is point of sale system software?
                  </h3>

                  {/* Visual 4-pillar cloud POS graphic */}
                  <div className="mb-6 rounded-xl border border-white/15 bg-[#153630] p-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { label: "Ring up sales", icon: Receipt },
                        { label: "Card terminal", icon: CreditCard },
                        { label: "Track inventory", icon: Package },
                        { label: "Sales history", icon: History },
                      ].map((pillar) => {
                        const Icon = pillar.icon;
                        return (
                          <div
                            key={pillar.label}
                            className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0F2A26]/70 px-3 py-2.5"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                            <span className="text-[12px] font-semibold leading-tight text-slate-100">
                              {pillar.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[#7AE582]/30 bg-[#167C70]/25 px-3 py-2 text-[12px] font-semibold text-[#B9F5C2]">
                      <Cloud className="h-3.5 w-3.5 shrink-0 text-[#7AE582]" aria-hidden="true" />
                      <span>Stored online &middot; Any device</span>
                    </div>
                  </div>

                  <p className="mb-0 text-[16px] leading-[1.65] text-slate-200">
                    POS system software is the program that rings up sales, records payments from your card terminal, tracks inventory and keeps a history of every transaction. A cloud based POS system stores that data online, so you can see sales and stock from any device.
                  </p>
                </div>

                <div className="mt-6 border-t border-white/15 pt-5">
                  <a
                    href="#features"
                    className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#7AE582] transition-colors hover:text-white"
                  >
                    <span>See how Hulm works</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 4. IS HULM POS RIGHT FOR YOUR BUSINESS? (NOT_SUPPORTED blank -> Good fit only) */}
        <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Scannable factual fit checklist */}
              <div className="lg:col-span-6">
                <p className="usa-eyebrow mb-2 text-[#167C70]">Fit check</p>
                <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                  Is Hulm POS right for your business?
                </h2>
                <p className="mb-6 max-w-xl text-[#3E4F4B]">
                  Built for independent US operators choosing cloud-based point of sale software with predictable monthly pricing and full control over the devices on their counter.
                </p>

                <div className="rounded-2xl border border-[#C6E2DC] border-l-4 border-l-[#167C70] bg-[#EEF7F5] p-6">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h3 className="mb-0 text-[19px] font-bold text-[#0F2A26]">Good fit if you want</h3>
                    <span className="rounded-full bg-[#167C70] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      1&ndash;5 stores
                    </span>
                  </div>
                  <ul className="space-y-3.5 text-[16px] leading-[1.55] text-[#243834]">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0F2A26]">Stock, purchasing &amp; reports in one login</strong> &mdash; built for 1 to 5 locations without juggling separate apps.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0F2A26]">Keep your own devices</strong> &mdash; run on a touch screen, tablet, laptop, or phone instead of buying locked-in hardware.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0F2A26]">Retail, food, or salon workflows</strong> &mdash; works across stores, restaurants, bars, coffee shops, food trucks, and salons.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                      <span>
                        <strong className="text-[#0F2A26]">Flat month-to-month USD plans</strong> &mdash; starting at $25/mo with a 1-month free trial and no credit card.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="#trial-form"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#167C70] px-6 text-[15px] font-bold text-white transition-colors hover:bg-[#125F57]"
                  >
                    <span>Start free trial</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="#pricing"
                    className="inline-flex min-h-[48px] items-center text-[15px] font-semibold text-[#0F2A26] underline underline-offset-2 hover:text-[#167C70]"
                  >
                    Compare USD plans
                  </a>
                </div>
              </div>

              {/* Right: Purpose-built visual breakdown (one login, own devices, quick plan match) */}
              <div className="space-y-4 lg:col-span-6">
                {/* 1. One login module hub */}
                <div
                  data-usa-dark
                  className="rounded-2xl border border-[#183E37] bg-[#0F2A26] p-6 text-white shadow-[0_18px_45px_-22px_rgba(15,42,38,0.45)]"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#7AE582]">
                      Everything under one login
                    </span>
                    <span className="rounded-full border border-[#7AE582]/35 bg-[#167C70]/30 px-2.5 py-0.5 text-[11px] font-semibold text-[#B9F5C2]">
                      1 workspace
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {[
                      { label: "POS checkout", icon: ScanBarcode },
                      { label: "Live inventory", icon: Package },
                      { label: "Purchase orders", icon: ShoppingBag },
                      { label: "Customer CRM", icon: Users },
                      { label: "Vendor records", icon: Store },
                      { label: "Sales reports", icon: BarChart3 },
                    ].map((mod) => {
                      const Icon = mod.icon;
                      return (
                        <div
                          key={mod.label}
                          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#153630] px-3 py-3"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                          <span className="text-[13px] font-semibold leading-tight text-slate-100">
                            {mod.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Bottom split: Your devices + Quick plan match */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
                    <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.1em] text-[#167C70]">
                      Bring your own devices
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { label: "Touch screen", icon: Monitor },
                        { label: "Tablet", icon: Tablet },
                        { label: "Laptop", icon: Laptop },
                        { label: "Phone", icon: Smartphone },
                      ].map((dev) => {
                        const Icon = dev.icon;
                        return (
                          <div
                            key={dev.label}
                            className="flex items-center gap-2 rounded-lg border border-[#E4E2DA] bg-white px-2.5 py-2"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#167C70]" aria-hidden="true" />
                            <span className="text-[12px] font-semibold text-[#0F2A26]">
                              {dev.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
                    <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.1em] text-[#167C70]">
                      Quick plan match
                    </p>
                    <ul className="space-y-2 text-[14px]">
                      <li className="flex items-center justify-between rounded-lg border border-[#E4E2DA] bg-white px-3 py-2">
                        <span className="font-medium text-[#3E4F4B]">1 store</span>
                        <span className="tabular-nums font-bold text-[#0F2A26]">$25/mo</span>
                      </li>
                      <li className="flex items-center justify-between rounded-lg border border-[#B7DDD5] bg-[#EEF7F5] px-3 py-2">
                        <span className="font-semibold text-[#0F2A26]">2 stores</span>
                        <span className="tabular-nums font-bold text-[#167C70]">$50/mo</span>
                      </li>
                      <li className="flex items-center justify-between rounded-lg border border-[#E4E2DA] bg-white px-3 py-2">
                        <span className="font-medium text-[#3E4F4B]">3&ndash;5 stores</span>
                        <span className="tabular-nums font-bold text-[#0F2A26]">$100/mo</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. FEATURES (#features) + 4-STEP FLOW + SAMPLE RECEIPT + REAL UI GALLERY */}
        <section id="features" className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Features</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Cloud based POS system features for US stores
              </h2>
              <p className="mb-0 text-[#243834]">
                Hulm works as cloud point of sale software in any browser. Use a touch screen POS system, an iPad or Android tablet, a laptop or a phone. You can also add a receipt printer, barcode scanner and cash drawer, and rely on offline mode to keep ringing up sales and sync data when back online.
              </p>
            </div>

            <div className="mb-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mb-0 text-[19px] font-bold text-[#0F2A26]">{feat.title}</h3>
                    </div>
                    <p className="usa-small mb-0 text-[#3E4F4B]">{feat.description}</p>
                  </article>
                );
              })}
            </div>

            {/* 4-step sale flow + sample receipt */}
            <div className="mb-14">
              <div className="mb-6 max-w-2xl">
                <p className="usa-eyebrow mb-1 text-[#167C70]">Step by step</p>
                <h3 className="mb-0 text-[22px] font-bold text-[#0F2A26] md:text-[26px]">
                  How a sale moves through Hulm
                </h3>
              </div>

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
                  {saleSteps.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.step}
                        className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6"
                      >
                        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="mb-1.5 text-[18px] font-bold text-[#0F2A26]">{item.step}</p>
                        <p className="usa-small mb-0 text-[#3E4F4B]">{item.description}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-5">
                  <UsaSampleReceipt />
                </div>
              </div>
            </div>

            {/* Real product UI screens (all currency-neutral) */}
            <div className="mb-10">
              <div className="mb-6 max-w-2xl">
                <p className="usa-eyebrow mb-1 text-[#167C70]">Product preview</p>
                <h3 className="mb-0 text-[22px] font-bold text-[#0F2A26] md:text-[26px]">
                  Real screens from Hulm POS
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {productScreenshots.map((shot) => (
                  <figure key={shot.src} className="flex flex-col">
                    <UsaBrowserFrame>
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        sizes="(max-width: 1023px) calc(100vw - 32px), 400px"
                        className="h-auto w-full"
                      />
                    </UsaBrowserFrame>
                    <figcaption className="usa-caption mt-3 text-[#3E4F4B]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Mobile POS compact showcase */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E4E2DA] bg-white p-6 md:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#EEF7F5] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#167C70]">
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Browser &amp; mobile ready</span>
                </div>
                <h3 className="mb-3 text-[22px] font-bold text-[#0F2A26] md:text-[26px]">
                  Check sales or ring up orders on a phone
                </h3>
                <p className="mb-5 max-w-xl text-[#3E4F4B]">
                  Use the same Hulm account on a smartphone for food trucks, pop-up tables, or checking stock and daily reports when you are away from the counter.
                </p>
                <Link
                  href="/mobile-pos/"
                  className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-[#167C70] hover:text-[#0F2A26]"
                >
                  <span>Explore Mobile POS</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
              <div className="flex justify-center lg:col-span-5">
                <Image
                  src="/images/product/mobile-pos-phone.webp"
                  alt="Hulm mobile POS menu interface running on a smartphone held in hand"
                  width={1080}
                  height={1350}
                  loading="lazy"
                  sizes="(max-width: 1023px) 260px, 280px"
                  className="h-auto w-full max-w-[260px] rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. INDUSTRIES (#industries) — Accessible tabs with real industry photos */}
        <section id="industries" className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Industries</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                POS software USA businesses use across retail, food and salons
              </h2>
              <p className="mb-0 text-[#3E4F4B]">
                Choose a tab to inspect workflows for retail stores, restaurants and cafes, or salons.
              </p>
            </div>

            <UsaIndustriesTabs />
          </div>
        </section>

        {/* 7. PAYMENTS, HARDWARE AND SALES TAX + VISUAL FLOW */}
        <section className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] space-y-8 px-4 md:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Payments, hardware and sales tax</p>
              <h2 className="mb-0 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Card payments, hardware and sales tax, explained plainly
              </h2>
            </div>

            <UsaPaymentsDiagram />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              <article className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-[20px] font-bold text-[#0F2A26]">Card payments</h3>
                <p className="usa-small mb-0 text-[#3E4F4B]">
                  Chip (EMV) and contactless payments run through your payment provider and terminal. Hulm records each payment against the sale. Confirm your provider and terminal with our team before rollout.
                </p>
              </article>

              <article className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                  <Laptop className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-[20px] font-bold text-[#0F2A26]">Hardware</h3>
                <p className="usa-small mb-0 text-[#3E4F4B]">
                  Run Hulm in a modern browser on a touch screen, tablet, laptop, or phone you already own. Add a receipt printer, barcode scanner, or cash drawer as your counter needs.
                </p>
              </article>

              <article className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF7F5] text-[#167C70]">
                  <Percent className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-[20px] font-bold text-[#0F2A26]">Sales tax</h3>
                <p className="usa-small mb-0 text-[#3E4F4B]">
                  Set sales tax rates for each store in any US state. Whether you run one store or multiple branches, Hulm saves the rate you configure on every sale. Confirm rates and local rules with your accountant.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 8. PRICING (#pricing) — Current four USD plans */}
        <section id="pricing" className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Pricing in USD</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Cloud POS pricing for small business, no hidden fees
              </h2>
              <p className="mb-0 text-[#3E4F4B]">
                Month-to-month cloud POS software plans in USD. Add locations and users as you grow.
              </p>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`flex flex-col justify-between rounded-2xl bg-white p-6 ${
                    plan.highlighted
                      ? "border-2 border-[#167C70] shadow-[0_14px_32px_-18px_rgba(22,124,112,0.35)]"
                      : "usa-card border border-[#D8D5CB]"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#3E4F4B]">
                        {plan.name}
                      </span>
                      {plan.badge ? (
                        <span className="rounded-full bg-[#167C70] px-2.5 py-0.5 text-[11px] font-bold text-white">
                          {plan.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="text-[32px] font-extrabold tracking-tight text-[#0F2A26]">
                        {plan.priceLabel}
                      </span>
                      {plan.cadence ? (
                        <span className="text-[15px] font-medium text-[#3E4F4B]">
                          /{plan.cadence}
                        </span>
                      ) : null}
                    </div>

                    <p className="usa-small mt-1 mb-0 font-semibold text-[#3E4F4B]">
                      {plan.capacity}
                    </p>

                    <ul className="mt-5 list-disc space-y-2 border-t border-[#E4E2DA] pt-4 pl-5 text-[15px] leading-snug text-[#243834] marker:text-[#167C70]">
                      {plan.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    {plan.external ? (
                      <a
                        href={plan.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-location={`usa_pricing_${plan.name.toLowerCase()}`}
                        className={`flex min-h-[48px] w-full items-center justify-center rounded-lg px-4 text-[15px] font-bold transition-colors ${
                          plan.highlighted
                            ? "bg-[#167C70] text-white hover:bg-[#125F57]"
                            : "border border-[#0F2A26] bg-white text-[#0F2A26] hover:bg-[#F7F6F2]"
                        }`}
                      >
                        {plan.ctaLabel}
                      </a>
                    ) : (
                      <Link
                        href={plan.ctaHref}
                        className="flex min-h-[48px] w-full items-center justify-center rounded-lg border border-[#0F2A26] bg-white px-4 text-[15px] font-bold text-[#0F2A26] transition-colors hover:bg-[#F7F6F2]"
                      >
                        {plan.ctaLabel}
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <p className="usa-small mt-6 mb-0 text-[#3E4F4B]">
              Prices in USD, excluding applicable sales tax. Card processing fees are set by your payment provider. Month-to-month plans; confirm contract and cancellation terms with our team.{" "}
              <a
                href="#pricing"
                className="font-semibold text-[#0F2A26] underline underline-offset-2 hover:text-[#167C70]"
              >
                See the full plan comparison
              </a>
              .
            </p>
          </div>
        </section>

        {/* 9. MULTI-STORE COST TABLE + VISUAL COST BARS */}
        <section className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-6 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Multi-location cost</p>
              <h2 className="mb-0 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                What does POS software cost for 1, 2 or 5 stores?
              </h2>
            </div>

            <p className="usa-caption mb-2 text-[#52605C] sm:hidden">
              Swipe sideways to view all store counts &rarr;
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="usa-multi-store-caption"
              className="usa-table-wrap"
            >
              <table className="usa-table usa-table-compact">
                <caption id="usa-multi-store-caption" className="sr-only">
                  Monthly published POS software fees for 1, 2, or 5 stores
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Software</th>
                    <th scope="col">1 store</th>
                    <th scope="col">2 stores</th>
                    <th scope="col">5 stores</th>
                  </tr>
                </thead>
                <tbody>
                  {multiStoreCosts.map((row) => (
                    <tr
                      key={row.name}
                      className={row.highlighted ? "usa-row-highlight" : undefined}
                    >
                      <th scope="row">{row.name}</th>
                      <td className="tabular-nums font-semibold">{row.oneStore}</td>
                      <td className="tabular-nums font-semibold">{row.twoStores}</td>
                      <td className="tabular-nums font-semibold">{row.fiveStores}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <UsaMultiStoreCostChart />

            <p className="usa-small mt-5 mb-0 text-[#3E4F4B]">
              Published software fees, December 2026. Square also has a $0 plan. Features and user limits differ. Card processing and hardware extra.
            </p>
          </div>
        </section>

        {/* 10. COMPARISON (#compare) — 8 vendors with official pricing links; Hulm highlighted as top value */}
        <section id="compare" className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-8 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Compare</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Compare POS software in the USA
              </h2>
              <p className="mb-2 text-[#243834]">
                POS systems US owners often compare vary by monthly fee, add-ons, and ideal business type. Finding the best POS software for 1 to 5 retail or food locations comes down to flat USD pricing and running on your own devices — where Hulm POS stands out on published monthly fees.
              </p>
              <p className="usa-small mb-0 text-[#3E4F4B]">
                Checked from each vendor&apos;s official pricing page, <time dateTime="2026-12">December 2026</time>.
              </p>
            </div>

            {/* Factual 3-card highlight strip showing why Hulm stands out */}
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
              <div className="rounded-2xl border border-[#C6E2DC] bg-[#EEF7F5] p-5">
                <div className="mb-2 flex items-center gap-2 text-[#167C70]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em]">
                    Lower multi-store fee
                  </span>
                </div>
                <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">
                  $50/mo for 2 stores &middot; $100/mo for 5
                </p>
                <p className="usa-caption mb-0 text-[#3E4F4B]">
                  Published software fees compared to Square Plus ($98 / $245) and Square Premium ($298 / $745).
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
                <div className="mb-2 flex items-center gap-2 text-[#167C70]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em]">
                    Use your own devices
                  </span>
                </div>
                <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">
                  Any modern browser works
                </p>
                <p className="usa-caption mb-0 text-[#3E4F4B]">
                  Touch screen, tablet, laptop, or phone — no proprietary hardware lock-in required to start.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5">
                <div className="mb-2 flex items-center gap-2 text-[#167C70]">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.08em]">
                    Low-risk trial
                  </span>
                </div>
                <p className="mb-1 text-[17px] font-bold text-[#0F2A26]">
                  1 month free, no card
                </p>
                <p className="usa-caption mb-0 text-[#3E4F4B]">
                  Test checkout, store sales tax, stock tracking, and reports before paying a monthly fee.
                </p>
              </div>
            </div>

            <p className="usa-caption mb-2 text-[#52605C] sm:hidden">
              Swipe sideways to view all columns &rarr;
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="usa-compare-caption"
              className="usa-table-wrap"
            >
              <table className="usa-table usa-table-compare">
                <caption id="usa-compare-caption" className="sr-only">
                  Comparison of published starting software fees and best fit across US POS providers
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Software</th>
                    <th scope="col">Software from</th>
                    <th scope="col">Best suited to</th>
                    <th scope="col">Official pricing</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.name}
                      className={row.highlighted ? "usa-row-highlight" : undefined}
                    >
                      <th scope="row">
                        {row.highlighted ? (
                          <div className="flex flex-col gap-1.5">
                            <span className="inline-flex items-center gap-2">
                              <span>{row.name}</span>
                              <span className="rounded-full bg-[#167C70] px-2 py-0.5 text-[11px] font-bold tracking-wide text-white whitespace-nowrap">
                                Best value
                              </span>
                            </span>
                            <span className="text-[12px] font-medium text-[#167C70]">
                              Top pick for 1&ndash;5 stores
                            </span>
                          </div>
                        ) : (
                          row.name
                        )}
                      </th>
                      <td className={row.highlighted ? "font-bold text-[#0F2A26]" : "font-medium"}>
                        {row.softwareFrom}
                      </td>
                      <td className={row.highlighted ? "font-semibold text-[#0F2A26]" : undefined}>
                        {row.bestFor}
                      </td>
                      <td>
                        {row.external ? (
                          <a
                            href={row.pricingHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                          >
                            <span>{row.pricingLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href="#trial-form"
                              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#167C70] px-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#125F57] whitespace-nowrap"
                            >
                              Start free trial
                            </a>
                            <a
                              href={row.pricingHref}
                              className="inline-flex min-h-[40px] items-center text-[14px] font-semibold text-[#0F2A26] underline underline-offset-2 hover:text-[#167C70] whitespace-nowrap"
                            >
                              {row.pricingLabel}
                            </a>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom recommendation strip */}
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#C6E2DC] bg-[#0F2A26] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-1 text-[18px] font-bold text-white">
                  Compare on your own counter, risk-free
                </p>
                <p className="usa-small mb-0 text-slate-200">
                  Start Hulm POS free for 1 month with no credit card — plans from $25/mo in USD. Features and user limits differ across platforms.
                </p>
              </div>
              <a
                href="#trial-form"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#167C70] px-6 text-[15px] font-bold text-white ring-1 ring-[#7AE582]/35 transition-colors hover:bg-[#125F57] whitespace-nowrap"
              >
                <span>Start free trial</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 11. SWITCHING FROM SQUARE OR CLOVER (IMPORT_FIELDS blank -> no column list) */}
        <section className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Migration</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Switching from Square or Clover
              </h2>
              <p className="mb-0 text-[#243834]">
                Move your store over in five straightforward steps without interrupting busy shifts.
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {switchingSteps.map((item) => (
                <li
                  key={item.step}
                  className="usa-card rounded-2xl border border-[#E4E2DA] bg-white p-6"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2A26] font-mono text-[13px] font-bold text-[#7AE582]">
                      {item.step}
                    </span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[#E4E2DA]" />
                  </div>
                  <h3 className="mb-2 text-[19px] font-bold text-[#0F2A26]">{item.title}</h3>
                  <p className="usa-small mb-0 text-[#3E4F4B]">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 12. PROOF & EEAT (Company details, directory listings, 2 real case studies w/ real photos, NO reviewer box) */}
        <section className="border-b border-[#E4E2DA] bg-white py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="usa-eyebrow mb-2 text-[#167C70]">Proof &amp; company details</p>
              <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                Who builds Hulm POS and documented customer stories
              </h2>
              <p className="mb-0 text-[#243834]">
                Hulm POS is built by{" "}
                <a
                  href="https://logic-unit.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                >
                  Logic-unit
                </a>{" "}
                in Karachi, Pakistan ({CORRECT_ADDRESS.display}), serving merchants using our point of sale software in the USA, the Gulf and South Asia. Reach our team via our{" "}
                <Link
                  href="/contact/"
                  className="font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                >
                  contact page
                </Link>
                , email ({contactInfo.email}), or WhatsApp ({contactInfo.phoneDisplay}).
              </p>
            </div>

            {/* Directory listings */}
            <div className="mb-12 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6">
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <span className="usa-eyebrow text-[#0F2A26]">Listed on</span>
                <span className="usa-caption text-[#52605C]">
                  Software directories and product platforms
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {directoryLogos.map((dir) => (
                  <a
                    key={dir.name}
                    href={dir.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={dir.name}
                    aria-label={`${dir.name} — Hulm POS`}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#D8D5CB] bg-white px-4 py-2.5 transition-colors hover:border-[#167C70]"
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

            {/* Two existing case studies with photography, labeled with real country */}
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="usa-eyebrow mb-1 text-[#167C70]">Customer stories</p>
                <h3 className="mb-0 text-[22px] font-bold text-[#0F2A26] md:text-[26px]">
                  Two documented case studies (markets outside the US)
                </h3>
              </div>
              <Link
                href="/pos-case-studies/"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#167C70] hover:text-[#0F2A26]"
              >
                <span>All case studies</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {usaCaseStudies.map((cs) => (
                <article
                  key={cs.href}
                  className="usa-card flex flex-col overflow-hidden rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]"
                >
                  <div className="overflow-hidden border-b border-[#E4E2DA]">
                    <Image
                      src={cs.image}
                      alt={cs.imageAlt}
                      width={cs.imageWidth}
                      height={cs.imageHeight}
                      loading="lazy"
                      sizes="(max-width: 767px) calc(100vw - 32px), 600px"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="usa-eyebrow mb-2 text-[#167C70]">
                        {cs.industry} &middot; {cs.country}
                      </p>
                      <h4 className="mb-1 text-[21px] font-bold text-[#0F2A26]">{cs.title}</h4>
                      <p className="usa-caption mb-3 font-semibold text-[#52605C]">
                        Location: {cs.locationLabel}
                      </p>
                      <p className="usa-small mb-0 text-[#243834]">{cs.summary}</p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D5CB] pt-4">
                      <span className="rounded-full border border-[#D8D5CB] bg-white px-3 py-1 text-[13px] font-bold text-[#0F2A26]">
                        {cs.metric}
                      </span>
                      <Link
                        href={cs.href}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-semibold text-[#167C70] hover:text-[#0F2A26]"
                      >
                        <span>Read the case study</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Methodology & EEAT transparency */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#D8D5CB] bg-white p-6">
                <h3 className="mb-2 text-[19px] font-bold text-[#0F2A26]">
                  How we checked prices
                </h3>
                <p className="usa-small mb-0 text-[#3E4F4B]">
                  All competitor figures in the multi-store and comparison tables were checked against each vendor&apos;s official public pricing page in <time dateTime="2026-12">December 2026</time>. Figures reflect published software fees only; payment processing rates, hardware, add-ons, and taxes are extra and vendor pricing can change at any time.
                </p>
              </div>

              <div className="rounded-2xl border border-[#D8D5CB] bg-white p-6">
                <h3 className="mb-2 text-[19px] font-bold text-[#0F2A26]">
                  Page standards &amp; updates
                </h3>
                <p className="usa-small mb-3 text-[#3E4F4B]">
                  Last updated <time dateTime="2026-12-25">December 25, 2026</time>. Case studies above are explicitly labeled with their real country outside the US. Learn more about how Hulm builds software and publishes product pages.
                </p>
                <div className="flex flex-wrap gap-5">
                  <Link
                    href="/about/"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    About Hulm
                  </Link>
                  <Link
                    href="/editorial-policy/"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-[#167C70] underline underline-offset-2 hover:text-[#0F2A26]"
                  >
                    Editorial Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRIAL SIGNUP FORM (moved from hero to directly before FAQ) */}
        <section
          id="trial-form"
          className="border-b border-[#E4E2DA] bg-[#EEF7F5] py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="usa-eyebrow mb-2 text-[#167C70]">Free trial</p>
                <h2 className="mb-4 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[36px]">
                  Start your 1-month free trial
                </h2>
                <p className="mb-6 max-w-xl text-[#243834]">
                  Test Hulm POS with your own catalog, store tax rate, and browser device before paying a dollar. Month-to-month plans start at $25/mo in USD.
                </p>
                <ul className="space-y-3 text-[17px] text-[#0F2A26]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                    <span>No credit card required to open your trial account</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                    <span>Import products and customers from a spreadsheet</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#167C70]" aria-hidden="true" />
                    <span>Setup guidance by email and WhatsApp</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="mx-auto w-full max-w-[480px] rounded-2xl border border-[#D8D5CB] border-t-4 border-t-[#167C70] bg-white p-6 text-[#0F2A26] shadow-[0_18px_45px_-20px_rgba(15,42,38,0.2)] sm:p-8">
                  <UsaForm
                    headingAs="h3"
                    formHeading="Create your free account"
                    formSubheading="1 month free. No credit card required. Reply by email and WhatsApp."
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 13. FAQ (#faq) — Editorial 2-column layout; 14 questions matching FAQPage JSON-LD word-for-word */}
        <section id="faq" className="border-b border-[#E4E2DA] bg-[#F7F6F2] py-14 md:py-20">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <p className="usa-eyebrow mb-2 text-[#167C70]">FAQ</p>
                  <h2 className="mb-3 text-[28px] font-bold tracking-tight text-[#0F2A26] md:text-[34px]">
                    POS software USA: frequently asked questions
                  </h2>
                  <p className="usa-small mb-6 text-[#3E4F4B]">
                    Plain answers on pricing, devices, sales tax, card payments, switching, and where Hulm is built.
                  </p>
                  <div className="rounded-2xl border border-[#E4E2DA] bg-white p-5">
                    <p className="mb-3 text-[16px] font-bold text-[#0F2A26]">
                      Have a question for your store?
                    </p>
                    <div className="flex flex-col gap-2.5">
                      <Link
                        href="/contact/"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#167C70] px-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#125F57]"
                      >
                        Contact our team
                      </Link>
                      <a
                        href="#trial-form"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0F2A26]/25 bg-white px-4 text-[15px] font-semibold text-[#0F2A26] transition-colors hover:border-[#0F2A26]"
                      >
                        Start 1-month trial
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <FaqDetails items={usaFaqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 14. FINAL CALL TO ACTION */}
        <section data-usa-dark className="usa-hero-surface py-16 text-white md:py-24">
          <div className="mx-auto w-full max-w-[1280px] px-4 text-center md:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl">
              <p className="usa-eyebrow mb-3 text-[#7AE582]">Get started</p>
              <h2 className="mb-4 text-[30px] font-bold tracking-tight text-white md:text-[38px]">
                Ready to run your US stores on one cloud POS?
              </h2>
              <p className="mb-8 text-[17px] text-slate-200">
                1-month free trial. No credit card required. Month-to-month plans starting at $25/mo.
              </p>
              <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="usa_final_cta"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#167C70] px-7 text-[16px] font-bold text-white ring-1 ring-[#7AE582]/35 transition-colors hover:bg-[#125F57]"
                >
                  <span>Start free trial</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/35 bg-transparent px-7 text-[16px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Book a live demo
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <UsaFooter />
      <UsaStickyBar />
    </div>
  );
}
