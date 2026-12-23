export const REPORTING_ROUTE = "/reporting-module/";
export const REPORTING_DATE_MODIFIED = "2026-12-23T14:56:00+05:00";

export const reportingMeta = {
  title: "POS Reporting Software & Sales Dashboard | HULM",
  description:
    "HULM POS reporting software shows sales, bills due, customer ageing and profit and loss by branch, with a summary dashboard and custom report builder.",
  ogTitle: "POS Reporting Software & Sales Dashboard | HULM",
  ogDescription:
    "Sales, purchasing and accounting reports from the same records your till and stock use.",
  ogImage: "/images/product/restaurant-dashboard.webp",
  ogAlt: "HULM dashboard with revenue, low-stock alerts and sales trend",
} as const;

export const reportingHero = {
  badge: "Reporting & Analytics",
  headline: "POS reporting software for sales, stock, purchases and accounts",
  description:
    "HULM Reports turns the records from your till, stock room and accounts into sales reports, a summary dashboard and custom reports. Nothing needs to be typed in twice.",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Book a demo",
    href: "/contact/",
  },
  planNoteBefore:
    "No credit card needed. Sales reports on Starter, advanced reporting from Growth.",
  planLink: {
    label: "See pricing",
    href: "/pricing/",
  },
  previewImage: {
    src: "/images/product/restaurant-dashboard.webp",
    alt: "HULM dashboard with revenue, low-stock alerts and sales trend",
    width: 1203,
    height: 687,
  },
} as const;

export const reportingOverview = {
  eyebrow: "Overview",
  heading: "What is POS reporting software?",
  answerLead:
    "POS reporting software collects sales and business data from your point of sale and presents it as reports and dashboards.",
  answerBody:
    "It shows what sold, who bought it, what customers owe and which bills are due. In HULM, sales, purchases, payments, returns and stock movements also post to double-entry accounts automatically, so financial reports come from the same records.",
} as const;

export const reportingWorkflow = {
  eyebrow: "Connected Workflow",
  heading: "How HULM reporting works",
  steps: [
    {
      title: "Your team records daily work",
      description:
        "Cashiers sell at the till. Staff raise sales orders, receive goods and enter supplier bills.",
    },
    {
      title: "Connected records update",
      description:
        "A till sale updates stock, customer history, loyalty points and the accounts on its own.",
    },
    {
      title: "Offline sales catch up",
      description:
        "If the internet drops, the till keeps selling. Those sales sync when the connection returns, then count in your figures.",
    },
    {
      title: "You open the report you need",
      description:
        "Use the dashboard for a summary, a ready report for detail, or the report builder for your own view.",
    },
    {
      title: "You act on it",
      description:
        "Reorder low stock, follow up overdue customers or plan supplier payments.",
    },
  ],
} as const;

export type ReportTableRow = {
  report: string;
  answers: string;
  usedBy: string;
};

export const reportingTable = {
  eyebrow: "Report Catalogue",
  heading: "POS reports and what each one answers",
  caption: "HULM POS reports, the business question each one answers, and who uses it",
  columns: ["Report", "Question it answers", "Who uses it"] as const,
  rows: [
    {
      report: "Sales by product",
      answers: "Which items sell most and least?",
      usedBy: "Owner, store manager",
    },
    {
      report: "Sales by customer",
      answers: "Who buys the most?",
      usedBy: "Sales team",
    },
    {
      report: "Sales by period",
      answers: "How do sales compare over time?",
      usedBy: "Owner",
    },
    {
      report: "Open orders",
      answers: "Which orders are still pending?",
      usedBy: "Order desk",
    },
    {
      report: "Customer ageing",
      answers: "Who owes money, and for how long?",
      usedBy: "Accountant",
    },
    {
      report: "Bills due",
      answers: "Which supplier bills need paying?",
      usedBy: "Buyer, accountant",
    },
    {
      report: "Match status",
      answers: "Do bills agree with orders and receipts?",
      usedBy: "Buyer, accountant",
    },
    {
      report: "Profit and loss, balance sheet, trial balance",
      answers: "Is each branch profitable, and do the books balance?",
      usedBy: "Owner, accountant",
    },
    {
      report: "Discount performance",
      answers: "How is each discount performing?",
      usedBy: "Owner, marketing",
    },
  ] satisfies ReportTableRow[],
} as const;

export type ReportingFeatureIcon =
  | "layout-dashboard"
  | "sliders-horizontal"
  | "git-branch"
  | "building-2"
  | "file-text"
  | "receipt"
  | "boxes"
  | "shield-check";

export const reportingFeatures = {
  eyebrow: "Capabilities",
  heading: "Reporting and analytics features",
  items: [
    {
      title: "Summary dashboard",
      description: "See an overview of business activity in your browser.",
      icon: "layout-dashboard" as ReportingFeatureIcon,
    },
    {
      title: "Custom report builder",
      description: "Create reports around the questions your business asks.",
      icon: "sliders-horizontal" as ReportingFeatureIcon,
    },
    {
      title: "Branch-level accounts",
      description: "Read trial balance, profit and loss and balance sheet by branch.",
      icon: "git-branch" as ReportingFeatureIcon,
    },
    {
      title: "Group reporting",
      description:
        "Consolidate several companies, with intercompany entries and exchange rates.",
      icon: "building-2" as ReportingFeatureIcon,
    },
    {
      title: "Document copies",
      description: "Find invoices, receipts and bills in one place.",
      icon: "file-text" as ReportingFeatureIcon,
    },
    {
      title: "Tax reporting",
      description:
        "Use one set of tax codes across every app, with tax shown on receipts and invoices.",
      icon: "receipt" as ReportingFeatureIcon,
    },
    {
      title: "Stock visibility",
      description:
        "Check stock by branch, stock cards, low-stock and expiry alerts in Inventory.",
      icon: "boxes" as ReportingFeatureIcon,
    },
    {
      title: "Control and audit",
      description:
        "Roles limit what users see. The audit trail records who changed money documents and settings.",
      icon: "shield-check" as ReportingFeatureIcon,
    },
  ],
} as const;

export const reportingHowToUse = {
  eyebrow: "Daily Routine",
  heading: "How to use HULM reports",
  steps: [
    {
      title: "Sign in",
      description:
        "Use your one HULM login. Your role decides which screens you see.",
    },
    {
      title: "Choose your view",
      description:
        "Open the summary dashboard, a sales or purchasing report, or an accounting statement.",
    },
    {
      title: "Focus on what matters",
      description:
        "Look at the product, customer, period or branch behind your question.",
    },
    {
      title: "Build what is missing",
      description: "Use the report builder when a ready report does not fit.",
    },
    {
      title: "Make it a routine",
      description:
        "Daily: sales and low stock. Weekly: bills and overdue customers. Monthly: profit and loss by branch.",
    },
  ],
} as const;

export const reportingScreens = {
  eyebrow: "Product Preview",
  heading: "See it in the product",
  items: [
    {
      src: "/images/product/restaurant-dashboard.webp",
      alt: "HULM dashboard with revenue, low-stock alerts and sales trend",
      caption: "Dashboard with revenue, low-stock alerts and sales trend.",
      width: 1203,
      height: 687,
    },
    {
      src: "/images/product/sales-orders-screen.webp",
      alt: "HULM sales orders with payment and fulfilment status",
      caption: "Sales orders with payment and fulfilment status.",
      width: 800,
      height: 459,
    },
    {
      src: "/images/product/inventory-stock-screen.webp",
      alt: "HULM inventory screen with low-stock and out-of-stock counts",
      caption: "Inventory counts for low and out-of-stock items.",
      width: 1201,
      height: 688,
    },
  ],
} as const;

export type ReportingBusinessIcon = "store" | "utensils" | "pill" | "truck";

export const reportingIndustries = {
  eyebrow: "Industries",
  heading: "Reports for your type of business",
  items: [
    {
      title: "Retail and grocery",
      description: "Track product sales and low stock across branches.",
      href: "/industries/retail-store/",
      icon: "store" as ReportingBusinessIcon,
    },
    {
      title: "Restaurants and cafés",
      description:
        "Review item sales from dine-in, takeaway and delivery business.",
      href: "/industries/restaurant-pos/",
      icon: "utensils" as ReportingBusinessIcon,
    },
    {
      title: "Pharmacies",
      description: "Pair sales reports with batch and expiry alerts.",
      href: "/industries/pharmacy-store/",
      icon: "pill" as ReportingBusinessIcon,
    },
    {
      title: "Wholesale and trading",
      description: "Follow credit customers, ageing and open orders.",
      href: null,
      icon: "truck" as ReportingBusinessIcon,
    },
  ],
  relatedLinks: [
    { label: "inventory management", href: "/inventory-management/" },
    { label: "purchase orders", href: "/purchase-orders/" },
    { label: "customer management", href: "/customer-management/" },
  ],
} as const;

export const reportingFaqItems = [
  {
    q: "What reports does HULM POS provide?",
    a: "Sales by product, customer and period, open orders, customer ageing, purchasing reports, bills due, match status and accounting statements. A report builder covers custom needs.",
  },
  {
    q: "Can I see profit and loss for each branch?",
    a: "Yes. Trial balance, profit and loss and balance sheet are available by branch.",
  },
  {
    q: "Can I check reports on my phone?",
    a: "The back office works in a web browser, so there is nothing to install. What you can see depends on your role and plan.",
  },
  {
    q: "Do reports work when the internet is down?",
    a: "The till keeps selling offline. Those sales appear in the connected records after they sync.",
  },
  {
    q: "Can I limit who sees financial reports?",
    a: "Yes. User roles and branch limits control what each person can see and do.",
  },
] as const;

export const reportingFinalCta = {
  eyebrow: "Get Started",
  heading: "See your business in one set of numbers",
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "Chat on WhatsApp",
    href: "https://wa.me/923391119259",
  },
} as const;
