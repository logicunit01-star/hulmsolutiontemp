export type LoyverseCellStatus = "yes" | "yes_addon" | "partial" | "no" | "not_listed";

export interface LoyverseFeatureCell {
  status: LoyverseCellStatus;
  /** Primary visible badge text so colour is never the only indicator. */
  label: string;
  /** Optional clarifying phrase shown alongside or below the badge. */
  note?: string;
}

export interface LoyverseComparisonRow {
  feature: string;
  hulm: LoyverseFeatureCell;
  loyverse: LoyverseFeatureCell;
}

export interface LoyverseIndustrySection {
  id: string;
  navLabel: string;
  stepNumber: string;
  heading: string;
  subheading: string;
  paragraphs: readonly string[];
  screenshot: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  };
  tableTitle: string;
  tableColumnLabel: string;
  tableCaption: string;
  rows: readonly LoyverseComparisonRow[];
  whyHeading: string;
  whyParagraphs: readonly string[];
  highlightLine: string;
  recommendedFor: string;
  cta: {
    label: string;
    href: string;
  };
}

export interface LoyverseWhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export interface LoyversePricingRow {
  feature: string;
  price: string;
  tier: "free" | "paid";
}

export interface LoyverseFaqItem {
  q: string;
  a: string;
}

const YES: LoyverseFeatureCell = { status: "yes", label: "YES" };
const NO: LoyverseFeatureCell = { status: "no", label: "NO" };
const NOT_LISTED: LoyverseFeatureCell = { status: "not_listed", label: "Not listed" };
const PAID_ADDON: LoyverseFeatureCell = {
  status: "yes_addon",
  label: "YES",
  note: "paid add-on",
};
const NO_BUILT_IN_MODULE: LoyverseFeatureCell = {
  status: "no",
  label: "NO",
  note: "not listed as a built-in module",
};
const NO_BUILT_IN: LoyverseFeatureCell = {
  status: "no",
  label: "NO",
  note: "not listed as built in",
};

export const loyverseComparisonMeta = {
  path: "/pos-alternatives/hulmpos-vs-loyverse/",
  title: "HulmPOS vs Loyverse POS: Features Compared for 2027",
  description:
    "Compare HulmPOS vs Loyverse POS for retail, restaurants and pharmacies. Explore inventory, accounting, purchasing, loyalty, offline billing and business management.",
  keywords: [
    "HulmPOS vs Loyverse POS",
    "Loyverse alternative in Pakistan",
    "POS software comparison",
    "Best POS software in Pakistan",
    "Retail POS software",
    "Restaurant POS software",
    "Pharmacy POS software",
    "POS with accounting software",
    "Cloud POS system",
  ],
  ogImage: "/images/product/pos-checkout-screen.webp",
  publishedDate: "2027-01-01",
  modifiedDate: "2027-01-01",
  lastUpdatedLabel: "January 1, 2027",
} as const;

export const loyverseComparisonContent = {
  hero: {
    eyebrow: "POS SOFTWARE COMPARISON",
    headingLine1: "HulmPOS vs Loyverse POS:",
    headingHighlight: "Which POS System Is Better for Your Business?",
    leadQuestion: "Looking for a POS system to manage your retail store, restaurant or pharmacy?",
    paragraphs: [
      "HulmPOS and Loyverse both provide tools for sales, inventory and customer management. However, they take different approaches to managing business operations.",
      "Loyverse offers a free POS system with optional paid add-ons for advanced inventory, employee management and extended sales history. HulmPOS provides 16 connected business apps covering POS, sales, inventory, purchasing, invoicing, accounting, loyalty and reporting.",
    ],
    closingLine: "Compare their features to understand which platform better fits your business needs.",
    primaryCta: {
      label: "Start Your HulmPOS Free Trial",
      href: "https://app.hulmsolutions.com/Register",
    },
    secondaryCta: {
      label: "Book a HulmPOS Demo",
      href: "/contact/",
    },
    highlights: [
      "16 connected business apps with HulmPOS",
      "Built-in double-entry accounting",
      "Connected purchasing and supplier workflows",
      "Retail, restaurant and pharmacy industry workflows",
      "Offline billing with later synchronisation",
      "Multi-branch business management",
    ],
    reviewNote:
      "Competitor details reflect Loyverse's publicly published feature and pricing documentation and are reviewed regularly.",
  },

  overallComparison: {
    heading: "HulmPOS vs Loyverse: Overall Feature Comparison",
    subheading:
      "Both platforms offer POS billing, inventory management, customer loyalty and multi-store capabilities. The main difference is the range of connected business workflows and how those features are organised.",
    caption:
      "Overall feature comparison between HulmPOS and Loyverse across POS billing, offline access, inventory, purchasing, accounting, loyalty, reporting and access controls",
    rows: [
      { feature: "POS billing", hulm: YES, loyverse: YES },
      { feature: "Barcode billing", hulm: YES, loyverse: YES },
      { feature: "Offline billing", hulm: YES, loyverse: YES },
      { feature: "Cloud-based business platform", hulm: YES, loyverse: YES },
      { feature: "Browser-based back office", hulm: YES, loyverse: YES },
      { feature: "Native mobile POS app", hulm: NO, loyverse: YES },
      { feature: "Inventory management", hulm: YES, loyverse: YES },
      { feature: "Low-stock alerts", hulm: YES, loyverse: YES },
      { feature: "Multi-branch management", hulm: YES, loyverse: YES },
      { feature: "Customer management", hulm: YES, loyverse: YES },
      { feature: "Customer loyalty programme", hulm: YES, loyverse: YES },
      { feature: "Purchase orders", hulm: YES, loyverse: YES },
      { feature: "Supplier management", hulm: YES, loyverse: YES },
      { feature: "Goods receiving", hulm: YES, loyverse: YES },
      { feature: "Supplier bill matching", hulm: YES, loyverse: NOT_LISTED },
      { feature: "Purchase requests and RFQs", hulm: YES, loyverse: NOT_LISTED },
      { feature: "Supplier payments and purchase returns", hulm: YES, loyverse: NOT_LISTED },
      { feature: "Full double-entry accounting", hulm: YES, loyverse: NO_BUILT_IN_MODULE },
      { feature: "General ledger", hulm: YES, loyverse: NO_BUILT_IN_MODULE },
      { feature: "Trial balance", hulm: YES, loyverse: NO_BUILT_IN_MODULE },
      { feature: "Profit and loss statement", hulm: YES, loyverse: NO_BUILT_IN_MODULE },
      { feature: "Balance sheet", hulm: YES, loyverse: NO_BUILT_IN_MODULE },
      {
        feature: "Customer invoices and credit notes",
        hulm: YES,
        loyverse: {
          status: "not_listed",
          label: "Not listed",
          note: "as a complete invoicing workflow",
        },
      },
      {
        feature: "Gift cards and store credit",
        hulm: YES,
        loyverse: {
          status: "not_listed",
          label: "Not listed",
          note: "as equivalent built-in wallet features",
        },
      },
      {
        feature: "Discount campaigns and coupons",
        hulm: YES,
        loyverse: {
          status: "partial",
          label: "Discounts available",
        },
      },
      { feature: "Sales reports", hulm: YES, loyverse: YES },
      { feature: "Purchasing and ageing reports", hulm: YES, loyverse: NOT_LISTED },
      { feature: "Custom report builder", hulm: YES, loyverse: NOT_LISTED },
      {
        feature: "User roles and access controls",
        hulm: YES,
        loyverse: {
          status: "yes_addon",
          label: "YES",
          note: "with employee management add-on",
        },
      },
      { feature: "Full audit trail", hulm: YES, loyverse: NOT_LISTED },
    ] satisfies readonly LoyverseComparisonRow[],
    importantNoteTitle: "Important comparison note",
    importantNoteBody:
      "Loyverse offers integrations with accounting applications. The NO entries above refer to a full built-in double-entry accounting module, not the ability to connect external accounting software. Some Loyverse features require paid add-ons.",
  },

  industryIntro: {
    eyebrow: "INDUSTRY-BY-INDUSTRY POS COMPARISON",
    heading: "Compare HulmPOS vs Loyverse by Industry",
    subheading:
      "Switch between retail, restaurant and pharmacy tabs to review the exact workflows, product screenshots and feature differences for your business.",
  },

  industries: [
    {
      id: "retail-pos",
      navLabel: "Retail",
      stepNumber: "1",
      heading: "1. Retail POS Software: HulmPOS vs Loyverse",
      subheading: "Manage retail billing, products, inventory, suppliers and financial records.",
      paragraphs: [
        "Retail businesses need more than a checkout system. They need to manage products, units, barcodes, stock, suppliers, purchasing, customer activity and business performance.",
        "HulmPOS connects these activities through its business apps, including Point of Sale, Items, Inventory, Purchasing, Customers, Loyalty, Reports and Accounts.",
      ],
      screenshot: {
        src: "/images/product/pos-checkout-screen.webp",
        alt: "HulmPOS retail POS checkout interface showing product categories, shopping cart, tax calculation and live subtotal",
        width: 1201,
        height: 692,
        caption: "HulmPOS retail checkout screen with category filters, cart quantities and automatic tax calculation.",
      },
      tableTitle: "Retail Feature Comparison",
      tableColumnLabel: "Retail POS Features",
      tableCaption: "Retail POS feature comparison between HulmPOS and Loyverse",
      rows: [
        { feature: "Barcode product billing", hulm: YES, loyverse: YES },
        { feature: "Product catalogue management", hulm: YES, loyverse: YES },
        { feature: "Product groups and categories", hulm: YES, loyverse: YES },
        { feature: "Product variants", hulm: YES, loyverse: YES },
        {
          feature: "Units of measurement",
          hulm: YES,
          loyverse: {
            status: "not_listed",
            label: "Not listed",
            note: "in the same detail",
          },
        },
        {
          feature: "Decimal quantities and weights",
          hulm: YES,
          loyverse: {
            status: "yes",
            label: "YES",
            note: "weight barcodes",
          },
        },
        { feature: "Spreadsheet product import", hulm: YES, loyverse: YES },
        { feature: "Offline billing", hulm: YES, loyverse: YES },
        { feature: "Inventory tracking", hulm: YES, loyverse: YES },
        { feature: "Low-stock alerts", hulm: YES, loyverse: YES },
        { feature: "Stock counts and adjustments", hulm: YES, loyverse: YES },
        { feature: "Multi-branch stock management", hulm: YES, loyverse: YES },
        { feature: "Purchase requests and RFQs", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Purchase orders", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Goods receiving", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier records", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier bill matching", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Supplier payments and returns", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Customer loyalty points", hulm: YES, loyverse: YES },
        { feature: "Loyalty cards", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Gift cards and store credit", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Double-entry accounting", hulm: YES, loyverse: NO_BUILT_IN },
        { feature: "General ledger and financial statements", hulm: YES, loyverse: NO_BUILT_IN },
        { feature: "Custom business reports", hulm: YES, loyverse: NOT_LISTED },
      ],
      whyHeading: "Why Choose HulmPOS for Retail?",
      whyParagraphs: [
        "HulmPOS connects retail sales with inventory, purchasing, supplier bills, customer loyalty and accounting.",
        "Retailers can manage stock receiving, branch transfers, purchase returns, supplier payments and financial records through connected business apps.",
        "Loyverse is a useful option for straightforward retail POS operations. Its advanced inventory tools, including purchase orders, supplier management and stock transfers, require a paid add-on.",
      ],
      highlightLine:
        "HulmPOS is a strong choice for retailers who need connected sales, inventory, purchasing and accounting workflows.",
      recommendedFor: "Grocery stores, supermarkets, marts, general stores and multi-branch retailers.",
      cta: {
        label: "Explore HulmPOS Retail POS",
        href: "/industries/retail-store/",
      },
    },
    {
      id: "restaurant-pos",
      navLabel: "Restaurant",
      stepNumber: "2",
      heading: "2. Restaurant POS Software: HulmPOS vs Loyverse",
      subheading: "Connect restaurant orders, kitchen operations, inventory and purchasing.",
      paragraphs: [
        "Restaurants need a POS system that supports order taking, kitchen operations, menu items, modifiers, billing and stock management.",
        "HulmPOS includes restaurant-specific workflows alongside purchasing, supplier management, inventory and accounting apps.",
      ],
      screenshot: {
        src: "/images/product/restaurant-menu-order.webp",
        alt: "HulmPOS restaurant POS menu and order workflow showing Dine-In and Takeaway modes, Kitchen Board navigation, menu categories and live order cart",
        width: 1199,
        height: 684,
        caption: "HulmPOS restaurant workflow with Dine-In and Takeaway modes, Tables, Recipes and Kitchen Board access.",
      },
      tableTitle: "Restaurant Feature Comparison",
      tableColumnLabel: "Restaurant POS Features",
      tableCaption: "Restaurant POS feature comparison between HulmPOS and Loyverse",
      rows: [
        { feature: "Restaurant POS billing", hulm: YES, loyverse: YES },
        { feature: "Dine-in orders", hulm: YES, loyverse: YES },
        { feature: "Takeaway orders", hulm: YES, loyverse: YES },
        { feature: "Delivery orders", hulm: YES, loyverse: YES },
        {
          feature: "Table service workflow",
          hulm: YES,
          loyverse: {
            status: "yes",
            label: "YES",
            note: "open tickets for table service",
          },
        },
        { feature: "Menu items", hulm: YES, loyverse: YES },
        { feature: "Item modifiers", hulm: YES, loyverse: YES },
        {
          feature: "Combo meals",
          hulm: YES,
          loyverse: {
            status: "not_listed",
            label: "Not listed",
            note: "as an equivalent feature",
          },
        },
        {
          feature: "Kitchen slips",
          hulm: YES,
          loyverse: {
            status: "partial",
            label: "Kitchen printer support",
          },
        },
        { feature: "Kitchen display", hulm: YES, loyverse: YES },
        { feature: "Daily order tokens", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Ready screen", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Move or merge tables", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Split bills", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Sold-out items", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Ingredient management", hulm: YES, loyverse: YES },
        { feature: "Recipe or composite items", hulm: YES, loyverse: YES },
        { feature: "Offline billing", hulm: YES, loyverse: YES },
        { feature: "Purchase orders", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier management", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier bill matching", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Double-entry accounting", hulm: YES, loyverse: NO_BUILT_IN },
        { feature: "Purchasing and financial reports", hulm: YES, loyverse: NOT_LISTED },
      ],
      whyHeading: "Why Choose HulmPOS for Restaurants?",
      whyParagraphs: [
        "HulmPOS brings restaurant billing, table workflows, kitchen operations, menu items, ingredients, inventory, purchasing and accounting into one connected platform.",
        "Restaurant owners can manage sales and connect them with stock, supplier purchases and financial records instead of relying on separate tools for different business activities.",
        "Loyverse provides restaurant features such as modifiers, open tickets, kitchen display and kitchen printer support. HulmPOS offers additional documented workflows, including order tokens, a ready screen, split bills and moving or merging tables.",
      ],
      highlightLine:
        "HulmPOS is a strong choice for restaurants that want to connect front-counter operations with purchasing, inventory and accounting.",
      recommendedFor: "Restaurants, cafes, fast-food outlets, pizza shops and dine-in businesses.",
      cta: {
        label: "Explore HulmPOS Restaurant POS",
        href: "/industries/restaurant-pos/",
      },
    },
    {
      id: "pharmacy-pos",
      navLabel: "Pharmacy",
      stepNumber: "3",
      heading: "3. Pharmacy POS Software: HulmPOS vs Loyverse",
      subheading: "Manage medicine sales, batches, expiry dates and purchasing workflows.",
      paragraphs: [
        "Pharmacies have specialised inventory requirements. Medicine products need accurate stock records, batch and expiry tracking, supplier management and reliable purchasing workflows.",
        "HulmPOS documents a dedicated pharmacy and healthcare industry workflow, including batch tracking, expiry management and first-expiry-first-out selling.",
      ],
      screenshot: {
        src: "/images/home/dashboard/pharmacy-pos-overview.webp",
        alt: "HulmPOS pharmacy POS and inventory overview showing medical product catalog, stock quantities, purchase orders, goods received notes and checkout cart",
        width: 2048,
        height: 1300,
        caption: "HulmPOS pharmacy workspace connecting medicine inventory, purchase orders, goods received notes and counter checkout.",
      },
      tableTitle: "Pharmacy Feature Comparison",
      tableColumnLabel: "Pharmacy POS Features",
      tableCaption: "Pharmacy POS feature comparison between HulmPOS and Loyverse",
      rows: [
        {
          feature: "Pharmacy-specific industry workflow",
          hulm: YES,
          loyverse: {
            status: "no",
            label: "NO",
            note: "no dedicated pharmacy pack listed",
          },
        },
        {
          feature: "Medicine product management",
          hulm: YES,
          loyverse: {
            status: "partial",
            label: "General item management",
          },
        },
        { feature: "Batch tracking", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Expiry tracking", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Near-expiry alerts", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Expired stock warnings", hulm: YES, loyverse: NOT_LISTED },
        { feature: "First-expiry-first-out selling", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Prescription and OTC medicine categories", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Medical devices and consultations", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Barcode billing", hulm: YES, loyverse: YES },
        { feature: "Inventory management", hulm: YES, loyverse: YES },
        { feature: "Low-stock alerts", hulm: YES, loyverse: YES },
        { feature: "Purchase orders", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Goods receiving", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier records", hulm: YES, loyverse: PAID_ADDON },
        { feature: "Supplier bill matching", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Purchase returns", hulm: YES, loyverse: NOT_LISTED },
        { feature: "Double-entry accounting", hulm: YES, loyverse: NO_BUILT_IN },
        { feature: "General ledger and financial reports", hulm: YES, loyverse: NO_BUILT_IN },
      ],
      whyHeading: "Why Choose HulmPOS for Pharmacies?",
      whyParagraphs: [
        "HulmPOS includes pharmacy-specific workflows that cover medicines tracked by batch and expiry, prescription and OTC medicines, medical devices, consultations and first-expiry-first-out selling.",
        "It also connects pharmacy sales with inventory, purchasing, supplier bills and accounting.",
        "Loyverse provides general POS and inventory capabilities, but its published feature information does not list a dedicated pharmacy industry workflow with batch, expiry and first-expiry-first-out selling.",
      ],
      highlightLine:
        "HulmPOS is the stronger documented option for pharmacies that need specialised medicine inventory workflows and connected business management.",
      recommendedFor: "Medical stores, retail pharmacies and pharmacy businesses.",
      cta: {
        label: "Explore HulmPOS Pharmacy POS",
        href: "/industries/pharmacy-store/",
      },
    },
  ] satisfies readonly LoyverseIndustrySection[],

  whyChoose: {
    heading: "Why Choose HulmPOS Over Loyverse?",
    subheading: "More Connected Business Operations. One Platform.",
    lead: "HulmPOS is built around 16 connected business apps. Every app shares the same login, customer list, item list and set of books.",
    listIntro: "Here is what businesses can manage through HulmPOS:",
    items: [
      {
        number: "01",
        title: "16 Connected Business Apps",
        description:
          "Use Point of Sale, Sales, Cart, Customers, Items, Inventory, Purchasing, Invoicing, Accounts, Tax, Discounts, Loyalty, Wallet, Reports, Configuration and Users.",
      },
      {
        number: "02",
        title: "Built-In Double-Entry Accounting",
        description:
          "HulmPOS supports journals, general ledger, bank accounts, accounting periods, trial balance, profit and loss, and balance sheets. Sales, purchases, payments, returns and stock movements post to the books automatically.",
      },
      {
        number: "03",
        title: "Complete Purchasing Workflows",
        description:
          "Manage purchase requests, requests for quotations, purchase orders, goods receipts, supplier bills, supplier payments and purchase returns. HulmPOS also supports matching supplier bills against purchase orders and goods receipts.",
      },
      {
        number: "04",
        title: "Industry-Specific Business Workflows",
        description:
          "HulmPOS documents industry workflows for retail, restaurants and pharmacies, including relevant item types, units, stock and operational features.",
      },
      {
        number: "05",
        title: "Advanced Pharmacy Inventory",
        description:
          "Track medicine batches and expiry dates. Use first-expiry-first-out selling and receive warnings for expired or near-expiry stock.",
      },
      {
        number: "06",
        title: "Restaurant Kitchen Operations",
        description:
          "Manage dine-in, takeaway and delivery orders, modifiers, combos, kitchen stations, kitchen slips, daily order tokens, ready screens and split bills.",
      },
      {
        number: "07",
        title: "Multi-Branch Business Management",
        description:
          "Manage multiple shops or warehouses under one account. Track stock, sales and books by branch, with users limited to their assigned branch and role.",
      },
      {
        number: "08",
        title: "Customer Loyalty and Wallet",
        description:
          "Create points programmes, loyalty cards, store credit and gift cards that customers can use at the till.",
      },
      {
        number: "09",
        title: "Reports and Business Insights",
        description:
          "View sales, purchasing and ageing reports. Use the report builder to create custom reports and access business documents.",
      },
      {
        number: "10",
        title: "User Roles, Approvals and Audit Trail",
        description:
          "Control what each user can see and do. Set approval rules for sensitive actions and maintain an audit trail of changes.",
      },
    ] satisfies readonly LoyverseWhyChooseItem[],
  },

  pricing: {
    heading: "HulmPOS vs Loyverse: Pricing and Business Value",
    subheading:
      "Loyverse offers a free POS system with optional paid add-ons. Its published pricing includes:",
    caption: "Loyverse published free features and optional paid add-ons pricing table",
    rows: [
      { feature: "POS", price: "Free", tier: "free" },
      { feature: "Essential inventory", price: "Free", tier: "free" },
      { feature: "Loyalty programme", price: "Free", tier: "free" },
      { feature: "Multi-store management", price: "Free", tier: "free" },
      { feature: "Sales analytics for last 31 days", price: "Free", tier: "free" },
      { feature: "Unlimited sales history", price: "$7/month per store", tier: "paid" },
      { feature: "Employee management", price: "$25/month per store", tier: "paid" },
      { feature: "Advanced inventory", price: "$25/month per store", tier: "paid" },
    ] satisfies readonly LoyversePricingRow[],
    disclaimer:
      "Prices are subject to change and taxes may apply. Check the official Loyverse pricing page before making a purchase decision.",
    officialPricingUrl: "https://loyverse.com/pricing",
    hulmCardTitle: "HulmPOS Connected Platform",
    hulmCardPrice: "PKR 2,500",
    hulmCardCadence: "/month",
    hulmCardCapacity: "Starter · 1 user, 1 branch",
    hulmCardSummary:
      "HulmPOS provides a connected business platform with 16 apps. Businesses should compare the workflows and modules they actually need, not just the starting price of a POS system.",
    hulmCardPoints: [
      "1-month free trial, no credit card required",
      "Growth from PKR 5,500/mo · Business from PKR 11,000/mo",
      "Enterprise custom scope for larger teams",
    ],
    cta: {
      label: "View HulmPOS Features and Plans",
      href: "/pricing/",
    },
    appsLink: {
      label: "Explore all 16 apps",
      href: "/apps/",
    },
  },

  finalVerdict: {
    heading: "Final Verdict: Is HulmPOS a Better Alternative to Loyverse?",
    loyverseSummary:
      "Loyverse is a useful POS solution for businesses looking for a free starting point, mobile billing, basic inventory, loyalty and multi-store management. It also offers optional paid tools for advanced inventory, employee management and extended sales history.",
    transition:
      "However, businesses that need more connected operations may require additional systems and integrations.",
    recommendedHighlight:
      "HulmPOS is our recommended choice for businesses that want POS billing, inventory, purchasing, supplier management, customer workflows, reporting and double-entry accounting in one connected platform.",
    industryTakeaways: [
      "For retail businesses, HulmPOS connects sales, stock, purchasing and financial records.",
      "For restaurants, it combines tables, kitchen operations, ingredients, purchasing and accounting.",
      "For pharmacies, it provides specialised batch, expiry and first-expiry-first-out workflows.",
    ],
    closingLine:
      "If your goal is to manage more of your business through one platform rather than using POS software alone, HulmPOS is a strong alternative to Loyverse.",
    actionLine: "Choose HulmPOS to connect your daily business operations.",
    primaryCta: {
      label: "Start Your HulmPOS Free Trial",
      href: "https://app.hulmsolutions.com/Register",
    },
    secondaryCta: {
      label: "Talk to the HulmPOS Team",
      href: "/contact/",
    },
  },

  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        q: "Is HulmPOS better than Loyverse POS?",
        a: "HulmPOS is a stronger choice for businesses that need connected purchasing, supplier management, double-entry accounting, financial reports and industry-specific workflows. Loyverse is suitable for businesses that want a free POS starting point with optional paid features.",
      },
      {
        q: "What is the main difference between HulmPOS and Loyverse?",
        a: "HulmPOS offers 16 connected business apps, including POS, inventory, purchasing, invoicing, accounting, loyalty and reports. Loyverse offers POS, inventory, sales analytics, loyalty and multi-store management, with optional paid add-ons for advanced features.",
      },
      {
        q: "Is Loyverse POS really free?",
        a: "Yes. Loyverse offers free POS, essential inventory, loyalty, customer display, kitchen display, multi-store management and integrations. Some features, including advanced inventory, employee management and unlimited sales history, require paid add-ons.",
      },
      {
        q: "Does HulmPOS have built-in accounting?",
        a: "Yes. HulmPOS documents full double-entry accounting, including journals, general ledger, bank accounts, accounting periods, trial balance, profit and loss, and balance sheet.",
      },
      {
        q: "Does Loyverse have a full accounting module?",
        a: "Loyverse lists integrations with accounting applications, but its published product information does not list a built-in full double-entry accounting module like the one documented for HulmPOS.",
      },
      {
        q: "Which is better for retail stores, HulmPOS or Loyverse?",
        a: "Both offer retail POS and inventory features. HulmPOS is a strong choice for retailers who also need purchasing, supplier bill matching, accounting, customer loyalty and business-wide reports.",
      },
      {
        q: "Which POS software is better for restaurants?",
        a: "Both platforms offer restaurant POS functionality. HulmPOS documents tables, kitchen slips, order tokens, ready screens, split bills, moving or merging tables, modifiers and combos. It also connects restaurant operations with purchasing, inventory and accounting.",
      },
      {
        q: "Is HulmPOS suitable for pharmacies?",
        a: "Yes. HulmPOS documents pharmacy workflows for batch and expiry tracking, near-expiry warnings, expired stock warnings and first-expiry-first-out selling.",
      },
      {
        q: "Does Loyverse support pharmacy batch and expiry tracking?",
        a: "Loyverse's published general inventory feature information does not list a dedicated pharmacy workflow for medicine batch tracking, expiry alerts or first-expiry-first-out selling.",
      },
      {
        q: "Does HulmPOS work offline?",
        a: "Yes. HulmPOS supports offline POS billing. Sales synchronise when the internet connection returns.",
      },
      {
        q: "Can HulmPOS manage multiple branches?",
        a: "Yes. HulmPOS supports multiple shops or warehouses under one account, with stock, sales and books managed by branch and user access limited by assigned roles.",
      },
      {
        q: "Can I switch from Loyverse to HulmPOS?",
        a: "HulmPOS supports spreadsheet import and export for items and customer records. You can prepare supported data for migration from your existing POS system. The migration process depends on the information available for export from Loyverse.",
      },
    ] satisfies readonly LoyverseFaqItem[],
  },

  internalLinks: {
    heading: "Explore More HulmPOS Resources",
    items: [
      {
        label: "Retail POS",
        description: "Barcode billing, stock, suppliers & store workflows",
        href: "/industries/retail-store/",
      },
      {
        label: "Restaurant POS",
        description: "Tables, kitchen slips, order tokens & split bills",
        href: "/industries/restaurant-pos/",
      },
      {
        label: "Pharmacy POS",
        description: "Batch tracking, expiry alerts & FEFO selling",
        href: "/industries/pharmacy-store/",
      },
      {
        label: "HulmPOS Apps",
        description: "Explore all 16 connected business apps",
        href: "/apps/",
      },
      {
        label: "POS Alternatives",
        description: "Compare all POS software options in Pakistan",
        href: "/pos-alternatives/",
      },
      {
        label: "Pricing",
        description: "Monthly PKR plans & 1-month free trial",
        href: "/pricing/",
      },
      {
        label: "Contact",
        description: "Book a demo or talk to the HulmPOS team",
        href: "/contact/",
      },
    ],
  },
} as const;
