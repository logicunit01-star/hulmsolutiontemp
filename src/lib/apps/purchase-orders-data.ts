export const PURCHASE_ORDERS_ROUTE = "/purchase-orders/";
export const PURCHASE_ORDERS_DATE_MODIFIED = "2026-12-23T15:27:00+05:00";

export const purchaseOrdersMeta = {
  title: "Purchase Order Management Software | PO System – HULM",
  description:
    "HULM purchase order management software connects requests, RFQs, POs, goods receipts, supplier bills, payments and stock in one cloud system. Try it free.",
  ogTitle: "Purchase Order Management Software | PO System – HULM",
  ogDescription:
    "From purchase request to supplier payment, with stock and accounts updated in one place.",
  ogImage: "/images/product/inventory-stock-screen.webp",
  ogAlt:
    "HULM inventory screen showing total, low-stock and out-of-stock items used for purchase planning",
} as const;

export const purchaseOrdersSchemaFeatures = [
  "Purchase requests",
  "Requests for quotation",
  "Purchase orders",
  "Goods receipts",
  "Two-way and three-way matching",
  "Supplier payments",
  "Purchase returns",
  "Reorder suggestions",
  "Purchasing reports",
] as const;

export const purchaseOrdersHero = {
  badge: "Purchase Orders",
  headline: "Purchase Order Management Software for Growing Businesses",
  description:
    "HULM is a cloud purchase order management system that takes you from purchase request to supplier payment. Goods you receive update your stock, and purchases post to your accounts automatically.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Book a demo",
    href: "/contact/",
  },
  planNoteBefore:
    "No credit card needed. Purchasing is included from the Growth plan.",
  planLink: {
    label: "See pricing",
    href: "/pricing/",
  },
  recordCard: {
    title: "One purchase, one connected record",
    ariaLabel: "Illustration of one purchase moving from request to payment",
    steps: [
      { label: "Purchase request", status: "Raised" },
      { label: "Purchase order", status: "Sent to supplier" },
      { label: "Goods receipt (GRN)", status: "Stock updated" },
      { label: "Supplier bill", status: "3-way matched" },
      { label: "Payment", status: "Posted to books" },
    ],
  },
} as const;

export const purchaseOrdersJumpLinks = [
  { href: "#what", label: "What it is" },
  { href: "#workflow", label: "Workflow" },
  { href: "#how", label: "How to use" },
  { href: "#features", label: "Features" },
  { href: "#reports", label: "Reports" },
  { href: "#compare", label: "Compare" },
  { href: "#faq", label: "FAQs" },
] as const;

export const purchaseOrdersOverview = {
  eyebrow: "What It Is",
  heading: "What is purchase order management software?",
  answerLead:
    "Purchase order management software is a system for creating, tracking and closing the orders a business places with its suppliers.",
  answerBody:
    "It records what you ordered, at what price, what arrived, what you were billed and what you paid.",
  followUp:
    "With paper, WhatsApp messages and spreadsheets, those facts sit in different places. A PO management system keeps them linked, so your team can check an order before paying for it.",
} as const;

export const purchaseOrdersWorkflow = {
  eyebrow: "Procure to Pay",
  heading: "Purchase order workflow: request to payment",
  description:
    "This is the procure-to-pay cycle in HULM. Use the steps your business needs.",
  steps: [
    {
      title: "Spot what to buy",
      description:
        "Low-stock alerts and reorder levels produce reorder suggestions.",
    },
    {
      title: "Raise a purchase request",
      description: "Staff record what is needed before anything is ordered.",
    },
    {
      title: "Ask suppliers to quote",
      description:
        "Send requests for quotation (RFQs) and choose your source.",
    },
    {
      title: "Create the purchase order",
      description:
        "Set the supplier, items, quantities and prices. Approval rules can put a manager in the loop.",
    },
    {
      title: "Receive the goods",
      description:
        "Record a goods receipt against the order. Add batch and expiry details for items that need them.",
    },
    {
      title: "Match the supplier bill",
      description:
        "Two-way or three-way matching compares the bill with the order and receipt. Mismatches go to an exceptions queue.",
    },
    {
      title: "Pay, or return",
      description:
        "Pay the supplier in full or in part, and record purchase returns when goods go back.",
    },
  ],
} as const;

export const purchaseOrdersHowTo = {
  eyebrow: "How To Use",
  heading: "How to create a purchase order in HULM",
  steps: [
    "Add your supplier with contact details.",
    "Open Purchasing and start a new purchase order, or work from a purchase request.",
    "Choose items, quantities, units and buying prices, and check tax.",
    "Get approval if your rules require it, then share the order with your supplier.",
    "When the delivery arrives, record the goods receipt against that order.",
  ],
  note: "Because HULM runs in the browser, there is nothing to install for your back office.",
  image: {
    src: "/images/product/inventory-stock-screen.webp",
    alt: "HULM inventory screen showing total, low-stock and out-of-stock items used for purchase planning",
    width: 1201,
    height: 688,
  },
} as const;

export type PurchaseOrderFeatureIcon =
  | "file-question"
  | "clipboard-check"
  | "scale"
  | "boxes"
  | "barcode"
  | "calendar-clock"
  | "building-2"
  | "book-open-check"
  | "shield-check";

export type PurchaseOrderFeatureItem = {
  title: string;
  descriptionParts: readonly (
    | string
    | { label: string; href: string }
  )[];
  icon: PurchaseOrderFeatureIcon;
};

export const purchaseOrdersFeatures = {
  eyebrow: "Capabilities",
  heading: "Purchase order and inventory management software in one",
  description:
    "HULM works as a purchase order inventory management system: buying, stock, billing and accounts share one item list and one set of books.",
  items: [
    {
      title: "Requests and RFQs",
      descriptionParts: [
        "Plan purchases and source suppliers before you commit.",
      ],
      icon: "file-question",
    },
    {
      title: "Orders and goods receipts",
      descriptionParts: [
        "Check deliveries against what you actually ordered.",
      ],
      icon: "clipboard-check",
    },
    {
      title: "Bill matching",
      descriptionParts: [
        "Catch quantity or price differences before payment.",
      ],
      icon: "scale",
    },
    {
      title: "Live stock by branch",
      descriptionParts: [
        "See ",
        { label: "inventory", href: "/inventory-management/" },
        " per location, with a stock card for every item.",
      ],
      icon: "boxes",
    },
    {
      title: "Units and barcodes",
      descriptionParts: [
        "Convert units such as box to piece, and print item labels.",
      ],
      icon: "barcode",
    },
    {
      title: "Batch and expiry tracking",
      descriptionParts: [
        "Get expiring-soon alerts for medicines and perishables.",
      ],
      icon: "calendar-clock",
    },
    {
      title: "Supplier records",
      descriptionParts: [
        "Keep ",
        { label: "vendor details", href: "/vendors-management/" },
        " and contacts in one place.",
      ],
      icon: "building-2",
    },
    {
      title: "Automatic accounting",
      descriptionParts: [
        "Purchases, payments and returns post double-entry journals.",
      ],
      icon: "book-open-check",
    },
    {
      title: "Roles and audit trail",
      descriptionParts: [
        "Limit users by role and branch, delegate approvals and see who changed what.",
      ],
      icon: "shield-check",
    },
  ] satisfies PurchaseOrderFeatureItem[],
} as const;

export const purchaseOrdersReports = {
  eyebrow: "Reports",
  heading: "Purchasing reports for better buying decisions",
  introBefore: "Use these views in the ",
  introLink: { label: "reporting module", href: "/reporting-module/" },
  introAfter:
    " to see what is owed, what is mismatched and what to reorder.",
  caption:
    "HULM purchasing reports and views and the business question each one answers",
  columns: ["Report or view", "Question it answers"] as const,
  rows: [
    { report: "Purchasing reports", question: "What have we been buying?" },
    { report: "Bills due", question: "Which suppliers need paying, and when?" },
    {
      report: "Match status",
      question: "Which bills disagree with the order or receipt?",
    },
    { report: "Low stock and reorder", question: "What should we order next?" },
    {
      report: "Report builder",
      question: "Can we build our own view of the data?",
    },
    { report: "Document copies", question: "Where is that bill or receipt?" },
  ],
} as const;

export const purchaseOrdersCompare = {
  eyebrow: "Compare",
  heading: "How to choose the best purchase order management software",
  description:
    "The best choice is the one that matches how you buy. Check whether it connects orders to receipts, bills, stock and accounts.",
  caption:
    "Comparison of spreadsheets and messages versus HULM for purchase order management",
  columns: ["What to check", "Spreadsheets and messages", "HULM"] as const,
  rows: [
    {
      check: "Stock after delivery",
      manual: "Typed in again",
      hulm: "Updated from the receipt",
    },
    {
      check: "Bill checking",
      manual: "By hand",
      hulm: "2-way and 3-way matching",
    },
    {
      check: "Accounting",
      manual: "Separate entry",
      hulm: "Posted automatically",
    },
    {
      check: "Change history",
      manual: "Hard to trace",
      hulm: "Audit trail",
    },
    {
      check: "Several branches",
      manual: "Many files",
      hulm: "One account",
    },
  ],
  whoUses: {
    heading: "Who uses HULM for PO management?",
    parts: [
      { label: "Retail and grocery stores", href: "/industries/retail-store/" },
      " restocking fast movers, ",
      { label: "pharmacies", href: "/industries/pharmacy-store/" },
      " watching expiry, ",
      { label: "restaurants and cafés", href: "/industries/restaurant-pos/" },
      " buying ingredients, wholesalers ordering by the case, ",
      { label: "apparel stores", href: "/industries/clothing-store/" },
      " buying by size and colour, and service businesses buying parts.",
    ] as const,
  },
} as const;

export const purchaseOrdersFaqItems = [
  {
    q: "What is a PO management system?",
    a: "It is software that creates purchase orders and tracks each one through delivery, billing and payment.",
  },
  {
    q: "What is a purchase order number?",
    a: "A unique reference that links an order to its delivery, supplier bill and payment. In HULM you can set how documents are numbered.",
  },
  {
    q: "What is three-way matching?",
    a: "Comparing the purchase order, goods receipt and supplier bill before paying, so you pay for what you ordered and received.",
  },
  {
    q: "What is the difference between a purchase request and a purchase order?",
    a: "A request is internal and says what staff need. A purchase order goes to the supplier and states what you are buying.",
  },
  {
    q: "Is a purchase order a contract?",
    a: "It generally becomes binding once the supplier accepts it. Terms and local law matter, so ask a lawyer about your case.",
  },
  {
    q: "Does HULM connect purchase orders with inventory?",
    a: "Yes. Goods receipts update stock, and low-stock alerts feed reorder suggestions.",
  },
  {
    q: "Can I use it for more than one branch?",
    a: "Yes. Several branches run from one account, and each user can be limited to their own branch and role.",
  },
] as const;

export const purchaseOrdersFinalCta = {
  eyebrow: "Get Started",
  heading: "Put your next purchase order in one system",
  description: "Try HULM with your own suppliers and items for one month.",
  primaryCta: {
    label: "Start free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "WhatsApp us",
    href: "https://wa.me/923391119259?text=Hi%20Hulm%2C%20I%27m%20interested%20in%20purchase%20orders.",
  },
} as const;
