import type { CityPosConfig } from "@/components/local/city-pos/city-pos-page";

export const cityPosConfigs: Record<"karachi" | "lahore" | "islamabad", CityPosConfig> = {
  karachi: {
    slug: "karachi",
    city: "Karachi",
    path: "/pos-software-karachi/",
    metaTitle: "POS Software in Karachi from PKR 2,500/mo | Hulm POS",
    metaDescription:
      "Cloud POS in Karachi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 1-month free trial, no card.",
    ogAlt: "Hulm POS software checkout screen in Karachi",
    lastUpdatedDate: "December 3, 2026",
    lastUpdatedIso: "2026-12-03",
    hero: {
      eyebrow: "KARACHI POS FOR RETAIL, PHARMACY AND FOOD",
      h1: "POS Software in Karachi: All-in-One Cloud Point of Sale",
      intro:
        "Hulm POS is point of sale software in Karachi for shops, pharmacies, restaurants and clothing stores. Bill with a barcode scanner, track stock live, record Udhaar Khata and run every branch from one screen.",
      urduTagline: "Dukan ka billing aur stock software, Urdu aur English mein.",
      whatsappMessage: "Hi Hulm, I want to inquire about POS Software in Karachi.",
      demoTeamLabel: "Karachi team",
    },
    answerSummary: {
      heading: "What is the best POS software in Karachi?",
      body: "The best POS software in Karachi matches your trade. Shops and pharmacies need fast barcode billing, live stock, batch and expiry tracking and customer credit. Restaurants need kitchen tickets and SRB-ready invoices. Hulm POS covers all of these in one cloud system from PKR 2,500 a month, with Offline billing with auto cloud-sync and Urdu support from a Karachi team.",
      takeaway:
        "Choosing a POS in Karachi? Check price, FBR/SRB invoices, Udhaar Khata, branch control and local support.",
    },
    featuresSection: {
      heading: "All-in-one POS system for Karachi businesses",
      subheading: "Everything a counter needs, in one cloud dashboard.",
      taxFeatureDesc:
        "Print FBR invoice numbers and QR codes for eligible Tier-1 retailers, plus SRB-ready invoices for services.",
    },
    industriesSection: {
      heading: "POS for your business type in Karachi",
      restaurantDesc: "KOT, tables, takeaway, SRB invoices",
    },
    cloudSection: {
      heading: "Cloud based point of sale system in Karachi",
      subheading: "A cloud based point of sale in Karachi keeps your data online, not on one PC.",
      offlineNote:
        "Hulm POS keeps billing when the internet drops. Sales sync to the cloud automatically once you reconnect. Most Karachi stores also keep a 4G hotspot and a UPS on the counter PC.",
    },
    taxSection: {
      heading: "FBR and SRB invoices in Karachi",
      provincialCardTitle: "SRB (services)",
      provincialCardDesc:
        "Restaurants, cafes, caterers and salons: invoices with your SNTN and the Sindh service tax rate.",
      tableHeading: "FBR or SRB: which invoice do you need?",
      servicesUsually: "SRB (Sindh service tax)",
      servicesPrints: "Invoice with your SNTN and tax rate",
      disclaimer:
        "We check your tax category during onboarding. NTN, STRN and SNTN print with itemised tax on every receipt. Rules and rates change. Confirm your category with FBR/SRB or our team.",
    },
    pricingSection: {
      heading: "POS system price in Karachi",
      whatsappMessage: "Hi Hulm, I want to discuss POS pricing and multi-branch tiers for Karachi.",
    },
    comparisonSection: {
      heading: "Hulm POS vs other options in Karachi",
      taxRowLabel: "FBR / SRB invoices",
      supportRowLabel: "Karachi support",
      bestFor: "Karachi shops, pharmacies, restaurants and clothing stores that want local tax and Urdu support.",
    },
    multiBranchSection: {
      heading: "Multi-branch POS for Karachi",
      paragraph1:
        "Running outlets across Saddar, Clifton, Gulshan-e-Iqbal, and Gulistan-e-Johar should not require calling cashiers or cross-referencing messy spreadsheets at midnight.",
      firstBullet: "Central product catalogue synced across all Karachi outlets",
      visual: {
        city: "Karachi",
        imageSrc: "/images/local/karachi-multi-branch-hub.png",
        imageAlt:
          "Central Hulm POS Admin Panel managing 3 connected Karachi branches: Saddar, Clifton, and Gulshan-e-Iqbal",
        branches: ["Saddar", "Clifton", "Gulshan-e-Iqbal"],
        caption: "Central Cloud Account → Branch 1 (Saddar) • Branch 2 (Clifton) • Branch 3 (Gulshan)",
        subCaption:
          "Live inter-branch inventory transfers, shared customer credit ledgers, and consolidated daily analytics.",
      },
    },
    supportSection: {
      badge: "Karachi Office & Local Team",
      heading: "Local setup and support in Karachi",
      introPrefix: "Choosing a dependable",
      introStrong: "POS in Karachi",
      introSuffix:
        "ensures your counter operations receive responsive onboarding and prompt WhatsApp troubleshooting when questions arise. Our team is located right here in Karachi, providing dedicated setup assistance and cashier training.",
      hubsHeading: "Commercial & Retail Hubs Served Across Karachi",
      hubsBadge: "All Commercial Zones",
      localities: [
        "Gulistan-e-Johar",
        "Gulshan-e-Iqbal",
        "Saddar",
        "DHA (Defence)",
        "Clifton",
        "North Nazimabad",
        "Tariq Road",
        "Bahadurabad",
        "Korangi Industrial Area",
        "Federal B Area",
        "Nazimabad",
        "SITE Area",
        "PECHS",
        "Malir",
        "Shahrah-e-Faisal",
        "Zamzama Commercial",
      ],
      officeSubtitle: "C-27, Block 14, Gulistan-e-Johar, Karachi",
      whatsappMessage: "Hi Hulm, I want to connect with your Karachi POS team.",
    },
    caseStudiesSection: {
      eyebrow: "KARACHI CASE STUDIES",
      heading: "See how Karachi businesses run on Hulm POS",
      items: [
        {
          title: "Farhan Caterers, Karachi",
          industry: "Catering & Hospitality",
          metric: "3x Event Capacity",
          summary:
            "Moved from a diary and spreadsheets to Hulm POS for advance event bookings, guest-count ingredient costing, and tax-compliant billing.",
          href: "/pos-case-studies/farhan-caterers-pos-karachi/",
        },
        {
          title: "Metro Fresh Mart, Karachi",
          industry: "Supermarket & Grocery",
          metric: "25s Checkout",
          summary:
            "4-lane Gulshan-e-Iqbal supermarket connected digital weight scales, eliminated shift cash shortages, and cut queue time from 3+ minutes to 25 seconds.",
          href: "/pos-case-studies/metro-fresh-mart-pos-karachi/",
        },
        {
          title: "Apex Cellular Hub, Karachi",
          industry: "Mobile & Repair",
          metric: "IMEI Tracking",
          summary:
            "Replaced paper repair tags in Star City Mall, Saddar with dual-SIM IMEI serial tracking, technician job tickets, and FBR e-invoicing.",
          href: "/pos-case-studies/apex-cellular-hub-pos-karachi/",
        },
        {
          title: "Al-Zahra Jewellers, Karachi",
          industry: "Gold & Jewellery",
          metric: "FBR Tier-1 Ready",
          summary:
            "Automated dynamic daily bullion pricing, net-gold wastage formulas, and mandatory FBR digital tax invoicing on Tariq Road.",
          href: "/pos-case-studies/al-zahra-jewellers-pos-karachi/",
        },
        {
          title: "The Laptop Store, Karachi",
          industry: "Computer Retail",
          metric: "40% Faster Checkout",
          summary:
            "Replaced manual stock sheets across 1,200+ SKUs, sped up weekend billing by 40%, and reclaimed 2 days a month from manual FBR tax prep.",
          href: "/pos-case-studies/pos-system-for-retail-the-laptop-store/",
        },
        {
          title: "Real Tech System, Karachi",
          industry: "IT & Hardware Retail",
          metric: "< 1 Min Lookup",
          summary:
            "Linked digital receipts to customer records for instant warranty verification, cut accessory stockouts by 35%, and automated FBR reporting.",
          href: "/pos-case-studies/pos-system-for-real-tech-store/",
        },
        {
          title: "Elate CC Pvt Ltd, Karachi",
          industry: "Medical Equipment",
          metric: "99.4% On-Time Orders",
          summary:
            "Tracked batch numbers and expiry dates across thousands of medical SKUs with unified hospital order fulfillment and automated FBR invoicing.",
          href: "/pos-case-studies/implementing-pos-systems-for-medical-euquipment-industry/",
        },
      ],
    },
    faqSection: {
      heading: "POS software in Karachi: FAQ",
      items: [
        {
          q: "How much does POS software cost in Karachi?",
          a: "Hulm POS Starter is PKR 2,500/month (1 user, 1 branch). Growth is PKR 5,500/month (5 users, 2 branches). Business is PKR 11,000/month (10 users, 5 branches). Need 6+ branches? Get a custom quote. Hardware and sales tax are extra. 1-month free trial, no card.",
        },
        {
          q: "Which POS is best for a small shop in Karachi?",
          a: "One with barcode billing, live stock and Udhaar Khata that runs on the PC you already own. Hulm POS works in any browser on Windows, Mac or tablet.",
        },
        {
          q: "Do I need an FBR-integrated POS in Karachi?",
          a: "Tier-1 retailers, such as large shops and chains, must integrate with FBR. Check your category with FBR or our team during onboarding.",
        },
        {
          q: "Does Hulm POS support SRB invoices?",
          a: "Yes. Restaurants, cafes and caterers can print invoices with their SNTN and the applicable Sindh service tax rate.",
        },
        {
          q: "Does it work without internet or in load-shedding?",
          a: "Yes. Hulm POS keeps billing when the internet drops. Sales are saved on the device and sync to the cloud automatically once you reconnect. Keep a UPS for the PC and printer during load-shedding.",
        },
        {
          q: "What hardware do I need?",
          a: "A PC, Mac or tablet, an 80mm or 58mm thermal printer and a USB or wireless barcode scanner. A cash drawer is optional.",
        },
        {
          q: "Can I import my Excel product list?",
          a: "Yes. Send an .xlsx or .csv file with item names, barcodes, categories, cost and sale prices. We map the columns and test the import.",
        },
        {
          q: "Can I manage several branches from one POS?",
          a: "Yes. Growth supports 2 branches and Business supports 5. For 6+ branches, we quote a custom plan.",
        },
        {
          q: "Is Hulm POS available in Urdu?",
          a: "Yes. Use Hulm POS in Urdu or English and switch anytime.",
        },
        {
          q: "How long does setup take?",
          a: "Just sign up, sign in and open your dashboard. You can check out in 10 minutes.",
        },
        {
          q: "Is my data safe?",
          a: "Yes. Your data is stored on cloud-based storage.",
        },
        {
          q: "Is there free POS software in Karachi?",
          a: "Free tools exist but usually lack FBR/SRB invoices and local support. Hulm POS offers a 1-month free trial with no card, then plans from PKR 2,500/month.",
        },
        {
          q: "Can I move from Excel or another POS?",
          a: "Yes. Send your .xlsx or .csv and we map and test the import.",
        },
      ],
    },
    finalCta: {
      heading: "Ready to run your Karachi business from one cloud POS?",
      whatsappMessage:
        "Hi Hulm, I want to start a 1-month free trial or book a demo for my Karachi business.",
    },
    softwareFeatures: [
      "Barcode billing",
      "Inventory",
      "Udhaar Khata",
      "Multi-branch",
      "Offline billing with auto-sync",
      "Urdu and English interface",
      "FBR and SRB invoices",
    ],
  },

  lahore: {
    slug: "lahore",
    city: "Lahore",
    path: "/pos-software-lahore/",
    metaTitle: "POS Software in Lahore from PKR 2,500/mo | Hulm POS",
    metaDescription:
      "Cloud POS in Lahore in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 1-month free trial, no card.",
    ogAlt: "Hulm POS software checkout screen in Lahore",
    lastUpdatedDate: "December 3, 2026",
    lastUpdatedIso: "2026-12-03",
    hero: {
      eyebrow: "LAHORE POS FOR RETAIL, PHARMACY AND FOOD",
      h1: "POS Software in Lahore: All-in-One Cloud Point of Sale",
      intro:
        "Hulm POS is point of sale software in Lahore for shops, pharmacies, restaurants and clothing stores. Bill with a barcode scanner, track stock live, record Udhaar Khata and run every branch from one screen.",
      urduTagline: "Dukan ka billing aur stock software, Urdu aur English mein.",
      whatsappMessage: "Hi Hulm, I want to inquire about POS Software in Lahore.",
      demoTeamLabel: "onboarding team",
    },
    answerSummary: {
      heading: "What is the best POS software in Lahore?",
      body: "The best POS software in Lahore matches your trade. Shops and pharmacies need fast barcode billing, live stock, batch and expiry tracking and customer credit. Restaurants need kitchen tickets and PRA-ready invoices. Hulm POS covers all of these in one cloud system from PKR 2,500 a month, with Offline billing with auto cloud-sync and Urdu support from our dedicated team.",
      takeaway:
        "Choosing a POS in Lahore? Check price, FBR/PRA invoices, Udhaar Khata, branch control and responsive Urdu support.",
    },
    featuresSection: {
      heading: "All-in-one POS system for Lahore businesses",
      subheading: "Everything a counter needs, in one cloud dashboard.",
      taxFeatureDesc:
        "Print FBR invoice numbers and QR codes for eligible Tier-1 retailers, plus PRA-ready invoices for services.",
    },
    industriesSection: {
      heading: "POS for your business type in Lahore",
      restaurantDesc: "KOT, tables, takeaway, PRA invoices",
    },
    cloudSection: {
      heading: "Cloud based point of sale system in Lahore",
      subheading: "A cloud based point of sale in Lahore keeps your data online, not on one PC.",
      offlineNote:
        "Hulm POS keeps billing when the internet drops. Sales sync to the cloud automatically once you reconnect. Most Lahore stores also keep a 4G hotspot and a UPS on the counter PC.",
    },
    taxSection: {
      heading: "FBR and PRA invoices in Lahore",
      provincialCardTitle: "PRA (services)",
      provincialCardDesc:
        "Restaurants, cafes, caterers and salons: invoices with your PNTN and the Punjab service tax rate.",
      tableHeading: "FBR or PRA: which invoice do you need?",
      servicesUsually: "PRA (Punjab service tax)",
      servicesPrints: "Invoice with your PNTN and tax rate",
      disclaimer:
        "We check your tax category during onboarding. NTN, STRN and PNTN print with itemised tax on every receipt. Rules and rates change. Confirm your category with FBR/PRA or our team.",
    },
    pricingSection: {
      heading: "POS system price in Lahore",
      whatsappMessage: "Hi Hulm, I want to discuss POS pricing and multi-branch tiers for Lahore.",
    },
    comparisonSection: {
      heading: "Hulm POS vs other options in Lahore",
      taxRowLabel: "FBR / PRA invoices",
      supportRowLabel: "Lahore support",
      bestFor: "Lahore shops, pharmacies, restaurants and clothing stores that want local tax and Urdu support.",
    },
    multiBranchSection: {
      heading: "Multi-branch POS for Lahore",
      paragraph1:
        "Running outlets across Gulberg, DHA, MM Alam Road, and Johar Town should not require calling cashiers or cross-referencing messy spreadsheets at midnight.",
      firstBullet: "Central product catalogue synced across all Lahore outlets",
      visual: {
        city: "Lahore",
        imageAlt:
          "Central Hulm POS Admin Panel managing 3 connected Lahore branches: Gulberg, DHA, and Johar Town",
        branches: ["Gulberg", "DHA Lahore", "Johar Town"],
        caption: "Central Cloud Account → Branch 1 (Gulberg) • Branch 2 (DHA) • Branch 3 (Johar Town)",
        subCaption:
          "Live inter-branch inventory transfers, shared customer credit ledgers, and consolidated daily analytics.",
      },
    },
    supportSection: {
      badge: "Remote Onboarding & Urdu Support",
      heading: "Setup and support in Lahore",
      introPrefix: "Choosing a dependable",
      introStrong: "POS in Lahore",
      introSuffix:
        "ensures your counter operations receive responsive onboarding and prompt WhatsApp troubleshooting when questions arise. Our team supports Lahore businesses with guided remote setup, Excel catalogue import, and Urdu cashier training.",
      hubsHeading: "Commercial & Retail Hubs Served Across Lahore",
      hubsBadge: "All Commercial Zones",
      localities: [
        "Gulberg",
        "MM Alam Road",
        "DHA (Defence)",
        "Johar Town",
        "Liberty Market",
        "Hafeez Centre",
        "Hall Road",
        "Badami Bagh",
        "Model Town",
        "Faisal Town",
        "Anarkali Bazaar",
        "Mall Road",
        "Bahria Town",
        "Wapda Town",
        "Shahdara",
        "Ichhra",
      ],
      officeSubtitle: "Karachi HQ · Serving Lahore Remotely",
      whatsappMessage: "Hi Hulm, I want to connect with your team for POS software in Lahore.",
    },
    caseStudiesSection: {
      eyebrow: "LAHORE CASE STUDIES",
      heading: "See how Lahore businesses run on Hulm POS",
      items: [
        {
          title: "Khaas Pret & Apparel, Lahore",
          industry: "Apparel & Fashion Retail",
          metric: "3.5x Faster Checkout",
          summary:
            "Streamlined size/color variant matrices across MM Alam Road and Packages Mall, cut peak Eid checkout queues by 3.5x, and automated FBR Tier-1 e-invoicing.",
          href: "/pos-case-studies/khaas-pret-apparel-pos-lahore/",
        },
        {
          title: "Al-Madina Auto Parts, Lahore",
          industry: "Automotive Spare Parts",
          metric: "< 5 Sec Lookup",
          summary:
            "Indexed 14,000+ OEM part numbers in Badami Bagh, digitized mechanic Khata ledgers across 2 godowns, and automated FBR invoicing.",
          href: "/pos-case-studies/al-madina-auto-parts-pos-lahore/",
        },
      ],
    },
    faqSection: {
      heading: "POS software in Lahore: FAQ",
      items: [
        {
          q: "How much does POS software cost in Lahore?",
          a: "Hulm POS Starter is PKR 2,500/month (1 user, 1 branch). Growth is PKR 5,500/month (5 users, 2 branches). Business is PKR 11,000/month (10 users, 5 branches). Need 6+ branches? Get a custom quote. Hardware and sales tax are extra. 1-month free trial, no card.",
        },
        {
          q: "Which POS is best for a small shop in Lahore?",
          a: "One with barcode billing, live stock and Udhaar Khata that runs on the PC you already own. Hulm POS works in any browser on Windows, Mac or tablet.",
        },
        {
          q: "Do I need an FBR-integrated POS in Lahore?",
          a: "Tier-1 retailers, such as large shops, mall outlets and chains, must integrate with FBR. Check your category with FBR or our team during onboarding.",
        },
        {
          q: "Does Hulm POS support PRA invoices?",
          a: "Yes. Restaurants, cafes and caterers in Lahore can print invoices with their PNTN and the applicable Punjab service tax rate.",
        },
        {
          q: "Does it work without internet or in load-shedding?",
          a: "Yes. Hulm POS keeps billing when the internet drops. Sales are saved on the device and sync to the cloud automatically once you reconnect. Keep a UPS for the PC and printer during load-shedding.",
        },
        {
          q: "What hardware do I need?",
          a: "A PC, Mac or tablet, an 80mm or 58mm thermal printer and a USB or wireless barcode scanner. A cash drawer is optional.",
        },
        {
          q: "Can I import my Excel product list?",
          a: "Yes. Send an .xlsx or .csv file with item names, barcodes, categories, cost and sale prices. We map the columns and test the import.",
        },
        {
          q: "Can I manage several branches from one POS?",
          a: "Yes. Growth supports 2 branches and Business supports 5. For 6+ branches, we quote a custom plan.",
        },
        {
          q: "Is Hulm POS available in Urdu?",
          a: "Yes. Use Hulm POS in Urdu or English and switch anytime.",
        },
        {
          q: "How long does setup take?",
          a: "Just sign up, sign in and open your dashboard. You can check out in 10 minutes.",
        },
        {
          q: "Is my data safe?",
          a: "Yes. Your data is stored on cloud-based storage.",
        },
        {
          q: "Is there free POS software in Lahore?",
          a: "Free tools exist but usually lack FBR/PRA invoices and local support. Hulm POS offers a 1-month free trial with no card, then plans from PKR 2,500/month.",
        },
        {
          q: "Can I move from Excel or another POS?",
          a: "Yes. Send your .xlsx or .csv and we map and test the import.",
        },
      ],
    },
    finalCta: {
      heading: "Ready to run your Lahore business from one cloud POS?",
      whatsappMessage:
        "Hi Hulm, I want to start a 1-month free trial or book a demo for my Lahore business.",
    },
    softwareFeatures: [
      "Barcode billing",
      "Inventory",
      "Udhaar Khata",
      "Multi-branch",
      "Offline billing with auto-sync",
      "Urdu and English interface",
      "FBR and PRA invoices",
    ],
  },

  islamabad: {
    slug: "islamabad",
    city: "Islamabad",
    path: "/pos-software-islamabad/",
    metaTitle: "POS Software in Islamabad from PKR 2,500/mo | Hulm POS",
    metaDescription:
      "Cloud POS in Islamabad & Rawalpindi in Urdu & English. Barcode billing, inventory, Udhaar Khata, works offline. 1-month free trial, no card.",
    ogAlt: "Hulm POS software checkout screen in Islamabad",
    lastUpdatedDate: "December 3, 2026",
    lastUpdatedIso: "2026-12-03",
    hero: {
      eyebrow: "ISLAMABAD & RAWALPINDI POS FOR RETAIL, PHARMACY AND FOOD",
      h1: "POS Software in Islamabad: All-in-One Cloud Point of Sale",
      intro:
        "Hulm POS is point of sale software in Islamabad and Rawalpindi for shops, pharmacies, restaurants and clothing stores. Bill with a barcode scanner, track stock live, record Udhaar Khata and run every branch from one screen.",
      urduTagline: "Dukan ka billing aur stock software, Urdu aur English mein.",
      whatsappMessage: "Hi Hulm, I want to inquire about POS Software in Islamabad.",
      demoTeamLabel: "onboarding team",
    },
    answerSummary: {
      heading: "What is the best POS software in Islamabad?",
      body: "The best POS software in Islamabad matches your trade. Shops and pharmacies need fast barcode billing, live stock, batch and expiry tracking and customer credit. Restaurants need kitchen tickets and ICT/FBR or PRA-ready invoices across the twin cities. Hulm POS covers all of these in one cloud system from PKR 2,500 a month, with Offline billing with auto cloud-sync and Urdu support from our dedicated team.",
      takeaway:
        "Choosing a POS in Islamabad? Check price, FBR/ICT & PRA invoices, Udhaar Khata, branch control and responsive Urdu support.",
    },
    featuresSection: {
      heading: "All-in-one POS system for Islamabad businesses",
      subheading: "Everything a counter needs, in one cloud dashboard.",
      taxFeatureDesc:
        "Print FBR invoice numbers and QR codes for eligible Tier-1 retailers, plus ICT service tax invoices in Islamabad and PRA invoices in Rawalpindi.",
    },
    industriesSection: {
      heading: "POS for your business type in Islamabad",
      restaurantDesc: "KOT, tables, takeaway, ICT / PRA invoices",
    },
    cloudSection: {
      heading: "Cloud based point of sale system in Islamabad",
      subheading: "A cloud based point of sale in Islamabad keeps your data online, not on one PC.",
      offlineNote:
        "Hulm POS keeps billing when the internet drops. Sales sync to the cloud automatically once you reconnect. Most Islamabad and Rawalpindi stores also keep a 4G hotspot and a UPS on the counter PC.",
    },
    taxSection: {
      heading: "FBR, ICT and PRA invoices in Islamabad and Rawalpindi",
      provincialCardTitle: "ICT & PRA (services)",
      provincialCardDesc:
        "Restaurants, cafes, caterers and salons: invoices with your NTN/PNTN and the Islamabad (ICT) or Rawalpindi (PRA) service tax rate.",
      tableHeading: "FBR, ICT or PRA: which invoice do you need?",
      servicesUsually: "FBR (ICT) or PRA (Rawalpindi)",
      servicesPrints: "Invoice with your NTN/PNTN and tax rate",
      disclaimer:
        "We check your tax category during onboarding. NTN, STRN and PNTN print with itemised tax on every receipt. Rules and rates change. Confirm your category with FBR/PRA or our team.",
    },
    pricingSection: {
      heading: "POS system price in Islamabad",
      whatsappMessage:
        "Hi Hulm, I want to discuss POS pricing and multi-branch tiers for Islamabad & Rawalpindi.",
    },
    comparisonSection: {
      heading: "Hulm POS vs other options in Islamabad",
      taxRowLabel: "FBR / ICT / PRA invoices",
      supportRowLabel: "Islamabad support",
      bestFor:
        "Islamabad and Rawalpindi shops, pharmacies, restaurants and clothing stores that want local tax and Urdu support.",
    },
    multiBranchSection: {
      heading: "Multi-branch POS for Islamabad & Rawalpindi",
      paragraph1:
        "Running outlets across Blue Area, F-7 Markaz, F-10, and Saddar Rawalpindi should not require calling cashiers or cross-referencing messy spreadsheets at midnight.",
      firstBullet: "Central product catalogue synced across all Islamabad & Rawalpindi outlets",
      visual: {
        city: "Islamabad",
        imageAlt:
          "Central Hulm POS Admin Panel managing 3 connected twin-city branches: Blue Area, F-7 Markaz, and Saddar Rawalpindi",
        branches: ["Blue Area", "F-7 Markaz", "Saddar (RWP)"],
        caption: "Central Cloud Account → Branch 1 (Blue Area) • Branch 2 (F-7 Markaz) • Branch 3 (Saddar RWP)",
        subCaption:
          "Live inter-branch inventory transfers, shared customer credit ledgers, and consolidated daily analytics.",
      },
    },
    supportSection: {
      badge: "Remote Onboarding & Urdu Support",
      heading: "Setup and support in Islamabad",
      introPrefix: "Choosing a dependable",
      introStrong: "POS in Islamabad",
      introSuffix:
        "ensures your counter operations receive responsive onboarding and prompt WhatsApp troubleshooting when questions arise. Our team supports Islamabad and Rawalpindi businesses with guided remote setup, Excel catalogue import, and Urdu cashier training.",
      hubsHeading: "Commercial & Retail Hubs Served Across Islamabad & Rawalpindi",
      hubsBadge: "All Twin-City Zones",
      localities: [
        "Blue Area",
        "F-6 Markaz (Super)",
        "F-7 Markaz (Jinnah Super)",
        "F-10 Markaz",
        "F-11 Markaz",
        "G-9 Markaz",
        "G-11 Markaz",
        "I-8 Markaz",
        "DHA Islamabad",
        "Bahria Town",
        "Gulberg Greens",
        "E-11",
        "Saddar (Rawalpindi)",
        "Commercial Market (RWP)",
        "Chaklala Scheme III",
        "Centaurus & Giga Mall",
      ],
      officeSubtitle: "Karachi HQ · Serving Islamabad & Rawalpindi Remotely",
      whatsappMessage: "Hi Hulm, I want to connect with your team for POS software in Islamabad.",
    },
    caseStudiesSection: {
      eyebrow: "ISLAMABAD CASE STUDIES",
      heading: "See how Islamabad businesses run on Hulm POS",
      items: [
        {
          title: "CarePlus Pharmacy, Islamabad",
          industry: "Pharmacy & Healthcare",
          metric: "45% Less Expiry Loss",
          summary:
            "Tracked 6,500+ pharmaceutical SKUs with batch and expiry alerts in Blue Area, added box/strip unit billing, and cut expired medicine losses by 45%.",
          href: "/pos-case-studies/careplus-pharmacy-pos-islamabad/",
        },
        {
          title: "Smash & Grill, Islamabad",
          industry: "Quick-Service Restaurant",
          metric: "75s Ticket Time",
          summary:
            "Connected Beverly Centre and F-7 Markaz kitchens with dual KDS screens, unified Foodpanda and dine-in orders, and automated FBR billing.",
          href: "/pos-case-studies/smash-and-grill-burger-pos-islamabad/",
        },
      ],
    },
    faqSection: {
      heading: "POS software in Islamabad: FAQ",
      items: [
        {
          q: "How much does POS software cost in Islamabad?",
          a: "Hulm POS Starter is PKR 2,500/month (1 user, 1 branch). Growth is PKR 5,500/month (5 users, 2 branches). Business is PKR 11,000/month (10 users, 5 branches). Need 6+ branches? Get a custom quote. Hardware and sales tax are extra. 1-month free trial, no card.",
        },
        {
          q: "Which POS is best for a small shop in Islamabad?",
          a: "One with barcode billing, live stock and Udhaar Khata that runs on the PC you already own. Hulm POS works in any browser on Windows, Mac or tablet.",
        },
        {
          q: "Do I need an FBR-integrated POS in Islamabad?",
          a: "Tier-1 retailers, such as large shops, mall outlets and chains, must integrate with FBR. Check your category with FBR or our team during onboarding.",
        },
        {
          q: "Does Hulm POS support ICT and PRA service tax invoices?",
          a: "Yes. Restaurants, cafes and caterers in Islamabad Capital Territory can print invoices with ICT service tax settings, while Rawalpindi branches can print PRA invoices with their PNTN and Punjab service tax rate.",
        },
        {
          q: "Does it work without internet or in load-shedding?",
          a: "Yes. Hulm POS keeps billing when the internet drops. Sales are saved on the device and sync to the cloud automatically once you reconnect. Keep a UPS for the PC and printer during load-shedding.",
        },
        {
          q: "What hardware do I need?",
          a: "A PC, Mac or tablet, an 80mm or 58mm thermal printer and a USB or wireless barcode scanner. A cash drawer is optional.",
        },
        {
          q: "Can I import my Excel product list?",
          a: "Yes. Send an .xlsx or .csv file with item names, barcodes, categories, cost and sale prices. We map the columns and test the import.",
        },
        {
          q: "Can I manage branches in Islamabad and Rawalpindi from one POS?",
          a: "Yes. Growth supports 2 branches and Business supports 5, so you can run Islamabad and Rawalpindi outlets on one account. For 6+ branches, we quote a custom plan.",
        },
        {
          q: "Is Hulm POS available in Urdu?",
          a: "Yes. Use Hulm POS in Urdu or English and switch anytime.",
        },
        {
          q: "How long does setup take?",
          a: "Just sign up, sign in and open your dashboard. You can check out in 10 minutes.",
        },
        {
          q: "Is my data safe?",
          a: "Yes. Your data is stored on cloud-based storage.",
        },
        {
          q: "Is there free POS software in Islamabad?",
          a: "Free tools exist but usually lack FBR/ICT/PRA invoices and local support. Hulm POS offers a 1-month free trial with no card, then plans from PKR 2,500/month.",
        },
        {
          q: "Can I move from Excel or another POS?",
          a: "Yes. Send your .xlsx or .csv and we map and test the import.",
        },
      ],
    },
    finalCta: {
      heading: "Ready to run your Islamabad business from one cloud POS?",
      whatsappMessage:
        "Hi Hulm, I want to start a 1-month free trial or book a demo for my Islamabad business.",
    },
    softwareFeatures: [
      "Barcode billing",
      "Inventory",
      "Udhaar Khata",
      "Multi-branch",
      "Offline billing with auto-sync",
      "Urdu and English interface",
      "FBR, ICT and PRA invoices",
    ],
  },
};
