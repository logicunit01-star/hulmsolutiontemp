import type { FaqDetailsItem } from "@/components/seo/faq-details";
import type { ChipLink } from "@/components/seo/link-chips";
import { contactInfo } from "@/lib/contact-info";

export type IntegrationStatus = "ok" | "ask" | "soon";

export type IntegrationIconKey =
  | "tax"
  | "accounting"
  | "payments"
  | "ecommerce"
  | "delivery"
  | "crm"
  | "inventory"
  | "messaging"
  | "api";

export interface IntegrationItem {
  id: string;
  icon: IntegrationIconKey;
  title: string;
  hubLabel: string;
  status: IntegrationStatus;
  flowFrom: string;
  flowTo: string;
  description: string;
  href: string;
  linkLabel: string;
}

export const INTEGRATION_HERO = {
  badge: "Ecosystem Integrations",
  headlineStart: "Hulm POS Integrations: One Sale,",
  headlineHighlight: "Every Record Updated",
  description:
    "Stop typing the same sale twice. POS integration connects your checkout with tax, online store, accounting and customer tools. See what works today, what needs setup and what is coming.",
  primaryCta: {
    label: "Check my integration",
    href: "/contact/",
  },
  secondaryCta: {
    label: "Start 1-month free trial",
    href: contactInfo.signupUrl,
  },
} as const;

export const STATUS_LABELS: Record<IntegrationStatus, string> = {
  ok: "Available",
  ask: "Confirm with team",
  soon: "Coming soon",
};

export const FILTER_OPTIONS: readonly {
  key: "all" | IntegrationStatus;
  label: string;
}[] = [
  { key: "all", label: "All" },
  { key: "ok", label: "Available" },
  { key: "ask", label: "Confirm with team" },
  { key: "soon", label: "Coming soon" },
];

export const CATALOG_SECTION = {
  eyebrow: "Unified Data",
  heading: "Which tools do you want to connect?",
  description:
    "See what is built in or ready today, what our team confirms before implementation, and what is on the roadmap.",
} as const;

export const INTEGRATION_ITEMS: readonly IntegrationItem[] = [
  {
    id: "tax-einvoicing",
    icon: "tax",
    title: "Tax and e-invoicing",
    hubLabel: "Tax & FBR",
    status: "ok",
    flowFrom: "Sale",
    flowTo: "FBR",
    description:
      "Connect eligible sales to a configured FBR invoice workflow, with invoice number and QR code. Registration is confirmed during setup. For ZATCA or Qatar’s GTA, ask what is supported.",
    href: "/zatca/",
    linkLabel: "ZATCA information",
  },
  {
    id: "accounting-erp",
    icon: "accounting",
    title: "Accounting and ERP",
    hubLabel: "Accounting",
    status: "ask",
    flowFrom: "Sales",
    flowTo: "Books",
    description:
      "Use supported exports or integrations for accounting. Ask before relying on QuickBooks, Xero or SAP, including which fields and how often they sync.",
    href: "/contact/",
    linkLabel: "Ask about your software",
  },
  {
    id: "payments-wallets",
    icon: "payments",
    title: "Payments and wallets",
    hubLabel: "Payments",
    status: "soon",
    flowFrom: "Checkout",
    flowTo: "Terminal",
    description:
      "Terminal and gateway connections are planned. Today, record cash, card, mobile wallet and bank-transfer payments on each sale.",
    href: "/contact/",
    linkLabel: "Get notified",
  },
  {
    id: "online-stores",
    icon: "ecommerce",
    title: "Online stores",
    hubLabel: "Online store",
    status: "ok",
    flowFrom: "POS",
    flowTo: "Store",
    description:
      "Supported Shopify and WooCommerce connectors exchange products, stock and orders. Or use the Hulm website module.",
    href: "/website/",
    linkLabel: "Hulm online store",
  },
  {
    id: "food-delivery",
    icon: "delivery",
    title: "Food delivery",
    hubLabel: "Delivery",
    status: "ask",
    flowFrom: "App",
    flowTo: "Kitchen",
    description:
      "Using a delivery platform? Ask whether its orders can reach your POS or kitchen screen through a custom setup.",
    href: "/industries/restaurant-pos/",
    linkLabel: "Restaurant POS",
  },
  {
    id: "crm-loyalty",
    icon: "crm",
    title: "CRM and loyalty",
    hubLabel: "Loyalty",
    status: "ok",
    flowFrom: "Buyer",
    flowTo: "Profile",
    description:
      "Built in: customer profiles and purchase history, with loyalty on Growth plans and up. Ask about vouchers and birthday offers.",
    href: "/customer-management/",
    linkLabel: "Customer management",
  },
  {
    id: "inventory-suppliers",
    icon: "inventory",
    title: "Inventory and suppliers",
    hubLabel: "Inventory",
    status: "ok",
    flowFrom: "Sale",
    flowTo: "Stock",
    description:
      "Built in: stock tracking and low-stock alerts, with purchase orders and vendors on Growth and up. Works with common barcode scanners and label printers.",
    href: "/inventory-management/",
    linkLabel: "Inventory management",
  },
  {
    id: "whatsapp-sms-email",
    icon: "messaging",
    title: "WhatsApp, SMS and email",
    hubLabel: "Messaging",
    status: "ask",
    flowFrom: "Receipt",
    flowTo: "Phone",
    description:
      "WhatsApp integration is offered as an add-on. Ask which receipts and messages it sends, and about SMS or email.",
    href: "/pricing/",
    linkLabel: "See add-ons",
  },
  {
    id: "custom-api",
    icon: "api",
    title: "Custom API",
    hubLabel: "Custom API",
    status: "ok",
    flowFrom: "POS",
    flowTo: "Your tool",
    description:
      "API integrations for Business plans, or as an add-on. Scope is agreed first.",
    href: "/pricing/",
    linkLabel: "API options",
  },
];

export const SETUP_SECTION = {
  eyebrow: "Guided Onboarding",
  heading: "How do you set up an integration?",
  steps: [
    "Tell us which tools you use today.",
    "We confirm compatibility, scope and any cost.",
    "Configure and test with sample sales and refunds.",
    "Go live and check the first day’s totals.",
  ],
} as const;

export const INTEGRATION_FAQ_SECTION = {
  eyebrow: "Got Questions?",
  heading: "POS integration FAQs",
} as const;

export const INTEGRATION_FAQ_ITEMS: readonly FaqDetailsItem[] = [
  {
    q: "What is POS integration?",
    a: "It connects your point of sale with other tools so sales data does not have to be typed again.",
  },
  {
    q: "Does Hulm POS work with Shopify and WooCommerce?",
    a: "Supported connectors can exchange products, stock and orders, based on the setup agreed with you.",
    link: { label: "Hulm online store", href: "/website/" },
  },
  {
    q: "Can Hulm POS send card amounts to a payment terminal?",
    a: "Not yet. Payment gateway integrations are planned. You can record cash, card, wallet and bank-transfer payments.",
  },
  {
    q: "Can I build a custom integration?",
    a: "API integrations are listed on the Business plan, with API access also offered as an add-on.",
    link: { label: "See pricing", href: "/pricing/" },
  },
];

export const WHATSAPP_CALLOUT = {
  heading: "Not sure your tool will connect?",
  description: "Send us its name before you buy.",
  ctaLabel: "Ask on WhatsApp",
  whatsappPrompt: "Can Hulm POS connect with",
} as const;

export const EXPLORE_LINKS: readonly ChipLink[] = [
  { label: "POS features", href: "/features/" },
  { label: "Inventory management", href: "/inventory-management/" },
  { label: "Customer management", href: "/customer-management/" },
  { label: "Retail store POS", href: "/industries/retail-store/" },
  { label: "Restaurant POS", href: "/industries/restaurant-pos/" },
  { label: "ZATCA e-invoicing POS", href: "/zatca/" },
];
