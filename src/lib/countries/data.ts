// Generated authentic country and regional compliance data for Hulm POS
export interface CountryFeature {
  title: string;
  description: string;
  icon: string;
  highlight: string;
}

export interface CountryChallenge {
  title: string;
  problem: string;
  solution: string;
}

export interface CountryFaq {
  question: string;
  answer: string;
}

/** Country-specific section copy, so the four country pages do not share the same intros. */
export interface CountryCopy {
  overviewHeading: string;
  overview: string[];
  whyHeading: string;
  whyIntro: string;
  featuresHeading: string;
  featuresIntro: string;
  benefitsHeading: string;
  benefitsIntro: string;
  whyChooseHeading: string;
  whyChooseIntro: string;
  industriesIntro: string;
  faqHeading: string;
  faqIntro: string;
}

export interface CountryData {
  slug: string;
  key?: string;
  code: string;
  country: string;
  flag: string;
  role: string;
  currency: string;
  currencySymbol: string;
  regionTag: string;
  sampleSale: string;
  complianceName: string;
  complianceSub: string;
  complianceBadges: string[];
  meta: {
    title: string;
    description: string;
  };
  hero: {
    h1: string;
    subtitle: string;
    rating: string;
    reviewsCount: string;
    uptime: string;
  };
  copy: CountryCopy;
  challenges: CountryChallenge[];
  features: CountryFeature[];
  benefits: string[];
  whyChoose: string[];
  faqs: CountryFaq[];
}

export const COUNTRIES_DATA: Record<string, CountryData> = {
  "pos-software-ksa": {
    "slug": "pos-software-ksa",
    "key": "pos-software-ksa",
    "code": "SA",
    "country": "Saudi Arabia",
    "flag": "🇸🇦",
    "role": "ZATCA Phase-2",
    "currency": "SAR",
    "currencySymbol": "ر.س",
    "regionTag": "Middle East",
    "sampleSale": "1,450 SAR",
    "complianceName": "ZATCA Phase-2 Invoicing",
    "complianceSub": "Support for configured e-invoicing workflows, including required QR-code, cryptographic and FATOORA fields where applicable.",
    "complianceBadges": [
      "ZATCA Phase 2 workflow support",
      "FATOORA onboarding guidance",
      "B2B and B2C QR-code invoices",
      "Configurable 15% SAR VAT"
    ],
    "meta": {
      "title": "POS Software in Saudi Arabia | ZATCA-Ready Cloud POS | Hulm",
      "description": "Cloud POS system for Saudi businesses: fast SAR billing, ZATCA Phase 2 e-invoicing support, live inventory and multi-branch control. Start a 1-month free trial."
    },
    "hero": {
      "h1": "POS Software in Saudi Arabia: ZATCA-Ready Cloud Point of Sale",
      "subtitle": "Hulm is a cloud POS system for Saudi shops, restaurants, pharmacies and salons. Bill in riyals, issue e-invoices that follow ZATCA rules, track stock live and run every branch from one screen. Plans start at SAR 110 per month.",
      "rating": "5.0/5",
      "reviewsCount": "100+ Businesses",
      "uptime": "99.9%"
    },
    "copy": {
      "overviewHeading": "What is the best POS software in Saudi Arabia?",
      "overview": [
        "The best POS software for a Saudi business issues ZATCA Phase 2 e-invoices, bills in SAR with 15% VAT, prints Arabic and English receipts, tracks inventory live and manages several branches from one dashboard. Hulm POS is a cloud point of sale system that covers all five, from SAR 110 per month with a 1-month free trial and no credit card.",
        "Whether you run one shop in Riyadh or branches in Jeddah and Dammam, Hulm gives you one cloud POS system to bill in riyals, issue compliant e-invoices, track stock live and run every counter from a single screen."
      ],
      "whyHeading": "Why Saudi businesses outgrow manual billing and basic POS tools",
      "whyIntro": "Saudi retailers, restaurants and service businesses face real operational hurdles during evening rushes, Ramadan nights and Eid sales. Here is how Hulm solves them at the counter.",
      "featuresHeading": "Point of sale and inventory system features that run your whole counter",
      "featuresIntro": "Run sales, inventory, customers and reporting from one place with the same cloud POS software your team uses at the register and back office.",
      "benefitsHeading": "Benefits of Using Hulm Point of Sale Software in Saudi Arabia",
      "benefitsIntro": "Engineered for high-throughput counters across Riyadh, Jeddah and Dammam with automated 15% VAT and ZATCA Phase 2 readiness.",
      "whyChooseHeading": "Why Saudi Businesses Choose Hulm POS System in KSA",
      "whyChooseIntro": "A reliable cloud point of sale built to answer yes to every operational, tax and multi-branch demand in Saudi Arabia.",
      "industriesIntro": "Tailored POS workflows for retail stores, restaurants, pharmacies, salons, bakeries and growing chains across Saudi Arabia.",
      "faqHeading": "Frequently Asked Questions: POS Software in Saudi Arabia",
      "faqIntro": "Answers on ZATCA Phase 2 e-invoicing, SAR pricing, VAT, bilingual receipts and multi-branch management in KSA."
    },
    "challenges": [
      {
        "title": "Queues at peak hours, Ramadan nights & Eid sales",
        "problem": "Cashiers struggling with manual entries and long queues during peak evening hours, Ramadan nights and Eid sales in Riyadh, Jeddah and Dammam.",
        "solution": "Barcode scanning, held orders, and split payments keep the line moving fast."
      },
      {
        "title": "Stock counts that never match the shelf",
        "problem": "Stock counts that never match the shelf, expiration dates missed, and transfers between branches untracked.",
        "solution": "Live inventory across branches with automated low-stock alerts and purchase orders."
      },
      {
        "title": "Invoices missing ZATCA fields & manual VAT",
        "problem": "Invoices missing ZATCA fields, VAT calculated by hand, and fear of non-compliance penalties.",
        "solution": "E-invoices with QR code and VAT settings, plus Fatoora connection setup support."
      },
      {
        "title": "No visibility into branch or cashier profit",
        "problem": "No clear idea which branch, product line or cashier makes money across multiple locations.",
        "solution": "One centralized dashboard for sales, profit margins, staff shifts and consolidated branch reports."
      }
    ],
    "features": [
      {
        "title": "Fast Checkout",
        "description": "Search products, scan barcodes, apply discounts, take cash or card and print in seconds.",
        "icon": "LayoutDashboard",
        "highlight": "Fast Checkout"
      },
      {
        "title": "Live Inventory",
        "description": "Real-time stock by branch, low-stock alerts, batch and expiry tracking, bulk import and export from spreadsheets.",
        "icon": "Boxes",
        "highlight": "Live Stock"
      },
      {
        "title": "ZATCA-Ready Invoicing",
        "description": "QR code, VAT lines and Arabic/English receipt layouts configured for Phase 2 compliance.",
        "icon": "ShieldCheck",
        "highlight": "ZATCA Phase 2"
      },
      {
        "title": "Multi-Branch Control",
        "description": "Manage Riyadh, Jeddah, Dammam or any other location from one login, with staff roles deciding who sees what.",
        "icon": "FolderKanban",
        "highlight": "Multi-Branch"
      },
      {
        "title": "Customers & Loyalty",
        "description": "Purchase history and reward points that bring customers back to your store.",
        "icon": "Users",
        "highlight": "Customer CRM"
      },
      {
        "title": "Reports for Decisions",
        "description": "Sales, margins, best sellers, cashier performance and expense tracking.",
        "icon": "Layers",
        "highlight": "Analytics"
      },
      {
        "title": "Cloud Access 24/7",
        "description": "Check your shop from your phone, tablet or laptop. Use a mobile hotspot as backup if shop internet drops.",
        "icon": "Cloud",
        "highlight": "24/7 Cloud"
      },
      {
        "title": "Works with Your Hardware",
        "description": "Receipt printers, barcode scanners and cash drawers. Use your bank card terminal for mada and card payments.",
        "icon": "ScanLine",
        "highlight": "Hardware Ready"
      }
    ],
    "benefits": [
      "Fast checkout with barcode scanning, order holding and split payments",
      "Live inventory tracking across branches with automated low-stock reorder triggers",
      "Configured ZATCA Phase 2 e-invoicing workflow with standard and simplified tax invoices",
      "Bilingual Arabic and English receipt printing with verified QR codes",
      "Centralized multi-branch dashboard for Riyadh, Jeddah, Dammam and beyond",
      "Automatic 15% VAT calculation set once per product catalog",
      "Role-based access permissions to protect confidential sales and profit margins",
      "Customer purchase history and points-based loyalty programs",
      "Cloud access from any device with mobile hotspot failover capability",
      "Dedicated WhatsApp and phone onboarding support aligned with Riyadh business hours"
    ],
    "whyChoose": [
      "ZATCA Phase 2 Workflow Support",
      "Simple SAR Monthly Pricing",
      "Bilingual Arabic & English Receipts",
      "Real-Time Multi-Branch Inventory",
      "Works on Any Browser & Device",
      "Universal Scanner & Printer Compatibility",
      "Automated 15% VAT Invoicing",
      "Role-Based User Permissions",
      "Detailed Sales & Margin Analytics",
      "Dedicated Support Aligned with Riyadh Hours",
      "1-Month Free Trial with No Credit Card",
      "Rapid Setup Assistance"
    ],
    "faqs": [
      {
        "question": "What is the best POS software in Saudi Arabia?",
        "answer": "One that supports ZATCA Phase 2 e-invoicing, SAR billing with 15% VAT, Arabic and English receipts, live inventory and multi-branch reports. Hulm POS combines these in one cloud system with a 1-month free trial."
      },
      {
        "question": "Does Hulm POS support ZATCA Phase 2 e-invoicing?",
        "answer": "Yes. Hulm supports the Phase 2 workflow, including QR codes, required invoice fields and Fatoora connection support. Readiness depends on your ZATCA registration and credentials, so we confirm setup before go-live."
      },
      {
        "question": "How much does POS software cost in Saudi Arabia?",
        "answer": "Cloud POS usually runs on a monthly subscription. Hulm starts at SAR 110 per month, excluding 15% VAT, with a 1-month free trial. Printers and scanners are extra and optional."
      },
      {
        "question": "Can I use Hulm in Arabic?",
        "answer": "Hulm supports bilingual Arabic and English invoice layouts, so receipts show clear itemised lines to your customers."
      },
      {
        "question": "How is VAT handled?",
        "answer": "You set VAT per product during setup. Hulm applies the rate and shows it on every invoice. The standard rate in Saudi Arabia is 15%. Confirm product-specific rules with your tax adviser."
      },
      {
        "question": "Can I manage Riyadh, Jeddah and Dammam branches from one account?",
        "answer": "Yes. One dashboard shows stock, sales and staff activity for every branch, and user roles control access."
      },
      {
        "question": "Does Hulm work with mada and card payments?",
        "answer": "Hulm works alongside the card terminal from your bank or payment provider, which handles mada and card payments."
      },
      {
        "question": "What hardware do I need?",
        "answer": "A PC, laptop or tablet with a modern browser. Add a receipt printer, barcode scanner or cash drawer as your counter needs."
      },
      {
        "question": "What if my internet goes down?",
        "answer": "Hulm is cloud-based and needs internet. Keep a mobile hotspot as backup."
      },
      {
        "question": "Is Hulm a good POS for a small business in KSA?",
        "answer": "Yes. Start on one device, pay monthly and add branches later. No special hardware beyond a browser device and a receipt printer."
      }
    ]
  },
  "pos-software-uae": {
    "slug": "pos-software-uae",
    "key": "pos-software-uae",
    "code": "AE",
    "country": "United Arab Emirates",
    "flag": "🇦🇪",
    "role": "Gulf Regional",
    "currency": "AED",
    "currencySymbol": "AED",
    "regionTag": "Gulf Regional",
    "sampleSale": "2,890 AED",
    "complianceName": "UAE FTA Tax Invoicing",
    "complianceSub": "Configure relevant UAE FTA VAT fields and bilingual Arabic/English receipt workflows for your operation.",
    "complianceBadges": [
      "FTA VAT field configuration",
      "Bilingual Receipts (AR/EN)",
      "Multi-Currency Hub",
      "Dubai requirements reviewed"
    ],
    "meta": {
      "title": "Point of Sale Software in UAE | Best POS Software Dubai",
      "description": "Discover Point of Sale Software in UAE designed for Restaurant, Retail, Grocery & Salon POS Software. Get Free POS System UAE Now!"
    },
    "hero": {
      "h1": "Restaurant, Retail, Grocery & Salon POS Software in UAE",
      "subtitle": "Struggling with manual billing, messy inventory, and disconnected tools? Hulm POS fixes it with Retail, Grocery & Restaurant POS Software in Dubai, bringing your sales, inventory, customers, and reports into one point of sale software in UAE.",
      "rating": "4.9/5",
      "reviewsCount": "100+ Verified Businesses",
      "uptime": "99.9%"
    },
    "copy": {
      "overviewHeading": "Hulm POS Software in UAE – Reliable POS System Across the Emirates",
      "overview": [
        "Running a business in the UAE is competitive. Whether you own a retail shop in Dubai, a busy restaurant in Abu Dhabi or a beauty salon in Sharjah, you need a fast, secure and easy-to-use POS system UAE businesses can trust. Hulm is cloud POS software Dubai companies use to manage sales, inventory, staff and customers from one system.",
        "As POS software in UAE, Hulm records sales in dirhams (AED), supports bilingual Arabic/English receipts and lets you configure the VAT fields the Federal Tax Authority (FTA) expects on tax invoices. Branches across the Emirates can be managed from one dashboard."
      ],
      "whyHeading": "Why Businesses in the UAE Need a Point of Sale System",
      "whyIntro": "Retailers, restaurants and salons across Dubai and Abu Dhabi face the same daily friction. Here is how Hulm removes it.",
      "featuresHeading": "Point of Sale POS Software Features UAE Businesses Trust",
      "featuresIntro": "Run your business with all-in-one point of sale software UAE retailers and restaurants use for sales, inventory, customers and reporting, whether you trade in Dubai or anywhere across the Emirates.",
      "benefitsHeading": "Benefits of Using Hulm Point of Sale Software in UAE",
      "benefitsIntro": "Transform daily operations with Hulm, the POS software Dubai retailers, restaurants and salons use to keep sales, stock and reports in one place.",
      "whyChooseHeading": "Why UAE Businesses Choose Hulm POS System",
      "whyChooseIntro": "A reliable, scalable and easy-to-use POS system UAE businesses can depend on every day, with VAT invoicing configured for FTA requirements.",
      "industriesIntro": "Customised POS workflows for retail stores, restaurants, salons, supermarkets and more across Dubai, Abu Dhabi, Sharjah and the other Emirates.",
      "faqHeading": "Frequently Asked Questions: POS Software in UAE",
      "faqIntro": "Answers on VAT invoicing, bilingual receipts, hardware and getting started with Hulm in the UAE."
    },
    "challenges": [
      {
        "title": "Manual Billing & Checkout Delays",
        "problem": "Cashiers struggling with manual entries and long queues at peak hours, from Dubai malls to busy Abu Dhabi supermarkets and Sharjah restaurants.",
        "solution": "Barcode scanning, receipt generation and multi-tender payment workflows in one checkout."
      },
      {
        "title": "Inventory Desynchronization",
        "problem": "Stockouts during peak demand, forgotten expiration dates, and untracked stock transfers between warehouse and counters.",
        "solution": "Real-time automated inventory tracking with automated low-stock reorder triggers and multi-warehouse sync."
      },
      {
        "title": "UAE VAT & Tax Invoices",
        "problem": "Tax invoices missing the details the Federal Tax Authority (FTA) expects, and VAT calculated by hand at the counter.",
        "solution": "Configuration support for UAE FTA tax invoicing, including the required invoice and reporting workflow."
      }
    ],
    "features": [
      {
        "title": "POS Dashboard & Fast Checkout",
        "description": "Use a streamlined dashboard to select items, apply discounts, scan barcodes and complete AED transactions in seconds.",
        "icon": "LayoutDashboard",
        "highlight": "Faster Billing"
      },
      {
        "title": "Real-Time Inventory Tracking",
        "description": "Monitor live stock counts, warehouse distributions, and receive low-stock alerts automatically inside the cloud POS system.",
        "icon": "Boxes",
        "highlight": "Fewer Stockouts"
      },
      {
        "title": "Customer Management & Loyalty",
        "description": "Build detailed customer profiles, track purchase history, and run loyalty programs for customers across the UAE.",
        "icon": "Users",
        "highlight": "360° CRM"
      },
      {
        "title": "Catalog & Product Control",
        "description": "Add, edit, or categorize thousands of items with ease. Set variants, modifiers, and multi-currency pricing from one central dashboard.",
        "icon": "FolderKanban",
        "highlight": "Large Catalogues"
      },
      {
        "title": "Smart Product Categories",
        "description": "Organize your catalog by department, brand, or seasonal collections for rapid cashier navigation and intuitive reporting.",
        "icon": "Layers",
        "highlight": "Visual Navigation"
      },
      {
        "title": "High-Speed Barcode Scanning",
        "description": "Connect supported wireless, Bluetooth and USB barcode scanners to the checkout workflow.",
        "icon": "ScanLine",
        "highlight": "Product Lookup"
      },
      {
        "title": "Dark & Light Mode Interface",
        "description": "Work comfortably in any retail or restaurant lighting environment with an eye-friendly, modern user interface.",
        "icon": "Monitor",
        "highlight": "Modern UI"
      },
      {
        "title": "Cloud-Based 24/7 Access",
        "description": "Access business sales, reports, and branch performance anywhere, anytime from your smartphone, tablet, or laptop.",
        "icon": "Cloud",
        "highlight": "Cloud-Synced"
      }
    ],
    "benefits": [
      "Fast checkout and improved customer experience at every register",
      "Real-time inventory tracking to eliminate stock discrepancies across the UAE",
      "Monitors sales velocity to optimize pricing, promotions, and replenishment",
      "Simplified expense tracking and profit margin calculations for better budgeting",
      "Efficient employee shift scheduling and cashier performance monitoring",
      "Strengthens vendor relationships with automated purchase orders and ledger records",
      "Configured digital invoicing workflow for UAE FTA requirements",
      "Detailed executive reports and analytics for high-confidence decision making",
      "Centralized multi-location control to manage all your branches from one screen",
      "Fast service with personalized customer reward points for repeat footfall"
    ],
    "whyChoose": [
      "User-Friendly Modern Design",
      "Connected Business Modules",
      "Universal Barcode Scanner Support",
      "Dedicated Support on WhatsApp & Phone",
      "Cloud Accessibility Anywhere",
      "Runs in Any Web Browser",
      "Customizable for Every Industry",
      "Configured for Regional Tax Rules",
      "Multi-Location Central Control",
      "Role-Based User Access",
      "Real-Time Analytics & Profit Insights",
      "Customer Purchase History & CRM",
      "Cost-Effective Pricing Plans",
      "Scalable Architecture for Growth",
      "Minimal Staff Training Required"
    ],
    "faqs": [
      {
        "question": "Does Hulm POS software in UAE support VAT tax invoices?",
        "answer": "Yes. You can configure the VAT fields the UAE Federal Tax Authority (FTA) requires on tax invoices, and VAT is applied at the rate set for each product (the standard UAE rate is 5%). Confirm the invoice details your business needs with your tax adviser."
      },
      {
        "question": "What is the best POS software in Dubai and the UAE?",
        "answer": "The best point of sale software for a Dubai business combines fast AED billing, FTA-ready VAT invoices, bilingual receipts, live inventory and multi-branch reporting. Hulm POS software covers these in one cloud POS system you can open in any web browser."
      },
      {
        "question": "Can I print receipts in Arabic and English?",
        "answer": "Yes. Bilingual Arabic/English receipt layouts can be configured for your printer during setup."
      },
      {
        "question": "Can businesses in Dubai, Abu Dhabi and Sharjah use Hulm?",
        "answer": "Yes. Hulm is cloud POS software Dubai, Abu Dhabi and Sharjah businesses can open in any web browser with an internet connection, and branches in different Emirates can be managed from one dashboard."
      },
      {
        "question": "How do I start a free trial in the UAE?",
        "answer": "Register for the 1-month free trial (no credit card required), verify your account by email, choose the apps you need and log in with the credentials sent to you. You can also book a live demo on WhatsApp."
      },
      {
        "question": "Is a cloud POS system in the UAE secure?",
        "answer": "Hulm runs over encrypted HTTPS connections, with user roles and permissions controlling staff access. Card payments are processed by your payment provider. Ask the team for current security details for your deployment."
      },
      {
        "question": "Cloud vs traditional point of sale software in the UAE: which is better?",
        "answer": "Cloud point of sale software gives you remote access to sales and stock, automatic updates and lower upfront costs. Hulm needs an internet connection, so keep a mobile hotspot as backup. A traditional on-premise POS only suits sites with no reliable internet."
      },
      {
        "question": "What hardware do I need for a POS system in Dubai?",
        "answer": "Any PC, laptop or tablet with a modern web browser runs the Hulm POS system. Add a receipt printer, barcode scanner, cash drawer or label printer as your counter needs; standard POS hardware integrates easily. If you accept cards, use the card terminal from your bank or payment provider."
      }
    ]
  },
  "pos-software-usa": {
    "slug": "pos-software-usa",
    "key": "pos-software-usa",
    "code": "US",
    "country": "United States",
    "flag": "🇺🇸",
    "role": "North America",
    "currency": "USD",
    "currencySymbol": "$",
    "regionTag": "North America",
    "sampleSale": "$3,420",
    "complianceName": "U.S. Multi-State Sales Tax",
    "complianceSub": "Multi-state automated sales tax calculation, integrated card processing, and omnichannel inventory management.",
    "complianceBadges": [
      "Multi-State Sales Tax",
      "Payment-provider security requirements",
      "EMV & NFC Contactless",
      "Tip & Gratuity Management"
    ],
    "meta": {
      "title": "Cloud Based POS System for Small Business in USA | HulmPOS",
      "description": "Cloud based POS system in USA for retail stores, restaurants, bars and salons. Get best POS system for small business free trial now."
    },
    "hero": {
      "h1": "Cloud Based POS System for U.S. Small Businesses",
      "subtitle": "Hulm is a cloud based POS system and point of sale software in the USA for retail stores, restaurants, bars, coffee shops and salons. Check out customers on any touch screen, track inventory live, set sales tax by location and see every store in one dashboard. Plans from $25 per month.",
      "rating": "4.9/5",
      "reviewsCount": "100+ Verified Businesses",
      "uptime": "99.9%"
    },
    "copy": {
      "overviewHeading": "Cloud POS Software in USA for Retail, Restaurants and Services",
      "overview": [
        "Running a business in the United States takes more than a basic checkout. Sales tax is set at state and local level, so rates can differ from one state, county or city to the next, while stock, staff and customers still need attention every day. Hulm POS software in USA brings sales, inventory, customers and reports into one cloud point of sale system you can open from anywhere.",
        "As point of sale software USA retailers, restaurants, salons, pharmacies and cafes can run in any web browser, Hulm keeps one record across every till and branch. Sales are recorded in US dollars (USD), tax rates are set up for the locations you sell from during onboarding, and card payments run through your chosen payment provider."
      ],
      "whyHeading": "Why Businesses in the USA Need a Point of Sale System",
      "whyIntro": "From New York to Texas, owners lose time to slow lines, stock counts that do not match and sales tax worked out by hand. Here is how one connected system fixes each problem.",
      "featuresHeading": "Point of Sale POS Software Features for U.S. Businesses",
      "featuresIntro": "Every feature below is part of the same POS system USA stores and restaurants use to sell, track stock and report, with no separate tools to connect.",
      "benefitsHeading": "Benefits of Using Hulm Point of Sale Software in USA",
      "benefitsIntro": "Hulm is a dependable point of sale system built for real-world U.S. operations. It keeps sales, inventory and reports simple, clear and always within reach, whether you run one store or several.",
      "whyChooseHeading": "Why USA Businesses Choose Hulm POS System",
      "whyChooseIntro": "Our aim is a reliable POS system USA owners can depend on for daily tasks, with sales tax and invoicing configured for the states you trade in.",
      "industriesIntro": "Hulm adapts to the workflows of retail stores, restaurants, salons, pharmacies, bakeries and cafes across the United States.",
      "faqHeading": "Frequently Asked Questions: Hulm POS for U.S. Businesses",
      "faqIntro": "Answers on sales tax, card payments, hardware and getting started with Hulm in the United States."
    },
    "challenges": [
      {
        "title": "Manual Billing & Checkout Delays",
        "problem": "Cashiers keying in prices by hand and long lines at peak hours, from weekend rushes to holiday-season sales.",
        "solution": "Barcode scanning, receipt generation and multi-tender payment workflows in one checkout."
      },
      {
        "title": "Inventory Desynchronization",
        "problem": "Stockouts during peak demand, forgotten expiration dates, and untracked stock transfers between warehouse and counters.",
        "solution": "Real-time automated inventory tracking with automated low-stock reorder triggers and multi-warehouse sync."
      },
      {
        "title": "Multi-State Sales Tax & Records",
        "problem": "Sales tax rates that differ by state, county and city, worked out by hand and hard to reconcile at month end.",
        "solution": "Tax rates configured for each store location during setup, with every sale and its tax recorded for reporting."
      }
    ],
    "features": [
      {
        "title": "POS Dashboard & Fast Checkout",
        "description": "Use a streamlined dashboard to select items, apply discounts, scan barcodes and complete USD transactions in seconds.",
        "icon": "LayoutDashboard",
        "highlight": "Faster Billing"
      },
      {
        "title": "Real-Time Inventory Tracking",
        "description": "Monitor live stock counts, warehouse distributions, and receive low-stock alerts automatically inside the cloud POS system.",
        "icon": "Boxes",
        "highlight": "Fewer Stockouts"
      },
      {
        "title": "Customer Management & Loyalty",
        "description": "Build customer profiles, track purchase history and run loyalty programs for repeat shoppers at every U.S. location.",
        "icon": "Users",
        "highlight": "360° CRM"
      },
      {
        "title": "Catalog & Product Control",
        "description": "Add, edit, or categorize thousands of items with ease. Set variants, modifiers, and multi-currency pricing from one central dashboard.",
        "icon": "FolderKanban",
        "highlight": "Large Catalogues"
      },
      {
        "title": "Smart Product Categories",
        "description": "Organize your catalog by department, brand, or seasonal collections for rapid cashier navigation and intuitive reporting.",
        "icon": "Layers",
        "highlight": "Visual Navigation"
      },
      {
        "title": "High-Speed Barcode Scanning",
        "description": "Connect supported wireless, Bluetooth and USB barcode scanners to the checkout workflow.",
        "icon": "ScanLine",
        "highlight": "Product Lookup"
      },
      {
        "title": "Dark & Light Mode Interface",
        "description": "Work comfortably in any retail or restaurant lighting environment with an eye-friendly, modern user interface.",
        "icon": "Monitor",
        "highlight": "Modern UI"
      },
      {
        "title": "Cloud-Based 24/7 Access",
        "description": "Access business sales, reports, and branch performance anywhere, anytime from your smartphone, tablet, or laptop.",
        "icon": "Cloud",
        "highlight": "Cloud-Synced"
      }
    ],
    "benefits": [
      "Fast checkout and improved customer experience at every register",
      "Real-time inventory tracking to eliminate stock discrepancies across your U.S. stores",
      "Monitors sales velocity to optimize pricing, promotions, and replenishment",
      "Simplified expense tracking and profit margin calculations for better budgeting",
      "Efficient employee shift scheduling and cashier performance monitoring",
      "Strengthens vendor relationships with automated purchase orders and ledger records",
      "Configurable invoicing and sales-tax workflow for the U.S. deployment",
      "Detailed executive reports and analytics for high-confidence decision making",
      "Centralized multi-location control to manage all your branches from one screen",
      "Fast service with personalized customer reward points for repeat footfall"
    ],
    "whyChoose": [
      "User-Friendly Modern Design",
      "Connected Business Modules",
      "Universal Barcode Scanner Support",
      "Dedicated Support on WhatsApp & Phone",
      "Cloud Accessibility Anywhere",
      "Runs in Any Web Browser",
      "Customizable for Every Industry",
      "Configured for Regional Tax Rules",
      "Multi-Location Central Control",
      "Role-Based User Access",
      "Real-Time Analytics & Profit Insights",
      "Customer Purchase History & CRM",
      "Cost-Effective Pricing Plans",
      "Scalable Architecture for Growth",
      "Minimal Staff Training Required"
    ],
    "faqs": [
      {
        "question": "What is a cloud based POS system?",
        "answer": "A cloud based POS system stores sales, stock and customer data online instead of on one computer. You log in from any browser to ring up sales, check inventory and view reports across locations. If the internet drops, built-in offline mode lets you keep billing and syncs the data automatically when online."
      },
      {
        "question": "What is the best POS system for small business?",
        "answer": "One that is cloud based, billed monthly, easy to learn and covers checkout, inventory, sales tax and reports. Hulm POS fits that for retail, restaurants, bars, coffee shops and salons, from $25 per month."
      },
      {
        "question": "What is the best POS system for a retail store?",
        "answer": "Look for barcode scanning, product variants, live stock by location, purchase orders and low-stock alerts. Hulm covers these for boutiques, grocery, convenience, liquor, supermarket and furniture stores."
      },
      {
        "question": "What is the best POS for a restaurant?",
        "answer": "A restaurant POS system should handle tables, modifiers, split checks, tips and kitchen tickets without slowing service. Compare those features and total monthly cost. Hulm offers a 1-month free trial to test them."
      },
      {
        "question": "Do you have a bar, coffee shop or food truck POS system?",
        "answer": "Yes. The same cloud POS works as a bar POS system, a coffee shop POS system and a food truck POS system, using a phone, tablet or touch screen, even through signal gaps on the road."
      },
      {
        "question": "Is there a salon POS system?",
        "answer": "Yes. Hulm records the stylist, services, product sales and tips on one ticket, with client history and staff commissions."
      },
      {
        "question": "How does Hulm handle sales tax in the USA?",
        "answer": "U.S. sales tax is set by states and local jurisdictions. You set the rates for each store during setup, and every sale is saved with its tax. Confirm rates and rules with your accountant."
      },
      {
        "question": "How much does a small business POS system cost?",
        "answer": "Hulm plans start at $25 per month with a 1-month free trial and no card. Card processing fees are set by your payment provider, and hardware is optional."
      },
      {
        "question": "Do I need a touch screen POS system?",
        "answer": "No. Hulm runs in a modern browser, so a touch screen, iPad, Android tablet, laptop or phone all work. Add a receipt printer, scanner or cash drawer if your counter needs them."
      },
      {
        "question": "Can I accept card payments?",
        "answer": "Yes. Chip (EMV) and contactless payments run through your payment provider and terminal, and Hulm records each payment against the sale. Confirm your provider with our team before rollout."
      },
      {
        "question": "Can I switch from Square, Clover or another POS?",
        "answer": "Yes. Export your product catalog as a spreadsheet and import it into Hulm. Our team helps with setup so you can go live on a quiet day."
      },
      {
        "question": "Is a cloud POS secure?",
        "answer": "Hulm runs over encrypted HTTPS connections, and user roles control staff access. Card payments are handled by your payment provider. Ask our team for current security details."
      }
    ]
  },
  "pos-software-qatar": {
    "slug": "pos-software-qatar",
    "key": "pos-software-qatar",
    "code": "QA",
    "country": "Qatar",
    "flag": "🇶🇦",
    "role": "Middle East",
    "currency": "QAR",
    "currencySymbol": "QR",
    "regionTag": "Middle East",
    "sampleSale": "3,150 QAR",
    "complianceName": "Qatar GTA Tax & Billing",
    "complianceSub": "Configure relevant Qatar GTA fields, bilingual receipt printing and checkout workflows for your operation.",
    "complianceBadges": [
      "Qatar GTA field configuration",
      "Qatari Riyal Native",
      "Arabic/English Invoicing",
      "Multi-Store Cloud Sync"
    ],
    "meta": {
      "title": "Point of Sale in Qatar | POS Qatar | POS System Qatar",
      "description": "Looking for best POS system in Qatar? Our cloud POS and mobile POS help businesses to manage sales easily. Try Point of sale in Qatar now!"
    },
    "hero": {
      "h1": "Point of Sale in Qatar | Cloud POS System Qatar",
      "subtitle": "Struggling with manual billing, messy inventory and disconnected tools? Hulm fixes it with a cloud POS system Qatar businesses can run anywhere, bringing your sales, inventory, customers and reports into one reliable point of sale in Qatar.",
      "rating": "4.9/5",
      "reviewsCount": "100+ Verified Businesses",
      "uptime": "99.9%"
    },
    "copy": {
      "overviewHeading": "POS System Qatar: Built for Businesses in Doha and Beyond",
      "overview": [
        "Running a business in Qatar requires more than a billing screen. You need a complete POS system Qatar owners can use to see what is selling, what is in stock and how customers are buying, in real time. Hulm is cloud POS Qatar businesses can open in any web browser, from a cafe in Doha to a retail branch in Al Wakrah or Lusail.",
        "As POS software Qatar retailers, restaurants, salons and bakeries use every day, Hulm records sales in Qatari riyals (QAR), prints bilingual Arabic/English receipts and lets you configure tax fields to the General Tax Authority (GTA) requirements that apply to your business."
      ],
      "whyHeading": "Why Businesses in Qatar Need a Point of Sale System",
      "whyIntro": "Busy counters in Doha cannot wait for manual billing. These are the problems a modern POS Qatar setup solves.",
      "featuresHeading": "Point of Sale POS Software Features for Qatar",
      "featuresIntro": "Run sales, inventory, customers and reporting from one place with an all-in-one cloud POS solution designed to simplify operations and support growth.",
      "benefitsHeading": "Benefits of Using Hulm Point of Sale Software in Qatar",
      "benefitsIntro": "Hulm is a dependable POS Qatar solution built for real business challenges. Designed for businesses that need a reliable POS system Qatar teams can learn quickly, it goes beyond basic billing to help you operate efficiently and grow with confidence.",
      "whyChooseHeading": "Why Businesses Choose Hulm POS System in Qatar",
      "whyChooseIntro": "Our goal is simple: a powerful and reliable POS system Qatar businesses can depend on every day, combining usability, control and performance in one point of sale in Qatar.",
      "industriesIntro": "Tailored POS workflows for retail stores, restaurants, cafes, bakeries, salons and other businesses across Qatar.",
      "faqHeading": "POS System Qatar: Frequently Asked Questions",
      "faqIntro": "Answers on cloud access, Qatari riyal pricing, bilingual receipts and tax settings with Hulm in Qatar."
    },
    "challenges": [
      {
        "title": "Manual Billing & Checkout Delays",
        "problem": "Cashiers struggling with manual entries and long queues at peak hours in Doha's malls, cafes and restaurants.",
        "solution": "Barcode scanning, receipt generation and multi-tender payment workflows in one checkout."
      },
      {
        "title": "Inventory Desynchronization",
        "problem": "Stockouts during peak demand, forgotten expiration dates, and untracked stock transfers between warehouse and counters.",
        "solution": "Real-time automated inventory tracking with automated low-stock reorder triggers and multi-warehouse sync."
      },
      {
        "title": "Tax Settings & Bilingual Receipts",
        "problem": "Receipts that cannot show the details your business needs in Arabic and English, and tax settings that are hard to change when requirements change.",
        "solution": "Configuration support for Qatar GTA tax and billing requirements, including the agreed invoice and reporting workflow."
      }
    ],
    "features": [
      {
        "title": "POS Dashboard & Fast Checkout",
        "description": "Use a streamlined dashboard to select items, apply discounts, scan barcodes and complete QAR transactions in seconds.",
        "icon": "LayoutDashboard",
        "highlight": "Faster Billing"
      },
      {
        "title": "Real-Time Inventory Tracking",
        "description": "Monitor live stock counts, warehouse distributions, and receive low-stock alerts automatically inside the cloud POS system.",
        "icon": "Boxes",
        "highlight": "Fewer Stockouts"
      },
      {
        "title": "Customer Management & Loyalty",
        "description": "Build detailed customer profiles, track purchase history, and run loyalty programs for customers across Qatar.",
        "icon": "Users",
        "highlight": "360° CRM"
      },
      {
        "title": "Catalog & Product Control",
        "description": "Add, edit, or categorize thousands of items with ease. Set variants, modifiers, and multi-currency pricing from one central dashboard.",
        "icon": "FolderKanban",
        "highlight": "Large Catalogues"
      },
      {
        "title": "Smart Product Categories",
        "description": "Organize your catalog by department, brand, or seasonal collections for rapid cashier navigation and intuitive reporting.",
        "icon": "Layers",
        "highlight": "Visual Navigation"
      },
      {
        "title": "High-Speed Barcode Scanning",
        "description": "Connect supported wireless, Bluetooth and USB barcode scanners to the checkout workflow.",
        "icon": "ScanLine",
        "highlight": "Product Lookup"
      },
      {
        "title": "Dark & Light Mode Interface",
        "description": "Work comfortably in any retail or restaurant lighting environment with an eye-friendly, modern user interface.",
        "icon": "Monitor",
        "highlight": "Modern UI"
      },
      {
        "title": "Cloud-Based 24/7 Access",
        "description": "Access business sales, reports, and branch performance anywhere, anytime from your smartphone, tablet, or laptop.",
        "icon": "Cloud",
        "highlight": "Cloud-Synced"
      }
    ],
    "benefits": [
      "Fast checkout and improved customer experience at every register",
      "Real-time inventory tracking to eliminate stock discrepancies across Qatar",
      "Monitors sales velocity to optimize pricing, promotions, and replenishment",
      "Simplified expense tracking and profit margin calculations for better budgeting",
      "Efficient employee shift scheduling and cashier performance monitoring",
      "Strengthens vendor relationships with automated purchase orders and ledger records",
      "Configured invoicing workflow for Qatar GTA tax and billing requirements",
      "Detailed executive reports and analytics for high-confidence decision making",
      "Centralized multi-location control to manage all your branches from one screen",
      "Fast service with personalized customer reward points for repeat footfall"
    ],
    "whyChoose": [
      "User-Friendly Modern Design",
      "Connected Business Modules",
      "Universal Barcode Scanner Support",
      "Dedicated Support on WhatsApp & Phone",
      "Cloud Accessibility Anywhere",
      "Runs in Any Web Browser",
      "Customizable for Every Industry",
      "Configured for Regional Tax Rules",
      "Multi-Location Central Control",
      "Role-Based User Access",
      "Real-Time Analytics & Profit Insights",
      "Customer Purchase History & CRM",
      "Cost-Effective Pricing Plans",
      "Scalable Architecture for Growth",
      "Minimal Staff Training Required"
    ],
    "faqs": [
      {
        "question": "Is Hulm a cloud POS system Qatar businesses can use from anywhere?",
        "answer": "Yes. Hulm runs in any web browser, so owners can check sales, stock and branch reports from a phone, tablet or laptop. It is a cloud POS and needs an internet connection at the counter, so we recommend a backup connection such as a mobile hotspot."
      },
      {
        "question": "What is the best POS system in Doha, Qatar?",
        "answer": "The best point of sale system for a Doha business combines fast QAR billing, Arabic/English receipts, live inventory and multi-branch reporting. Hulm is cloud POS software that businesses in Qatar can open in any web browser."
      },
      {
        "question": "Does Hulm support Qatari riyal pricing and Arabic/English receipts?",
        "answer": "Yes. Sales and reports are kept in Qatari riyals (QAR), and bilingual Arabic/English receipt and invoice layouts can be configured for your printer."
      },
      {
        "question": "How are tax settings configured in Qatar?",
        "answer": "Tax settings in Hulm are configurable, so the fields and rates that apply to your business under Qatar General Tax Authority (GTA) requirements are set up during implementation and can be updated if those requirements change. Confirm what applies to your business with a qualified adviser."
      },
      {
        "question": "Can I manage branches across Doha and other cities?",
        "answer": "Yes. Multi-location control shows stock, sales and reports for every branch on one dashboard, with user roles controlling what each team can access."
      },
      {
        "question": "Is a cloud POS system in Qatar secure?",
        "answer": "Hulm runs over encrypted HTTPS connections, with user roles and permissions controlling staff access. Card payments are processed by your payment provider. Ask the team for current security details for your deployment."
      },
      {
        "question": "Cloud vs traditional point of sale software in Qatar: which is better?",
        "answer": "Cloud point of sale software gives you remote access to sales and stock, automatic updates and lower upfront costs. Hulm needs an internet connection, so keep a mobile hotspot as backup. A traditional on-premise POS only suits sites with no reliable internet."
      },
      {
        "question": "What hardware do I need for a POS system in Doha?",
        "answer": "Any PC, laptop or tablet with a modern web browser runs the Hulm POS system. Add a receipt printer, barcode scanner, cash drawer or label printer as your counter needs; standard POS hardware integrates easily. If you accept cards, use the card terminal from your bank or payment provider."
      }
    ]
  }
};

export const COMPLIANCE_DATA = {
  "zatca": {
    "slug": "zatca",
    "title": "ZATCA-Compliant POS Software | E-Invoicing for KSA",
    "metaDesc": "Meet ZATCA Phase 1 & 2 requirements with Hulm's e-invoicing POS. QR codes, real-time reporting, and FATOORA integration for Saudi businesses.",
    "h1": "ZATCA-Compliant POS Solution for Saudi Arabia",
    "subtitle": "Connect Hulm POS with the ZATCA e-invoicing (FATOORA) workflow. The setup can support Phase 1 and Phase 2 requirements based on the configuration confirmed for your business.",
    "country": "Saudi Arabia",
    "flag": "🇸🇦",
    "badge": "ZATCA Phase 1 & 2 Setup Support",
    "seo": {
      "pillarsHeading": "Everything you need for ZATCA Phase 1 & 2 compliance",
      "pillarsIntro": "Hulm's ZATCA-compliant POS software covers e-invoice generation, QR codes and the FATOORA connection. The final setup depends on your registration, credentials and validation before activation.",
      "stepsHeading": "ZATCA e-invoicing integration in 4 simple steps",
      "stepsIntro": "Move your Saudi business to compliant e-invoicing without disrupting daily sales.",
      "faqHeading": "ZATCA e-invoicing FAQs",
      "audience": null,
      "related": {
        "heading": "Related POS pages",
        "links": [
          { "label": "POS software in KSA", "href": "/pos-software-ksa/" },
          { "label": "POS software in UAE", "href": "/pos-software-uae/" },
          { "label": "POS system in Qatar", "href": "/pos-software-qatar/" },
          { "label": "POS features", "href": "/features/" },
          { "label": "Inventory management", "href": "/inventory-management/" },
          { "label": "Reporting module", "href": "/reporting-module/" },
          { "label": "Integrations", "href": "/integration/" }
        ]
      },
      "faqs": [
        { "q": "What is ZATCA e-invoicing?", "a": "ZATCA e-invoicing (FATOORA) is Saudi Arabia's requirement to issue and store tax invoices electronically, with a QR code on simplified invoices and, in Phase 2, integration with the ZATCA platform." },
        { "q": "What is the difference between ZATCA Phase 1 and Phase 2?", "a": "Phase 1 covers the generation and storage of electronic invoices. Phase 2 introduces integration with the FATOORA platform in scheduled waves. Confirm the current requirements and your onboarding wave directly with ZATCA or a qualified adviser." },
        { "q": "Can Hulm POS support a ZATCA Phase 2 setup?", "a": "Hulm can support a ZATCA e-invoicing workflow. Readiness depends on the business requirements, technical configuration, credentials and validation completed before activation." },
        { "q": "How do I integrate my Saudi business with ZATCA via Hulm?", "a": "The Hulm team helps map the required business credentials, invoice fields and integration steps, then validates the agreed configuration before activation." },
        { "q": "Does the POS print QR codes on invoices?", "a": "Yes. Configured simplified tax invoices include the QR-code information required by ZATCA." },
        { "q": "Does Hulm POS support bilingual receipts in Arabic and English?", "a": "Bilingual invoice layouts can be configured. Confirm the mandatory fields, language requirements and printer setup during implementation." }
      ]
    },
    "keyPoints": [
      {
        "title": "Phase 1: Generation Phase",
        "desc": "Configure generation and storage of electronic tax invoices, simplified invoices and required QR-code information based on the approved setup."
      },
      {
        "title": "Phase 2: Integration Phase (FATOORA)",
        "desc": "Support a configured connection to the ZATCA FATOORA workflow, including relevant XML, clearance or reporting requirements."
      },
      {
        "title": "Invoice Record Controls",
        "desc": "Use sequential invoice counters and configured cryptographic controls where required by the implementation."
      },
      {
        "title": "Arabic & English Invoicing",
        "desc": "Configure bilingual invoices, relevant VAT fields, customer VAT information and supported thermal receipt formats."
      }
    ],
    "steps": [
      {
        "step": "01",
        "title": "Requirements Review",
        "desc": "Configure your company tax details, CR number, and VAT registration in the Hulm dashboard."
      },
      {
        "step": "02",
        "title": "Connect Systems",
        "desc": "Authenticate with ZATCA through secure CSID onboarding and cryptographic digital certificates."
      },
      {
        "step": "03",
        "title": "Data Migration",
        "desc": "Import agreed product catalogue, category and opening inventory information using the confirmed migration process."
      },
      {
        "step": "04",
        "title": "Go Live",
        "desc": "Issue configured electronic invoices with the required QR-code information."
      }
    ]
  },
  "fbr-integrated-pos-pakistan": {
    "slug": "fbr-integrated-pos-pakistan",
    "title": "FBR Integrated POS Software in Pakistan | Hulm POS",
    "metaDesc": "Get FBR-compliant POS with automated tax invoicing, QR codes, and real-time reporting. Free FBR integration setup for retailers across Pakistan.",
    "h1": "Best FBR Integrated POS Software in Pakistan",
    "subtitle": "Hulm is FBR integrated POS software for Pakistan: connect eligible sales with the FBR invoicing workflow and print an FBR invoice number and QR code on every receipt. Our team helps confirm the registration, invoice fields and credentials your business needs.",
    "country": "Pakistan",
    "flag": "🇵🇰",
    "badge": "FBR Tier-1 Setup Support",
    "seo": {
      "pillarsHeading": "FBR POS integration in Pakistan: what the setup supports",
      "pillarsIntro": "Hulm's FBR integrated POS software connects eligible sales to the FBR workflow, so each receipt can carry an FBR invoice number and QR code. The final setup depends on your registration, credentials and validation before activation.",
      "stepsHeading": "How FBR POS invoicing works in four steps",
      "stepsIntro": "Get FBR-integrated invoicing running without disrupting daily sales at the counter.",
      "faqHeading": "FBR POS integration FAQs",
      "audience": {
        "heading": "Who should integrate FBR POS",
        "text": "Tier-1 retailers and other businesses notified by FBR, from retail stores and restaurants to pharmacies, bakeries and ecommerce sellers, can run FBR-integrated invoices from the same POS system they use for sales and inventory.",
        "links": [
          { "label": "Retail store POS", "href": "/industries/retail-store/" },
          { "label": "Restaurant POS", "href": "/industries/restaurant-pos/" },
          { "label": "Pharmacy POS", "href": "/industries/pharmacy-store/" },
          { "label": "Bakery POS", "href": "/industries/bakery-pos-system/" },
          { "label": "Clothing store POS", "href": "/industries/clothing-store/" },
          { "label": "Electric store POS", "href": "/industries/electric-store/" },
          { "label": "Ecommerce store", "href": "/website/" }
        ]
      },
      "related": {
        "heading": "Related pages",
        "links": [
          { "label": "POS pricing", "href": "/pricing/" },
          { "label": "POS features", "href": "/features/" },
          { "label": "Inventory management", "href": "/inventory-management/" },
          { "label": "Reporting module", "href": "/reporting-module/" },
          { "label": "POS hardware", "href": "/pos-hardware/" },
          { "label": "POS software in Karachi", "href": "/pos-software-karachi/" },
          { "label": "POS software in Lahore", "href": "/pos-software-lahore/" },
          { "label": "POS software in Islamabad", "href": "/pos-software-islamabad/" },
          { "label": "What is POS?", "href": "/blog/what-is-pos/" }
        ]
      },
      "faqs": [
        { "q": "What is an FBR integrated POS system?", "a": "An FBR integrated POS system reports eligible sales to the Federal Board of Revenue and prints an FBR invoice number and QR code on each receipt, so customers can verify the invoice." },
        { "q": "What is FBR Tier-1 POS integration?", "a": "Pakistan requires certain businesses, including applicable Tier-1 retailers, to integrate their sales systems with FBR. Confirm whether the requirement applies to your business with FBR or a qualified tax adviser." },
        { "q": "Does Hulm POS generate verifiable FBR QR code receipts?", "a": "Yes. Hulm supports FBR invoice-number and QR-code workflows after the required business registration, credentials and integration configuration are confirmed." },
        { "q": "Is FBR integration included in Hulm POS plans?", "a": "FBR integration is available with every Hulm POS plan, and the team supports the setup. Plans start at PKR 2,500 per month.", "link": { "label": "POS software price in Pakistan", "href": "/pricing/" } },
        { "q": "How long does FBR POS integration take?", "a": "Timing depends on your FBR registration and POS ID. Once credentials are ready, the Hulm team pairs the system, maps tax rates and validates invoicing before go-live." },
        { "q": "What happens if the internet goes down?", "a": "Hulm is a cloud POS and does not have an offline mode, so sales and FBR invoices need an internet connection. We recommend a backup connection, such as a mobile hotspot, at the counter." },
        { "q": "Does Hulm POS support provincial revenue authorities?", "a": "Provincial requirements can differ. Share the relevant authority (SRB, PRA, KPRA or BRA) and business registration details so Hulm can confirm the configuration and integration scope." }
      ]
    },
    "keyPoints": [
      {
        "title": "Sales Reporting Connection",
        "desc": "Connect eligible sales with the FBR workflow and print the configured invoice number on customer receipts after activation."
      },
      {
        "title": "Verifiable QR Code Invoicing",
        "desc": "Include the configured QR-code information so customers can use the applicable FBR verification process."
      },
      {
        "title": "Always-Connected Invoicing",
        "desc": "Invoices are reported through your internet connection, so plan a backup connection (such as a mobile hotspot) so FBR invoicing continues if broadband drops."
      },
      {
        "title": "Provincial Tax Authority Support",
        "desc": "Review relevant SRB, PRA, BRA or KPRA invoice and tax requirements as part of the implementation scope."
      }
    ],
    "steps": [
      {
        "step": "01",
        "title": "FBR POS Registration",
        "desc": "We assist with registering your POS terminal on the Iris portal and obtaining your POS ID."
      },
      {
        "step": "02",
        "title": "System Pairing",
        "desc": "Enter your FBR POS credentials into Hulm to establish a secure, encrypted API bridge."
      },
      {
        "step": "03",
        "title": "Catalog Tax Mapping",
        "desc": "Map standard 18% sales tax, exemptions, or tier-specific rates across all your SKUs."
      },
      {
        "step": "04",
        "title": "Configured Billing Workflow",
        "desc": "Record sales through the configured FBR invoice and transaction workflow."
      }
    ]
  }
};

export const REGIONAL_LOCATIONS = [
  {
    code: "SA",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    role: "ZATCA Phase-2",
    region: "Middle East",
    href: "/pos-software-ksa/"
  },
  {
    code: "AE",
    country: "United Arab Emirates",
    flag: "🇦🇪",
    role: "Gulf Regional",
    region: "Gulf Regional",
    href: "/pos-software-uae/"
  },
  {
    code: "US",
    country: "United States",
    flag: "🇺🇸",
    role: "North America",
    region: "North America",
    href: "/pos-software-usa/"
  },
  {
    code: "QA",
    country: "Qatar",
    flag: "🇶🇦",
    role: "Middle East",
    region: "Middle East",
    href: "/pos-software-qatar/"
  }
];
