import type { FaqDetailsItem } from "@/components/seo/faq-details";

export const RESTAURANT_ROUTE = "/industries/restaurant-pos/";
export const RESTAURANT_DATE_MODIFIED = "2026-12-22";

export const restaurantMeta = {
  title: "POS Software for Restaurant in Pakistan | Hulm POS",
  description:
    "Restaurant POS software for Pakistan: tables, kitchen slips, split bills, offline billing, stock and accounts. From PKR 2,500/month, 1-month free trial.",
  ogImage: "/images/industries/restaurant.webp",
  ogAlt: "POS Software for Restaurant in Pakistan | Hulm POS",
};

export const restaurantHero = {
  badge: "Restaurant POS Software · Pakistan",
  headlineLead: "Take order, run kitchen & close the bill with ",
  headlineHighlight: "Hulm Restaurant POS",
  description:
    "Hulm is cloud restaurant POS software in Pakistan starts at PKR 2,500/month. It handles dine-in, takeaway and delivery orders, kitchen slips, billing, stock and accounts for restaurants in Pakistan.",
  primaryCta: {
    label: "Book a Restaurant Demo",
    href: "/contact/",
  },
  secondaryCta: {
    label: "Start 1-Month Free Trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  trustPoints: [
    "Real-Time Stock & Inventory Tracking",
    "Kitchen Order Slips & Billing",
    "Dine-in, Takeaway & Delivery Management",
    "Offline billing with auto sync",
  ],
  sampleTicket: {
    title: "Table 7, dine-in (sample)",
    ticketRef: "KOT #042",
    station: "Kitchen · Main Line",
    items: [
      { qty: "2 ×", name: "Zinger burger", note: "no mayo" },
      { qty: "1 ×", name: "Chicken karahi", note: "half" },
      { qty: "3 ×", name: "Soft drink", note: "" },
    ],
    stages: ["Order taken", "Kitchen", "Served", "Paid"],
  },
};

export const restaurantOverview = {
  eyebrow: "Quick Answer",
  heading: "What is restaurant POS software?",
  answerLead: "Restaurant POS software",
  answerBody:
    "is the system a restaurant uses to take orders, send them to the kitchen, bill customers, record payments and track sales and stock. A good POS for restaurant use also handles tables, menu modifiers, stock and tax on every receipt. Hulm POS does this from PKR 2,500 per month.",
  stats: [
    { value: "3", label: "order types: dine-in, takeaway, delivery" },
    { value: "1", label: "system for orders, kitchen, bills and stock" },
    { value: "PKR 2,500", label: "starting price per month" },
    { value: "1 month", label: "free trial" },
  ],
  byline: "Written by the Hulm Solutions product team. Reviewed 22 December 2026.",
};

export const restaurantPainPoints = {
  eyebrow: "Common Bottlenecks",
  heading: "Where restaurants lose time and money",
  items: [
    {
      title: "Missed changes",
      description:
        "“No onion” said aloud never reaches the cook. Hulm keeps modifiers on the order.",
      icon: "message-square-warning" as const,
    },
    {
      title: "Slow bills",
      description:
        "Staff switch between notebooks and calculators. Hulm bills from the same order.",
      icon: "clock" as const,
    },
    {
      title: "Unclear stock",
      description:
        "Ingredients run out mid-shift. Counts and low-stock alerts show what to reorder.",
      icon: "package-x" as const,
    },
    {
      title: "Guesswork at closing",
      description: "Shift reports show what sold and who billed it.",
      icon: "calculator" as const,
    },
  ],
};

export const restaurantWorkflow = {
  eyebrow: "End-to-End Flow",
  heading: "How restaurant POS software works, step by step",
  strip: ["Menu", "Order", "Kitchen", "Serve", "Bill", "Report"],
  steps: [
    {
      title: "Build your menu",
      description: "Add items, prices, modifiers and tables once.",
    },
    {
      title: "Take the order",
      description: "Choose a table or takeaway, then add items and notes.",
    },
    {
      title: "Send it to the kitchen",
      description: "Kitchen slips print by station, with modifiers included.",
    },
    {
      title: "Serve and track",
      description: "See which tables are free, occupied or served.",
    },
    {
      title: "Bill and collect payment",
      description:
        "Close the bill, record cash, card or bank payment and print the receipt with tax. The sale posts to your accounts.",
    },
    {
      title: "Review the shift",
      description:
        "Check sales, top items and ingredient levels, by shift, user or branch.",
    },
  ],
};

export interface ServiceTabItem {
  id: string;
  label: string;
  badge: string;
  summary: string;
  link?: { label: string; href: string };
  summaryAfter?: string;
  highlights: string[];
  icon: "utensils" | "shopping-bag" | "bike";
}

export const restaurantServiceModes = {
  eyebrow: "Service Styles",
  heading: "Restaurant POS for every way you serve",
  tabs: [
    {
      id: "dine-in",
      label: "Dine-in",
      badge: "Table Service",
      summary:
        "Open a table, add rounds of orders, send each to the kitchen and settle one bill. Suits family restaurants and fine dining.",
      highlights: [
        "Live free, occupied & served table view",
        "Multiple order rounds on one open check",
        "Move, merge tables & split bills at checkout",
      ],
      icon: "utensils" as const,
    },
    {
      id: "takeaway",
      label: "Takeaway and quick service",
      badge: "Counter Service",
      summary:
        "Punch orders at the counter, take payment and pass the order to the kitchen. Suits fast food, cafés and juice bars.",
      highlights: [
        "Daily order tokens for fast counter pickup",
        "Ready screen for completed kitchen orders",
        "Modifiers and combo deals in one tap",
      ],
      icon: "shopping-bag" as const,
    },
    {
      id: "delivery",
      label: "Delivery",
      badge: "In-House Riders",
      summary: "Record delivery orders and track your own riders with the ",
      link: { label: "logistics app", href: "/logistics-management-software/" },
      summaryAfter: ". Foodpanda is not integrated, so enter those orders at the POS.",
      highlights: [
        "Assign & track your own delivery riders",
        "Enter Foodpanda orders manually in one ledger",
        "Unified sales, stock & rider records",
      ],
      icon: "bike" as const,
    },
  ] satisfies ServiceTabItem[],
};

export const restaurantScreens = {
  eyebrow: "Real Product Screens",
  heading: "See the restaurant POS screens",
  items: [
    {
      src: "/images/product/restaurant-dashboard.webp",
      alt: "Restaurant POS software dashboard with revenue and active tables",
      caption: "Today’s sales and active tables",
      width: 1203,
      height: 687,
    },
    {
      src: "/images/product/restaurant-table-management.webp",
      alt: "Restaurant POS table management screen",
      caption: "Table status",
      width: 1201,
      height: 691,
    },
    {
      src: "/images/product/restaurant-menu-order.webp",
      alt: "POS for restaurant menu and order screen",
      caption: "Menu and order entry",
      width: 1199,
      height: 684,
    },
    {
      src: "/images/product/restaurant-inventory.webp",
      alt: "Restaurant inventory screen with ingredient stock levels",
      caption: "Ingredient stock",
      width: 1200,
      height: 698,
    },
  ],
};

export const restaurantDayInLife = {
  eyebrow: "Daily Operations",
  heading: "A day in your restaurant on Hulm POS",
  phases: [
    {
      phase: "01 · Opening",
      title: "Before opening",
      description:
        "The manager opens a shift with a cash float. Staff sign in with a PIN, and sold-out items are marked.",
      icon: "sunrise" as const,
    },
    {
      phase: "02 · Floor & Kitchen",
      title: "During service",
      description:
        "Waiters open tables, add modifiers and combos, and send slips to each kitchen station. Daily order tokens and the ready screen keep counters moving.",
      icon: "flame" as const,
    },
    {
      phase: "03 · Checkout",
      title: "At the bill",
      description:
        "Split a bill, merge or move tables, apply discounts and loyalty points, and take cash, card, bank or store credit.",
      icon: "receipt" as const,
    },
    {
      phase: "04 · Shift Close",
      title: "At closing",
      description:
        "Count the cash, record any short or over amount (large ones need approval), and review sales by shift, user and branch.",
      icon: "lock" as const,
    },
  ],
};

export const restaurantSwitchGuide = {
  eyebrow: "Smooth Migration",
  heading: "How to switch to Hulm from your current restaurant POS",
  description:
    "You don’t have to stop trading to move. Bring what your current system can export, set up Hulm beside it and switch when your team is ready.",
  steps: [
    {
      title: "List what you have",
      description:
        "Menu and prices, customers, opening stock, tables, printers, users and branches.",
    },
    {
      title: "Export from your old POS",
      description:
        "Ask for spreadsheets of items and customers. Most systems can export these.",
    },
    {
      title: "Import into Hulm",
      description:
        "Items and customers import from spreadsheets. Add opening stock and, if needed, opening balances.",
    },
    {
      title: "Set up the floor",
      description:
        "Create tables, order types, kitchen stations, printers, roles and PINs.",
    },
    {
      title: "Test and train",
      description:
        "Run sample orders from table to kitchen to bill, then train cashiers, waiters and kitchen staff.",
    },
    {
      title: "Go live",
      description:
        "Start on a quiet day, or one branch first. We can do data migration for PKR 10,000.",
    },
  ],
  ctaText: "Tell us which POS you use now",
  ctaSuffix: " and we’ll say what to export.",
  ctaHref: "/contact/",
};

export const restaurantBackOffice = {
  eyebrow: "Connected Back Office",
  heading: "What you can run behind the till",
  items: [
    {
      title: "Stock",
      description:
        "Track ingredients and drinks by branch, with counts, transfers and low-stock alerts.",
      icon: "boxes" as const,
    },
    {
      title: "Purchasing",
      description: "Raise purchase orders, receive goods and pay supplier bills.",
      icon: "clipboard-list" as const,
    },
    {
      title: "Accounts",
      description: "Sales, purchases and payments post to your books automatically.",
      icon: "book-open" as const,
    },
    {
      title: "Loyalty and discounts",
      description: "Run points, coupons and campaigns at the till.",
      icon: "gift" as const,
    },
  ],
};

export const restaurantFeatures = {
  eyebrow: "Core Capabilities",
  heading: "Restaurant POS features, explained",
  items: [
    {
      title: "Menu and modifiers",
      description: "Sizes, add-ons and “no onion” notes travel with the order.",
      icon: "tags" as const,
    },
    {
      title: "Table management",
      description: "Live table status and one bill per table.",
      icon: "layout-grid" as const,
    },
    {
      title: "Kitchen slips and ready screen",
      description:
        "Kitchen order tickets (KOT) go to each station, and a ready screen shows finished orders.",
      icon: "printer" as const,
    },
    {
      title: "Split bills and tokens",
      description: "Split or merge bills, move tables and issue daily order tokens.",
      icon: "split" as const,
    },
    {
      title: "Offline billing",
      description: "Keep billing when the internet drops. Data syncs when you reconnect.",
      icon: "wifi-off" as const,
    },
    {
      title: "Reports and roles",
      descriptionBefore: "Sales by ",
      link: { label: "shift, user or branch", href: "/reporting-module/" },
      descriptionAfter: ". Roles and approvals control voids and price edits.",
      icon: "shield-check" as const,
    },
  ],
};

export const restaurantTax = {
  eyebrow: "Receipts & Compliance",
  heading: "Tax on every restaurant receipt",
  description:
    "Set your tax codes and rates once, inclusive or exclusive of price. Tax shows on every receipt and invoice, with your NTN. Tell us your tax authority requirements before you start, and we will confirm what Hulm supports.",
  ctaLabel: "Ask about tax setup",
  ctaHref: "/contact/",
};

export const restaurantPricing = {
  eyebrow: "Transparent Pricing",
  heading: "What restaurant POS software costs",
  caption: "Hulm Restaurant POS monthly plans and first-year software costs",
  columns: ["Plan", "Per month", "Users and branches", "First-year cost"],
  rows: [
    {
      plan: "Starter",
      perMonth: "PKR 2,500",
      capacity: "1 and 1",
      firstYear: "PKR 30,000",
    },
    {
      plan: "Growth",
      perMonth: "PKR 5,500",
      capacity: "5 and 2",
      firstYear: "PKR 66,000",
      recommended: true,
    },
    {
      plan: "Business",
      perMonth: "PKR 11,000",
      capacity: "10 and 5",
      firstYear: "PKR 132,000",
    },
  ],
  noteBefore:
    "Optional setup: data migration PKR 10,000 and staff training PKR 5,000. Example: Starter with both is PKR 45,000 in year one. Order management starts on Growth, so confirm the plan with us. Taxes and add-ons are on the ",
  noteLink: { label: "pricing page", href: "/pricing/" },
  noteAfter: ".",
};

export const restaurantComparison = {
  eyebrow: "Buyer’s Checklist",
  heading: "How to choose a POS system for your restaurant",
  caption: "Questions to ask restaurant POS vendors compared with Hulm",
  columns: ["Check", "Ask any vendor", "Hulm"],
  rows: [
    {
      check: "Order types",
      ask: "Dine-in, takeaway and delivery together?",
      hulm: "Yes",
    },
    {
      check: "Kitchen",
      ask: "Do changes reach the cook?",
      hulm: "Kitchen slips by station",
    },
    {
      check: "Stock",
      ask: "Do sales reduce ingredients?",
      hulm: "Counts, transfers, alerts",
    },
    {
      check: "Internet",
      ask: "What if it drops?",
      hulm: "Offline billing, auto sync",
    },
    {
      check: "Tax",
      ask: "Is tax on every receipt?",
      hulm: "Tax codes on every receipt",
    },
    {
      check: "Total cost",
      ask: "Setup, training, extra users?",
      hulm: "Listed above",
    },
  ],
};

export const restaurantOnboarding = {
  eyebrow: "Onboarding",
  heading: "Getting started with Hulm",
  steps: [
    {
      title: "Share your workflow",
      description: "Order types, kitchen stations, branches and tax registration.",
    },
    {
      title: "Load menu and stock",
      description: "We can migrate your existing data.",
    },
    {
      title: "Train your team",
      description: "Cashiers, waiters and kitchen staff.",
    },
    {
      title: "Test, then go live",
      description: "Run sample orders and bills before service.",
    },
  ],
};

export const restaurantCaseStudy = {
  eyebrow: "Customer Case Study",
  heading: "Smash & Grill: a burger restaurant on Hulm POS",
  description:
    "This Islamabad quick-service restaurant reports an order-to-kitchen time of 75 seconds, down from 3.5 minutes.",
  ctaLabel: "Read the Smash & Grill case study",
  ctaHref: "/pos-case-studies/smash-and-grill-burger-pos-islamabad/",
  metric: "75 sec",
  metricLabel: "Order-to-kitchen time (down from 3.5 minutes)",
  location: "Islamabad, Pakistan",
  image: "/images/case-studies/smash-grill-burgers.webp",
  imageAlt: "Smash & Grill burger restaurant running Hulm POS in Islamabad",
};

export const restaurantFaqItems: FaqDetailsItem[] = [
  {
    q: "What is the best POS software for a restaurant in Pakistan?",
    a: "It depends on your service style. Compare order types, kitchen slips, stock, offline billing, tax handling and total cost. Hulm covers these from PKR 2,500 per month.",
  },
  {
    q: "How much does restaurant POS software cost in Pakistan?",
    a: "Hulm starts at PKR 2,500 per month. Setup services and taxes may be extra.",
  },
  {
    q: "Does Hulm work offline?",
    a: "Yes. Billing continues offline and syncs when the connection returns.",
  },
  {
    q: "What is a KOT in a restaurant POS?",
    a: "KOT means kitchen order ticket. It tells the kitchen what to prepare, with changes the customer asked for.",
  },
  {
    q: "How do I switch from another restaurant POS to Hulm?",
    a: "Export your menu and customers from your current system, import them as spreadsheets, add opening stock, set up tables and printers, test, then go live. Data migration is an optional PKR 10,000 service.",
  },
  {
    q: "Can I split a bill or move a table?",
    a: "Yes. You can split bills and move or merge tables.",
  },
  {
    q: "Does Hulm take card payments?",
    a: "Hulm records cash, card, bank and store-credit payments at the till. It does not charge cards itself.",
  },
  {
    q: "Is there a mobile app?",
    a: "Hulm runs in the browser. There is no app-store app.",
  },
  {
    q: "Can I use it in more than one branch?",
    a: "Yes. Growth includes 2 branches and Business includes 5.",
  },
  {
    q: "Does Hulm integrate with Foodpanda?",
    a: "Not at the moment. Enter those orders at the POS.",
  },
  {
    q: "Can I move my menu from another POS?",
    a: "Yes. Data migration is an optional service for PKR 10,000.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, 1 month.",
  },
];

export const restaurantFinalCta = {
  eyebrow: "Get Started",
  heading: "Try your own menu on Hulm",
  links: [
    { label: "café POS", href: "/industries/cafe/" },
    { label: "bakery POS", href: "/industries/bakery-pos-system/" },
    { label: "POS software in Pakistan", href: "/" },
  ],
  primaryCta: {
    label: "Start 1-month free trial",
    href: "https://app.hulmsolutions.com/Register",
  },
  secondaryCta: {
    label: "WhatsApp us",
    href: "https://wa.me/923391119259",
  },
};
