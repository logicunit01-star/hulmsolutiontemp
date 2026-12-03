import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Croissant,
  Mail,
  MapPin,
  Phone,
  Pill,
  Play,
  Shirt,
  ShoppingCart,
  Smartphone,
  Utensils,
} from "lucide-react";

import { DashboardTabs } from "@/components/home/DashboardTabs";
import {
  KarachiCaseStudiesCarousel,
  type KarachiCaseStudyItem,
} from "@/components/local/karachi/karachi-case-studies-carousel";
import { KarachiDemoForm } from "@/components/local/karachi/karachi-demo-form";
import { KarachiPageTracker } from "@/components/local/karachi/karachi-page-tracker";
import { MobileCardCarousel } from "@/components/local/karachi/mobile-card-carousel";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FaqDetails, type FaqDetailsItem } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { contactInfo, whatsappUrl } from "@/lib/contact-info";
import { SITE_FEEDS, SITE_URL } from "@/lib/seo/page-seo";
import { homeContent } from "@content/pages/home";

export const metadata: Metadata = {
  title: { absolute: "POS Software in Karachi from PKR 2,500/mo | Hulm POS" },
  description:
    "Cloud POS in Karachi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 14-day free trial, no card.",
  alternates: {
    canonical: "/pos-software-karachi/",
    types: SITE_FEEDS,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Hulm Solutions",
    locale: "en_PK",
    title: "POS Software in Karachi from PKR 2,500/mo | Hulm POS",
    description:
      "Cloud POS in Karachi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 14-day free trial, no card.",
    url: "/pos-software-karachi/",
    images: [
      {
        url: "/images/product/pos-checkout-screen.webp",
        alt: "Hulm POS software checkout screen in Karachi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "POS Software in Karachi from PKR 2,500/mo | Hulm POS",
    description:
      "Cloud POS in Karachi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 14-day free trial, no card.",
    images: ["/images/product/pos-checkout-screen.webp"],
  },
};

const karachiCaseStudies: readonly KarachiCaseStudyItem[] = [
  {
    title: "Farhan Caterers, Karachi",
    industry: "Catering & Hospitality",
    metric: "3x Event Capacity",
    summary:
      "Moved from a diary and spreadsheets to Hulm POS for advance event bookings, guest-count ingredient costing, and tax-compliant billing.",
    href: "/pos-case-studies/farhan-caterers-pos-karachi/",
  },
  {
    title: "Metro Fresh Mart, Karachi",
    industry: "Supermarket & Grocery",
    metric: "25s Checkout",
    summary:
      "4-lane Gulshan-e-Iqbal supermarket connected digital weight scales, eliminated shift cash shortages, and cut queue time from 3+ minutes to 25 seconds.",
    href: "/pos-case-studies/metro-fresh-mart-pos-karachi/",
  },
  {
    title: "Apex Cellular Hub, Karachi",
    industry: "Mobile & Repair",
    metric: "IMEI Tracking",
    summary:
      "Replaced paper repair tags in Star City Mall, Saddar with dual-SIM IMEI serial tracking, technician job tickets, and FBR e-invoicing.",
    href: "/pos-case-studies/apex-cellular-hub-pos-karachi/",
  },
  {
    title: "Al-Zahra Jewellers, Karachi",
    industry: "Gold & Jewellery",
    metric: "FBR Tier-1 Ready",
    summary:
      "Automated dynamic daily bullion pricing, net-gold wastage formulas, and mandatory FBR digital tax invoicing on Tariq Road.",
    href: "/pos-case-studies/al-zahra-jewellers-pos-karachi/",
  },
  {
    title: "The Laptop Store, Karachi",
    industry: "Computer Retail",
    metric: "40% Faster Checkout",
    summary:
      "Replaced manual stock sheets across 1,200+ SKUs, sped up weekend billing by 40%, and reclaimed 2 days a month from manual FBR tax prep.",
    href: "/pos-case-studies/pos-system-for-retail-the-laptop-store/",
  },
  {
    title: "Real Tech System, Karachi",
    industry: "IT & Hardware Retail",
    metric: "< 1 Min Lookup",
    summary:
      "Linked digital receipts to customer records for instant warranty verification, cut accessory stockouts by 35%, and automated FBR reporting.",
    href: "/pos-case-studies/pos-system-for-real-tech-store/",
  },
  {
    title: "Elate CC Pvt Ltd, Karachi",
    industry: "Medical Equipment",
    metric: "99.4% On-Time Orders",
    summary:
      "Tracked batch numbers and expiry dates across thousands of medical SKUs with unified hospital order fulfillment and automated FBR invoicing.",
    href: "/pos-case-studies/implementing-pos-systems-for-medical-euquipment-industry/",
  },
];

const LAST_UPDATED_DATE = "December 3, 2026";
const LAST_UPDATED_ISO = "2026-12-03";

const heroTrustItems = [
  "No card needed",
  "Urdu & English interface",
  "Works offline, syncs automatically",
  "Switch to HulmPOS Easily",
  "FBR invoicing",
] as const;

const coreFeatures = [
  {
    title: "Billing",
    desc: "Barcode scan, cash or card, 80mm and 58mm thermal receipts. Keeps billing when the internet drops and syncs to the cloud automatically.",
  },
  {
    title: "Inventory",
    desc: "Live stock, low-stock alerts, purchase orders and supplier records.",
  },
  {
    title: "Udhaar Khata",
    desc: "Sell on credit at the counter. The balance prints on the receipt.",
  },
  {
    title: "Reports",
    desc: "Daily sales, top products and margins, from your phone or laptop.",
  },
  {
    title: "Staff control",
    desc: "Cashier roles, hidden cost prices, discount limits and shift totals.",
  },
  {
    title: "Multi-branch",
    desc: "One catalogue, stock transfers and branch-wise reports.",
  },
  {
    title: "Urdu & English",
    desc: "Switch the POS between Urdu and English anytime. Cashiers work in the language they're comfortable with.",
  },
  {
    title: "FBR invoicing",
    desc: "Print FBR invoice numbers and QR codes for eligible Tier-1 retailers, plus SRB-ready invoices for services.",
  },
  {
    title: "Offline mode",
    desc: "Keep billing when the internet drops. Sales save locally and auto-sync to the cloud once reconnected.",
  },
] as const;

const businessTypes = [
  {
    title: "Retail and supermarkets",
    desc: "Barcodes, scales, cash drawer reconciliation",
    href: "/industries/retail-store/",
    icon: ShoppingCart,
  },
  {
    title: "Pharmacies and medical stores",
    desc: "Batch numbers and expiry alerts",
    href: "/industries/pharmacy-store/",
    icon: Pill,
  },
  {
    title: "Restaurants and cafes",
    desc: "KOT, tables, takeaway, SRB invoices",
    href: "/industries/restaurant-pos/",
    icon: Utensils,
  },
  {
    title: "Clothing stores",
    desc: "Size and colour variants, tag printing",
    href: "/industries/clothing-store/",
    icon: Shirt,
  },
  {
    title: "Bakeries",
    desc: "Weighed items, cake orders, daily production",
    href: "/industries/bakery-pos-system/",
    icon: Croissant,
  },
  {
    title: "Electronics and mobile shops",
    desc: "IMEI, warranty and repair tickets",
    href: "/industries/electric-store/",
    icon: Smartphone,
  },
] as const;

const migrationSteps = [
  {
    step: "1",
    title: "Send your file",
    desc: "Share your Excel or CSV with items, barcodes, prices and stock.",
  },
  {
    step: "2",
    title: "We map and test",
    desc: "We match the columns and run a test import.",
  },
  {
    step: "3",
    title: "Scan and go live",
    desc: "Test your printer and scanner, then launch on a quiet shift.",
  },
] as const;

const karachiLocalities = [
  "Gulistan-e-Johar",
  "Gulshan-e-Iqbal",
  "Saddar",
  "DHA (Defence)",
  "Clifton",
  "North Nazimabad",
  "Tariq Road",
  "Bahadurabad",
  "Korangi Industrial Area",
  "Federal B Area",
  "Nazimabad",
  "SITE Area",
  "PECHS",
  "Malir",
  "Shahrah-e-Faisal",
  "Zamzama Commercial",
];

const comparisonRows = [
  {
    label: "Price",
    hulm: "From PKR 2,500/mo",
    excel: "Free / one-time",
    generic: "Usually in USD",
  },
  {
    label: "Works offline, auto-sync",
    hulm: "Yes",
    excel: "Local only",
    generic: "Varies",
  },
  {
    label: "Urdu & English",
    hulm: "Yes",
    excel: "No",
    generic: "Often English only",
  },
  {
    label: "Udhaar Khata",
    hulm: "Yes",
    excel: "Manual",
    generic: "Often missing",
  },
  {
    label: "FBR / SRB invoices",
    hulm: "Yes",
    excel: "No",
    generic: "Often not local",
  },
  {
    label: "Karachi support",
    hulm: "Yes, Urdu WhatsApp",
    excel: "None",
    generic: "Remote, overseas",
  },
  {
    label: "Multi-branch",
    hulm: "Yes, Growth & Business",
    excel: "Hard",
    generic: "Yes",
  },
] as const;

const hardwareRequirements = [
  {
    name: "PC, laptop or tablet",
    desc: "use what you already have. Runs in any browser.",
    image: "/images/local/hardware-pc-tablet.jpg",
    alt: "Laptop and tablet side by side on a retail counter running cloud POS software",
  },
  {
    name: "80mm or 58mm thermal printer (USB)",
    desc: "for receipts.",
    image: "/images/local/hardware-thermal-printer.jpg",
    alt: "Matte black 80mm USB thermal receipt printer with paper receipt",
  },
  {
    name: "Barcode scanner (USB or wireless)",
    desc: "for fast billing.",
    image: "/images/local/hardware-barcode-scanner.jpg",
    alt: "Handheld wireless and USB barcode scanner beside a barcoded product box",
  },
  {
    name: "Cash drawer (optional)",
    desc: "opens when the receipt prints.",
    image: "/images/local/hardware-cash-drawer.jpg",
    alt: "Electronic POS cash drawer slightly open showing cash and coin compartments",
  },
] as const;

const taxComparisonRows = [
  {
    business: "Retail, pharmacy, electronics, jewellery",
    usually: "FBR (Tier-1 must integrate)",
    prints: "FBR invoice number and QR code",
  },
  {
    business: "Restaurants, cafes, caterers, salons",
    usually: "SRB (Sindh service tax)",
    prints: "Invoice with your SNTN and tax rate",
  },
] as const;

const karachiFaqs: readonly FaqDetailsItem[] = [
  {
    q: "How much does POS software cost in Karachi?",
    a: "Hulm POS Starter is PKR 2,500/month (1 user, 1 branch). Growth is PKR 5,500/month (5 users, 2 branches). Business is PKR 11,000/month (10 users, 5 branches). Need 6+ branches? Get a custom quote. Hardware and sales tax are extra. 14-day free trial, no card.",
  },
  {
    q: "Which POS is best for a small shop in Karachi?",
    a: "One with barcode billing, live stock and Udhaar Khata that runs on the PC you already own. Hulm POS works in any browser on Windows, Mac or tablet.",
  },
  {
    q: "Do I need an FBR-integrated POS in Karachi?",
    a: "Tier-1 retailers, such as large shops and chains, must integrate with FBR. Check your category with FBR or our team during onboarding.",
  },
  {
    q: "Does Hulm POS support SRB invoices?",
    a: "Yes. Restaurants, cafes and caterers can print invoices with their SNTN and the applicable Sindh service tax rate.",
  },
  {
    q: "Does it work without internet or in load-shedding?",
    a: "Yes. Hulm POS keeps billing when the internet drops. Sales are saved on the device and sync to the cloud automatically once you reconnect. Keep a UPS for the PC and printer during load-shedding.",
  },
  {
    q: "What hardware do I need?",
    a: "A PC, Mac or tablet, an 80mm or 58mm thermal printer and a USB or wireless barcode scanner. A cash drawer is optional.",
  },
  {
    q: "Can I import my Excel product list?",
    a: "Yes. Send an .xlsx or .csv file with item names, barcodes, categories, cost and sale prices. We map the columns and test the import.",
  },
  {
    q: "Can I manage several branches from one POS?",
    a: "Yes. Growth supports 2 branches and Business supports 5. For 6+ branches, we quote a custom plan.",
  },
  {
    q: "Is Hulm POS available in Urdu?",
    a: "Yes. Use Hulm POS in Urdu or English and switch anytime.",
  },
  {
    q: "How long does setup take?",
    a: "Just sign up, sign in and open your dashboard. You can check out in 10 minutes.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. Your data is stored on cloud-based storage.",
  },
  {
    q: "Is there free POS software in Karachi?",
    a: "Free tools exist but usually lack FBR/SRB invoices and local support. Hulm POS offers a 14-day free trial with no card, then plans from PKR 2,500/month.",
  },
  {
    q: "Can I move from Excel or another POS?",
    a: "Yes. Send your .xlsx or .csv and we map and test the import.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/pos-software-karachi/#software`,
      name: "Hulm POS",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web Browser (Cloud)",
      inLanguage: ["en", "ur"],
      featureList: [
        "Barcode billing",
        "Inventory",
        "Udhaar Khata",
        "Multi-branch",
        "Offline billing with auto-sync",
        "Urdu and English interface",
        "FBR and SRB invoices",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Starter",
          priceCurrency: "PKR",
          price: "2500",
          url: `${SITE_URL}/pricing/`,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Growth",
          priceCurrency: "PKR",
          price: "5500",
          url: `${SITE_URL}/pricing/`,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Business",
          priceCurrency: "PKR",
          price: "11000",
          url: `${SITE_URL}/pricing/`,
          availability: "https://schema.org/InStock",
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/pos-software-karachi/#service`,
      name: "Hulm Solutions",
      url: `${SITE_URL}/pos-software-karachi/`,
      telephone: contactInfo.phoneE164,
      email: contactInfo.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: contactInfo.address.streetAddress,
        addressLocality: contactInfo.address.addressLocality,
        addressRegion: contactInfo.address.addressRegion,
        postalCode: contactInfo.address.postalCode,
        addressCountry: contactInfo.address.addressCountry,
      },
      sameAs: [
        "https://www.linkedin.com/company/hulm-solutions/",
        "https://www.instagram.com/hulmsolutions",
        "https://www.youtube.com/@Hulmsolutions",
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/pos-software-karachi/#webpage`,
      url: `${SITE_URL}/pos-software-karachi/`,
      name: "POS Software in Karachi from PKR 2,500/mo | Hulm POS",
      description:
        "Cloud POS in Karachi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 14-day free trial, no card.",
      dateModified: LAST_UPDATED_ISO,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}/pos-software-karachi/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/pos-software-karachi/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "POS software in Karachi",
          item: `${SITE_URL}/pos-software-karachi/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/pos-software-karachi/#faq`,
      mainEntity: karachiFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function KarachiPosPage() {
  return (
    <div className="bg-white text-zinc-900">
      <JsonLd data={structuredData} />
      <KarachiPageTracker />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[{ name: "POS software in Karachi" }]}
        className="border-b border-[#E4E2DA]/70 bg-white"
      />

      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-[#0F2A26] py-14 sm:py-20 lg:py-24 text-white">
        <Container className="max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#F2B544]">
                KARACHI POS FOR RETAIL, PHARMACY AND FOOD
              </p>

              <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance">
                POS Software in Karachi: All-in-One Cloud Point of Sale
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-zinc-200 max-w-2xl">
                Hulm POS is point of sale software in Karachi for shops, pharmacies, restaurants and clothing stores. Bill with a barcode scanner, track stock live, record Udhaar Khata and run every branch from one screen.
              </p>
              <p className="mt-2.5 text-sm sm:text-base font-medium text-[#7AE582] max-w-2xl">
                Dukan ka billing aur stock software, Urdu aur English mein.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-[#F2B544] hover:bg-[#e5a632] text-[#0F2A26] font-bold h-12 px-6 text-sm shadow-sm"
                >
                  <a
                    href={contactInfo.signupUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_hero_primary"
                  >
                    Start 14-day free trial
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-white hover:bg-zinc-100 text-[#0F2A26] font-semibold h-12 px-6 text-sm shadow-sm"
                >
                  <a
                    href={whatsappUrl("Hi Hulm, I want to inquire about POS Software in Karachi.")}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_hero_whatsapp"
                  >
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              <ul className="mt-7 flex flex-wrap items-center gap-2.5 text-xs font-medium text-zinc-200">
                {heroTrustItems.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-white/15 bg-white/8 px-3 py-1.5"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div id="demo-form" className="lg:col-span-5 scroll-mt-24">
              <div className="rounded-2xl bg-white p-6 sm:p-7 text-[#0F2A26] shadow-xl">
                <KarachiDemoForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION 2: WHAT IS THE BEST POS SOFTWARE IN KARACHI? */}
      <Section className="py-12 sm:py-14 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <div className="rounded-2xl border border-[#CBE0D5] bg-[#EAF4EF] p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F2A26]">
              What is the best POS software in Karachi?
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-700">
              The best POS software in Karachi matches your trade. Shops and pharmacies need fast barcode billing, live stock, batch and expiry tracking and customer credit. Restaurants need kitchen tickets and SRB-ready invoices. Hulm POS covers all of these in one cloud system from PKR 2,500 a month, with Offline billing with auto cloud-sync and Urdu support from a Karachi team.
            </p>
            <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#0F2A26]">
              Choosing a POS in Karachi? Check price, FBR/SRB invoices, Udhaar Khata, branch control and local support.
            </p>
          </div>
        </Container>
      </Section>

      {/* SECTION 3: ALL-IN-ONE POS SYSTEM FOR KARACHI BUSINESSES */}
      <Section className="py-14 sm:py-18 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
              All-in-one POS system for Karachi businesses
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600">
              Everything a counter needs, in one cloud dashboard.
            </p>
          </div>

          <MobileCardCarousel
            itemCount={coreFeatures.length}
            itemLabel="features"
            gridClassName="gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3"
            className="mt-8"
          >
            {coreFeatures.map((feat) => (
              <div
                key={feat.title}
                className="w-[82vw] max-w-[320px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-6"
              >
                <h3 className="text-base font-bold text-[#0F2A26]">{feat.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{feat.desc}</p>
              </div>
            ))}
          </MobileCardCarousel>
        </Container>
      </Section>

      {/* PRESERVED SECTION 1: AN EASY-TO-USE CLOUD POS DASHBOARD */}
      <Section data-reveal className="py-14 sm:py-18 lg:py-20 bg-white border-b border-[#E4E2DA]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              data-eyebrow={homeContent.product.eyebrow}
              className="text-2xl font-bold tracking-tight text-[#0F2A26] text-balance sm:text-3xl lg:text-[34px] lg:leading-[1.22]"
            >
              {homeContent.product.heading}
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg">
              {homeContent.product.description}
            </p>
          </div>
          <div className="mt-8 sm:mt-10">
            <DashboardTabs />
          </div>
        </Container>
      </Section>

      {/* SECTION 4: POS FOR YOUR BUSINESS TYPE IN KARACHI */}
      <Section className="py-14 sm:py-18 bg-[#F7FAF8] border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            POS for your business type in Karachi
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {businessTypes.map((biz) => {
              const Icon = biz.icon;
              return (
                <Link
                  key={biz.title}
                  href={biz.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#E4E2DA] bg-white px-5 py-4 transition-colors hover:border-[#167c70]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#CBE0D5] bg-[#EAF4EF] text-[#167c70] transition-colors group-hover:bg-[#167c70] group-hover:border-[#167c70] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#0F2A26] group-hover:text-[#167c70] transition-colors">
                        {biz.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-zinc-600">{biz.desc}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs sm:text-sm font-bold text-[#0F2A26] group-hover:text-[#167c70] transition-colors">
                    Open
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* SECTION 5: CLOUD BASED POINT OF SALE SYSTEM IN KARACHI */}
      <Section className="py-14 sm:py-18 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            Cloud based point of sale system in Karachi
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-600">
            A cloud based point of sale in Karachi keeps your data online, not on one PC.
          </p>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#E4E2DA] bg-white p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                OLD PC OR NOTEBOOK
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-700">
                Data lost in a crash or power cut. Stock known only at the shop. Reports typed by hand each night.
              </p>
            </div>

            <div className="rounded-xl border border-[#167c70] bg-[#EAF4EF]/60 p-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#167c70]">
                HULM CLOUD POS
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#0F2A26]">
                Automatic backups. Sales and stock from any browser on Windows, Mac or tablet. Reports ready when you open them.
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-zinc-600">
            Hulm POS keeps billing when the internet drops. Sales sync to the cloud automatically once you reconnect. Most Karachi stores also keep a 4G hotspot and a UPS on the counter PC.
          </p>
        </Container>
      </Section>

      {/* SECTION 6: FBR AND SRB INVOICES IN KARACHI */}
      <Section className="py-14 sm:py-18 bg-[#F7FAF8] border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            FBR and SRB invoices in Karachi
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-[#E4E2DA] bg-white p-6">
              <h3 className="text-base font-bold text-[#0F2A26]">FBR (goods)</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Eligible Tier-1 retailers can print FBR invoice numbers and QR codes.
              </p>
            </div>

            <div className="rounded-xl border border-[#E4E2DA] bg-white p-6">
              <h3 className="text-base font-bold text-[#0F2A26]">SRB (services)</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Restaurants, cafes, caterers and salons: invoices with your SNTN and the Sindh service tax rate.
              </p>
            </div>
          </div>

          <h3 className="mt-8 text-lg sm:text-xl font-bold text-[#0F2A26]">
            FBR or SRB: which invoice do you need?
          </h3>

          <div className="mt-4 overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
            <div className="overflow-x-auto touch-pan-x">
              <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0F2A26] text-white text-[11px] sm:text-xs uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-bold">Business</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Usually</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">What Hulm prints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {taxComparisonRows.map((row, idx) => (
                    <tr key={row.business} className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF9F5]"}>
                      <td className="px-5 py-3.5 font-semibold text-[#0F2A26]">{row.business}</td>
                      <td className="px-5 py-3.5">{row.usually}</td>
                      <td className="px-5 py-3.5 font-medium text-[#167c70]">{row.prints}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-zinc-600">
            We check your tax category during onboarding. NTN, STRN and SNTN print with itemised tax on every receipt. Rules and rates change. Confirm your category with FBR/SRB or our team.
          </p>

          <div className="mt-6">
            <Button
              asChild
              variant="outline"
              className="rounded-lg border-[#167c70] text-[#0F2A26] hover:bg-[#EAF4EF] font-semibold text-sm h-11 px-5"
            >
              <Link href="/fbr-integrated-pos-pakistan/">
                FBR integrated POS details
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* PRESERVED SECTION 2: WATCH A DEMO */}
      <Section data-reveal id="demo" className="border-b border-[#E4E2DA] bg-[#FAF9F5] py-14 sm:py-18 lg:py-20">
        <Container>
          <div className="mx-auto mb-8 sm:mb-10 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/[0.06] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#167c70]">
              <Play className="h-3 w-3 fill-[#167c70]" />
              <span>Product Walkthrough</span>
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-[34px] lg:leading-[1.22] text-balance">
              Watch a demo
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-600 sm:text-lg max-w-2xl mx-auto">
              Explore HulmPOS in action with a complete walkthrough of daily billing, inventory tracking, and sales reports.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#E4E2DA] bg-black shadow-[0_20px_50px_-15px_rgba(15,42,38,0.2)]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/NNwtC-uayeY?rel=0"
                title="Watch a demo - HulmPOS"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full bg-[#0F2A26] hover:bg-[#167c70] text-white shadow-sm px-7 h-12 text-sm font-semibold">
              <Link href={contactInfo.signupUrl} target="_blank" rel="noreferrer" data-track-location="karachi_video_trial">
                Start Your 14-Day Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-[#E4E2DA] hover:bg-[#F7F6F2] h-12 px-6 text-sm font-semibold">
              <Link href="/contact/">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* SECTION 7: POS SYSTEM PRICE IN KARACHI */}
      <section id="pricing-section" className="py-14 sm:py-18 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            POS system price in Karachi
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* STARTER */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-2xs">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#167c70]">
                  STARTER
                </p>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-[#0F2A26]">
                    PKR 2,500
                  </span>
                  <span className="text-sm font-medium text-zinc-500">/ month</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-zinc-500">
                  1 user &middot; 1 branch
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  POS billing, Offline billing with auto cloud-sync, inventory, Udhaar Khata, daily reports, Excel import, and Urdu WhatsApp support.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full rounded-lg border-[#167c70] text-[#0F2A26] hover:bg-[#EAF4EF] font-semibold h-11 text-sm"
                >
                  <a
                    href={`${contactInfo.signupUrl}?plan=starter`}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_pricing_starter"
                  >
                    Start free trial
                  </a>
                </Button>
              </div>
            </div>

            {/* GROWTH */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#167c70] bg-[#FAF9F5]/60 p-6 sm:p-7 shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#167c70]">
                    GROWTH
                  </p>
                  <span className="rounded-full bg-[#167c70]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#167c70]">
                    Popular
                  </span>
                </div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-[#0F2A26]">
                    PKR 5,500
                  </span>
                  <span className="text-sm font-medium text-zinc-500">/ month</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-zinc-500">
                  5 users &middot; 2 branches
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  Everything in Starter plus customer CRM &amp; loyalty, vendor &amp; purchase orders, stock transfers, and advanced reports.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-lg bg-[#F2B544] hover:bg-[#e5a632] text-[#0F2A26] font-bold h-11 text-sm"
                >
                  <a
                    href={`${contactInfo.signupUrl}?plan=growth`}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_pricing_growth"
                  >
                    Start free trial
                  </a>
                </Button>
              </div>
            </div>

            {/* BUSINESS */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#E4E2DA] bg-white p-6 sm:p-7 shadow-2xs">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  BUSINESS
                </p>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-[#0F2A26]">
                    PKR 11,000
                  </span>
                  <span className="text-sm font-medium text-zinc-500">/ month</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-zinc-500">
                  10 users &middot; 5 branches
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  Everything in Growth plus multi-branch operational view, accounting dashboards, automation workflows, and API integrations.
                </p>
              </div>
              <div className="mt-6">
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full rounded-lg border-[#167c70] text-[#0F2A26] hover:bg-[#EAF4EF] font-semibold h-11 text-sm"
                >
                  <a
                    href={`${contactInfo.signupUrl}?plan=business`}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_pricing_business"
                  >
                    Start free trial
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-zinc-600">
            Prices exclude hardware and applicable sales tax. No contract. 14-day free trial, no card. Need 6+ branches or custom setup?{" "}
            <a
              href={whatsappUrl("Hi Hulm, I want to discuss POS pricing and multi-branch tiers for Karachi.")}
              target="_blank"
              rel="noreferrer"
              data-track-location="karachi_pricing_whatsapp"
              className="font-semibold text-[#167c70] underline underline-offset-2 hover:text-[#0F2A26]"
            >
              Get a quote on WhatsApp
            </a>
            .
          </p>
        </Container>
      </section>

      {/* NEW SECTION A: HULM POS VS OTHER OPTIONS IN KARACHI */}
      <Section className="py-14 sm:py-18 bg-[#FAF9F5] border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            Hulm POS vs other options in Karachi
          </h2>

          <div className="mt-7 overflow-hidden rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
            <div className="overflow-x-auto touch-pan-x">
              <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
                <thead className="bg-[#0F2A26] text-white text-[11px] sm:text-xs uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-bold">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Hulm POS</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Excel / old desktop POS</th>
                    <th scope="col" className="px-5 py-3.5 font-bold">Generic international POS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-zinc-700">
                  {comparisonRows.map((row, idx) => (
                    <tr key={row.label} className={idx % 2 === 0 ? "bg-white" : "bg-[#FAF9F5]"}>
                      <th scope="row" className="px-5 py-3.5 font-semibold text-[#0F2A26] whitespace-nowrap">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 font-semibold text-[#167c70]">{row.hulm}</td>
                      <td className="px-5 py-3.5">{row.excel}</td>
                      <td className="px-5 py-3.5">{row.generic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm leading-relaxed text-zinc-600">
            <strong className="text-[#0F2A26]">Best for:</strong> Karachi shops, pharmacies, restaurants and clothing stores that want local tax and Urdu support.{" "}
            <strong className="text-[#0F2A26]">Not for:</strong> businesses that need heavy manufacturing or ERP modules.
          </p>
        </Container>
      </Section>

      {/* NEW SECTION B: WHAT YOU NEED TO RUN HULM POS */}
      <Section className="py-14 sm:py-18 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            What you need to run Hulm POS
          </h2>

          <MobileCardCarousel
            itemCount={hardwareRequirements.length}
            itemLabel="items"
            gridClassName="gap-4 sm:grid-cols-2 lg:grid-cols-4"
            className="mt-7"
          >
            {hardwareRequirements.map((item) => (
              <div
                key={item.name}
                className="w-[80vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 sm:shrink snap-center overflow-hidden rounded-xl border border-[#E4E2DA] bg-[#FAF9F5] flex flex-col"
              >
                <div className="relative h-28 w-full overflow-hidden border-b border-[#E4E2DA] bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 80vw"
                  />
                </div>
                <div className="flex items-start gap-2.5 p-4">
                  <CheckCircle2 className="h-4 w-4 text-[#167c70] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-700">
                    <strong className="text-[#0F2A26]">{item.name}:</strong> {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </MobileCardCarousel>

          <p className="mt-5 text-xs sm:text-sm text-zinc-600">
            Hardware cost is separate from the software. Hulm POS works with standard USB thermal printers and barcode scanners.
          </p>
        </Container>
      </Section>

      {/* SECTION 8: SWITCH FROM EXCEL OR AN OLD POS IN 3 STEPS */}
      <Section className="py-14 sm:py-18 bg-[#F7FAF8] border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            Switch from Excel or an old POS in 3 steps
          </h2>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
            {migrationSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E4E2DA] bg-white p-6"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#167c70] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0F2A26]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* SECTION 9: MULTI-BRANCH POS FOR KARACHI */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF9F5] border-b border-[#E4E2DA]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#167c70]">
                Centralized Scaling
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#0F2A26] sm:text-4xl">
                Multi-branch POS for Karachi
              </h2>
              <p className="text-base leading-relaxed text-zinc-700">
                Running outlets across Saddar, Clifton, Gulshan-e-Iqbal, and Gulistan-e-Johar should not require calling cashiers or cross-referencing messy spreadsheets at midnight.
              </p>
              <p className="text-base leading-relaxed text-zinc-600">
                Hulm POS synchronizes transactions and stock levels across every branch in real time. Business owners can view consolidated sales reports or drill down into individual counter performance from any browser.
              </p>

              <ul className="space-y-3 pt-2 text-sm text-zinc-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#167c70] shrink-0" />
                  <span>Central product catalogue synced across all Karachi outlets</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#167c70] shrink-0" />
                  <span>Inter-branch stock transfers with warehouse dispatch verification</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#167c70] shrink-0" />
                  <span>Consolidated revenue reports and branch-by-branch margin comparisons</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 text-[#167c70] shrink-0" />
                  <span>Branch-specific staff logins and localized cashier drawer audits</span>
                </li>
              </ul>

              <div className="pt-2">
                <Button
                  asChild
                  className="rounded-xl bg-[#0F2A26] hover:bg-[#167c70] text-white font-semibold h-11 px-6 text-sm"
                >
                  <a href="#demo-form">Discuss Multi-Branch Architecture</a>
                </Button>
              </div>

              <p className="text-xs text-zinc-500 border-l-2 border-zinc-300 pl-3">
                * Note: Multi-branch capacity, branch transfer workflows and user permissions vary by subscription plan. Confirm your specific branch requirements with our product team.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f5f8f6]">
                  <Image
                    src="/images/local/karachi-multi-branch-hub.png"
                    alt="Central Hulm POS Admin Panel managing 3 connected Karachi branches: Saddar, Clifton, and Gulshan-e-Iqbal"
                    width={2280}
                    height={1425}
                    quality={95}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    sizes="(min-width: 1024px) 560px, calc(100vw - 32px)"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-bold text-[#0F2A26]">
                    Central Cloud Account &rarr; Branch 1 (Saddar) &bull; Branch 2 (Clifton) &bull; Branch 3 (Gulshan)
                  </span>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Live inter-branch inventory transfers, shared customer credit ledgers, and consolidated daily analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* PRESERVED SECTION 3: LOCAL SETUP AND SUPPORT IN KARACHI */}
      <Section data-reveal className="py-16 sm:py-20 lg:py-24 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-[#167c70]/6 px-3.5 py-1 text-xs font-semibold text-[#167c70]">
                <MapPin className="h-3.5 w-3.5 text-[#167c70]" />
                <span>Karachi Office &amp; Local Team</span>
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#0F2A26] sm:text-4xl leading-[1.2]">
                Local setup and support in Karachi
              </h2>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-600">
                Choosing a dependable <strong>POS in Karachi</strong> ensures your counter operations receive responsive onboarding and prompt WhatsApp troubleshooting when questions arise. Our team is located right here in Karachi, providing dedicated setup assistance and cashier training.
              </p>

              {/* Supported Commercial Hubs Box */}
              <div className="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2A26]">
                    Commercial &amp; Retail Hubs Served Across Karachi
                  </h3>
                  <span className="text-[11px] font-semibold text-[#167c70]">All Commercial Zones</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                  {karachiLocalities.map((loc) => (
                    <div
                      key={loc}
                      className="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-2xs hover:border-[#167c70]/40 transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#167c70] shrink-0" />
                      <span className="truncate">{loc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Official Office Card with Google Maps Embed */}
            <div className="lg:col-span-5 space-y-4">
              <div className="overflow-hidden rounded-3xl border border-[#E4E2DA] bg-[#FAF9F5] shadow-md ring-1 ring-zinc-900/5">
                <div className="bg-[#0F2A26] p-6 sm:p-7 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#7ae582]">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Hulm Solutions</h3>
                      <p className="text-xs text-zinc-300">C-27, Block 14, Gulistan-e-Johar, Karachi</p>
                    </div>
                  </div>
                </div>

                {/* Lazy-Loaded Google Map Embed */}
                <div className="relative h-[250px] sm:h-[270px] w-full bg-zinc-200 border-b border-[#E4E2DA]">
                  <iframe
                    title="Hulm Solutions Karachi Office Map"
                    src="https://maps.google.com/maps?q=C-27%2C%20Block%2014%2C%20Gulistan-e-Johar%2C%20Karachi%2C%2075290%2C%20Pakistan&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    className="border-0 w-full h-full"
                    allowFullScreen={false}
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="p-6 space-y-3.5 text-xs sm:text-sm text-zinc-700">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-[#167c70] shrink-0 mt-0.5" />
                    <div>
                      <strong>Address:</strong> C-27, Block 14, Gulistan-e-Johar, Karachi, 75290, Pakistan
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-[#167c70] shrink-0 mt-0.5" />
                    <div>
                      <strong>Support Hours:</strong> Monday – Saturday
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Phone className="h-4 w-4 text-[#167c70] shrink-0 mt-0.5" />
                    <div>
                      <strong>Phone / WhatsApp:</strong>{" "}
                      <a
                        href="tel:+923391119259"
                        className="hover:text-[#167c70] underline-offset-2 hover:underline"
                      >
                        +92 339 111 9259
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 text-[#167c70] shrink-0 mt-0.5" />
                    <div>
                      <strong>Email:</strong> info@hulmsolutions.com
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button
                      asChild
                      className="w-full rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-zinc-950 font-bold h-12 shadow-sm text-sm"
                    >
                      <a
                        href={whatsappUrl("Hi Hulm, I want to connect with your Karachi POS team.")}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <WhatsAppIcon size={18} className="mr-2" /> Connect on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Case Studies Carousel (3 cards visible on desktop) */}
          <div id="karachi-case-studies" className="mt-14 pt-10 border-t border-[#E4E2DA]">
            <KarachiCaseStudiesCarousel items={karachiCaseStudies} />
            <p className="mt-5 text-xs text-zinc-500">
              Reviewed by{" "}
              <Link
                href="/author/hulm-solutions-editorial-team/"
                className="underline hover:text-[#0F2A26]"
              >
                Hulm Solutions Editorial Team
              </Link>
              . Updated {LAST_UPDATED_DATE}.{" "}
              <Link href="/editorial-policy/" className="underline hover:text-[#0F2A26]">
                Editorial Policy
              </Link>
            </p>
          </div>
        </Container>
      </Section>

      {/* SECTION 9: POS SOFTWARE IN KARACHI: FAQ */}
      <Section className="py-14 sm:py-18 bg-[#F7FAF8] border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F2A26]">
            POS software in Karachi: FAQ
          </h2>

          <div className="mt-7">
            <FaqDetails items={karachiFaqs} openFirst={true} />
          </div>
        </Container>
      </Section>

      {/* SECTION 10: FINAL CTA */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E4E2DA]">
        <Container className="max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-[#0F2A26] px-6 py-10 sm:px-12 sm:py-14 text-center text-white shadow-xl border border-[#167c70]/30">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07] bg-repeat bg-center bg-[url('/images/home/cta-bg-pattern.webp')] bg-[length:560px]"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#F2B544]">
                START YOUR 14-DAY FREE TRIAL
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                Ready to run your Karachi business from one cloud POS?
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-200">
                Get fast barcode billing that works offline with auto-sync, live stock alerts, Udhaar Khata, and multi-branch reporting from PKR 2,500/month. No credit card required, cancel anytime.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-[#F2B544] hover:bg-[#e5a632] text-[#0F2A26] font-bold h-12 px-7 text-sm shadow-sm"
                >
                  <a
                    href={contactInfo.signupUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_final_cta_trial"
                  >
                    Start 14-day free trial <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="rounded-lg bg-white hover:bg-zinc-100 text-[#0F2A26] font-semibold h-12 px-7 text-sm shadow-sm"
                >
                  <a
                    href={whatsappUrl("Hi Hulm, I want to start a 14-day free trial or book a demo for my Karachi business.")}
                    target="_blank"
                    rel="noreferrer"
                    data-track-location="karachi_final_cta_whatsapp"
                  >
                    <WhatsAppIcon size={18} className="mr-2" /> Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
