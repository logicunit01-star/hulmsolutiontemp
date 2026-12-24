export const VENDORS_ROUTE = "/vendors-management/";
export const VENDORS_DATE_MODIFIED = "2026-12-24T19:13:20+05:00";

export const vendorsMeta = {
  title: "Vendor Management Software & System | Hulm POS",
  description:
    "Cloud based vendor management software for supplier records, purchase orders, price history, balances and reports. Try Hulm free for 1 month.",
  ogTitle: "Vendor Management Software & System | Hulm POS",
  ogDescription:
    "Keep supplier details, purchase rates, orders, receipts and outstanding balances in one cloud based vendor management system.",
  ogImage: "/images/product/hulm-apps-workspace.webp",
  ogAlt: "Cloud based vendor management system in the Hulm POS workspace",
} as const;

export const vendorsHero = {
  badge: "Vendor Management",
  headline: "Vendor Management Software for Purchasing and Stock",
  description:
    "Hulm is a cloud based vendor management system inside your POS. Keep supplier details, purchase rates, orders, receipts and outstanding balances in one place.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Book a demo",
    href: "/contact/",
  },
  planNote: "No credit card required. Included from the Growth plan.",
  planLink: {
    label: "See pricing",
    href: "/pricing/",
  },
  ledger: {
    caption: "Example supplier ledger",
    columns: ["Entry", "Amount (PKR)", "You owe"] as const,
    rows: [
      { entry: "Purchase order sent", amount: "", balance: "0", kind: "neutral" },
      {
        entry: "Goods received, invoiced",
        amount: "+100,000",
        balance: "100,000",
        kind: "invoice",
      },
      {
        entry: "Part payment",
        amount: "−40,000",
        balance: "60,000",
        kind: "payment",
      },
      {
        entry: "Second delivery invoiced",
        amount: "+25,000",
        balance: "85,000",
        kind: "invoice",
      },
      {
        entry: "Payment",
        amount: "−60,000",
        balance: "25,000",
        kind: "payment",
      },
    ] as const,
  },
} as const;

export const vendorsOverview = {
  eyebrow: "Overview",
  heading: "What is a vendor management system?",
  answerLead:
    "A vendor management system (VMS) is software that stores supplier records and tracks what you order, receive, owe and pay.",
  answerBody:
    "Good vendor management software also shows which suppliers deliver on time and how their prices change.",
  followUp:
    "VMS can also mean software for managing staffing agencies and contractors. Hulm is built for suppliers of goods.",
} as const;

export type VendorTextPart = string | { label: string; href: string };

export const vendorsWorkflow = {
  eyebrow: "How It Works",
  heading: "Vendor management workflow: how it works",
  description:
    "Manage each supplier from initial import and agreed pricing through deliveries, payments and performance review.",
  steps: [
    {
      title: "Add or import suppliers",
      descriptionParts: [
        "Upload contacts, addresses, NTN numbers and item lists from Excel or CSV.",
      ] as readonly VendorTextPart[],
    },
    {
      title: "Record terms and rates",
      descriptionParts: [
        "Save credit terms such as Net 30 and the agreed item prices.",
      ] as readonly VendorTextPart[],
    },
    {
      title: "Raise a purchase order",
      descriptionParts: [
        "Choose the supplier and items on a ",
        { label: "purchase order", href: "/purchase-orders/" },
        ", then approve it by role.",
      ] as readonly VendorTextPart[],
    },
    {
      title: "Receive and check",
      descriptionParts: [
        "Compare delivered quantities and unit costs with the order.",
      ] as readonly VendorTextPart[],
    },
    {
      title: "Record payments",
      descriptionParts: [
        "Enter full or partial payments and see the remaining balance.",
      ] as readonly VendorTextPart[],
    },
    {
      title: "Review performance",
      descriptionParts: [
        "Compare delivery time, accuracy, quality and price history before reordering.",
      ] as readonly VendorTextPart[],
    },
  ],
} as const;

export type VendorFeatureIcon =
  | "building-2"
  | "book-open-check"
  | "trending-up"
  | "bar-chart-3"
  | "shield-check"
  | "bell-ring";

export const vendorsFeatures = {
  eyebrow: "Capabilities",
  heading: "Vendor management software features",
  items: [
    {
      title: "Supplier profiles",
      description: "Contacts, catalogues, pricing and history in one record.",
      icon: "building-2" as VendorFeatureIcon,
    },
    {
      title: "Vendor ledger",
      description: "Credit terms, partial payments and outstanding balances.",
      icon: "book-open-check" as VendorFeatureIcon,
    },
    {
      title: "Price history",
      description:
        "See each item’s past unit cost and get warned about increases.",
      icon: "trending-up" as VendorFeatureIcon,
    },
    {
      title: "Performance tracking",
      description:
        "Delivery times, order accuracy, quality scores and contract compliance.",
      icon: "bar-chart-3" as VendorFeatureIcon,
    },
    {
      title: "Approval workflows",
      description: "Role-based permissions for vendors and purchase orders.",
      icon: "shield-check" as VendorFeatureIcon,
    },
    {
      title: "Reminders and updates",
      description:
        "Purchase order updates, delivery reminders and invoice notifications.",
      icon: "bell-ring" as VendorFeatureIcon,
    },
  ],
} as const;

export const vendorsReports = {
  eyebrow: "Reports",
  heading: "Vendor and procurement reports",
  caption:
    "Hulm vendor and procurement reports, the question each one answers, and your next action",
  columns: ["Report", "Question it answers", "Your next action"] as const,
  rows: [
    {
      report: "Outstanding balances",
      question: "Whom do I owe, and how much?",
      action: "Plan payments",
    },
    {
      report: "Vendor ledger",
      question: "What happened on this account?",
      action: "Reconcile with the supplier",
    },
    {
      report: "Price history",
      question: "Which costs have risen?",
      action: "Negotiate or switch",
    },
    {
      report: "Delivery performance",
      question: "Who delivers late or short?",
      action: "Follow up or use a backup",
    },
    {
      report: "Cost analysis",
      question: "Where does purchase money go?",
      action: "Control spending",
    },
    {
      report: "Procurement trends",
      question: "What do I buy, and when?",
      action: "Plan orders",
    },
  ],
  footerLink: {
    prefix: "See the ",
    label: "reporting module",
    href: "/reporting-module/",
    suffix: ".",
  },
} as const;

export type VendorBusinessIcon = "store" | "utensils" | "pill" | "truck";

export const vendorsIndustries = {
  eyebrow: "By Business Type",
  heading: "Vendor management solutions by business type",
  items: [
    {
      title: "Retail and clothing",
      description: "Manage FMCG and apparel suppliers across stores.",
      icon: "store" as VendorBusinessIcon,
    },
    {
      title: "Restaurants and cafés",
      description: "Track ingredient, dairy and packaging vendors.",
      icon: "utensils" as VendorBusinessIcon,
    },
    {
      title: "Pharmacies",
      description: "Organise distributors, batches and purchase rates.",
      icon: "pill" as VendorBusinessIcon,
    },
    {
      title: "Wholesale and distribution",
      description: "Follow large shipments and supplier credit.",
      icon: "truck" as VendorBusinessIcon,
    },
  ],
  footerParts: [
    "Connect purchasing with ",
    {
      label: "cloud based inventory management",
      href: "/inventory-management/",
    },
    " to see what needs reordering.",
  ] as readonly VendorTextPart[],
} as const;

export const vendorsCompare = {
  eyebrow: "Compare",
  heading: "How to choose the best vendor management software",
  description:
    "Choose by testing your own buying cycle, from order to final payment.",
  caption:
    "Comparison of spreadsheets versus cloud vendor management software across key supplier workflows",
  columns: ["Need", "Spreadsheet", "Cloud vendor management"] as const,
  rows: [
    {
      need: "Supplier balance",
      spreadsheet: "Calculated by hand",
      cloud: "Kept in the vendor ledger",
    },
    {
      need: "Price increase",
      spreadsheet: "Easy to miss",
      cloud: "Compared with past cost",
    },
    {
      need: "Approvals",
      spreadsheet: "Calls and messages",
      cloud: "Role-based",
    },
    {
      need: "Stock link",
      spreadsheet: "Separate entry",
      cloud: "Same workspace",
    },
  ],
  footerLink: {
    prefix: "Vendor and purchase management start on the Growth plan. ",
    label: "See pricing",
    href: "/pricing/",
    suffix: ".",
  },
} as const;

export const vendorsCaseStudy = {
  eyebrow: "Customer Story",
  heading: "How Elate CC Pvt Ltd uses Hulm POS",
  description:
    "This Karachi medical equipment and surgical supplier manages a large catalogue with batch and expiry records in Hulm.",
  linkLabel: "Read the case study",
  href: "/pos-case-studies/implementing-pos-systems-for-medical-euquipment-industry/",
  metric: "100%",
  metricDescription: "Batch & expiry tracking accuracy across catalog",
  location: "Karachi, Pakistan",
} as const;

export const vendorsFaqItems = [
  {
    q: "What does VMS stand for?",
    a: "Vendor management system: software for managing supplier records, orders, payments and performance.",
  },
  {
    q: "What is a cloud based vendor management system?",
    a: "A vendor management system you access online, so authorised staff work from the same supplier records.",
  },
  {
    q: "Can Hulm track supplier credit and balances?",
    a: "Yes. The vendor ledger records credit terms, partial payments and outstanding balances.",
  },
  {
    q: "Does Hulm track supplier price changes?",
    a: "Yes. It keeps past unit costs and alerts you to an increase before you finalise the invoice.",
  },
  {
    q: "Can I import suppliers from Excel?",
    a: "Yes. Use the CSV or Excel template for contacts, addresses, NTN numbers and item lists.",
  },
  {
    q: "Which plan includes vendor management?",
    a: "Vendor and purchase management are included from the Growth plan.",
  },
] as const;

export const vendorsFinalCta = {
  eyebrow: "Get Started",
  heading: "Know what you owe and what to order",
  description: "Test Hulm with your own suppliers.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Book a demo",
    href: "/contact/",
  },
} as const;
