import type { FaqDetailsItem } from "@/components/seo/faq-details";
import { contactInfo, whatsappUrl } from "@/lib/contact-info";

export const WEBSITE_PAGE_META = {
  route: "/website/",
  title: "POS With Online Store: One-Tap Ecommerce Website | Hulm POS",
  description:
    "Turn your Hulm POS inventory into an ecommerce website in one tap. Products, prices and stock stay in sync. Try Hulm POS free for 1 month.",
} as const;

export const websiteContent = {
  hero: {
    badge: "Website & Ecommerce Store",
    headlineStart: "POS With an Online Store,",
    headlineHighlight: "Built in One Tap",
    lead: "It’s 11 pm. Your shutter is down. Someone across town is searching for the exact kurta on your shelf, and buying it from another shop.",
    description:
      "With Hulm POS, the products you already manage become your ecommerce website. Pick what to sell, tap publish and share your store link.",
    primaryCta: {
      label: "Start 1-month free trial",
      href: contactInfo.signupUrl,
    },
    secondaryCta: {
      label: "Try the one-tap demo",
      href: "#demo",
    },
    previewCard: {
      domain: "yourshop.mywebsite.pk",
      subtitle: "Connected to your Hulm POS inventory",
      highlights: [
        { label: "Product publishing", value: "One tap from POS" },
        { label: "Stock & price sync", value: "Counter + online" },
        { label: "Payments supported", value: "COD & bank transfer" },
        { label: "Hulm POS plans", value: "From PKR 2,500/mo" },
      ],
    },
  },
  demo: {
    eyebrow: "Interactive Preview",
    heading: "See your shop go online",
    quickAnswerLabel: "Quick answer:",
    quickAnswer:
      "a POS with an online store is one system for counter sales and website orders. Hulm POS publishes selected inventory to your ecommerce store and keeps stock and prices in sync.",
  },
  steps: {
    eyebrow: "4-Step Setup",
    heading: "How do you create a website from your POS?",
    items: [
      {
        step: "1",
        title: "Register",
        description: "Create your Hulm POS account.",
      },
      {
        step: "2",
        title: "Add inventory",
        description: "Enter products, photos, prices and stock.",
      },
      {
        step: "3",
        title: "Publish",
        description: "Choose products, add your logo and colours, then go live.",
      },
      {
        step: "4",
        title: "Take orders",
        description: "Website orders arrive in your POS.",
      },
    ],
  },
  problems: {
    eyebrow: "Why Connect POS & Online",
    heading: "What problems does it solve for your shop?",
    items: [
      {
        id: "no-developer",
        title: "No developer",
        description:
          "Build your store without writing code or managing a server.",
      },
      {
        id: "no-double-entry",
        title: "No double entry",
        linkPrefix: "Update a product once in ",
        linkLabel: "inventory management",
        linkHref: "/inventory-management/",
        linkSuffix: ".",
      },
      {
        id: "less-overselling",
        title: "Less overselling",
        description: "Shop and online sales draw from the same stock.",
      },
      {
        id: "one-order-list",
        title: "One order list",
        linkPrefix: "Handle website sales in ",
        linkLabel: "order management",
        linkHref: "/order-management/",
        linkSuffix: ".",
      },
    ],
  },
  includes: {
    eyebrow: "Storefront Capabilities",
    heading: "What does the ecommerce store include?",
    items: [
      {
        text: "One-tap product publishing and real-time inventory sync",
      },
      {
        text: "Mobile-friendly storefront with your logo and brand colours",
      },
      {
        text: "A yourname.mywebsite.pk address on Starter, or connect your own domain",
      },
      {
        text: "Cash on delivery and bank transfer. Online card payments are planned, not yet available.",
      },
      {
        text: "Home delivery or pickup from your branch",
      },
    ],
    combinedItem: {
      prefix: "Combined ",
      firstLink: { label: "sales reports", href: "/reporting-module/" },
      middle: " and ",
      secondLink: {
        label: "FBR-integrated invoicing",
        href: "/fbr-integrated-pos-pakistan/",
      },
    },
  },
  seo: {
    eyebrow: "Search Visibility",
    heading: "Can customers find your products on Google?",
    prefix:
      "A public website gives search engines pages they can index. Indexing and ranking are not automatic or guaranteed. Clear product names, original photos and useful descriptions help. See ",
    linkLabel: "Google’s ecommerce SEO guidance",
    linkHref: "https://developers.google.com/search/docs/specialty/ecommerce",
    suffix: ".",
  },
  comparison: {
    eyebrow: "Side-by-Side Comparison",
    heading: "POS website or a separately built store?",
    columns: ["Question", "Hulm website module", "Separate website"] as const,
    rows: [
      {
        question: "Product entry",
        hulm: "From your POS",
        separate: "Import, integration or manual entry",
      },
      {
        question: "Stock sync",
        hulm: "Built in",
        separate: "Depends on the connector",
      },
      {
        question: "Design freedom",
        hulm: "Brand setup within the module",
        separate: "Usually wider",
      },
      {
        question: "Best for",
        hulm: "Shops wanting a quick, connected start",
        separate: "Brands needing custom features",
      },
    ],
  },
  shops: {
    eyebrow: "Built for Local Retailers",
    heading: "Which shops is it for?",
    industries: [
      { label: "Clothing boutiques", href: "/industries/clothing-store/" },
      { label: "electronics shops", href: "/industries/electric-store/" },
      { label: "bakeries", href: "/industries/bakery-pos-system/" },
      { label: "grocery and retail stores", href: "/industries/retail-store/" },
    ],
    guides: [
      { label: "what a POS system is", href: "/blog/what-is-pos/" },
      {
        label: "cloud retail POS guide",
        href: "/blog/cloud-pos-software-for-retail-stores/",
      },
    ],
  },
  pricing: {
    eyebrow: "Transparent Pricing",
    heading: "What does it cost?",
    description:
      "Hulm POS plans start at PKR 2,500 per month. Ask the team for ecommerce store pricing before you buy.",
    pricingLink: { label: "See POS pricing", href: "/pricing/" },
    whatsappLink: {
      label: "ask for a website quote on WhatsApp",
      href: whatsappUrl("Please share ecommerce store pricing"),
    },
  },
  faq: {
    eyebrow: "FAQs",
    heading: "Frequently asked questions",
    items: [
      {
        q: "Do I need technical knowledge?",
        a: "No coding is needed. You manage products from your POS.",
      },
      {
        q: "Do new products appear on the website?",
        a: "Published catalogue changes, including price and stock, sync from your POS.",
      },
      {
        q: "Can I use my own domain?",
        a: "Yes. You can connect a .com or .pk domain that you own.",
      },
      {
        q: "How do customers pay?",
        a: "By cash on delivery or bank transfer.",
      },
      {
        q: "Is there a free trial?",
        a: "You can try Hulm POS free for 1 month. Confirm website module access with the team.",
      },
    ] satisfies FaqDetailsItem[],
  },
  finalCta: {
    heading: "Let your shop take orders after closing",
    primaryCta: {
      label: "Start 1-month free trial",
      href: contactInfo.signupUrl,
    },
    secondaryCta: {
      label: "Book a demo",
      href: "/contact/",
    },
  },
};
