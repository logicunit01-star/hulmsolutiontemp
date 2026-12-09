import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ChevronRight,
  Globe,
  MapPin,
  Pill,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  WalletCards,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { faqPageSchema, type FaqDetailsItem } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { QatarForm } from "@/components/country/qatar-form";
import { QatarPosPicker } from "@/components/country/qatar-pos-picker";
import { contactInfo, CORRECT_ADDRESS, whatsappUrl } from "@/lib/contact-info";
import { SITE_URL } from "@/lib/seo/page-seo";

const PAGE_URL = `${SITE_URL}/pos-software-qatar/`;
const REGISTER_URL = contactInfo.signupUrl;
const WHATSAPP_DEMO_URL = whatsappUrl(
  "Hi Hulm, I want a POS demo in Qatar"
);
const WHATSAPP_INTEREST_URL = whatsappUrl(
  "Hi Hulm, I'm interested in POS software in Qatar"
);

export const QATAR_META_TITLE =
  "POS Software in Qatar: Best POS System for Doha Businesses | Hulm";
export const QATAR_META_DESCRIPTION =
  "Choose the right POS software in Qatar. Compare cloud POS for restaurants, QSR and retail in Doha, see what a POS system costs and start a 1-month free trial.";

const qatarCities = [
  "Doha",
  "Lusail",
  "Al Wakrah",
  "Al Khor",
  "Education City",
] as const;

const quickStats = [
  { value: "4.9/5", label: "customer rating" },
  { value: "100+", label: "verified businesses" },
  { value: "99.9%", label: "cloud uptime" },
  { value: "QAR", label: "native billing" },
  { value: "1 month", label: "free trial" },
] as const;

const posShowcaseImages = [
  {
    src: "/images/home/hero-pos-terminal.webp",
    alt: "Hulm POS checkout terminal showing product catalog, cart, and billing totals",
    width: 1024,
    height: 498,
    caption: "Scan, pay, and print receipts in seconds",
    featured: true,
  },
  {
    src: "/images/product/pos-inventory-screen.webp",
    alt: "Hulm POS live inventory screen tracking product stock levels",
    width: 800,
    height: 462,
    caption: "Live stock & reorder tracking",
    featured: false,
  },
  {
    src: "/images/home/dashboard/hulm-pos-sales-history.webp",
    alt: "Hulm POS daily sales history and transaction records",
    width: 2048,
    height: 994,
    caption: "Daily sales & ticket history",
    featured: false,
  },
] as const;

const qatarFeatures = [
  {
    title: "Sell",
    description:
      "Fast QAR barcode checkout, held bills, returns, and shift cash control—even offline.",
    icon: Receipt,
  },
  {
    title: "Restaurant operations",
    description:
      "Dine-in floor plans, live kitchen display board, modifiers, and recipe costing.",
    icon: UtensilsCrossed,
  },
  {
    title: "Stock control",
    description:
      "Live inventory, multi-pack units, reorder alerts, stock counts, and wastage logs.",
    icon: Boxes,
  },
  {
    title: "Buy & procurement",
    description:
      "Supplier purchase orders, goods received notes (GRN), returns, and vendor payments.",
    icon: ShoppingBag,
  },
  {
    title: "Credit & ledgers",
    description:
      "Customer and vendor balances, partial payment recovery, and custom price lists.",
    icon: WalletCards,
  },
  {
    title: "Team & permissions",
    description:
      "Role-based access levels, secure cashier PINs, and staff sales tracking.",
    icon: Users,
  },
  {
    title: "Reports & analytics",
    description:
      "Daily sales summaries, product profit, cash flow audits, and branch performance.",
    icon: BarChart3,
  },
  {
    title: "Invoicing & setup",
    description:
      "Arabic & English receipts, GTA-ready tax fields, thermal printers, and Excel import.",
    icon: ShieldCheck,
  },
  {
    title: "Pharmacy",
    description:
      "Counter dispensing, pack-to-unit conversions, batch tracking, and distributor ledgers.",
    icon: Pill,
  },
] as const;

const costBars = [
  { label: "Traditional licence + server", width: "90%" },
  { label: "Hardware-only bundle", width: "60%" },
  { label: "Cloud POS (Hulm) + your own device", width: "15%" },
] as const;

const qatarPlans = [
  {
    name: "Starter",
    badge: null,
    audience: "For a small shop or new business",
    summary: "Start selling with the core POS, stock and customer workflows in one place.",
    price: "QAR 99",
    cadence: "/ month",
    capacity: "1 user · 1 branch",
    features: [
      "POS billing and cash management",
      "Basic inventory management",
      "Customer records and sales reports",
      "Arabic/English receipts & GTA e-invoice ready",
      "24/7 WhatsApp support",
    ],
    highlighted: false,
    ctaLabel: "Start Free Trial",
    ctaHref: `${REGISTER_URL}?plan=starter`,
    external: true,
  },
  {
    name: "Growth",
    badge: "Most Popular",
    audience: "For a growing team with purchasing needs",
    summary: "Add supplier, purchase and order workflows as more people join the operation.",
    price: "QAR 199",
    cadence: "/ month",
    capacity: "5 users · 2 branches",
    features: [
      "Everything in Starter",
      "Customer CRM and loyalty",
      "Vendor and purchase management",
      "Order management",
      "Advanced reporting",
      "Priority 24/7 WhatsApp support",
    ],
    highlighted: true,
    ctaLabel: "Start Free Trial",
    ctaHref: `${REGISTER_URL}?plan=growth`,
    external: true,
  },
  {
    name: "Business",
    badge: null,
    audience: "For established multi-branch operations",
    summary: "Give a larger operation more automation, integration and management visibility.",
    price: "QAR 349",
    cadence: "/ month",
    capacity: "10 users · 5 branches",
    features: [
      "Everything in Growth",
      "Accounting dashboards",
      "Automation workflows",
      "API integrations",
      "Multi-branch operational view",
    ],
    highlighted: false,
    ctaLabel: "Start Free Trial",
    ctaHref: `${REGISTER_URL}?plan=business`,
    external: true,
  },
  {
    name: "Enterprise",
    badge: null,
    audience: "For larger or specialised deployments",
    summary: "Plan a rollout around complex locations, support requirements and custom workflows.",
    price: "Custom",
    cadence: "pricing",
    capacity: "Tailored users and branches",
    features: [
      "Custom deployment scope",
      "Custom module development",
      "Dedicated account manager",
      "Service-level agreement options",
      "Rollout planning with the Hulm team",
    ],
    highlighted: false,
    ctaLabel: "Book a Demo",
    ctaHref: "/contact/?plan=enterprise",
    external: false,
  },
] as const;

const providerComparisonRows = [
  {
    criterion: "Starting price",
    hulm: "From QAR 99/mo (free trial)",
    foodics: "~QAR 208/mo (billed yearly)",
    ordable: "QAR 215–375/mo",
    odoo: "Free base / paid add-ons",
  },
  {
    criterion: "Online & offline mode",
    hulm: "Full offline + auto cloud sync",
    foodics: "Offline mode supported",
    ordable: "Cloud-first (limited offline)",
    odoo: "Offline supported (app-dependent)",
  },
  {
    criterion: "Extra branches",
    hulm: "2–5 included; QAR 59/mo extra",
    foodics: "Paid per extra branch (~QAR 150+)",
    ordable: "Paid per extra branch",
    odoo: "Paid per extra store/user",
  },
  {
    criterion: "Hardware flexibility",
    hulm: "Works on any PC, tablet, or POS",
    foodics: "Certified hardware required",
    ordable: "Standard or bundled hardware",
    odoo: "Works on standard tablets/PCs",
  },
  {
    criterion: "Included features",
    hulm: "POS, stock, CRM & accounting",
    foodics: "Restaurant-focused (add-ons extra)",
    ordable: "Retail & basic accounting",
    odoo: "Modular (paid add-ons/setup)",
  },
  {
    criterion: "Support & onboarding",
    hulm: "WhatsApp support",
    foodics: "Regional GCC support",
    ordable: "Local Doha support",
    odoo: "Ticket/community support only",
  },
] as const;

const testimonials = [
  {
    quote: "“I can see all three branches from one screen.”",
    author: "Aisha Al-Sayed",
    meta: "Owner, Cupcake Queen, Doha",
  },
  {
    quote:
      "“Setting up was a breeze, and managing my small business has never been simpler.”",
    author: "Verified Google review",
    meta: null,
  },
  {
    quote:
      "“After a successful free trial, I run my entire business on it.”",
    author: "Verified Google review",
    meta: null,
  },
] as const;

export const qatarFaqs: FaqDetailsItem[] = [
  {
    q: "What is POS software?",
    a: "It is the system that takes sales, prints receipts, tracks stock and reports on performance. Cloud POS runs in a browser on any device.",
  },
  {
    q: "What is the best POS system in Qatar?",
    a: "The one that fits your business type, bills in QAR, prints Arabic and English receipts, tracks stock live and offers local support at a clear monthly price.",
  },
  {
    q: "How much does a POS system cost in Qatar?",
    a: "Expect a software subscription plus optional hardware. Hulm is a monthly QAR plan with a 1-month free trial.",
    link: { label: "See pricing plans", href: "/pricing/" },
  },
  {
    q: "What is QSR POS software?",
    a: "Billing software for quick service restaurants, built for fast counter orders, combos and kitchen tickets.",
  },
  {
    q: "Does it support Arabic and English receipts?",
    a: "Yes. Sales stay in Qatari riyals and receipts can be bilingual.",
  },
  {
    q: "Can I manage several branches in Qatar?",
    a: "Yes. One dashboard shows every branch, with role-based access for staff.",
  },
  {
    q: "What hardware do I need?",
    a: "A PC, laptop or tablet with a browser. Add a receipt printer, scanner or cash drawer if needed. Cards run on your bank or provider terminal.",
    link: { label: "POS hardware compatibility", href: "/pos-hardware/" },
  },
  {
    q: "Does it need the internet?",
    a: "Yes. It is a cloud POS, so keep a backup connection such as a mobile hotspot.",
  },
  {
    q: "Are tax settings available for Qatar?",
    a: "Tax fields can be configured to GTA requirements during setup. Confirm what applies to you with a qualified adviser.",
  },
];

const exploreLinks = [
  { label: "Features", href: "/features/" },
  { label: "Inventory", href: "/inventory-management/" },
  { label: "Mobile POS", href: "/mobile-pos/" },
  { label: "Hardware", href: "/pos-hardware/" },
  { label: "UAE", href: "/pos-software-uae/" },
  { label: "Saudi Arabia", href: "/pos-software-ksa/" },
] as const;

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a1538] bg-[#faf3f5] border border-[#eadde2] px-3 py-1 rounded-full mb-3">
      {children}
    </span>
  );
}

function DohaSkylineSvg() {
  return (
    <svg
      className="block w-full h-auto mt-6 sm:mt-8 -mb-px"
      viewBox="0 0 800 130"
      role="img"
      aria-label="Doha skyline illustration"
      preserveAspectRatio="xMidYMax slice"
    >
      <g fill="#ffffff">
        <rect x="0" y="108" width="800" height="22" />
        <rect x="40" y="72" width="26" height="40" />
        <rect x="80" y="56" width="22" height="55" />
        <rect x="130" y="42" width="34" height="70" />
        <polygon points="130,42 147,12 164,42" />
        <rect x="200" y="64" width="30" height="48" />
        <rect x="250" y="32" width="26" height="80" />
        <polygon points="250,32 263,8 276,32" />
        <rect x="300" y="77" width="40" height="35" />
        <path d="M370 112v-45a35 35 0 0 1 70 0v45z" />
        <rect x="460" y="47" width="24" height="65" />
        <rect x="500" y="60" width="30" height="52" />
        <rect x="550" y="27" width="28" height="85" />
        <polygon points="550,27 564,4 578,27" />
        <rect x="600" y="70" width="34" height="42" />
        <rect x="650" y="52" width="26" height="60" />
        <rect x="700" y="74" width="40" height="38" />
        <rect x="755" y="62" width="24" height="50" />
      </g>
    </svg>
  );
}

export function QatarLandingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: QATAR_META_TITLE,
        description: QATAR_META_DESCRIPTION,
        inLanguage: "en-QA",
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
          {
            "@type": "ListItem",
            position: 2,
            name: "POS Software Qatar",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${PAGE_URL}#softwareapplication`,
        name: "Hulm POS",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Point of sale software",
        operatingSystem: "Web, Android, iOS",
        description:
          "Cloud POS software for restaurants, QSR, cafes and retail stores in Qatar with QAR billing, Arabic/English receipts, inventory and multi-branch reports.",
        url: PAGE_URL,
        areaServed: {
          "@type": "Country",
          name: "Qatar",
        },
        availableLanguage: ["English", "Arabic"],
        offers: [
          {
            "@type": "Offer",
            name: "Starter plan",
            price: "99",
            priceCurrency: "QAR",
            url: `${PAGE_URL}#pricing`,
            description: "1 user · 1 branch monthly subscription with a 1-month free trial",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Growth plan",
            price: "199",
            priceCurrency: "QAR",
            url: `${PAGE_URL}#pricing`,
            description: "5 users · 2 branches monthly subscription with a 1-month free trial",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Business plan",
            price: "349",
            priceCurrency: "QAR",
            url: `${PAGE_URL}#pricing`,
            description: "10 users · 5 branches monthly subscription with a 1-month free trial",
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
      faqPageSchema(qatarFaqs, `${PAGE_URL}#faq`),
    ],
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-x-clip bg-white text-[#1d1519] pb-16 md:pb-0">
      <JsonLd data={schema} />

      {/* 2. QATAR MAROON HERO + DOHA SKYLINE */}
      <section
        aria-label="POS Software in Qatar"
        className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_10%,#b53a63,transparent_45%),linear-gradient(160deg,#4a0a1f,#8a1538)] text-white pt-8 sm:pt-12"
      >
        <Container className="relative z-10 max-w-6xl">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-white/80 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors py-1">
              Home
            </Link>
            <ChevronRight
              className="w-3.5 h-3.5 text-white/45 shrink-0"
              aria-hidden="true"
            />
            <span className="text-white/80">Locations</span>
            <ChevronRight
              className="w-3.5 h-3.5 text-white/45 shrink-0"
              aria-hidden="true"
            />
            <span className="text-white font-semibold inline-flex items-center gap-1.5">
              <span aria-hidden="true">🇶🇦</span>
              <span>Qatar</span>
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Core SXO Copy & Primary CTAs */}
            <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
              <span className="inline-flex items-center gap-1.5 w-fit text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] bg-white/15 text-white px-3.5 py-1.5 rounded-full">
                <span aria-hidden="true">🇶🇦</span>
                <span>Made for businesses in Qatar</span>
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.14] tracking-tight text-white mb-0">
                POS Software in Qatar: The Cloud POS System Doha Businesses Run On
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#f6e3ea] max-w-xl font-normal mb-0">
                Bill in QAR, print Arabic and English receipts, track stock and see every branch from one screen.{" "}
                <strong className="font-bold text-white">Hulm</strong> is a point of sale system for Qatar with a simple monthly plan and a 1-month free trial.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="min-h-[48px] bg-white hover:bg-[#faf3f5] text-[#5f0e27] font-extrabold rounded-xl px-6 text-sm shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <a
                    href={REGISTER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Start Free Trial
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="min-h-[48px] bg-transparent hover:bg-white/10 text-white border-2 border-white/85 font-bold rounded-xl px-6 text-sm transition-colors"
                >
                  <a
                    href={WHATSAPP_DEMO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#7ae582]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </Button>
              </div>

              <div
                aria-label="Cities served in Qatar"
                className="flex flex-wrap gap-2 pt-1"
              >
                {qatarCities.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/14 px-3 py-1 text-xs sm:text-[13px] font-medium text-white"
                  >
                    <MapPin
                      className="w-3.5 h-3.5 text-[#f2d08a] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{city}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Instant Trial Form */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                id="trial-form"
                className="scroll-mt-32 lg:scroll-mt-36 w-full max-w-md rounded-2xl bg-white text-[#1d1519] p-5 sm:p-7 shadow-2xl border border-[#c8a15a]/50"
              >
                <QatarForm />
              </div>
            </div>
          </div>
        </Container>

        <DohaSkylineSvg />
      </section>

      {/* 3. 5-METRIC TRUST & PROOF BAR */}
      <div className="relative z-10 -mt-4 sm:-mt-6 mb-4">
        <Container className="max-w-6xl">
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {quickStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white border border-[#eadde2] rounded-2xl p-4 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
              >
                <dt className="order-2 mt-1 text-xs font-medium text-[#5d5058]">
                  {stat.label}
                </dt>
                <dd className="text-xl sm:text-2xl font-extrabold text-[#8a1538] tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* 4. QUICK ANSWER (SXO) + STEP 1 UNDERSTAND */}
      <Section id="learn" className="scroll-mt-32 lg:scroll-mt-36 py-10 sm:py-14 bg-white">
        <Container className="max-w-6xl">
          <div className="rounded-r-2xl rounded-l-sm border border-[#eadde2] border-l-[5px] border-l-[#8a1538] bg-white p-5 sm:p-7 shadow-2xs">
            <SectionEyebrow>Quick answer</SectionEyebrow>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1d1519] mb-2.5">
              What is the best POS system in Qatar?
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-0">
              The best POS system in Qatar fits your business type, bills in Qatari riyals, prints Arabic and English receipts, tracks stock live and comes with local support on a clear monthly price.{" "}
              <strong className="text-[#1d1519]">Hulm POS</strong> is cloud POS software that runs in any browser, so a café in Doha or a shop in Al Wakrah can sell, count stock and read reports in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mt-10 sm:mt-12">
            <div className="lg:col-span-6">
              <SectionEyebrow>Step 1 &middot; Understand</SectionEyebrow>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-3">
                What POS software does, and why Qatar businesses need it
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-3">
                A POS (point of sale) system is more than a till. It records each sale, updates stock, prints the receipt and builds the reports you use to decide what to buy, price and promote. In Qatar, where counters get busy during mall rushes, Ramadan evenings and weekend peaks, slow billing quickly turns into lost customers.
              </p>
              <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-0">
                Cloud POS software keeps everything online, so you check today&rsquo;s sales from your phone and updates arrive automatically.
              </p>
            </div>

            <div
              className="lg:col-span-6 space-y-3"
              aria-label="Hulm POS software screenshots"
            >
              {posShowcaseImages
                .filter((img) => img.featured)
                .map((img) => (
                  <figure
                    key={img.src}
                    className="overflow-hidden rounded-2xl border border-[#eadde2] bg-[#faf3f5] p-2 shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 1024px) 540px, calc(100vw - 32px)"
                      className="h-auto w-full rounded-xl border border-[#eadde2]/70 bg-white object-cover"
                    />
                    <figcaption className="px-2 pt-2 pb-1 text-xs font-semibold text-[#5d5058]">
                      {img.caption}
                    </figcaption>
                  </figure>
                ))}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {posShowcaseImages
                  .filter((img) => !img.featured)
                  .map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-2xl border border-[#eadde2] bg-[#faf3f5] p-2 shadow-sm"
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 1024px) 260px, (min-width: 640px) 46vw, calc(100vw - 32px)"
                        className="h-auto w-full rounded-xl border border-[#eadde2]/70 bg-white object-cover"
                      />
                      <figcaption className="px-1.5 pt-2 pb-0.5 text-xs font-semibold text-[#5d5058]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. STEP 2: GUIDED POS PICKER (RESTAURANT / PHARMACY / RETAIL) */}
      <Section
        id="pick"
        className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-[#faf3f5] border-y border-[#eadde2]"
      >
        <Container className="max-w-6xl">
          <div className="max-w-3xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a1538] bg-white border border-[#eadde2] px-3 py-1 rounded-full mb-3">
              Step 2 &middot; Find your fit
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-2">
              Which POS setup do you need? Pick your business
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-0">
              A restaurant, a pharmacy and a retail shop need different things. Tap yours.
            </p>
          </div>

          <QatarPosPicker />
        </Container>
      </Section>

      {/* 6. STEP 3: CORE FEATURES */}
      <Section id="features" className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8">
            <SectionEyebrow>Step 3 &middot; See what you get</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-0">
              One POS system for sales, stock and reports
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {qatarFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="rounded-2xl border border-[#eadde2] bg-white p-5 sm:p-6 shadow-2xs hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(138,21,56,0.1)] transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8a1538] to-[#5f0e27] text-white flex items-center justify-center mb-3.5 shadow-xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#1d1519] mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#5d5058] leading-relaxed mb-0">
                    {feat.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 7. STEP 4: COST BREAKDOWN IN QAR */}
      <Section
        id="cost"
        className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-[#faf3f5] border-y border-[#eadde2]"
      >
        <Container className="max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a1538] bg-white border border-[#eadde2] px-3 py-1 rounded-full mb-3">
                Step 4 &middot; Know the cost
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-3">
                How much does a POS system cost in Qatar?
              </h2>
              <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-3">
                POS pricing has two parts, and comparing only one of them is the most common mistake.
              </p>
              <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-3">
                <strong className="text-[#1d1519]">Software:</strong> a monthly subscription (cloud) or a large upfront licence (traditional).
                <br />
                <strong className="text-[#1d1519]">Hardware:</strong> a printer, scanner and cash drawer. Hulm runs on a PC, laptop or tablet you may already own.
              </p>
              <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-0">
                Because Hulm is a monthly plan with a 1-month free trial, you can test it with real sales before you commit.
              </p>
            </div>

            <div
              className="lg:col-span-6 rounded-2xl border border-[#eadde2] bg-white p-5 sm:p-7 shadow-xs"
              aria-label="Cost comparison chart"
            >
              <h3 className="text-base sm:text-lg font-bold text-[#1d1519] mb-4">
                Typical upfront spend
              </h3>
              <div className="space-y-4">
                {costBars.map((bar) => (
                  <div key={bar.label}>
                    <p className="text-sm font-medium text-[#1d1519] mb-1.5">
                      {bar.label}
                    </p>
                    <div
                      className="h-3.5 rounded-full bg-[#eadde2] overflow-hidden"
                      role="progressbar"
                      aria-label={bar.label}
                      aria-valuenow={parseInt(bar.width, 10)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-[#c8a15a] to-[#8a1538]"
                        style={{ width: bar.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[#5d5058] mb-0">
                Illustrative comparison of upfront spend, not a quote.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 8. MONTHLY PLANS IN QAR */}
      <Section id="pricing" className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="max-w-2xl mb-8">
            <SectionEyebrow>Monthly plans</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-0">
              Simple POS pricing in QAR
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {qatarPlans.map((plan) => (
              <article
                key={plan.name}
                className={`relative rounded-2xl p-6 flex flex-col justify-between bg-white ${
                  plan.highlighted
                    ? "border-2 border-[#8a1538] shadow-[0_12px_30px_rgba(138,21,56,0.16)]"
                    : "border-2 border-[#eadde2]"
                }`}
              >
                {plan.badge ? (
                  <span className="absolute -top-3 left-5 rounded-full bg-[#8a1538] px-3 py-0.5 text-xs font-extrabold text-white">
                    {plan.badge}
                  </span>
                ) : null}

                <div>
                  <h3 className="text-lg font-bold text-[#1d1519] mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1d1519] mb-2">
                    {plan.audience}
                  </p>
                  <p className="text-xs text-[#5d5058] leading-relaxed mb-4">
                    {plan.summary}
                  </p>

                  <div className="flex items-baseline gap-1.5 pt-3 border-t border-[#eadde2]">
                    <span className="text-2xl font-extrabold text-[#8a1538] tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-[#5d5058]">
                      {plan.cadence}
                    </span>
                  </div>

                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d1519] mt-2 mb-4">
                    <Users className="w-3.5 h-3.5 text-[#8a1538] shrink-0" aria-hidden="true" />
                    <span>{plan.capacity}</span>
                  </p>

                  <ul className="space-y-2.5 pt-4 border-t border-[#eadde2]">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#4a3e45]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1f9d55] text-white"
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  {plan.external ? (
                    <a
                      href={plan.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-1.5 min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
                        plan.highlighted
                          ? "bg-[#8a1538] hover:bg-[#5f0e27] text-white"
                          : "border-2 border-[#8a1538] text-[#8a1538] hover:bg-[#faf3f5]"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={plan.ctaHref}
                      className="inline-flex w-full items-center justify-center gap-1.5 min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-bold border-2 border-[#8a1538] text-[#8a1538] hover:bg-[#faf3f5] transition-colors"
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="mt-5 text-sm text-[#5d5058] mb-0">
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#8a1538] underline underline-offset-4 hover:text-[#5f0e27]"
            >
              <span>See full pricing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </Section>

      {/* 9. COMPARE QATAR POS PROVIDERS */}
      <Section
        id="compare"
        className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-[#faf3f5] border-y border-[#eadde2]"
      >
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-7">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a1538] bg-white border border-[#eadde2] px-3 py-1 rounded-full mb-3">
              Compare Qatar POS Providers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-2">
              Top cloud-based POS software in Qatar: How HulmPOS compares
            </h2>
            <p className="text-sm sm:text-[15px] text-[#5d5058] leading-relaxed mb-0">
              Comparing cloud POS platforms in Qatar comes down to monthly cost, offline reliability, hardware flexibility, and how much you pay as you expand. Here is how HulmPOS stacks up honestly against leading providers.
            </p>
          </div>

          {/* Mobile Stacked Cards (< md) — eliminates horizontal scroll on phones */}
          <div className="md:hidden space-y-3">
            {providerComparisonRows.map((row) => (
              <article
                key={row.criterion}
                className="rounded-xl border border-[#eadde2] bg-white p-4 shadow-2xs space-y-2"
              >
                <h3 className="text-sm font-bold text-[#1d1519]">
                  {row.criterion}
                </h3>
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="rounded-lg bg-[#f9eef2] border border-[#8a1538]/25 px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8a1538]">
                      HulmPOS (Best Value)
                    </span>
                    <span className="font-bold text-[#1d1519]">{row.hulm}</span>
                  </div>
                  <div className="rounded-lg bg-[#faf3f5] border border-[#eadde2] px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5d5058]">
                      Foodics
                    </span>
                    <span className="text-[#4a3e45]">{row.foodics}</span>
                  </div>
                  <div className="rounded-lg bg-[#faf3f5] border border-[#eadde2] px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5d5058]">
                      Ordable / Numbris
                    </span>
                    <span className="text-[#4a3e45]">{row.ordable}</span>
                  </div>
                  <div className="rounded-lg bg-[#faf3f5] border border-[#eadde2] px-3 py-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#5d5058]">
                      Odoo / Loyverse
                    </span>
                    <span className="text-[#4a3e45]">{row.odoo}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop / Tablet Semantic Table (md+) */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-[#eadde2] bg-white shadow-xs">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Comparison of cloud-based POS software providers in Qatar
              </caption>
              <thead>
                <tr className="bg-[#8a1538] text-white">
                  <th scope="col" className="px-4 py-3.5 text-sm font-bold">
                    Compare
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-sm font-bold bg-[#6e102c]">
                    HulmPOS (Best Value)
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-sm font-bold">
                    Foodics
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-sm font-bold">
                    Ordable / Numbris
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-sm font-bold">
                    Odoo / Loyverse
                  </th>
                </tr>
              </thead>
              <tbody>
                {providerComparisonRows.map((row) => (
                  <tr
                    key={row.criterion}
                    className="border-t border-[#eadde2]"
                  >
                    <th
                      scope="row"
                      className="px-4 py-3.5 text-sm font-semibold text-[#1d1519]"
                    >
                      {row.criterion}
                    </th>
                    <td className="px-4 py-3.5 text-sm font-bold text-[#1d1519] bg-[#faf3f5]/80">
                      {row.hulm}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#5d5058]">
                      {row.foodics}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#5d5058]">
                      {row.ordable}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#5d5058]">
                      {row.odoo}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 10. PROOF / TESTIMONIALS */}
      <Section className="py-12 sm:py-16 bg-white">
        <Container className="max-w-6xl">
          <div className="mb-8">
            <SectionEyebrow>Proof</SectionEyebrow>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-0">
              What business owners say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {testimonials.map((item) => (
              <blockquote
                key={item.quote}
                className="rounded-2xl border border-[#eadde2] bg-white p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
              >
                <p className="text-sm sm:text-[15px] italic text-[#1d1519] leading-relaxed mb-4">
                  {item.quote}
                </p>
                <footer>
                  <cite className="not-italic font-bold text-sm text-[#1d1519] block">
                    {item.author}
                  </cite>
                  {item.meta ? (
                    <span className="text-xs text-[#5d5058]">{item.meta}</span>
                  ) : null}
                </footer>
              </blockquote>
            ))}
          </div>

          <p className="mt-5 text-sm mb-0">
            <Link
              href="/pos-case-studies/cupcake-queen-bakery-pos-qatar/"
              className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#8a1538] underline underline-offset-4 hover:text-[#5f0e27]"
            >
              <span>Read the Qatar case study</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </Section>

      {/* 11. FAQ SECTION (1:1 WITH FAQPAGE JSON-LD) */}
      <Section
        id="faq"
        className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-[#faf3f5] border-t border-[#eadde2]"
      >
        <Container className="max-w-6xl">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#8a1538] bg-white border border-[#eadde2] px-3 py-1 rounded-full mb-3">
              Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1d1519] tracking-tight leading-snug mb-0">
              POS software in Qatar: your questions answered
            </h2>
          </div>

          <div className="space-y-3">
            {qatarFaqs.map((item, idx) => (
              <details
                key={item.q}
                open={idx === 0}
                className="group rounded-2xl border border-[#eadde2] bg-white open:border-[#8a1538] open:shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a1538] [&::-webkit-details-marker]:hidden">
                  <h3 className="text-sm sm:text-base font-bold leading-snug text-[#1d1519] mb-0">
                    {item.q}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 rotate-90 text-[#8a1538]/70 transition-transform group-open:-rotate-90 group-open:text-[#8a1538]"
                    aria-hidden="true"
                  />
                </summary>
                <div className="border-t border-[#eadde2]/70 px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pt-4 text-sm sm:text-[15px] leading-relaxed text-[#5d5058]">
                  <p className="mb-0">{item.a}</p>
                  {item.link ? (
                    <Link
                      href={item.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 min-h-[40px] font-bold text-[#8a1538] hover:text-[#5f0e27]"
                    >
                      <span>{item.link.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* 12. BOTTOM CONVERSION CTA + EXPLORE LINKS */}
      <Section
        id="start"
        className="scroll-mt-32 lg:scroll-mt-36 py-12 sm:py-16 bg-[radial-gradient(circle_at_15%_20%,#b53a63,transparent_45%),linear-gradient(160deg,#4a0a1f,#8a1538)] text-white"
      >
        <Container className="max-w-4xl text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3">
            Try Hulm POS free for 1 month
          </h2>
          <p className="text-sm sm:text-base text-[#f6e3ea] max-w-xl mx-auto leading-relaxed mb-7">
            No credit card. Set up with help on WhatsApp and test it with real sales.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-8">
            <Button
              asChild
              size="lg"
              className="min-h-[48px] bg-white hover:bg-[#faf3f5] text-[#5f0e27] font-extrabold rounded-xl px-7 text-sm shadow-lg"
            >
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Free Trial
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[48px] bg-transparent hover:bg-white/10 text-white border-2 border-white/85 font-bold rounded-xl px-7 text-sm"
            >
              <a
                href={WHATSAPP_INTEREST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#7ae582]" />
                <span>WhatsApp Us</span>
              </a>
            </Button>
          </div>

          <nav
            aria-label="Explore related POS pages"
            className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-white/90 mr-1">
              <Globe className="w-4 h-4 text-[#f2d08a]" aria-hidden="true" />
              Explore:
            </span>
            {exploreLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-full bg-white/12 border border-white/25 text-white font-medium hover:bg-white hover:text-[#5f0e27] transition-colors"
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
