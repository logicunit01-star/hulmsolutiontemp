export const INVENTORY_MANAGEMENT_ROUTE = "/inventory-management/";
export const INVENTORY_MANAGEMENT_DATE_MODIFIED = "2026-12-24T19:13:00+05:00";

export const inventoryMeta = {
  title: "Cloud Based Inventory Management Software | Hulm POS",
  description:
    "Cloud based inventory management software for small businesses. Track stock, reorders, expiry and branches in one POS system. Try Hulm free for 1 month.",
  ogTitle: "Cloud Based Inventory Management Software | Hulm POS",
  ogDescription:
    "Every sale, return, supplier receipt and branch transfer updates your stock in one cloud POS system.",
  ogImage: "/images/product/inventory-stock-screen.webp",
  ogAlt:
    "Cloud inventory management system showing total, low-stock and out-of-stock items",
} as const;

export const inventorySchemaFeatures = [
  "Real-time stock tracking",
  "Low-stock alerts and reordering",
  "Barcodes and labels",
  "Batch and expiry tracking",
  "Product variants and serials",
  "Stock valuation (weighted average cost)",
  "Inter-branch stock transfers",
  "Bulk Excel and CSV import",
  "Inventory reporting",
] as const;

export const inventoryHero = {
  badge: "Inventory Management",
  headline: "Cloud Based Inventory Management Software",
  description:
    "Hulm is a cloud based inventory management system built into your POS. Every sale, return, supplier receipt and branch transfer updates your stock, so you know what to sell, move and reorder.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Book a demo",
    href: "/contact/",
  },
  note: "No credit card required. WhatsApp and phone support.",
  stockCard: {
    caption: "Example stock card for one item",
    columns: ["Movement", "Change", "In stock"] as const,
    rows: [
      { movement: "Opening count", change: "", inStock: "40", highlight: false },
      { movement: "Counter sale", change: "−6", inStock: "34", highlight: false },
      { movement: "Customer return", change: "+1", inStock: "35", highlight: false },
      { movement: "Transfer to Branch 2", change: "−20", inStock: "15", highlight: false },
      { movement: "Reorder level reached", change: "", inStock: "15", highlight: true },
      { movement: "Supplier receipt", change: "+50", inStock: "65", highlight: false },
    ] as const,
  },
} as const;

export const inventoryOverview = {
  eyebrow: "What It Is",
  heading: "What is cloud based inventory management software?",
  answerBefore:
    "It is online software that records stock quantities, movements and value in one central account, which you can check from any connected location. A ",
  answerStrong: "POS system with inventory management",
  answerAfter: " also deducts stock automatically when you make a sale.",
} as const;

export type InventoryTextPart = string | { label: string; href: string };

export const inventoryWorkflow = {
  eyebrow: "Workflow",
  heading: "Inventory management workflow: how it works",
  steps: [
    {
      title: "Add your products",
      descriptionParts: [
        "Import items from Excel or CSV, with variants, serial numbers, batches and expiry dates where needed.",
      ] as readonly InventoryTextPart[],
    },
    {
      title: "Set reorder levels",
      descriptionParts: [
        "Choose the minimum quantity for each fast-moving item.",
      ] as readonly InventoryTextPart[],
    },
    {
      title: "Order and receive stock",
      descriptionParts: [
        "Review the draft ",
        { label: "purchase order", href: "/purchase-orders/" },
        ", send it to your supplier and record what arrives.",
      ] as readonly InventoryTextPart[],
    },
    {
      title: "Sell and scan",
      descriptionParts: [
        "Barcode sales reduce stock at the counter. Returns add it back.",
      ] as readonly InventoryTextPart[],
    },
    {
      title: "Transfer between branches",
      descriptionParts: [
        "Record dispatch at one branch and receipt at the other.",
      ] as readonly InventoryTextPart[],
    },
    {
      title: "Count and review",
      descriptionParts: [
        "Check shelves against the system, investigate differences and read your reports.",
      ] as readonly InventoryTextPart[],
    },
  ],
} as const;

export type InventoryFeatureIcon =
  | "boxes"
  | "bell-ring"
  | "barcode"
  | "calendar-clock"
  | "layers"
  | "calculator";

export const inventoryFeatures = {
  eyebrow: "Capabilities",
  heading: "Inventory control features",
  items: [
    {
      title: "Real-time stock tracking",
      description:
        "See quantities across counters, storage rooms, branches and warehouses.",
      icon: "boxes" as InventoryFeatureIcon,
    },
    {
      title: "Low-stock alerts and reordering",
      description:
        "Get warned at your threshold and generate draft purchase orders.",
      icon: "bell-ring" as InventoryFeatureIcon,
    },
    {
      title: "Barcodes and labels",
      description:
        "Print barcode labels, price tags and shelf stickers from the catalogue.",
      icon: "barcode" as InventoryFeatureIcon,
    },
    {
      title: "Batch and expiry tracking",
      description: "Spot near-expiry stock and sell it first.",
      icon: "calendar-clock" as InventoryFeatureIcon,
    },
    {
      title: "Product variants and serials",
      description:
        "Manage sizes, colours and serial numbers without duplicate records.",
      icon: "layers" as InventoryFeatureIcon,
    },
    {
      title: "Stock valuation",
      description:
        "Calculate cost of goods sold and inventory value using weighted average cost.",
      icon: "calculator" as InventoryFeatureIcon,
    },
  ],
} as const;

export const inventoryReports = {
  eyebrow: "Reports",
  heading: "Inventory reports and what to do with them",
  caption:
    "Hulm inventory reports, the question each report answers, and your next action",
  columns: ["Report", "What it answers", "Your next action"] as const,
  rows: [
    {
      report: "Stock on hand",
      answers: "What do I have, and where?",
      action: "Fill orders or transfer stock",
    },
    {
      report: "Low and out of stock",
      answers: "What is running out?",
      action: "Reorder",
    },
    {
      report: "Stock movement",
      answers: "Why did a quantity change?",
      action: "Trace errors and shrinkage",
    },
    {
      report: "Batch and expiry",
      answers: "What expires soon?",
      action: "Sell or return it first",
    },
    {
      report: "Inventory valuation",
      answers: "How much money is in stock?",
      action: "Share with your accountant",
    },
    {
      report: "COGS and margin",
      answers: "Which items earn money?",
      action: "Adjust prices or buying",
    },
    {
      report: "Purchase and demand history",
      answers: "What sells, and how fast?",
      action: "Plan quantities and negotiate",
    },
  ] as const,
  footerBefore: "See the full ",
  footerLink: { label: "reporting module", href: "/reporting-module/" },
  footerAfter: ".",
} as const;

export type InventoryIndustryIcon =
  | "pill"
  | "stethoscope"
  | "shirt"
  | "store"
  | "utensils"
  | "wheat"
  | "truck"
  | "warehouse";

export const inventoryIndustries = {
  eyebrow: "Industries",
  heading: "Inventory management software for every industry",
  items: [
    {
      title: "Pharmacy inventory management software",
      description:
        "Batches, expiry dates and formula alternatives for medicines.",
      href: "/industries/pharmacy-store/",
      icon: "pill" as InventoryIndustryIcon,
    },
    {
      title: "Healthcare inventory management software",
      description:
        "Stock control for medical stores and medical supply sellers, with batch and serial records.",
      href: null,
      icon: "stethoscope" as InventoryIndustryIcon,
    },
    {
      title: "Apparel inventory management software",
      description:
        "Size, colour and season variants for clothing and footwear.",
      href: "/industries/clothing-store/",
      icon: "shirt" as InventoryIndustryIcon,
    },
    {
      title: "Retail inventory management software",
      description:
        "Barcode selling and live counts for marts and electronics shops.",
      href: "/industries/retail-store/",
      icon: "store" as InventoryIndustryIcon,
    },
    {
      title: "Restaurant inventory management software",
      description: "Ingredient stock levels and low-stock status for kitchens.",
      href: "/industries/restaurant-pos/",
      icon: "utensils" as InventoryIndustryIcon,
    },
    {
      title: "Food inventory management software",
      description:
        "Track flour, sugar, dairy and finished items with expiry dates.",
      href: "/industries/bakery-pos-system/",
      icon: "wheat" as InventoryIndustryIcon,
    },
    {
      title: "Wholesale inventory management software",
      description: "Bulk quantities and trade pricing for distributors.",
      href: null,
      icon: "truck" as InventoryIndustryIcon,
    },
    {
      title: "Warehouse inventory management software",
      description: "Multi-warehouse stock with recorded dispatch and receipt.",
      href: null,
      icon: "warehouse" as InventoryIndustryIcon,
    },
  ],
} as const;

export const inventoryCompare = {
  eyebrow: "Compare",
  heading: "Best inventory management system for small business: how to choose",
  description:
    "The best inventory management software in 2026 or 2027 is the one that fits how you sell. For a shop that bills at a counter, choose inventory and POS in one system, then test it with your own products.",
  caption:
    "Comparison of spreadsheets versus cloud inventory with POS across core small business needs",
  columns: ["Need", "Spreadsheet", "Cloud inventory with POS"] as const,
  rows: [
    {
      need: "Stock after a sale",
      spreadsheet: "Typed by hand",
      cloudPos: "Updates automatically",
    },
    {
      need: "Low stock",
      spreadsheet: "You check",
      cloudPos: "Alerts you",
    },
    {
      need: "Several branches",
      spreadsheet: "Separate files and calls",
      cloudPos: "One account",
    },
    {
      need: "Expiry dates",
      spreadsheet: "Manual filtering",
      cloudPos: "Tracked by batch",
    },
  ] as const,
  planBefore:
    "Inventory management software for small businesses is included in every Hulm plan: basic inventory on Starter, multi-branch stock and transfers on Growth and Business. Plans start at PKR 2,500 per month. ",
  planLink: { label: "Compare plans", href: "/pricing/" },
  planAfter: ".",
} as const;

export const inventoryCaseStudy = {
  eyebrow: "Customer Story",
  heading: "How Real Tech System uses Hulm POS",
  descriptionBefore:
    "The Karachi computer retailer now resolves warranty and exchange claims in under a minute by searching the sale record. ",
  link: {
    label: "Read the case study",
    href: "/pos-case-studies/pos-system-for-real-tech-store/",
  },
  descriptionAfter: ".",
  metric: "< 1 min",
  metricLabel: "Warranty & exchange claim lookup",
} as const;

export const inventoryFaqItems = [
  {
    q: "How does a cloud based inventory management system work?",
    a: "It stores product and stock records online. Sales, returns, receipts and transfers update the quantities, and reports show what to reorder.",
  },
  {
    q: "What is the best inventory management system for a small business?",
    a: "One that matches your size and industry. Hulm suits Pakistani SMEs wanting POS, inventory, multi-location control and FBR integration together.",
  },
  {
    q: "Does Hulm include a POS system with inventory management?",
    a: "Yes. Sales made in Hulm POS update the same stock records. No separate connector is needed.",
  },
  {
    q: "Can I move my Excel stock list into Hulm?",
    a: "Yes. Upload products with bulk Excel or CSV import.",
  },
  {
    q: "Can I manage stock in more than one branch?",
    a: "Yes, on the Growth and Business plans, including transfers between branches.",
  },
  {
    q: "How much does it cost?",
    a: "Hulm plans start at PKR 2,500 per month with a 1-month free trial. Features differ by plan.",
  },
] as const;

export const inventoryFinalCta = {
  eyebrow: "Get Started",
  heading: "Know your stock before your next order",
  description: "Set up your products and test Hulm free for one month.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Chat on WhatsApp",
    href: "https://wa.me/923391119259",
  },
} as const;
