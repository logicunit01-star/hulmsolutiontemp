export interface CapabilitySimulation {
  readonly actionText: string;
  readonly beforeState: string;
  readonly afterState: string;
  readonly metricBadge: string;
}

export interface ModuleSimulationConfig {
  readonly workspaceLabel: string;
  readonly capabilities: Record<string, CapabilitySimulation>;
}

export const MODULE_SIMULATIONS: Record<string, ModuleSimulationConfig> = {
  "smart-pos-dashboard": {
    workspaceLabel: "Register 01 · Live Terminal",
    capabilities: {
      "Clear Checkout": {
        actionText: "Complete Checkout",
        beforeState: "3 items in cart · Total PKR 2,450",
        afterState: "Bill #4821 settled · Inventory deducted",
        metricBadge: "0.8s Checkout",
      },
      "Barcode Scanning": {
        actionText: "Scan Barcode",
        beforeState: "Waiting for scanner · SKU #890124",
        afterState: "Added Cooking Oil 1L (+1) to cart",
        metricBadge: "Instant SKU Match",
      },
      "Product Search": {
        actionText: "Search Item",
        beforeState: "Query: “Basmati 5kg”",
        afterState: "Found 2 matching SKUs · PKR 1,850",
        metricBadge: "Live Catalog",
      },
      "Category Filters": {
        actionText: "Filter Category",
        beforeState: "All Departments (148 items)",
        afterState: "Showing Beverages · 24 active items",
        metricBadge: "1-Tap Filter",
      },
      "Hold Sales": {
        actionText: "Park & Resume",
        beforeState: "Active Cart · PKR 3,120 (4 items)",
        afterState: "Ticket #H-104 parked · Register clear",
        metricBadge: "Queue Ready",
      },
      "Shift Tracking": {
        actionText: "Close Shift",
        beforeState: "Opening Float: PKR 10,000 · Cash Sales: 42,500",
        afterState: "Shift #02 logged · Expected: PKR 52,500",
        metricBadge: "Shift Audited",
      },
      "Cash Check": {
        actionText: "Reconcile Drawer",
        beforeState: "Counted Cash: PKR 52,500",
        afterState: "Variance: PKR 0 · Drawer balanced",
        metricBadge: "100% Matched",
      },
    },
  },
  "sales-history": {
    workspaceLabel: "Sales Ledger · Archive",
    capabilities: {
      "Search by Order ID": {
        actionText: "Lookup #ORD-914",
        beforeState: "Searching 1,420 transactions…",
        afterState: "Found #ORD-914 · PKR 4,600 (Card)",
        metricBadge: "Instant Lookup",
      },
      "Today's Sales": {
        actionText: "Refresh Summary",
        beforeState: "Today · 68 orders recorded",
        afterState: "Revenue: PKR 118,450 · Avg Ticket: 1,742",
        metricBadge: "Live Revenue",
      },
      "Sales History": {
        actionText: "Browse Timeline",
        beforeState: "Viewing Current Month Archive",
        afterState: "Synced 1,420 historical receipts",
        metricBadge: "Full Audit Trail",
      },
      "Process Returns": {
        actionText: "Issue Return",
        beforeState: "Return 1x Cotton Shirt · PKR 1,900",
        afterState: "Refund logged · +1 unit auto-restocked",
        metricBadge: "Auto-Restock",
      },
      "Reprint Receipts": {
        actionText: "Reprint Copy",
        beforeState: "Receipt #ORD-914 selected",
        afterState: "Duplicate slip sent to thermal printer",
        metricBadge: "80mm Ready",
      },
      "Order Details": {
        actionText: "Inspect Ticket",
        beforeState: "#ORD-914 · Cashier: Ali R.",
        afterState: "14:22 PM · Cash + Card Split · Paid",
        metricBadge: "Full Breakdown",
      },
    },
  },
  "customer-management": {
    workspaceLabel: "Customer Directory · CRM",
    capabilities: {
      "Add Customers": {
        actionText: "Save Profile",
        beforeState: "New Customer: Sara Traders · +92 300 412XXXX",
        afterState: "Customer #CUS-208 added to directory",
        metricBadge: "Profile Saved",
      },
      "Edit Details": {
        actionText: "Update Contact",
        beforeState: "Updating delivery address & email…",
        afterState: "Contact details synced across all branches",
        metricBadge: "Cloud Synced",
      },
      "Search Customers": {
        actionText: "Find Customer",
        beforeState: "Query: “Bilal” or #CUS-104",
        afterState: "Matched Bilal Electronics · 18 orders",
        metricBadge: "Fast Lookup",
      },
      "Filter Records": {
        actionText: "Apply Filter",
        beforeState: "All Customers (640 profiles)",
        afterState: "Filtered: Repeat Buyers · 194 profiles",
        metricBadge: "Segmented View",
      },
    },
  },
  "product-management": {
    workspaceLabel: "Product Catalog · SKUs",
    capabilities: {
      "Add Products": {
        actionText: "Create Product",
        beforeState: "SKU #PRD-512 · Price PKR 850 · Tax 18%",
        afterState: "Published to POS terminal & stock list",
        metricBadge: "Live on Counter",
      },
      "Search Products": {
        actionText: "Find SKU",
        beforeState: "Scanning catalog by name or barcode…",
        afterState: "Located SKU #PRD-512 in 12ms",
        metricBadge: "Instant Index",
      },
      "Edit Products": {
        actionText: "Update Price",
        beforeState: "Retail Price: PKR 850 → PKR 920",
        afterState: "Updated price live across registers",
        metricBadge: "Price Synced",
      },
      "View All Products": {
        actionText: "Load Catalog",
        beforeState: "1,280 total SKUs indexed",
        afterState: "Catalog table ready with margins",
        metricBadge: "Unified List",
      },
      "Active Products": {
        actionText: "Filter Active",
        beforeState: "Checking sellable items…",
        afterState: "1,210 active SKUs ready for billing",
        metricBadge: "POS Enabled",
      },
      "Draft Products": {
        actionText: "Review Drafts",
        beforeState: "70 upcoming seasonal items in draft",
        afterState: "Hidden from cashier until published",
        metricBadge: "Safe Staging",
      },
      "Filter Records": {
        actionText: "Filter by Price",
        beforeState: "Filter: Category = Apparel · PKR 500–2,000",
        afterState: "Showing 86 matching catalog items",
        metricBadge: "Multi-Filter",
      },
    },
  },
  "category-management": {
    workspaceLabel: "Category Hierarchy · Tree",
    capabilities: {
      "Create Categories": {
        actionText: "Add Category",
        beforeState: "Parent: Beverages → Sub: Cold Brews",
        afterState: "Category tile added to POS checkout grid",
        metricBadge: "Hierarchy Saved",
      },
      "Search Categories": {
        actionText: "Search Tree",
        beforeState: "Query: “Dairy”",
        afterState: "Found Dairy & Chilled (42 products)",
        metricBadge: "Instant Match",
      },
      "Filter by ID": {
        actionText: "Lookup #CAT-14",
        beforeState: "Category ID: #CAT-14",
        afterState: "Resolved: Fresh Bakery · Active",
        metricBadge: "Exact ID",
      },
      "Filter by Name": {
        actionText: "Sort A–Z",
        beforeState: "28 categories in custom order",
        afterState: "Sorted alphabetically for quick audit",
        metricBadge: "Clean Browse",
      },
    },
  },
  "inventory-management": {
    workspaceLabel: "Inventory Control · Warehouse",
    capabilities: {
      "Add Stock": {
        actionText: "Receive +24 Units",
        beforeState: "Current Stock: 18 units · Shipment arriving",
        afterState: "Updated Balance: 42 units on hand",
        metricBadge: "+24 Added",
      },
      "Set Quantities": {
        actionText: "Adjust Balance",
        beforeState: "Physical count check: 39 units",
        afterState: "Stock balance calibrated to 39 units",
        metricBadge: "Count Verified",
      },
      "Monitor Levels": {
        actionText: "Scan Thresholds",
        beforeState: "Checking 1,210 active SKUs…",
        afterState: "1,182 Healthy · 22 Low · 6 Out",
        metricBadge: "Live Health",
      },
      "Inventory Value": {
        actionText: "Calculate Value",
        beforeState: "Aggregating cost & retail valuation…",
        afterState: "Stock Cost: PKR 1.42M · Retail: 1.98M",
        metricBadge: "Margin Ready",
      },
      "Stock History": {
        actionText: "Inspect Log",
        beforeState: "Item #PRD-512 movement trail",
        afterState: "+24 GRN · -2 Sold · Net +22 today",
        metricBadge: "Full Ledger",
      },
    },
  },
  "low-stock-alerts": {
    workspaceLabel: "Alert Center · Reorders",
    capabilities: {
      "View All Alerts": {
        actionText: "Open Alert Feed",
        beforeState: "28 items below safety level",
        afterState: "Sorted by urgency for purchasing team",
        metricBadge: "Central Feed",
      },
      "Low-Stock Items": {
        actionText: "Flag Low Items",
        beforeState: "Threshold: < 15 units remaining",
        afterState: "22 items queued for supplier reorder",
        metricBadge: "Reorder Ready",
      },
      "Critical Stock": {
        actionText: "Prioritize Urgent",
        beforeState: "Items with <= 3 units left",
        afterState: "4 critical SKUs highlighted in red",
        metricBadge: "Urgent Flag",
      },
      "Out-of-Stock": {
        actionText: "Check Zero Stock",
        beforeState: "Scanning zero-balance SKUs…",
        afterState: "6 zero-stock items marked for PO",
        metricBadge: "Zero-Stock Alert",
      },
      "Search Alerts": {
        actionText: "Filter by Vendor",
        beforeState: "Query: “Nestle” in alerts",
        afterState: "5 low-stock items ready for vendor PO",
        metricBadge: "PO Planning",
      },
    },
  },
  "data-import-export": {
    workspaceLabel: "Bulk Data Tools · CSV / Excel",
    capabilities: {
      "Product Import/Export": {
        actionText: "Export Catalog",
        beforeState: "1,280 SKUs selected for backup",
        afterState: "Downloaded products-catalog.xlsx",
        metricBadge: "Batch Ready",
      },
      "Category Import/Export": {
        actionText: "Sync Categories",
        beforeState: "28 departments + sub-categories",
        afterState: "Exported category hierarchy cleanly",
        metricBadge: "Tree Preserved",
      },
      "Customer Import/Export": {
        actionText: "Transfer Contacts",
        beforeState: "640 customer records ready",
        afterState: "Exported clean CRM spreadsheet",
        metricBadge: "CRM Portable",
      },
      "Download Templates": {
        actionText: "Get Excel Template",
        beforeState: "Preparing column headers & examples…",
        afterState: "hulm-product-template.xlsx downloaded",
        metricBadge: "Pre-Formatted",
      },
      "Upload Files": {
        actionText: "Import CSV",
        beforeState: "File: new-branch-stock.csv (320 rows)",
        afterState: "320 rows staged for validation",
        metricBadge: "Fast Upload",
      },
      "Validate Formats": {
        actionText: "Run Validator",
        beforeState: "Checking barcodes, prices & taxes…",
        afterState: "320/320 rows valid · Ready to commit",
        metricBadge: "0 Errors",
      },
    },
  },
  "hardware-compatibility": {
    workspaceLabel: "Hardware Bridge · Plug & Play",
    capabilities: {
      "Receipt Printers": {
        actionText: "Print Test Slip",
        beforeState: "80mm Thermal USB Printer · Connected",
        afterState: "Test receipt printed cleanly with QR",
        metricBadge: "USB / LAN Ready",
      },
      "Barcode Scanners": {
        actionText: "Test Scanner",
        beforeState: "HID Barcode Reader · Listening",
        afterState: "Read EAN-13 code in 0.1s",
        metricBadge: "Plug & Play",
      },
      "Cash Drawers": {
        actionText: "Trigger Drawer",
        beforeState: "RJ11 Kick Port · Standby",
        afterState: "Drawer popped open on cash sale",
        metricBadge: "Auto-Kick",
      },
      "Label Printers": {
        actionText: "Print Price Tag",
        beforeState: "50x25mm Barcode Label · Ready",
        afterState: "Printed SKU + Price + Barcode label",
        metricBadge: "Tag Ready",
      },
    },
  },
  "staff-roles": {
    workspaceLabel: "Access Control · Permissions",
    capabilities: {
      "Cashier Access": {
        actionText: "Preview Cashier",
        beforeState: "Role: Counter Cashier",
        afterState: "Allowed: Billing & Hold · Cost/Logs hidden",
        metricBadge: "Scoped POS",
      },
      "Manager Access": {
        actionText: "Preview Manager",
        beforeState: "Role: Branch Manager",
        afterState: "Allowed: Discounts, Returns & Shift Audits",
        metricBadge: "Supervisor",
      },
      "Administrator Access": {
        actionText: "Preview Admin",
        beforeState: "Role: Business Owner",
        afterState: "Full access: Pricing, Staff & Multi-Branch",
        metricBadge: "Full Control",
      },
      "Role Permissions": {
        actionText: "Toggle Permission",
        beforeState: "Permission: “Edit Product Cost”",
        afterState: "Restricted to Admin only · Saved",
        metricBadge: "Granular RBAC",
      },
    },
  },
};
