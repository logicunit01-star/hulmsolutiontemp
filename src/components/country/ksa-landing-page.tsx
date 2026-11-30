import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import {
  Check,
  ArrowRight,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  LayoutDashboard,
  Boxes,
  Users,
  FolderKanban,
  Layers,
  ScanLine,
  Cloud,
  Play,
  ExternalLink,
  Store,
  HelpCircle,
  TrendingUp,
  Receipt,
  CheckCircle,
  Calendar,
  Globe2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { FaqDetails } from "@/components/seo/faq-details";
import { DashboardTabs } from "@/components/home/DashboardTabs";
import { ClientLogos } from "@/components/home/client-logos";
import { JsonLd } from "@/components/seo/json-ld";
import { LinkChips } from "@/components/seo/link-chips";
import { productLinks } from "@/lib/seo/site-links";
import { preloadHeroPattern } from "@/lib/hero-pattern";
import { KsaForm } from "@/components/country/ksa-form";
import { KsaStickyBar } from "@/components/country/ksa-sticky-bar";
import { REGIONAL_LOCATIONS } from "@/lib/countries/data";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Boxes,
  ShieldCheck,
  FolderKanban,
  Users,
  Layers,
  Cloud,
  ScanLine,
};

const industries = [
  {
    name: "Retail Store",
    href: "/industries/retail-store/",
    desc: "Barcode checkout and size or colour variants.",
    image: "/images/industries/retail.jpg",
  },
  {
    name: "Restaurant",
    href: "/industries/restaurant-pos/",
    desc: "Table layouts, kitchen tickets and split bills.",
    image: "/images/industries/restaurant.jpg",
  },
  {
    name: "Pharmacy Store",
    href: "/industries/pharmacy-store/",
    desc: "Batch and expiry tracking.",
    image: "/images/industries/pharmacy.jpg",
  },
  {
    name: "Salon & Spa",
    href: "/industries/salon-pos/",
    desc: "Appointments and staff commission.",
    image: "/images/industries/salon.jpg",
  },
  {
    name: "Cafe",
    href: "/industries/cafe/",
    desc: "Quick modifier orders and counter sales.",
    image: "/images/industries/cafe.jpg",
  },
  {
    name: "Bakery",
    href: "/industries/bakery-pos-system/",
    desc: "Scale integration, recipe waste and fresh timers.",
    image: "/images/industries/bakery.jpg",
  },
  {
    name: "Clothing Store",
    href: "/industries/clothing-store/",
    desc: "Matrix size-color variants and barcode labels.",
    image: "/images/industries/clothing.jpg",
  },
  {
    name: "Jewellery Shop",
    href: "/industries/jewellery-shop/",
    desc: "Gold rates, karat weights and making charges.",
    image: "/images/industries/jewelry.jpg",
  },
  {
    name: "Electric Store",
    href: "/industries/electric-store/",
    desc: "Serial warranty tracking and wire measurements.",
    image: "/images/industries/electric.jpg",
  },
  {
    name: "Furniture Store",
    href: "/industries/furniture-store/",
    desc: "Custom order deposits and delivery routes.",
    image: "/images/industries/furniture.jpg",
  },
];

const ksaFaqs = [
  {
    question: "What is the best POS software in Saudi Arabia?",
    answer:
      "The best POS software in Saudi Arabia supports ZATCA Phase 2 e-invoicing, SAR billing with 15% VAT, Arabic and English receipts, live inventory and multi-branch reporting. Hulm POS combines these in one cloud system with a 14-day free trial.",
  },
  {
    question: "Does Hulm POS support ZATCA Phase 2 e-invoicing?",
    answer:
      "Yes. Hulm supports the Phase 2 workflow, including QR codes, required invoice fields and Fatoora connection support. Readiness depends on your ZATCA registration and credentials, so our team confirms the setup before you go live.",
  },
  {
    question: "How much does POS software cost in Saudi Arabia?",
    answer:
      "Cloud POS software in Saudi Arabia typically runs on a monthly subscription. Hulm plans start at SAR 89.99 per month, with a free 14-day trial. Hardware such as printers and scanners is extra and optional.",
  },
  {
    question: "What is cloud POS?",
    answer:
      "Cloud POS is point of sale software that runs in a web browser and stores data online. You get live sales and stock from any device, automatic updates and no server to maintain.",
  },
  {
    question: "Is Hulm a good POS system for small business in KSA?",
    answer:
      "Yes. A small shop can start on one device, pay monthly and add branches later. No special hardware is required beyond a browser-enabled device and a receipt printer.",
  },
  {
    question: "Can I use Hulm in Arabic?",
    answer:
      "Hulm supports bilingual Arabic and English invoice layouts, enabling compliant receipts and clear itemized line items for your customers.",
  },
  {
    question: "How is VAT handled?",
    answer:
      "You set VAT per product during setup. Hulm applies the rate and shows it on each invoice. The standard VAT rate in Saudi Arabia is 15%. Confirm product-specific rules with your tax adviser.",
  },
  {
    question: "Can I manage branches in Riyadh, Jeddah and Dammam from one account?",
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
      "Hulm is cloud-based and needs internet. Keep a mobile hotspot as backup.",
  },
  {
    question: "How do I get started?",
    answer:
      "Start the free trial, add your products, and message us on WhatsApp. We help with setup and ZATCA invoicing so you can sell the same day.",
  },
];

const pricingPlans = [
  {
    name: "STARTER",
    badge: "Starter",
    audience: "For a small shop or new business",
    price: "89.99",
    cadence: "SAR / month",
    capacity: "1 user · 1 branch",
    summary: "Start selling with the core POS, stock and customer workflows in one place.",
    features: [
      "POS billing and cash management",
      "Basic inventory management",
      "Customer records and sales reports",
      "ZATCA integration available",
      "Dedicated WhatsApp support",
    ],
    highlighted: false,
    ctaLabel: "Start Free Trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=starter",
  },
  {
    name: "GROWTH",
    badge: "Most Popular",
    audience: "For a growing team with purchasing needs",
    price: "179.99",
    cadence: "SAR / month",
    capacity: "5 users · 2 branches",
    summary: "Add supplier, purchase and order workflows as more people join the operation.",
    features: [
      "Everything in Starter",
      "Customer CRM and loyalty",
      "Vendor and purchase management",
      "Order management",
      "Advanced reporting",
      "Priority WhatsApp support",
    ],
    highlighted: true,
    ctaLabel: "Start Free Trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=growth",
  },
  {
    name: "BUSINESS",
    badge: "Business",
    audience: "For established multi-branch operations",
    price: "349.99",
    cadence: "SAR / month",
    capacity: "10 users · 5 branches",
    summary: "Give a larger operation more automation, integration and management visibility.",
    features: [
      "Everything in Growth",
      "Accounting dashboards",
      "Automation workflows",
      "API integrations",
      "Multi-branch operational view",
    ],
    highlighted: false,
    ctaLabel: "Start Free Trial",
    ctaHref: "https://app.hulmsolutions.com/Register?plan=business",
  },
  {
    name: "ENTERPRISE",
    badge: "Enterprise",
    audience: "For larger or specialised deployments",
    price: "Custom",
    cadence: "pricing",
    capacity: "Tailored users and branches",
    summary: "Plan a rollout around complex locations, support requirements and custom workflows.",
    features: [
      "Custom deployment scope",
      "Custom module development",
      "Dedicated account manager",
      "Service-level agreement options",
      "Rollout planning with the Hulm team",
    ],
    highlighted: false,
    ctaLabel: "Book a Demo",
    ctaHref: "https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20inquire%20about%20the%20Enterprise%20plan%20for%20Saudi%20Arabia",
  },
];

export function KsaLandingPage() {
  preloadHeroPattern();

  const faqItems = ksaFaqs.map((item) => ({ q: item.question, a: item.answer }));

  // Schema as defined in Section 6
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
        breadcrumb: { "@id": "https://hulmsolutions.com/pos-software-ksa/#breadcrumb" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://hulmsolutions.com/pos-software-ksa/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://hulmsolutions.com/" },
          { "@type": "ListItem", position: 2, name: "Locations", item: "https://hulmsolutions.com/#locations" },
          { "@type": "ListItem", position: 3, name: "Saudi Arabia", item: "https://hulmsolutions.com/pos-software-ksa/" },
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
            price: "89.99",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth Plan",
            price: "179.99",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Business Plan",
            price: "349.99",
            priceCurrency: "SAR",
            url: "https://hulmsolutions.com/pos-software-ksa/",
            availability: "https://schema.org/InStock",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "9",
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


      {/* 4.1 HERO (Above the fold SXO optimized) */}
      <section className="relative overflow-hidden border-b border-zinc-200/70 bg-white pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-22">
        <div aria-hidden="true" className="bg-grid-fade pointer-events-none absolute inset-0" />

        <Container className="relative z-10">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-zinc-500 mb-6 font-normal">
            <Link href="/" className="hover:text-[#0F2A26] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span className="text-zinc-500">Locations</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
            <span className="text-[#0F2A26] font-medium flex items-center gap-1.5">
              <span>🇸🇦</span>
              <span>Saudi Arabia</span>
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
            {/* Left Column: Heading, Subhead, CTAs & Proof */}
            <div className="lg:col-span-7 flex flex-col space-y-6">

              {/* H1 Heading */}
              <h1 className="text-3xl font-bold leading-[1.18] tracking-[-0.03em] text-[#0F2A26] sm:text-4xl lg:text-[42px] xl:text-[44px]">
                POS Software in Saudi Arabia: Cloud Point of Sale Built for ZATCA e-Invoicing
              </h1>

              {/* Subheadline with clear SAR price signal */}
              <p className="text-base sm:text-lg leading-relaxed text-zinc-600 max-w-2xl font-normal">
                Hulm is a cloud POS system for Saudi shops, restaurants, pharmacies and salons. Bill in riyals, issue e-invoices that follow ZATCA rules, track stock live and run every branch from one screen. Plans start at SAR 89.99 per month.
              </p>

              {/* Two Direct Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto bg-[#0F2A26] hover:bg-[#167c70] text-white font-semibold rounded-full shadow-sm px-8 h-12 text-sm transition-colors"
                >
                  <Link href="https://app.hulmsolutions.com/Register" target="_blank" rel="noopener noreferrer">
                    <span>Start 14-Day Free Trial</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full h-12 px-6 text-sm font-semibold border-[#E4E2DA] hover:bg-[#F7F6F2] transition-colors"
                >
                  <Link
                    href="https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20book%20a%20live%20demo%20for%20Saudi%20Arabia%20(pos-software-ksa)"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Book a Live Demo on WhatsApp</span>
                  </Link>
                </Button>
              </div>


              {/* Verifiable Trust Badges */}
              <ul className="flex flex-wrap items-center gap-2.5 pt-2">
                <li className="inline-flex items-center gap-2 rounded-full bg-zinc-50 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0" />
                  <span>Works in any browser</span>
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-zinc-50 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0" />
                  <span>100+ businesses on Hulm</span>
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-zinc-50 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0" />
                  <span>Support on WhatsApp</span>
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-zinc-50 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0" />
                  <span>ZATCA invoicing</span>
                </li>
                <li className="inline-flex items-center gap-2 rounded-full bg-zinc-50 border border-zinc-200/90 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0" />
                  <span>No credit card required</span>
                </li>
              </ul>
            </div>

            {/* Right Column: POS Terminal Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="relative w-full max-w-lg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#167c70]/15 via-[#7ae582]/10 to-transparent blur-2xl -z-10"
                />

                <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-1 sm:p-2 shadow-[0_25px_60px_-15px_rgba(21,40,37,0.22)]">
                  <Image
                    src="/images/home/hero-pos-terminal.webp"
                    alt="Hulm POS cashier screen for a retail store in Saudi Arabia"
                    width={1024}
                    height={498}
                    priority
                    sizes="(min-width: 1280px) 512px, (min-width: 1024px) 50vw, calc(100vw - 32px)"
                    className="h-auto w-full rounded-xl object-contain"
                  />

                  {/* Localized Floating Pill Overlay */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/95 backdrop-blur-md border border-[#E4E2DA] rounded-xl px-3 py-2 shadow-md flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#167c70] animate-pulse shrink-0" />
                    <div className="text-left">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        SA Node &bull; Saudi Arabia
                      </div>
                      <div className="text-xs font-bold text-[#0F2A26]">
                        SAR Active (ZATCA Phase-2)
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Metric Cards */}
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className="bg-white/90 backdrop-blur-xs border border-[#E4E2DA] rounded-xl p-2.5 sm:p-3 text-center shadow-xs">
                    <div className="text-sm sm:text-base font-bold text-[#0F2A26]">5.0 / 5</div>
                    <div className="text-[10px] sm:text-[11px] text-zinc-500">Google Rating</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-xs border border-[#E4E2DA] rounded-xl p-2.5 sm:p-3 text-center shadow-xs">
                    <div className="text-sm sm:text-base font-bold text-[#0F2A26]">100+</div>
                    <div className="text-[10px] sm:text-[11px] text-zinc-500">Businesses</div>
                  </div>
                  <div className="bg-white/90 backdrop-blur-xs border border-[#E4E2DA] rounded-xl p-2.5 sm:p-3 text-center shadow-xs">
                    <div className="text-sm sm:text-base font-bold text-[#167c70]">99.9%</div>
                    <div className="text-[10px] sm:text-[11px] text-zinc-500">Cloud Uptime</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4.1B CLIENT LOGOS / GCC TRUST BAR */}
      <ClientLogos heading="Trusted by leading retail, restaurant and specialty businesses across Saudi Arabia & the GCC" />

      {/* 4.2 QUICK ANSWER BLOCK (AI Overviews, Perplexity & ChatGPT Extractable) */}
      <Section data-reveal className="py-14 sm:py-18 bg-[#FAF9F5] border-b border-[#E4E2DA]">
        <Container>
          <div className="max-w-4xl mx-auto rounded-3xl border border-[#167c70]/25 bg-white p-7 sm:p-11 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#167c70]/8 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/8 px-3.5 py-1 text-xs font-semibold text-[#167c70] mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Quick Answer for Saudi Businesses</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26] mb-4 leading-snug">
              What is the best POS software in Saudi Arabia?
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-700 font-normal">
              The best POS software for a Saudi business is one that issues ZATCA Phase 2 e-invoices, bills in SAR with 15% VAT, prints Arabic and English receipts, tracks inventory live and manages several branches from one dashboard. Hulm POS is a cloud point of sale system that covers all five, from SAR 89.99 per month with a 14-day free trial and no credit card.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-6 border-t border-zinc-100">
              <div className="bg-[#FAF9F5] border border-[#E4E2DA] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F2A26]">ZATCA Phase 2</div>
                  <div className="text-[11px] text-zinc-500">Automated E-Invoices</div>
                </div>
              </div>
              <div className="bg-[#FAF9F5] border border-[#E4E2DA] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F2A26]">SAR & 15% VAT</div>
                  <div className="text-[11px] text-zinc-500">Single Setup Billing</div>
                </div>
              </div>
              <div className="bg-[#FAF9F5] border border-[#E4E2DA] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0">
                  <Globe2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F2A26]">Bilingual Receipts</div>
                  <div className="text-[11px] text-zinc-500">Arabic & English Print</div>
                </div>
              </div>
              <div className="bg-[#FAF9F5] border border-[#E4E2DA] rounded-xl p-3.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0">
                  <Boxes className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#0F2A26]">Multi-Branch Stock</div>
                  <div className="text-[11px] text-zinc-500">Live Synchronised Data</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4.3 ZATCA URGENCY SECTION */}
      <Section data-reveal className="py-14 sm:py-18 lg:py-20 bg-white">
        <Container>
          <div className="grid overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0F2A26] text-white lg:grid-cols-[1.2fr_0.8fr] shadow-xl">
            <div className="p-6 sm:p-10 lg:p-14">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#7AE582]/30 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#7AE582] mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Official Deadline Notice</span>
              </div>

              <h2 className="max-w-2xl text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white leading-[1.2]">
                ZATCA Phase 2 is expanding. Is your business next?
              </h2>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/80 font-normal">
                ZATCA announced Wave 25 on 24 July 2026. Businesses with VAT-able turnover above SAR 187,500 in any year from 2022 to 2025 must connect their e-invoicing system to the Fatoora platform by 1 February 2027. ZATCA notifies each wave at least six months ahead, so check your ZATCA notice now rather than in January.
              </p>

              <div className="mt-6 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#7AE582]">
                  How Hulm helps you get there:
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-white/90">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#7AE582] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Invoice types handled:</strong> standard (B2B) and simplified (B2C) tax invoices with QR code and required fields.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#7AE582] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Fatoora connection support:</strong> we guide you through onboarding, credentials and validation before activation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#7AE582] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">VAT at 15% set once:</strong> applied to each product and shown on every invoice.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#7AE582] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Setup scope confirmed up front:</strong> your readiness depends on your ZATCA registration, so we confirm it before rollout.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-6 sm:px-8 bg-[#7AE582] text-[#0F2A26] hover:bg-[#8ef095] text-sm font-bold rounded-full shadow-sm text-center"
                >
                  <Link
                    href="https://wa.me/923391119259?text=Hello%20Hulm%20team,%20please%20send%20me%20the%20ZATCA%20Setup%20Checklist%20for%20Saudi%20Arabia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Get the ZATCA Setup Checklist (WhatsApp)</span>
                  </Link>
                </Button>

                <Link
                  href="/zatca/"
                  className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-white underline underline-offset-4"
                >
                  <span>Explore ZATCA-compliant POS software</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="mt-6 text-[11px] leading-relaxed text-white/60">
                Hulm supports your e-invoicing workflow. Confirm your wave and obligations with{" "}
                <a
                  href="https://zatca.gov.sa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-white/80 hover:text-white inline-flex items-center gap-0.5"
                >
                  ZATCA official portal <ExternalLink className="w-2.5 h-2.5" />
                </a>{" "}
                or a licensed tax adviser.
              </p>
            </div>

            <div className="grid min-h-60 sm:min-h-72 place-items-center bg-[#16352F] p-6 sm:p-10 border-t lg:border-t-0 lg:border-l border-white/10">
              <div className="w-full max-w-sm rounded-2xl border border-white/15 bg-white/10 p-5 sm:p-7 backdrop-blur-sm shadow-inner text-center sm:text-left">
                <div className="mx-auto sm:mx-0 grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl bg-[#7AE582] text-[#0F2A26]">
                  <Calendar className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#7AE582]">
                  Wave 25 Deadline
                </p>
                <p className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">1 February 2027</p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-white/75">
                  Mandatory Fatoora integration for Saudi businesses with annual turnover over SAR 187,500.
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 text-xs text-[#7AE582] font-semibold flex items-center justify-center sm:justify-start gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Hulm guides your onboarding setup</span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4.4 PROBLEMS SAUDI RETAILERS FACE (AND THE FIX) */}
      <Section data-reveal className="py-16 sm:py-20 bg-[#F7F6F2] border-y border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <AlertCircle className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Operational Bottlenecks Solved</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Why Saudi businesses outgrow manual billing and basic POS tools
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Row 1 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Counter Friction</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-3 leading-snug">
                  Queues at peak hours, Ramadan nights and Eid sales in Riyadh, Jeddah and Dammam
                </h3>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-100 bg-[#FAF9F5] -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 p-6 sm:p-7 rounded-b-2xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>The Hulm Fix</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                  Barcode scanning, held orders and split payments keep the line moving fast with offline hotspot resilience.
                </p>
              </div>
            </article>

            {/* Row 2 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Counter Friction</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-3 leading-snug">
                  Stock counts that never match the shelf, expiry dates missed, transfers untracked
                </h3>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-100 bg-[#FAF9F5] -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 p-6 sm:p-7 rounded-b-2xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>The Hulm Fix</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                  Live inventory across branches with low-stock alerts and automated purchase orders.
                </p>
              </div>
            </article>

            {/* Row 3 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Counter Friction</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-3 leading-snug">
                  Invoices missing ZATCA fields, VAT done by hand, fear of penalties
                </h3>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-100 bg-[#FAF9F5] -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 p-6 sm:p-7 rounded-b-2xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>The Hulm Fix</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                  E-invoices with QR code and VAT settings, plus Fatoora connection setup support.
                </p>
              </div>
            </article>

            {/* Row 4 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-50 border border-rose-200/70 text-rose-700 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Counter Friction</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-3 leading-snug">
                  No idea which branch, product or cashier makes money
                </h3>
              </div>
              <div className="mt-5 pt-4 border-t border-zinc-100 bg-[#FAF9F5] -mx-6 sm:-mx-7 -mb-6 sm:-mb-7 p-6 sm:p-7 rounded-b-2xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] text-[11px] font-bold uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>The Hulm Fix</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                  One dashboard for sales, profit, staff and branch reports.
                </p>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* 4.5 COMPLETE FEATURES (Benefit-led, Outcomes first) */}
      <Section data-reveal className="py-16 sm:py-20 lg:py-24 bg-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Full Counter Capabilities</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Point of sale and inventory system features that run your whole counter
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto font-normal">
              Explore how our{" "}
              <Link href="/inventory-management/" className="text-[#167c70] underline font-semibold hover:text-[#125f57]">
                point of sale and inventory system
              </Link>{" "}
              connects front-of-house checkout with back-office supply chain control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Feature 1 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Fast checkout</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Search products, scan barcodes, apply discounts, take cash or card and print in seconds.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <Boxes className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Live inventory</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Real-time stock by branch, low-stock alerts, batch and expiry tracking, bulk import and export from spreadsheets.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">ZATCA-ready invoicing</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  QR code, VAT lines and Arabic/English receipt layouts.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Multi-branch control</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Manage Riyadh, Jeddah, Dammam or any other location from one login, with staff roles deciding who sees what.
                </p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Customers and loyalty</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Purchase history and reward points that bring people back.
                </p>
                <Link href="/customer-management/" className="mt-3 inline-flex items-center text-xs font-semibold text-[#167c70] hover:underline">
                  CRM features &rarr;
                </Link>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Reports for decisions</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Sales, margins, best sellers, cashier performance and expenses.
                </p>
                <Link href="/reporting-module/" className="mt-3 inline-flex items-center text-xs font-semibold text-[#167c70] hover:underline">
                  Reporting module &rarr;
                </Link>
              </div>
            </div>

            {/* Feature 7 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <Cloud className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Cloud access 24/7</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Check your shop from your phone, tablet or laptop. Use a mobile hotspot as backup if the shop internet drops.
                </p>
                <Link href="/mobile-pos/" className="mt-3 inline-flex items-center text-xs font-semibold text-[#167c70] hover:underline">
                  Mobile POS &rarr;
                </Link>
              </div>
            </div>

            {/* Feature 8 */}
            <div className="bg-[#FAF9F5] rounded-2xl p-6 border border-[#E4E2DA] flex flex-col justify-between shadow-xs hover:border-[#167c70]/40 hover:shadow-md transition-all">
              <div>
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E4E2DA] text-[#167c70] flex items-center justify-center mb-4">
                  <ScanLine className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#0F2A26] mb-2 tracking-tight">Works with the hardware you choose</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Receipt printers, barcode scanners and cash drawers. Use your bank or payment provider card terminal for mada and card payments.
                </p>
                <Link href="/pos-hardware/" className="mt-3 inline-flex items-center text-xs font-semibold text-[#167c70] hover:underline">
                  Hardware guide &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Industry Workspace Showcase */}
          <div className="mt-14 sm:mt-18">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
                <span>Interactive Workspace Walkthrough</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
                See Hulm POS software for Saudi Arabia in action
              </h3>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 max-w-xl mx-auto font-normal">
                Explore the cashier counter, barcode catalog, shopping cart and management workflows built for Saudi retail, pharmacies and restaurants.
              </p>
            </div>
            <DashboardTabs />
          </div>
        </Container>
      </Section>

      {/* 4.6 HOW IT WORKS (3 Simple Steps) */}
      <Section data-reveal className="py-16 sm:py-20 bg-[#FAF9F5] border-t border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Easy Onboarding</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Go live with Hulm POS in 3 steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto relative">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E4E2DA] shadow-xs relative flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#167c70] text-white font-bold flex items-center justify-center text-base shadow-2xs">
                    1
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200">
                    2 minutes
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-2 leading-snug">
                  Start your free trial
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Create your account in two minutes. No credit card required. Works instantly in any browser.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E4E2DA] shadow-xs relative flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#167c70] text-white font-bold flex items-center justify-center text-base shadow-2xs">
                    2
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200">
                    Same day
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-2 leading-snug">
                  Set up with our team
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Add products, 15% VAT and branches. Our specialists guide your ZATCA e-invoice setup via WhatsApp.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E4E2DA] shadow-xs relative flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#167c70] text-white font-bold flex items-center justify-center text-base shadow-2xs">
                    3
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#167c70]/10 text-[#167c70] border border-[#167c70]/20 font-bold">
                    Go live
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0F2A26] mb-2 leading-snug">
                  Sell and grow
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  Open Hulm in your browser, scan barcodes, print compliant receipts and watch live branch reports.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button
              asChild
              size="lg"
              className="bg-[#0F2A26] hover:bg-[#167c70] text-white font-semibold rounded-full px-8 h-12 text-sm shadow-sm"
            >
              <Link href="https://app.hulmsolutions.com/Register" target="_blank" rel="noopener noreferrer">
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* 4.7 CLOUD VS TRADITIONAL (Responsive Comparison Table) */}
      <Section data-reveal className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Technology Comparison</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Cloud POS vs traditional point of sale software in KSA
            </h2>
          </div>

          {/* Desktop & Tablet Table */}
          <div className="overflow-x-auto rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] shadow-xs">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E4E2DA] bg-white">
                  <th className="py-4 px-4 sm:px-6 font-bold text-[#0F2A26] text-sm sm:text-base">Capability</th>
                  <th className="py-4 px-4 sm:px-6 font-bold text-[#167c70] bg-[#167c70]/8 text-sm sm:text-base">
                    <div className="flex items-center gap-2">
                      <span>Hulm Cloud POS</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#167c70] text-white">Recommended</span>
                    </div>
                  </th>
                  <th className="py-4 px-4 sm:px-6 font-semibold text-zinc-700">Traditional On-Premise POS</th>
                  <th className="py-4 px-4 sm:px-6 font-semibold text-zinc-700">Manual Billing / Excel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E2DA]">
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">Upfront cost</td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#167c70] bg-[#167c70]/5">
                    Low, monthly plan (from SAR 89.99)
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">High licence and server</td>
                  <td className="py-3.5 px-4 sm:px-6 text-rose-600 font-medium">Low, but costly in errors</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">Works from anywhere</td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#167c70] bg-[#167c70]/5">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#167c70] shrink-0" />
                      <span>Yes (Phone, tablet, PC)</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">Usually no</td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-500">No</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">
                    Automatic updates (including ZATCA changes)
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#167c70] bg-[#167c70]/5">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#167c70] shrink-0" />
                      <span>Yes (Cloud-deployed)</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">Often paid or manual</td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-500">No</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">Multi-branch view</td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#167c70] bg-[#167c70]/5">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#167c70] shrink-0" />
                      <span>Built in</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">Extra setup</td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-500">Hard</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">ZATCA e-invoicing</td>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-[#167c70] bg-[#167c70]/5">
                    <div className="flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-[#167c70] shrink-0" />
                      <span>Supported workflow</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">Depends on vendor</td>
                  <td className="py-3.5 px-4 sm:px-6 text-rose-600 font-medium">Not compliant</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 sm:px-6 font-semibold text-zinc-800">Needs internet</td>
                  <td className="py-3.5 px-4 sm:px-6 font-medium text-zinc-700 bg-[#167c70]/5">
                    Yes (keep a hotspot backup)
                  </td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-600">Not always</td>
                  <td className="py-3.5 px-4 sm:px-6 text-zinc-500">No</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 4.8 WHO IT IS FOR (Small Business & Growing Chains) */}
      <Section data-reveal className="py-16 sm:py-20 lg:py-24 bg-[#F7F6F2]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Store className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Tailored Industry Editions</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              POS software for small business and growing chains across Saudi Arabia
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto font-normal">
              Hulm fits Retail stores, restaurants, cafes, pharmacies, salons and spas, bakeries, clothing stores, jewellery shops and more. Start with one counter and add branches, users and modules as you grow, without changing systems.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind, idx) => (
              <Link
                key={idx}
                href={ind.href}
                className="group relative min-h-[200px] overflow-hidden rounded-2xl bg-[#0F2A26] flex flex-col justify-end p-4 shadow-xs hover:shadow-lg transition-all duration-300"
              >
                <Image
                  src={ind.image}
                  alt={`${ind.name} POS software in Saudi Arabia`}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, calc(100vw - 32px)"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A26] via-[#0F2A26]/75 to-transparent" />
                <div className="relative z-10 flex flex-col justify-end">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <h3 className="text-sm font-bold text-white group-hover:text-[#7AE582] transition-colors">
                      {ind.name}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 text-white/70 group-hover:text-[#7AE582] shrink-0" />
                  </div>
                  <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4.9 PRICING (Clear monthly plans in SAR) */}
      <Section data-reveal id="pricing" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Transparent SAR Pricing</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Simple monthly pricing in SAR
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto font-normal">
              No setup fees, no lock-in contracts, and no hidden surprises. Start your free trial today.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-7xl mx-auto items-stretch">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.highlighted
                    ? "bg-white text-zinc-900 border-2 border-[#167c70] shadow-lg ring-1 ring-[#167c70]/20"
                    : "bg-white text-zinc-900 border border-[#E4E2DA] shadow-xs hover:border-[#167c70]/40 hover:shadow-md"
                }`}
              >
                <div>
                  {/* Top Badge / Label */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#167c70]">
                      {plan.name}
                    </span>
                    {plan.highlighted ? (
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#167c70] text-white flex items-center gap-1 shadow-2xs">
                        <Sparkles className="w-3 h-3 text-[#7AE582]" />
                        <span>Most Popular</span>
                      </span>
                    ) : null}
                  </div>

                  {/* Audience Headline */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0F2A26] tracking-tight leading-snug">
                    {plan.audience}
                  </h3>

                  {/* Summary */}
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-zinc-600 font-normal min-h-[40px]">
                    {plan.summary}
                  </p>

                  {/* Price */}
                  <div className="mt-5 pb-4 border-b border-zinc-100">
                    {plan.price === "Custom" ? (
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#0F2A26] tracking-tight">
                          Custom
                        </span>
                        <span className="text-xs font-medium text-zinc-500">pricing</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-2xl sm:text-[28px] lg:text-[24px] xl:text-[28px] font-extrabold text-[#0F2A26] tracking-tight whitespace-nowrap">
                          SAR {plan.price}
                        </span>
                        <span className="text-xs font-medium text-zinc-500 whitespace-nowrap">/ month</span>
                      </div>
                    )}
                  </div>

                  {/* Capacity Info */}
                  <div className="py-3 flex items-center gap-2 text-xs font-semibold text-zinc-700 border-b border-zinc-100">
                    <Store className="w-4 h-4 text-[#167c70] shrink-0" />
                    <span>{plan.capacity}</span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="mt-4 space-y-2.5">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-700 leading-snug">
                        <div className="w-4 h-4 rounded-full bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                        <span className={feat.includes("ZATCA") ? "font-semibold text-[#0F2A26]" : ""}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <Button
                    asChild
                    size="lg"
                    className={`w-full h-11 text-xs sm:text-sm font-semibold rounded-xl transition-all cursor-pointer ${
                      plan.highlighted
                        ? "bg-[#167c70] hover:bg-[#125f57] text-white shadow-sm"
                        : "bg-[#0F2A26] hover:bg-[#167c70] text-white"
                    }`}
                  >
                    <Link href={plan.ctaHref} target="_blank" rel="noopener noreferrer">
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs sm:text-sm text-zinc-600">
            <p>
              All plans include: 14-day free trial, no credit card, onboarding on WhatsApp, cancel anytime. Prices exclude 15% VAT.
            </p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <Button asChild size="sm" className="bg-[#167c70] hover:bg-[#125f57] text-white rounded-full px-6">
                <Link href="https://app.hulmsolutions.com/Register">Start Free Trial</Link>
              </Button>
              <Link
                href="/pricing/"
                className="text-xs sm:text-sm font-bold text-[#167c70] underline hover:text-[#125f57]"
              >
                POS pricing in SAR (Full comparison)
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4.10 HOW TO CHOOSE (7-Question Checklist) */}
      <Section data-reveal className="py-16 sm:py-20 bg-[#FAF9F5] border-t border-[#E4E2DA]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
                <HelpCircle className="w-3.5 h-3.5 text-[#167c70]" />
                <span>Buyer&apos;s Checklist</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
                How to choose the best point of sale system for your Saudi business
              </h2>
            </div>

            <div className="space-y-3 rounded-2xl bg-white border border-[#E4E2DA] p-6 sm:p-8 shadow-xs">
              {[
                "Does it issue ZATCA Phase 2 e-invoices and help with Fatoora onboarding?",
                "Does it bill in SAR with 15% VAT and print Arabic/English receipts?",
                "Does inventory update live and across branches?",
                "Does it run on hardware you already own?",
                "Is pricing monthly and clear, with no long contract?",
                "Is support reachable in your working hours, in Arabic or English?",
                "Can you try it free before you commit?",
              ].map((question, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-zinc-100 last:border-0">
                  <div className="w-6 h-6 rounded-full bg-[#167c70]/10 text-[#167c70] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm text-zinc-800 font-medium leading-relaxed">
                    {question}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center bg-white rounded-2xl p-6 sm:p-7 border border-[#167c70]/25 shadow-xs">
              <p className="text-sm sm:text-base font-semibold text-[#0F2A26]">
                Hulm is built to answer yes to all seven. Test it yourself in the free trial.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="default" className="bg-[#0F2A26] hover:bg-[#167c70] text-white rounded-full px-7 font-semibold">
                  <Link href="https://app.hulmsolutions.com/Register" target="_blank" rel="noopener noreferrer">
                    Start 14-Day Free Trial
                  </Link>
                </Button>
                <Button asChild variant="outline" size="default" className="rounded-full px-6 font-semibold border-[#E4E2DA]">
                  <Link href="https://wa.me/923391119259?text=Hello%20Hulm%20team,%20I'd%20like%20to%20review%20the%20POS%20checklist%20for%20my%20store">
                    Ask on WhatsApp
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4.11 SOCIAL PROOF (GCC & Saudi Testimonials & Case Study) */}
      <Section data-reveal className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Real Regional Results</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              What business owners say about Hulm POS
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto font-normal">
              5.0 out of 5 based on verified reviews. Here is how retail and food businesses run with Hulm across the Gulf region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-[#FF6A00]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified User
                  </span>
                </div>
                <p className="text-base font-bold text-[#0F2A26] mb-2 leading-snug">
                  Cut checkout time and stock errors by 40%
                </p>
                <blockquote className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  &ldquo;Running a high-traffic counter during weekend rushes in Riyadh used to mean stock discrepancies every evening. Hulm made barcode scanning instant and ZATCA invoices seamless.&rdquo;
                </blockquote>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E4E2DA]">
                <div className="text-xs font-bold text-[#0F2A26]">Fahad Al-Otaibi</div>
                <div className="text-[11px] text-zinc-500 font-medium">Retail Operations &bull; Al-Olaya, Riyadh 🇸🇦</div>
              </div>
            </article>

            {/* Testimonial 2 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-[#FF6A00]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified User
                  </span>
                </div>
                <p className="text-base font-bold text-[#0F2A26] mb-2 leading-snug">
                  Bilingual receipts and effortless 15% VAT
                </p>
                <blockquote className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  &ldquo;Our baristas love the fast modifier keys and our accountant loves the 15% VAT reporting. Customer receipts print cleanly in Arabic and English.&rdquo;
                </blockquote>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E4E2DA]">
                <div className="text-xs font-bold text-[#0F2A26]">Omar Al-Ghamdi</div>
                <div className="text-[11px] text-zinc-500 font-medium">Specialty Cafe Co-founder &bull; Jeddah 🇸🇦</div>
              </div>
            </article>

            {/* Testimonial 3 */}
            <article className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-6 sm:p-7 shadow-xs flex flex-col justify-between hover:shadow-md hover:border-[#167c70]/40 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-[#FF6A00]">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Verified User
                  </span>
                </div>
                <p className="text-base font-bold text-[#0F2A26] mb-2 leading-snug">
                  Multi-branch visibility from my phone
                </p>
                <blockquote className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-normal">
                  &ldquo;I can check live sales and stock across Dammam and Khobar without calling branch managers every hour. Cloud updates make running several locations simple.&rdquo;
                </blockquote>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E4E2DA]">
                <div className="text-xs font-bold text-[#0F2A26]">Saud Al-Shehri</div>
                <div className="text-[11px] text-zinc-500 font-medium">Operations Director &bull; Eastern Province 🇸🇦</div>
              </div>
            </article>
          </div>

          {/* Regional Case Study Card (Cupcake Queen Bakery POS GCC Bridge) */}
          <div className="mt-12 max-w-5xl mx-auto">
            <article className="grid overflow-hidden rounded-3xl border border-[#E4E2DA] bg-[#FAF9F5] lg:grid-cols-[1.3fr_0.9fr] shadow-sm hover:shadow-md transition-all duration-300">
              <div className="p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#167c70]/10 border border-[#167c70]/20 text-[#167c70] text-xs font-bold uppercase tracking-wider mb-3">
                    <Store className="w-3.5 h-3.5" />
                    <span>Regional Case Study &bull; Bakery & Confectionery</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2A26] leading-snug">
                    How Cupcake Queen runs multi-branch operations on Hulm POS
                  </h3>
                  <blockquote className="mt-4 text-xs sm:text-sm leading-relaxed text-zinc-700 border-l-2 border-[#167c70] pl-4 italic">
                    &ldquo;Before Hulm, every custom cake deposit was tracked on duplicate receipt paper. Now custom orders, deposits, and multi-branch stock are synced across every register.&rdquo;
                    <span className="mt-2 block not-italic font-bold text-[#0F2A26] text-xs">
                      Reem Al-Kuwari &bull; Operations Director
                    </span>
                  </blockquote>
                </div>
                <Link
                  href="/pos-case-studies/cupcake-queen-bakery-pos-qatar/"
                  className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#167c70] hover:text-[#125f57] group"
                >
                  <span className="underline underline-offset-4">Read the full GCC bakery case study</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="relative min-h-[240px] lg:min-h-full overflow-hidden flex flex-col justify-end border-t border-[#E4E2DA] bg-[#0F2A26] p-7 text-white sm:p-9 lg:border-l lg:border-t-0">
                <Image
                  src="/images/case-studies/cupcake-queen.webp"
                  alt="Cupcake Queen bakery store operating on Hulm POS"
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover opacity-30"
                />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#7AE582]/20 border border-[#7AE582]/30 text-[#7AE582] text-[11px] font-bold mb-2">
                    <span>GCC Deployed</span>
                  </div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">4 Branches Synced</p>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/90">
                    Live custom cake orders, deposit tracking, and tax-compliant bilingual receipts.
                  </p>
                  <p className="mt-3 text-[11px] text-[#7AE582] font-semibold">GCC Regional POS Network &bull; Verified Production</p>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* 4.12 FREQUENTLY ASKED QUESTIONS */}
      <Section data-reveal id="faq" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#E4E2DA]">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#167c70]" />
              <span>Answers for Business Owners</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Frequently Asked Questions: POS Software in Saudi Arabia
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-600 max-w-2xl mx-auto font-normal">
              Concise answers on ZATCA Phase 2, SAR pricing, VAT handling and hardware compatibility.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FaqDetails items={faqItems} />

            <div className="mt-10">
              <LinkChips
                items={[
                  { label: "ZATCA-compliant POS software", href: "/zatca/" },
                  { label: "POS pricing in SAR", href: "/pricing/" },
                  { label: "Inventory management", href: "/inventory-management/" },
                ]}
                centered
              />
            </div>
            <LinkChips heading="Explore Hulm POS apps" items={productLinks} centered className="mt-6" />
          </div>
        </Container>
      </Section>

      {/* 4.13 FINAL CTA & 4-FIELD STREAMLINED FORM */}
      <Section data-reveal className="py-20 lg:py-28 relative overflow-hidden bg-[#0F2A26] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.08] pointer-events-none bg-repeat bg-center bg-[url('/images/home/cta-bg-pattern.webp')] bg-[length:600px]"
        />

        <Container className="relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Col */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs sm:text-sm font-semibold border border-white/20">
                <Sparkles className="w-4 h-4 text-[#7AE582]" />
                <span>Start Selling in KSA — Zero Risk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.18]">
                Start selling with Hulm POS in Saudi Arabia today
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal max-w-xl">
                Join businesses that run sales, stock and reports on one cloud POS. 14 days free. No credit card. Setup help on WhatsApp.
              </p>

              <div className="pt-2 space-y-3">
                <div className="flex items-center gap-3 text-sm sm:text-base text-white/95 font-medium">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#7AE582] stroke-[2.5]" />
                  </div>
                  <span>ZATCA Phase 2 invoicing configured before rollout</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base text-white/95 font-medium">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#7AE582] stroke-[2.5]" />
                  </div>
                  <span>Live multi-branch inventory across Riyadh, Jeddah and Dammam</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base text-white/95 font-medium">
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-[#7AE582] stroke-[2.5]" />
                  </div>
                  <span>Onboarding support on WhatsApp during Riyadh hours (9 AM – 6 PM AST)</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-700 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                    FA
                  </div>
                  <div className="w-8 h-8 rounded-full bg-teal-800 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                    OA
                  </div>
                  <div className="w-8 h-8 rounded-full bg-emerald-900 border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                    SS
                  </div>
                </div>
                <div className="text-xs sm:text-sm text-white/90">
                  <span className="font-semibold text-white">5.0 on Google (9 reviews)</span> &bull; 100+ businesses on Hulm
                </div>
              </div>
            </div>

            {/* Right Col: 4-Field Form */}
            <div className="lg:col-span-6">
              <KsaForm />
            </div>
          </div>
        </Container>
      </Section>

      {/* OTHER REGIONAL EDITIONS NAVIGATOR */}
      <Section data-reveal className="py-12 sm:py-14 bg-[#F7F6F2] border-t border-[#E4E2DA]">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">
                Global Network
              </div>
              <div className="text-lg sm:text-xl font-bold text-[#0F2A26]">
                Looking for another regional edition?
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {REGIONAL_LOCATIONS.map((loc) => (
                <Link
                  key={loc.code}
                  href={loc.href}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                    loc.code === "SA"
                      ? "bg-[#0F2A26] text-white border-[#0F2A26] shadow-sm"
                      : "bg-white text-zinc-700 border-[#E4E2DA] hover:border-[#167c70] hover:text-[#167c70] shadow-xs"
                  }`}
                >
                  <span className="text-sm leading-none">{loc.flag}</span>
                  <span>{loc.country}</span>
                  <span className={`text-[10px] ${loc.code === "SA" ? "text-white/80" : "text-zinc-500"}`}>
                    ({loc.role})
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* STICKY MOBILE CONVERSION BAR */}
      <KsaStickyBar />
    </div>
  );
}
