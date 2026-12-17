import { SingleBlogData } from "@/content/pages/allBlogsData";

export const supplierPurchaseStockTrackingBlog: SingleBlogData = {
  slug: "supplier-purchase-stock-tracking",
  title: "You Bought 100 Items from a Supplier. Can You Prove How Many Are Still in Your Shop?",
  metaTitle: "Supplier Purchase & Stock Tracking for Retail Stores",
  excerpt: "Learn how to track supplier purchases, verify received quantities, calculate stock value, and prevent inventory discrepancies in your shop.",
  date: "2026-12-17",
  publishedTime: "2026-12-17T12:00:00+05:00",
  modifiedTime: "2026-12-17T12:00:00+05:00",
  author: "Aamir Khan",
  authorSlug: "hulm-solutions-editorial-team",
  imageUrl: "/images/uploads/2026/12/supplier-purchase-stock-tracking-hero.webp",
  hideBottomCta: true,
  tocItems: [
    { title: "The 100-Item Gap: Invoice vs. Register vs. Shelf Count", href: "#introduction-supplier-purchase-gap" },
    { title: "1. Why Supplier Purchases and Inventory Records Often Do Not Match", href: "#why-purchases-and-inventory-do-not-match" },
    { title: "2. What Is a Purchase Order and Why Does Your Shop Need One?", href: "#what-is-a-purchase-order" },
    { title: "3. What Is Stock Receiving? Understanding the Goods Receiving Process", href: "#what-is-stock-receiving-grn" },
    { title: "4. How to Verify Supplier Quantities: A Real Example", href: "#verify-supplier-quantities-example" },
    { title: "Interactive Tool: 7-Step GRN & Supplier Invoice Audit Checker", href: "#interactive-grn-audit-tool" },
    { title: "5. How Purchase Records Connect With Your Current Stock", href: "#connect-purchases-with-current-stock" },
    { title: "6. How to Calculate Purchase Cost and Stock Value", href: "#calculate-purchase-cost-and-stock-value" },
    { title: "Interactive Calculator: Purchase-to-Stock & Valuation Calculator", href: "#interactive-supplier-stock-calculator" },
    { title: "7. Purchase Order vs. Supplier Invoice vs. Goods Received Note", href: "#po-vs-invoice-vs-grn" },
    { title: "8. 6 Common Supplier Purchase and Inventory Mistakes", href: "#common-supplier-purchase-mistakes" },
    { title: "9. How a POS System Connects Supplier Purchases With Inventory", href: "#how-pos-connects-purchases-inventory" },
    { title: "10. Manage Supplier Purchases and Inventory With HulmPOS", href: "#manage-supplier-purchases-hulmpos" },
    { title: "Frequently Asked Questions About Supplier Purchases and Stock Tracking", href: "#frequently-asked-questions" },
    { title: "Final Thoughts: Know What You Ordered, Verify What Arrived", href: "#final-thoughts-supplier-stock-tracking" }
  ],
  faq: [
    {
      question: "What is a purchase order in inventory management?",
      answer: "A purchase order is a document or digital record that a business creates when ordering products from a supplier. It records product names, quantities, agreed prices, and other order details before delivery."
    },
    {
      question: "Does creating a purchase order automatically increase inventory?",
      answer: "No. A purchase order records what you intend to buy. Inventory should be updated based on the actual quantity received and accepted, not simply the quantity ordered."
    },
    {
      question: "What should I do if a supplier delivers fewer products than ordered?",
      answer: "Record the actual quantity received, compare it with the purchase order and supplier invoice, document the missing quantity, and contact the supplier for a correction, replacement, or agreed resolution."
    },
    {
      question: "What is a Goods Received Note (GRN)?",
      answer: "A Goods Received Note is a record of products physically delivered and received by a business. It helps verify quantities, inspect product conditions, and compare deliveries with purchase orders."
    },
    {
      question: "How do I calculate remaining stock after a purchase?",
      answer: "Use the formula: Closing Stock = Opening Stock + Accepted Stock Received - Sales - Other Stock Reductions + Other Stock Increases. For example, if you have 20 units, receive 98 accepted units, and sell 35 units, your closing stock is 83 units before any other stock movements."
    },
    {
      question: "How do I calculate the value of my remaining inventory?",
      answer: "Multiply the remaining stock quantity by its applicable unit cost. For example, 50 remaining units at Rs. 500 each have a basic inventory value of Rs. 25,000. If purchase prices vary, use the inventory valuation method adopted by your business such as weighted average cost or FIFO."
    },
    {
      question: "What is the difference between a purchase order and a supplier invoice?",
      answer: "A purchase order records what your business requested from the supplier. A supplier invoice records the amount the supplier is charging. The goods received record documents what physically arrived and was accepted."
    },
    {
      question: "Why does my inventory show more products than I physically have?",
      answer: "Possible reasons include unrecorded sales, damaged products, incorrect receiving entries, theft, stock transfers, duplicate or incorrect records, and counting errors. Review stock movements and investigate discrepancies."
    },
    {
      question: "Can POS software help track supplier purchases and inventory?",
      answer: "Yes. POS systems with supplier management, purchase order, purchasing, and inventory features can help organize supplier transactions and stock records. The accuracy still depends on proper receiving, data entry, and stock reconciliation."
    },
    {
      question: "Why should small retail shops use purchase management software?",
      answer: "Even small shops need accurate purchase records to track supplier transactions, verify received quantities, monitor inventory, review purchase prices, and understand how much money is invested in stock."
    }
  ],
  contentHtml: `<div id="introduction-supplier-purchase-gap" class="scroll-mt-28">
  <p class="wp-block-paragraph font-normal">You purchased <strong>100 items</strong> from a supplier last week.</p>
  <p class="wp-block-paragraph font-normal">The supplier sent an invoice. Your employee received the delivery. The products were placed on shelves, and some were sold throughout the week.</p>
  <p class="wp-block-paragraph font-normal">Now, you want to know how many items are actually remaining in your shop. <strong>Can you prove the exact quantity?</strong></p>
  <p class="wp-block-paragraph font-normal">You check the supplier invoice. It says <strong>100 items</strong>. You ask your employee. They say everything was received. You check your stock register. It shows <strong>85 items remaining</strong>. But when you physically count the products, you find only <strong>78</strong>.</p>
  <p class="wp-block-paragraph font-normal"><strong>Where did the other seven items go?</strong></p>
  <p class="wp-block-paragraph font-normal">Were fewer products delivered? Were some items damaged? Were sales not recorded? Did someone make a mistake when entering the purchase? Or is your inventory record simply outdated?</p>
  <p class="wp-block-paragraph font-normal">This is a common problem in retail stores, grocery shops, supermarkets, pharmacies, and wholesale businesses in Pakistan that manage supplier purchases, deliveries, and inventory through separate registers, spreadsheets, invoices, or WhatsApp messages.</p>
</div>

<div class="my-8 rounded-2xl border border-[#167c70]/30 bg-[#FAF9F5] p-6 sm:p-7 shadow-xs">
  <div class="flex items-center gap-2 mb-2">
    <span class="w-2.5 h-2.5 rounded-full bg-[#167c70]"></span>
    <span class="text-xs font-bold uppercase tracking-wider text-[#167c70]">The Core Challenge: Supplier Purchase and Stock Tracking</span>
  </div>
  <p class="text-base text-zinc-800 leading-relaxed font-normal mb-3">
    The real problem is not purchasing products. It is maintaining a reliable connection between <strong>what you ordered</strong>, <strong>what your supplier delivered</strong>, <strong>what you accepted</strong>, and <strong>what remains in your shop</strong>.
  </p>
  <p class="text-sm text-zinc-600 leading-relaxed font-normal mb-0">
    In this guide, you will learn how to build a proper purchase-to-stock tracking process, verify supplier quantities with a <strong>goods received note (GRN)</strong>, calculate purchase costs and stock value, and connect purchasing with live inventory using <a href="/purchase-orders/" class="text-[#167c70] font-semibold underline underline-offset-2 hover:text-[#0F2A26]">purchase order and inventory software</a> like <a href="/" class="text-[#167c70] font-semibold underline underline-offset-2 hover:text-[#0F2A26]">HulmPOS</a>.
  </p>
</div>

<!-- Visual 1: Hero Graphic -->
<figure class="my-8">
  <img
    src="/images/uploads/2026/12/supplier-purchase-stock-tracking-hero.webp"
    alt="Supplier Purchase and Stock Tracking gap: 100 items on supplier invoice vs 85 in stock register vs 78 physical shelf count leaving 7 unexplained missing items"
    width="1280"
    height="720"
    loading="eager"
    class="rounded-2xl border border-[#E4E2DA] w-full h-auto shadow-md"
  />
  <figcaption class="text-xs text-zinc-500 mt-2 text-center">The 100-Item Purchase-to-Stock Gap: Why disconnected invoices, registers, and shelf counts hide missing items — and how HulmPOS connects every stage.</figcaption>
</figure>

<!-- Quick Jump Pills -->
<div class="flex flex-wrap items-center gap-2 my-6">
  <span class="text-xs font-bold uppercase tracking-wider text-zinc-500">Jump to:</span>
  <a href="#why-purchases-and-inventory-do-not-match" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E4E2DA] text-[#0F2A26] hover:border-[#167c70] transition-colors">5 Mismatch Causes</a>
  <a href="#what-is-a-purchase-order" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E4E2DA] text-[#0F2A26] hover:border-[#167c70] transition-colors">Purchase Orders</a>
  <a href="#what-is-stock-receiving-grn" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E4E2DA] text-[#0F2A26] hover:border-[#167c70] transition-colors">7-Step Receiving</a>
  <a href="#interactive-grn-audit-tool" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-100 text-amber-900 hover:bg-amber-700 hover:text-white transition-colors">GRN Audit Tool</a>
  <a href="#interactive-supplier-stock-calculator" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#167c70]/10 text-[#167c70] hover:bg-[#167c70] hover:text-white transition-colors">Stock &amp; Value Calculator</a>
  <a href="#manage-supplier-purchases-hulmpos" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E4E2DA] text-[#0F2A26] hover:border-[#167c70] transition-colors">HulmPOS Workflow</a>
  <a href="#frequently-asked-questions" class="inline-flex items-center text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF9F5] border border-[#E4E2DA] text-[#0F2A26] hover:border-[#167c70] transition-colors">FAQs</a>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="why-purchases-and-inventory-do-not-match" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">1. Why Supplier Purchases and Inventory Records Often Do Not Match</h2>

<p class="wp-block-paragraph font-normal">Many shop owners maintain separate records for purchasing and inventory. For example:</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-6">
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">1.</span>The owner places an order with a supplier.</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">2.</span>The supplier sends an invoice.</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">3.</span>An employee receives the products.</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">4.</span>Someone updates the stock register.</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">5.</span>Sales are recorded separately.</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm text-[#0F2A26]"><span class="font-bold text-[#167c70] mr-1.5">6.</span>The owner checks inventory when needed.</div>
</div>

<p class="wp-block-paragraph font-normal">The problem starts when these activities are not properly connected. Consider these five common situations in retail inventory management:</p>

<div class="space-y-4 my-6">
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">1. You Ordered 100 Items but Received Only 95</h3>
    <p class="text-sm text-zinc-600 m-0 leading-relaxed">Your purchase invoice shows 100 units, but the supplier delivers only 95. If your employee enters 100 units into inventory without checking the delivery, your system shows five additional items that never arrived.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">2. Some Products Arrived Damaged</h3>
    <p class="text-sm text-zinc-600 m-0 leading-relaxed">You ordered 100 products and received all 100, but four were damaged. If all 100 are added to available inventory, your stock records may show products that cannot actually be sold.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">3. Products Are Received but Purchases Are Not Recorded</h3>
    <p class="text-sm text-zinc-600 m-0 leading-relaxed">Your employee receives products and places them directly on shelves. However, nobody updates the purchase records or inventory. Later, you may find more products physically available than your software or stock register shows (see also why <a href="/blog/forget-to-update-stock/" class="text-[#167c70] font-semibold underline">unlogged stock changes create inventory confusion</a>).</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">4. Supplier Invoices and Stock Quantities Are Different</h3>
    <p class="text-sm text-zinc-600 m-0 leading-relaxed">A supplier invoice may contain 100 units, while your receiving record shows 96. If nobody investigates the difference, your purchase expenses and inventory records become inaccurate.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">5. The Same Purchase Is Entered Twice</h3>
    <p class="text-sm text-zinc-600 m-0 leading-relaxed">Sometimes an employee records a supplier delivery in the purchase register and another employee enters it again into inventory, creating duplicate stock entries.</p>
  </div>
</div>

<div class="my-6 p-5 rounded-2xl bg-[#F0FDF9] border border-[#CCFBF1] text-sm sm:text-base text-[#0F2A26]">
  <strong>The solution:</strong> Connect supplier orders, receiving records, purchase invoices, and inventory updates through one controlled <a href="/inventory-management/" class="text-[#167c70] font-bold underline">purchase and inventory management</a> process.
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="what-is-a-purchase-order" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">2. What Is a Purchase Order and Why Does Your Shop Need One?</h2>

<p class="wp-block-paragraph font-normal">A <strong>purchase order (PO)</strong> is a document or digital record that a business creates when ordering products from a supplier. It records what you intend to purchase before the supplier delivers the products, forming the foundation of disciplined <a href="/purchase-orders/" class="text-[#167c70] font-semibold underline">purchase order management</a>.</p>

<p class="wp-block-paragraph font-normal">A purchase order generally includes:</p>

<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5 text-sm text-zinc-700">
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Purchase order number</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Supplier name</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Order date</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Product names</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Product quantities</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Agreed purchase prices</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Total expected purchase amount</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Expected delivery details</div>
  <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&bull; Other purchase terms</div>
</div>

<h3 class="text-xl font-bold text-[#0F2A26] mt-8 mb-3">Example: Creating a Purchase Order</h3>

<p class="wp-block-paragraph font-normal">Suppose you operate a grocery store and need to purchase products from a supplier (<strong>ABC Wholesale</strong>). You create the following purchase order:</p>

<figure class="wp-block-table">
  <table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Ordered Quantity</th>
        <th>Unit Cost</th>
        <th>Total</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Cooking Oil 1L</strong></td><td>40</td><td>Rs. 550</td><td>Rs. 22,000</td></tr>
      <tr><td><strong>Rice 5kg</strong></td><td>30</td><td>Rs. 1,200</td><td>Rs. 36,000</td></tr>
      <tr><td><strong>Sugar 1kg</strong></td><td>30</td><td>Rs. 160</td><td>Rs. 4,800</td></tr>
      <tr class="bg-[#F0FDF9]"><td><strong>Total</strong></td><td><strong>100</strong></td><td>&mdash;</td><td class="text-[#167c70] font-bold"><strong>Rs. 62,800</strong></td></tr>
    </tbody>
  </table>
</figure>

<p class="wp-block-paragraph font-normal">Your purchase order records:</p>
<ul class="list-disc pl-6 space-y-1.5 text-zinc-700 font-normal my-4">
  <li><strong>Total ordered products:</strong> 100</li>
  <li><strong>Expected purchase value:</strong> Rs. 62,800</li>
  <li><strong>Supplier:</strong> ABC Wholesale</li>
</ul>

<div class="my-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
  <div class="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">Important Difference</div>
  <p class="text-sm text-amber-950 font-normal m-0 leading-relaxed">
    <strong>A purchase order does not prove that products have arrived or been added to your inventory.</strong> It only records what you ordered. You must verify the actual delivery before updating your available stock.
  </p>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="what-is-stock-receiving-grn" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">3. What Is Stock Receiving? Understanding the Goods Receiving Process</h2>

<p class="wp-block-paragraph font-normal"><strong>Stock receiving</strong> is the process of checking and recording products delivered by a supplier. When a supplier sends products to your shop, your employee should compare the delivery with the purchase order. This helps identify missing quantities, damaged products, incorrect items, and price differences.</p>

<p class="wp-block-paragraph font-normal">A <strong>Goods Received Note (GRN)</strong> is a receiving record used to document what physically arrived and was accepted.</p>

<h3 class="text-xl font-bold text-[#0F2A26] mt-8 mb-3">What Should You Check When Receiving Stock?</h3>
<p class="wp-block-paragraph font-normal">Follow these seven steps whenever a supplier delivers products:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 my-6">
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 1</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Check the Supplier</h4>
    <p class="text-sm text-zinc-600 m-0">Confirm that the delivery comes from the correct supplier in your <a href="/vendors-management/" class="text-[#167c70] font-semibold underline">supplier management system</a>.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 2</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Match the Delivery With the Purchase Order</h4>
    <p class="text-sm text-zinc-600 m-0">Check whether the delivered products match the items you ordered.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 3</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Count Every Product</h4>
    <p class="text-sm text-zinc-600 m-0">Verify the physical quantity instead of relying only on the supplier invoice.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 4</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Inspect Product Condition</h4>
    <p class="text-sm text-zinc-600 m-0">Check for damaged packaging, expired products (critical for <a href="/industries/pharmacy-store/" class="text-[#167c70] font-semibold underline">pharmacies</a> and groceries), broken items, or incorrect goods.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 5</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Record the Actual Received Quantity</h4>
    <p class="text-sm text-zinc-600 m-0">Enter the quantity physically received, separating accepted products from damaged or disputed products.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 6</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Compare the Supplier Invoice</h4>
    <p class="text-sm text-zinc-600 m-0">Check whether the invoice quantities and prices match the products delivered and agreed purchase prices.</p>
  </div>
  <div class="p-4 rounded-2xl border border-[#167c70]/30 bg-[#F0FDF9] md:col-span-2">
    <p class="text-xs font-bold uppercase tracking-wider text-[#167c70] mb-1">Step 7</p>
    <h4 class="text-base font-bold text-[#0F2A26] mt-0 mb-1">Update Inventory</h4>
    <p class="text-sm text-zinc-700 m-0">Only <strong>accepted quantities</strong> should be added to available stock. Keep damaged, rejected, or disputed quantities separately recorded until their status is resolved. This creates a clear record of what your shop actually received.</p>
  </div>
</div>

<!-- Visual 2: 7-Step Receiving & ABC Wholesale Verification -->
<figure class="my-8">
  <img
    src="/images/uploads/2026/12/supplier-receiving-grn-verification.webp"
    alt="7-Step Stock Receiving Process and ABC Wholesale supplier quantity verification table showing 100 ordered, 96 received, 94 accepted, 2 damaged, and 4 not delivered"
    width="1280"
    height="720"
    loading="lazy"
    class="rounded-2xl border border-[#E4E2DA] w-full h-auto shadow-md"
  />
  <figcaption class="text-xs text-zinc-500 mt-2 text-center">7-Step Goods Receiving (GRN) Verification: How separating accepted stock (94 units) from damaged (2) and undelivered items (4) protects your inventory accuracy.</figcaption>
</figure>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="verify-supplier-quantities-example" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">4. How to Verify Supplier Quantities: A Real Example</h2>

<p class="wp-block-paragraph font-normal">Let&apos;s continue with the grocery store example. You ordered <strong>100 products</strong> from <strong>ABC Wholesale</strong>. Your supplier delivers the products, but the physical inspection reveals a difference:</p>

<figure class="wp-block-table">
  <table>
    <thead>
      <tr>
        <th>Product</th>
        <th>Ordered</th>
        <th>Physically Received</th>
        <th>Accepted</th>
        <th>Damaged</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Cooking Oil 1L</strong></td><td>40</td><td>40</td><td class="text-[#167c70] font-semibold">40</td><td>0</td></tr>
      <tr><td><strong>Rice 5kg</strong></td><td>30</td><td>28</td><td class="text-[#167c70] font-semibold">27</td><td class="text-rose-700 font-semibold">1</td></tr>
      <tr><td><strong>Sugar 1kg</strong></td><td>30</td><td>28</td><td class="text-[#167c70] font-semibold">27</td><td class="text-rose-700 font-semibold">1</td></tr>
      <tr class="bg-[#F0FDF9]"><td><strong>Total</strong></td><td><strong>100</strong></td><td><strong>96</strong></td><td class="text-[#167c70] font-bold"><strong>94</strong></td><td class="text-rose-700 font-bold"><strong>2</strong></td></tr>
    </tbody>
  </table>
</figure>

<p class="wp-block-paragraph font-normal">Now you know the exact breakdown:</p>
<div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 my-5 text-center">
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]"><span class="block text-[11px] uppercase font-bold text-zinc-500">Ordered</span><strong class="text-xl text-[#0F2A26]">100</strong></div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]"><span class="block text-[11px] uppercase font-bold text-zinc-500">Received</span><strong class="text-xl text-[#0F2A26]">96</strong></div>
  <div class="p-3.5 rounded-xl bg-[#F0FDF9] border border-[#167c70]/30"><span class="block text-[11px] uppercase font-bold text-[#167c70]">Accepted</span><strong class="text-xl text-[#167c70]">94</strong></div>
  <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200"><span class="block text-[11px] uppercase font-bold text-rose-700">Damaged</span><strong class="text-xl text-rose-700">2</strong></div>
  <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 col-span-2 sm:col-span-1"><span class="block text-[11px] uppercase font-bold text-amber-800">Not Delivered</span><strong class="text-xl text-amber-800">4</strong></div>
</div>

<p class="wp-block-paragraph font-normal">Your supplier&apos;s invoice may still show 100 products. But your receiving record proves that only 96 arrived, and only 94 were accepted for sale. This information is essential when discussing missing or damaged products with your supplier so you can request a corrected invoice, replacement, credit note, or another agreed resolution.</p>

<div class="my-6 p-4 rounded-xl bg-[#F0FDF9] border border-[#CCFBF1] text-sm text-[#0F2A26]">
  <strong>Practical tip:</strong> Never update available inventory using only the supplier invoice. Verify the physical delivery first.
</div>

<!-- Interactive Tool 1: 7-Step GRN & Supplier Invoice Audit Checker -->
<div id="interactive-grn-audit-tool" class="grn-invoice-audit-widget my-10 rounded-3xl border-2 border-[#167c70]/35 bg-white p-5 sm:p-8 shadow-sm scroll-mt-28">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E4E2DA]">
    <div>
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 uppercase tracking-wider mb-2">
        <span>&bull;</span> Interactive Receiving Audit Tool
      </div>
      <h3 class="text-xl sm:text-2xl font-extrabold text-[#0F2A26] tracking-tight m-0">7-Step Goods Receiving (GRN) &amp; Invoice Discrepancy Checker</h3>
      <p class="text-xs sm:text-sm text-zinc-600 mt-1 mb-0 font-normal">Check off your receiving steps and enter your supplier&apos;s invoice vs. physical count to catch overbilling before approving payment.</p>
    </div>
    <div class="flex flex-wrap items-center gap-2 shrink-0">
      <button type="button" data-grn-preset="abc" class="grn-preset-btn px-3 py-1.5 rounded-xl border border-[#167c70] bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer">ABC Wholesale Example</button>
      <button type="button" data-grn-preset="matched" class="grn-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer">100% Matched Delivery</button>
    </div>
  </div>

  <!-- Part A: 7-Step Verification Checklist -->
  <div class="mb-6 p-4 sm:p-5 rounded-2xl bg-[#FAF9F5] border border-[#E4E2DA]">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <span class="text-xs font-bold uppercase tracking-wider text-[#0F2A26]">Part 1: Receiving Control Checklist</span>
      <span id="grn-score-pill" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">5 / 7 Receiving Steps Verified</span>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-zinc-700">
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" checked /><span>1. Confirm supplier</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" checked /><span>2. Match delivery to PO</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" checked /><span>3. Count every item</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" checked /><span>4. Inspect condition/expiry</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" checked /><span>5. Separate damaged qty</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer"><input type="checkbox" class="grn-step-cb accent-[#167c70]" /><span>6. Compare supplier invoice</span></label>
      <label class="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-[#E4E2DA] cursor-pointer sm:col-span-2"><input type="checkbox" class="grn-step-cb accent-[#167c70]" /><span>7. Add only accepted qty to stock</span></label>
    </div>
  </div>

  <!-- Part B: Editable Delivery Audit Table -->
  <div class="overflow-x-auto rounded-2xl border border-[#E4E2DA] mb-5">
    <table class="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
      <thead class="bg-[#0F2A26] text-white">
        <tr>
          <th class="p-3 font-semibold">Product</th>
          <th class="p-3 font-semibold text-center">PO Ordered</th>
          <th class="p-3 font-semibold text-center">Received</th>
          <th class="p-3 font-semibold text-center">Damaged</th>
          <th class="p-3 font-semibold text-center">Accepted</th>
          <th class="p-3 font-semibold text-center">Short</th>
          <th class="p-3 font-semibold text-center">Invoiced Qty</th>
          <th class="p-3 font-semibold text-center">Unit Cost (Rs.)</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#E4E2DA] bg-white">
        <tr data-grn-row="0" data-item-name="Cooking Oil 1L">
          <td class="p-3 font-bold text-[#0F2A26]">Cooking Oil 1L</td>
          <td class="p-2 text-center"><input type="number" min="0" value="40" class="grn-in-ord w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="40" class="grn-in-rec w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="0" class="grn-in-dmg w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-rose-700" /></td>
          <td class="p-3 text-center font-mono font-extrabold text-[#167c70] grn-cell-acc">40</td>
          <td class="p-3 text-center font-mono font-bold text-amber-700 grn-cell-short">0</td>
          <td class="p-2 text-center"><input type="number" min="0" value="40" class="grn-in-inv w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="550" class="grn-in-cost w-20 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
        </tr>
        <tr data-grn-row="1" data-item-name="Rice 5kg">
          <td class="p-3 font-bold text-[#0F2A26]">Rice 5kg</td>
          <td class="p-2 text-center"><input type="number" min="0" value="30" class="grn-in-ord w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="28" class="grn-in-rec w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="1" class="grn-in-dmg w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-rose-700" /></td>
          <td class="p-3 text-center font-mono font-extrabold text-[#167c70] grn-cell-acc">27</td>
          <td class="p-3 text-center font-mono font-bold text-amber-700 grn-cell-short">2</td>
          <td class="p-2 text-center"><input type="number" min="0" value="30" class="grn-in-inv w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="1200" class="grn-in-cost w-20 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
        </tr>
        <tr data-grn-row="2" data-item-name="Sugar 1kg">
          <td class="p-3 font-bold text-[#0F2A26]">Sugar 1kg</td>
          <td class="p-2 text-center"><input type="number" min="0" value="30" class="grn-in-ord w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="28" class="grn-in-rec w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="1" class="grn-in-dmg w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-rose-700" /></td>
          <td class="p-3 text-center font-mono font-extrabold text-[#167c70] grn-cell-acc">27</td>
          <td class="p-3 text-center font-mono font-bold text-amber-700 grn-cell-short">2</td>
          <td class="p-2 text-center"><input type="number" min="0" value="30" class="grn-in-inv w-16 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
          <td class="p-2 text-center"><input type="number" min="0" value="160" class="grn-in-cost w-20 px-2 py-1 rounded-lg border border-[#E4E2DA] text-center font-mono font-bold text-[#0F2A26]" /></td>
        </tr>
        <tr class="bg-[#F0FDF9] font-extrabold text-[#0F2A26] border-t-2 border-[#167c70]">
          <td class="p-3">Totals</td>
          <td id="grn-tot-ordered" class="p-3 text-center font-mono">100</td>
          <td id="grn-tot-received" class="p-3 text-center font-mono">96</td>
          <td id="grn-tot-damaged" class="p-3 text-center font-mono text-rose-700">2</td>
          <td id="grn-tot-accepted" class="p-3 text-center font-mono text-[#167c70]">94</td>
          <td id="grn-tot-short" class="p-3 text-center font-mono text-amber-700">4</td>
          <td id="grn-tot-invoiced" class="p-3 text-center font-mono">100</td>
          <td class="p-3 text-center text-xs text-zinc-500 font-normal">Editable</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Results & Copyable Supplier Claim Note -->
  <div class="rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5] p-4 sm:p-5">
    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <div class="flex flex-wrap items-center gap-3">
        <span class="text-xs font-bold uppercase tracking-wider text-zinc-500">Invoice vs. Accepted Gap:</span>
        <strong id="grn-out-gap-units" class="font-mono text-base font-extrabold text-rose-700">6 units</strong>
        <span class="text-zinc-300">|</span>
        <strong id="grn-out-gap-rs" class="font-mono text-base font-extrabold text-[#0F2A26]">Rs. 4,080</strong>
      </div>
      <span id="grn-verdict-badge" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">6-Unit Invoice Discrepancy — Resolve Before Paying</span>
    </div>
    <p id="grn-verdict-text" class="text-xs sm:text-sm text-zinc-700 leading-relaxed mb-4"></p>
    <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E4E2DA]">
      <div class="flex items-center gap-2.5">
        <button id="grn-copy-claim" type="button" class="px-4 py-2 rounded-xl bg-[#0F2A26] hover:bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer">Copy Supplier Claim Summary</button>
        <span id="grn-copy-feedback" class="hidden text-xs font-bold text-[#167c70]">&check; Copied for WhatsApp / Email!</span>
      </div>
      <a href="/purchase-orders/" class="text-xs font-bold text-[#167c70] hover:underline">Automate Purchase Orders in HulmPOS &rarr;</a>
    </div>
  </div>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="connect-purchases-with-current-stock" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">5. How Purchase Records Connect With Your Current Stock</h2>

<p class="wp-block-paragraph font-normal">Now comes the most important part. You have placed an order, received the products, and verified the quantities. How do you know how many products should remain in your shop? You need to connect purchases with inventory movements.</p>

<div class="my-6 p-5 sm:p-6 rounded-2xl bg-[#0F2A26] text-white shadow-sm">
  <p class="text-xs font-bold uppercase tracking-wider text-[#7AE582] mb-2">The Core Stock Calculation Formula</p>
  <p class="text-base sm:text-lg font-bold !text-white m-0 font-mono" style="color:#ffffff !important;">
    Closing Stock = Opening Stock + Stock Received &minus; Stock Sold &minus; Other Stock Reductions + Other Stock Increases
  </p>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-2">Other Stock Reductions Include:</h3>
    <ul class="list-disc pl-5 space-y-1 text-sm text-zinc-600 m-0">
      <li>Damaged products</li>
      <li>Expired products</li>
      <li>Theft or unexplained shortages</li>
      <li>Internal consumption</li>
      <li>Approved stock write-offs</li>
    </ul>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-2">Other Stock Increases Include:</h3>
    <ul class="list-disc pl-5 space-y-1 text-sm text-zinc-600 m-0">
      <li>Customer returns that are suitable for resale</li>
      <li>Verified stock corrections</li>
      <li>Other approved stock adjustments</li>
    </ul>
  </div>
</div>

<h3 class="text-xl font-bold text-[#0F2A26] mt-8 mb-3">Example: Tracking 100 Purchased Items From Delivery to Sale</h3>
<p class="wp-block-paragraph font-normal">Suppose you already have <strong>20 units</strong> of a product in your shop. You order <strong>100 more units</strong> from a supplier. After receiving and inspecting the delivery: 100 ordered, 100 physically received, <strong>98 accepted</strong>, and <strong>2 damaged</strong>.</p>

<figure class="wp-block-table max-w-lg">
  <table>
    <thead>
      <tr>
        <th>Stock Movement</th>
        <th>Quantity</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Opening stock</td><td>20</td></tr>
      <tr><td>Accepted stock received</td><td class="text-[#167c70] font-semibold">+98</td></tr>
      <tr><td>Total available before sales</td><td>118</td></tr>
      <tr><td>Units sold</td><td class="text-amber-700 font-semibold">&minus;35</td></tr>
      <tr class="bg-[#F0FDF9]"><td><strong>Closing available stock</strong></td><td class="text-[#167c70] font-bold"><strong>83</strong></td></tr>
    </tbody>
  </table>
</figure>

<p class="wp-block-paragraph font-normal">You should now have <strong>83 saleable units remaining</strong>. The two damaged products should remain recorded separately until they are returned, replaced, written off, or otherwise resolved.</p>

<p class="wp-block-paragraph font-normal">If you physically count 83 saleable units, your stock record matches. <strong>If you find only 78, you have five units to investigate.</strong> Possible reasons include unrecorded sales, damage, incorrect receiving entries, stock transfers, or counting mistakes. The purpose of inventory tracking and <a href="/blog/pos-reconciliation/" class="text-[#167c70] font-semibold underline">POS reconciliation</a> is to make these differences visible and traceable.</p>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="calculate-purchase-cost-and-stock-value" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">6. How to Calculate Purchase Cost and Stock Value</h2>

<p class="wp-block-paragraph font-normal">Knowing how many products you purchased is only one part of inventory management. You should also understand how much money is invested in your remaining stock. This is called <strong>inventory valuation</strong>.</p>

<p class="wp-block-paragraph font-normal">For a simple example, suppose you purchase 100 units of a product at Rs. 500 per unit:</p>
<ul class="list-disc pl-6 space-y-1.5 text-zinc-700 font-normal my-4">
  <li><strong>Total purchase cost:</strong> 100 &times; Rs. 500 = <strong>Rs. 50,000</strong></li>
  <li><strong>Accepted purchase value (98 units):</strong> 98 &times; Rs. 500 = <strong>Rs. 49,000</strong></li>
  <li><strong>Damaged units tracked separately (2 units):</strong> 2 &times; Rs. 500 = <strong>Rs. 1,000</strong> (handled per your return, replacement, or write-off policy)</li>
</ul>

<h3 class="text-xl font-bold text-[#0F2A26] mt-8 mb-3">Example: Calculate Remaining Stock Value</h3>
<p class="wp-block-paragraph font-normal">With 20 opening units + 98 accepted units &minus; 35 units sold = <strong>83 saleable units</strong> remaining at Rs. 500 per unit: <code>83 &times; Rs. 500 = Rs. 41,500</code>. This is not your selling value or profit &mdash; it is the basic cost value of your remaining inventory.</p>

<h3 class="text-xl font-bold text-[#0F2A26] mt-8 mb-3">What If You Purchase the Same Product at Different Prices?</h3>
<p class="wp-block-paragraph font-normal">Supplier prices can change between orders. For example:</p>

<figure class="wp-block-table">
  <table>
    <thead>
      <tr>
        <th>Purchase</th>
        <th>Quantity</th>
        <th>Unit Cost</th>
        <th>Total Cost</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>First purchase</strong></td><td>50</td><td>Rs. 500</td><td>Rs. 25,000</td></tr>
      <tr><td><strong>Second purchase</strong></td><td>50</td><td>Rs. 550</td><td>Rs. 27,500</td></tr>
      <tr class="bg-[#F0FDF9]"><td><strong>Total</strong></td><td><strong>100</strong></td><td><strong>Rs. 525 (Weighted Avg)</strong></td><td class="text-[#167c70] font-bold"><strong>Rs. 52,500</strong></td></tr>
    </tbody>
  </table>
</figure>

<p class="wp-block-paragraph font-normal">Your weighted average unit cost is <code>Total Purchase Cost &divide; Total Quantity = Rs. 52,500 &divide; 100 = Rs. 525 per unit</code>. If you have 60 units remaining and use the weighted average cost method: <code>60 &times; Rs. 525 = Rs. 31,500</code>.</p>

<p class="wp-block-paragraph font-normal">Businesses may use different inventory valuation methods, including <strong>FIFO (First In, First Out)</strong> and <strong>weighted average cost</strong>, depending on their accounting policies and applicable requirements. Also consider freight, import duties, and other directly attributable costs when calculating inventory cost where applicable; taxes and discounts should be treated according to the relevant accounting rules.</p>

<!-- Visual 3: Closing Stock Formula & Weighted Average Valuation -->
<figure class="my-8">
  <img
    src="/images/uploads/2026/12/closing-stock-valuation-formula.webp"
    alt="Closing stock formula 20 opening plus 98 accepted minus 35 sold equals 83 saleable units worth Rs. 41,500, plus weighted average cost example Rs. 525 per unit"
    width="1280"
    height="720"
    loading="lazy"
    class="rounded-2xl border border-[#E4E2DA] w-full h-auto shadow-md"
  />
  <figcaption class="text-xs text-zinc-500 mt-2 text-center">Closing Stock &amp; Valuation Breakdown: Reconciling expected (83) vs. physical count (78) and calculating weighted average cost (Rs. 525/unit).</figcaption>
</figure>

<!-- Interactive Tool 2: Purchase-to-Stock & Weighted Average Valuation Calculator -->
<div id="interactive-supplier-stock-calculator" class="supplier-stock-valuation-calculator-widget my-10 rounded-3xl border-2 border-[#167c70]/40 bg-[#FAF9F5] p-5 sm:p-8 shadow-sm scroll-mt-28">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#E4E2DA]">
    <div>
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#167c70]/10 text-[#167c70] uppercase tracking-wider mb-2">
        <span>&bull;</span> Free Interactive Calculator
      </div>
      <h3 class="text-xl sm:text-2xl font-extrabold text-[#0F2A26] tracking-tight m-0">Supplier Purchase-to-Stock &amp; Valuation Calculator</h3>
      <p class="text-xs sm:text-sm text-zinc-600 mt-1 mb-0 font-normal">Enter your opening stock, delivery quantities, sales, and unit costs to verify closing stock, physical count variance, and inventory value.</p>
    </div>
    <div class="flex flex-wrap items-center gap-2 shrink-0">
      <button type="button" data-ssvc-preset="blog-example" class="ssvc-preset-btn px-3 py-1.5 rounded-xl border border-[#167c70] bg-[#167c70] text-white text-xs font-bold transition-colors cursor-pointer">Blog Example (83 vs 78)</button>
      <button type="button" data-ssvc-preset="abc-delivery" class="ssvc-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer">ABC Delivery (94 Accepted)</button>
      <button type="button" data-ssvc-preset="weighted-avg" class="ssvc-preset-btn px-3 py-1.5 rounded-xl border border-[#E4E2DA] bg-white text-zinc-700 hover:border-[#167c70] text-xs font-bold transition-colors cursor-pointer">Weighted Avg (Rs. 525)</button>
    </div>
  </div>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div>
        <label for="ssvc-opening" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Opening Stock (Units)</label>
        <input id="ssvc-opening" type="number" min="0" value="20" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-opening-cost" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Opening Stock Unit Cost (Rs.)</label>
        <input id="ssvc-opening-cost" type="number" min="0" value="500" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-ordered" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">PO Ordered Quantity</label>
        <input id="ssvc-ordered" type="number" min="0" value="100" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-received" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Physically Received Qty</label>
        <input id="ssvc-received" type="number" min="0" value="100" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-damaged" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Damaged / Rejected Qty</label>
        <input id="ssvc-damaged" type="number" min="0" value="2" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-rose-700 focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-purchase-cost" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">New Purchase Unit Cost (Rs.)</label>
        <input id="ssvc-purchase-cost" type="number" min="0" value="500" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-sold" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Units Sold</label>
        <input id="ssvc-sold" type="number" min="0" value="35" class="w-full px-3.5 py-2.5 rounded-xl border border-[#E4E2DA] bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
      <div>
        <label for="ssvc-physical" class="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 mb-1">Physical Shelf Count (Units)</label>
        <input id="ssvc-physical" type="number" min="0" value="78" class="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#167c70]/50 bg-white text-sm font-mono font-bold text-[#0F2A26] focus:outline-none focus:border-[#167c70]" />
      </div>
    </div>

    <div class="lg:col-span-6 rounded-2xl border border-[#E4E2DA] bg-white p-5 flex flex-col justify-between shadow-xs">
      <div>
        <div class="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#E4E2DA]">
          <span class="text-sm font-extrabold text-[#0F2A26]">Stock &amp; Valuation Summary</span>
          <span id="ssvc-status-badge" class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">5-Unit Shortage</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
          <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-zinc-500">Accepted Stock</span>
            <span id="ssvc-out-accepted" class="block text-base font-extrabold text-[#167c70] font-mono mt-0.5">98 units</span>
          </div>
          <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-zinc-500">Not Delivered</span>
            <span id="ssvc-out-short" class="block text-base font-extrabold text-amber-700 font-mono mt-0.5">0 units</span>
          </div>
          <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-zinc-500">Expected Closing</span>
            <span id="ssvc-out-closing" class="block text-base font-extrabold text-[#0F2A26] font-mono mt-0.5">83 units</span>
          </div>
          <div class="p-3 rounded-xl bg-[#0F2A26] text-white">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-[#7AE582]">Count Variance</span>
            <span id="ssvc-out-variance" class="block text-base sm:text-lg font-extrabold text-rose-400 font-mono mt-0.5">-5 units short</span>
          </div>
          <div class="p-3 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-zinc-500">Weighted Avg Cost</span>
            <span id="ssvc-out-weighted-cost" class="block text-base font-extrabold text-[#0F2A26] font-mono mt-0.5">Rs. 500</span>
          </div>
          <div class="p-3 rounded-xl bg-[#F0FDF9] border border-[#167c70]/30">
            <span class="block text-[10px] uppercase font-bold tracking-wider text-[#167c70]">Remaining Value</span>
            <span id="ssvc-out-stock-value" class="block text-base font-extrabold text-[#167c70] font-mono mt-0.5">Rs. 41,500</span>
          </div>
        </div>

        <div class="text-xs text-zinc-600 mb-3 flex items-center justify-between px-1">
          <span>Damaged stock held separately:</span>
          <strong id="ssvc-out-damaged-value" class="font-mono text-rose-700">Rs. 1,000</strong>
        </div>

        <div id="ssvc-diagnosis-box" class="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-950 leading-relaxed">
          Your system expects 83 saleable units, but only 78 units are on the shelf.
        </div>
      </div>

      <div class="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
        <span>Runs locally in your browser &bull; HulmPOS Starter Rs. 2,500/mo</span>
        <a href="https://app.hulmsolutions.com/Register" class="text-xs font-bold text-[#167c70] hover:underline">Track Purchases in HulmPOS &rarr;</a>
      </div>
    </div>
  </div>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="po-vs-invoice-vs-grn" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">7. Purchase Order vs. Supplier Invoice vs. Goods Received Note</h2>

<p class="wp-block-paragraph font-normal">These three records serve completely different purposes in <a href="/blog/what-is-a-pos-purchase/" class="text-[#167c70] font-semibold underline">POS purchasing</a> and accounting:</p>

<figure class="wp-block-table">
  <table>
    <thead>
      <tr>
        <th>Record</th>
        <th>What It Proves</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Purchase Order (PO)</strong></td><td>What your business ordered</td></tr>
      <tr><td><strong>Goods Received Note (GRN)</strong></td><td>What was physically received and accepted</td></tr>
      <tr><td><strong>Supplier Invoice</strong></td><td>What the supplier is charging your business</td></tr>
    </tbody>
  </table>
</figure>

<p class="wp-block-paragraph font-normal">For example, if your <strong>purchase order</strong> is 100 units, <strong>goods received</strong> are 96 units, <strong>accepted quantity</strong> is 94 units, and the <strong>supplier invoice</strong> bills 100 units, these records immediately reveal a <strong>six-unit difference</strong> between the invoiced quantity and the accepted quantity. Before approving supplier payment, investigate the discrepancy and resolve it using the supplier&apos;s agreed terms.</p>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="common-supplier-purchase-mistakes" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">8. 6 Common Supplier Purchase and Inventory Mistakes</h2>

<p class="wp-block-paragraph font-normal">Even businesses with regular suppliers can experience stock discrepancies. Avoid these six mistakes:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">1. Updating Inventory Before Receiving Products</h3>
    <p class="text-sm text-zinc-600 m-0">Some businesses add products to inventory immediately after placing an order. Record the purchase order first, then record actual receiving separately.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">2. Trusting Supplier Invoices Without Counting Products</h3>
    <p class="text-sm text-zinc-600 m-0">An invoice shows what the supplier is charging you, not what physically arrived. Count and inspect deliveries before accepting them.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">3. Ignoring Damaged or Missing Products</h3>
    <p class="text-sm text-zinc-600 m-0">If damaged or missing quantities are not documented, your purchase and stock records become inaccurate. Record the difference and follow up with the supplier.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">4. Not Recording Purchase Prices</h3>
    <p class="text-sm text-zinc-600 m-0">If you only record product quantities, you cannot calculate how much money is invested in your inventory. Maintain accurate purchase prices and supplier records.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">5. Mixing Multiple Supplier Records</h3>
    <p class="text-sm text-zinc-600 m-0">When you buy the same product from different suppliers, maintain clear purchase histories so comparing supplier prices and reviewing past purchases stays simple.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">6. Not Reconciling Physical Stock</h3>
    <p class="text-sm text-zinc-600 m-0">Your software showing 83 units does not automatically mean 83 units are on the shelf. Conduct regular stock counts and investigate differences early.</p>
  </div>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="how-pos-connects-purchases-inventory" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">9. How a POS System Connects Supplier Purchases With Inventory</h2>

<p class="wp-block-paragraph font-normal">Managing purchase orders, supplier invoices, receiving records, and inventory in <a href="/blog/excel-vs-pos-software-for-retail-shops/" class="text-[#167c70] font-semibold underline">separate spreadsheets</a> becomes difficult as your business grows and different employees handle purchasing, receiving, sales, and stock management. Without organized records, the owner has to depend on employees for answers about what was ordered, received, purchased, or sold.</p>

<p class="wp-block-paragraph font-normal">Look for a <a href="/features/" class="text-[#167c70] font-semibold underline">POS and inventory management system</a> that supports:</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6 text-sm font-semibold text-[#0F2A26]">
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Supplier management</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Purchase order creation</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Purchase records</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Product &amp; quantity management</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Inventory tracking</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Supplier purchase history</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Stock &amp; sales reporting</div>
  <div class="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA]">&check; Purchase cost records</div>
</div>

<!-- Visual 4: Actual HulmPOS Reorder Alerts Screen (Hulm Solutions Visual) -->
<figure class="my-8">
  <img
    src="/images/home/dashboard/hulm-pos-reorder-alerts.webp"
    alt="Actual HulmPOS Reorder Alerts screen showing low-stock thresholds, current quantity, reorder point, and stock alerts for timely supplier purchasing"
    width="1280"
    height="650"
    loading="lazy"
    class="rounded-2xl border border-[#E4E2DA] w-full h-auto shadow-md"
  />
  <figcaption class="text-xs text-zinc-500 mt-2 text-center">Actual HulmPOS Reorder Alerts screen: spot low-stock and out-of-stock products before creating your next supplier Purchase Order.</figcaption>
</figure>

<p class="wp-block-paragraph font-normal">The important thing is maintaining a traceable relationship between supplier purchases and inventory movements. A POS system supports this process, while employees continue verifying deliveries, recording discrepancies, and conducting physical stock counts.</p>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="manage-supplier-purchases-hulmpos" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">10. Manage Supplier Purchases and Inventory With HulmPOS</h2>

<p class="wp-block-paragraph font-normal">If you own a <a href="/industries/retail-store/" class="text-[#167c70] font-semibold underline">retail store</a>, grocery shop, supermarket, <a href="/industries/pharmacy-store/" class="text-[#167c70] font-semibold underline">pharmacy</a>, or wholesale business, keeping track of supplier purchases is just as important as recording daily sales. You need clear answers to six everyday questions:</p>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-6">
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">Which supplier provided your products?</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">What products did you purchase?</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">How much did you pay?</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">How many units were recorded in your purchase?</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">What stock is currently available?</div>
  <div class="p-4 rounded-xl bg-[#FAF9F5] border border-[#E4E2DA] text-sm font-medium text-[#0F2A26]">How much inventory is remaining?</div>
</div>

<p class="wp-block-paragraph font-normal"><strong>HulmPOS</strong> is a cloud-based POS and business management solution designed to help Pakistani businesses organize their sales, purchasing, suppliers, and inventory operations in one place:</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5"><a href="/vendors-management/" class="text-[#167c70] hover:underline">Manage Suppliers</a></h3>
    <p class="text-sm text-zinc-600 m-0">Maintain supplier records and organize supplier-related business information.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5"><a href="/purchase-orders/" class="text-[#167c70] hover:underline">Create Purchase Orders</a></h3>
    <p class="text-sm text-zinc-600 m-0">Record products and quantities you intend to purchase from suppliers.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5">Manage Purchases</h3>
    <p class="text-sm text-zinc-600 m-0">Keep purchase records organized so you can review supplier transactions and purchase history.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#E4E2DA] bg-white shadow-xs">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5"><a href="/inventory-management/" class="text-[#167c70] hover:underline">Track Inventory</a></h3>
    <p class="text-sm text-zinc-600 m-0">Manage product stock and maintain organized inventory records synced with sales.</p>
  </div>
  <div class="p-5 rounded-2xl border border-[#167c70]/30 bg-[#F0FDF9] md:col-span-2">
    <h3 class="text-base font-bold text-[#0F2A26] mt-0 mb-1.5"><a href="/reporting-module/" class="text-[#167c70] hover:underline">Review Business Reports</a></h3>
    <p class="text-sm text-zinc-700 m-0">Access business and sales information remotely (<a href="/blog/manage-shop-remotely/" class="text-[#167c70] font-semibold underline">even when you are away from the shop</a>) to understand your operations more clearly.</p>
  </div>
</div>

<!-- Visual 5: Actual HulmPOS Supplier-to-Inventory Suite (Hulm Solutions Visual) -->
<figure class="my-8">
  <img
    src="/images/uploads/2026/12/hulmpos-supplier-purchase-workflow.webp"
    alt="Actual HulmPOS Inventory Management screen showing 105 items, cost, price, stock value Rs 4,119,213.00 alongside five supplier purchase and stock tracking capabilities"
    width="1280"
    height="720"
    loading="lazy"
    class="rounded-2xl border border-[#E4E2DA] w-full h-auto shadow-md"
  />
  <figcaption class="text-xs text-zinc-500 mt-2 text-center">Actual HulmPOS Inventory &amp; Stock Value Screen: manage suppliers, create purchase orders, verify deliveries, and monitor real-time inventory value.</figcaption>
</figure>

<!-- Official HulmPOS Pricing & Links Box -->
<div class="my-8 rounded-3xl border-2 border-[#167c70]/40 bg-gradient-to-br from-[#FAF9F5] to-[#F0FDF9] p-6 sm:p-8 shadow-sm">
  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-[#E4E2DA]">
    <div>
      <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#167c70]/10 text-[#167c70] uppercase tracking-wider mb-2">HulmPOS Subscription</span>
      <h3 class="text-2xl font-extrabold text-[#0F2A26] m-0">Rs. 2,500<span class="text-sm font-medium text-zinc-500"> / month for 1 user and 1 branch</span></h3>
    </div>
    <div class="flex flex-wrap gap-2.5 shrink-0">
      <a href="https://app.hulmsolutions.com/Register" class="blog-cta-btn">Start 14-Day Free Trial &rarr;</a>
      <a href="/pricing/" class="blog-cta-outline">View All Plans</a>
    </div>
  </div>
  <p class="text-sm text-zinc-700 m-0 leading-relaxed">
    Instead of searching through old invoices, notebooks, and separate spreadsheets, organize your purchasing and inventory information in one system. Explore <a href="/" class="text-[#167c70] font-semibold underline">HulmPOS</a> or see dedicated solutions for retail businesses at <a href="/industries/retail-store/" class="text-[#167c70] font-semibold underline">HulmPOS for Retail Stores</a>.
  </p>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<h2 id="frequently-asked-questions" class="text-2xl sm:text-3xl font-bold text-[#0F2A26] mt-10 mb-4 tracking-tight">Frequently Asked Questions About Supplier Purchases and Stock Tracking</h2>

<div class="schema-faq space-y-4 my-8">
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">1. What is a purchase order in inventory management?</strong>
    <p class="schema-faq-answer">A purchase order is a document or digital record that a business creates when ordering products from a supplier. It records product names, quantities, agreed prices, and other order details before delivery.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">2. Does creating a purchase order automatically increase inventory?</strong>
    <p class="schema-faq-answer">No. A purchase order records what you intend to buy. Inventory should be updated based on the actual quantity received and accepted, not simply the quantity ordered.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">3. What should I do if a supplier delivers fewer products than ordered?</strong>
    <p class="schema-faq-answer">Record the actual quantity received, compare it with the purchase order and supplier invoice, document the missing quantity, and contact the supplier for a correction, replacement, or agreed resolution.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">4. What is a Goods Received Note (GRN)?</strong>
    <p class="schema-faq-answer">A Goods Received Note is a record of products physically delivered and received by a business. It helps verify quantities, inspect product conditions, and compare deliveries with purchase orders.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">5. How do I calculate remaining stock after a purchase?</strong>
    <p class="schema-faq-answer">Use this formula: Closing Stock = Opening Stock + Accepted Stock Received &minus; Sales &minus; Other Stock Reductions + Other Stock Increases. For example, if you have 20 units, receive 98 units, and sell 35 units, your closing stock is 83 units before any other stock movements.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">6. How do I calculate the value of my remaining inventory?</strong>
    <p class="schema-faq-answer">Multiply the remaining stock quantity by its applicable unit cost. For example, 50 remaining units at Rs. 500 each have a basic inventory value of Rs. 25,000. If purchase prices vary, use the inventory valuation method adopted by your business.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">7. What is the difference between a purchase order and a supplier invoice?</strong>
    <p class="schema-faq-answer">A purchase order records what your business requested from the supplier. A supplier invoice records the amount the supplier is charging. The goods received record documents what physically arrived and was accepted.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">8. Why does my inventory show more products than I physically have?</strong>
    <p class="schema-faq-answer">Possible reasons include unrecorded sales, damaged products, incorrect receiving entries, theft, stock transfers, duplicate or incorrect records, and counting errors. Review stock movements and investigate discrepancies.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">9. Can POS software help track supplier purchases and inventory?</strong>
    <p class="schema-faq-answer">Yes. POS systems with supplier management, purchase order, purchasing, and inventory features can help organize supplier transactions and stock records. The accuracy still depends on proper receiving, data entry, and stock reconciliation.</p>
  </div>
  <div class="schema-faq-section p-5 rounded-2xl border border-[#E4E2DA] bg-[#FAF9F5]">
    <strong class="schema-faq-question">10. Why should small retail shops use purchase management software?</strong>
    <p class="schema-faq-answer">Even small shops need accurate purchase records to track supplier transactions, verify received quantities, monitor inventory, review purchase prices, and understand how much money is invested in stock.</p>
  </div>
</div>

<hr class="my-10 border-[#E4E2DA]" />

<!-- Final Thoughts & Brand CTA -->
<div id="final-thoughts-supplier-stock-tracking" class="my-12 rounded-3xl bg-[#0F2A26] p-8 sm:p-12 text-white shadow-xl text-center border border-[#167c70]/25 scroll-mt-28">
  <div class="max-w-2xl mx-auto">
    <span class="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#167c70] text-[#FAF9F5] mb-4">
      Final Thoughts
    </span>
    <h2 class="text-2xl sm:text-4xl font-bold mb-4 tracking-tight !text-white" style="color: #ffffff !important;">
      Know What You Ordered. Verify What You Received. Control What Remains in Your Shop.
    </h2>
    <p class="text-base !text-white/85 mb-5 leading-relaxed font-normal" style="color: rgba(255, 255, 255, 0.85) !important;">
      Buying products from suppliers is not the difficult part of running a shop. The real challenge is knowing exactly what you ordered, what arrived, what you accepted, what you paid, and how much stock remains. A supplier invoice alone cannot answer all these questions.
    </p>
    <p class="text-sm !text-white/80 mb-7 leading-relaxed font-normal" style="color: rgba(255, 255, 255, 0.8) !important;">
      Start recording every purchase, verify every delivery, document damaged or missing products, and reconcile your physical stock with your business records. When your purchasing and inventory information is organized in HulmPOS, you can identify discrepancies earlier and maintain greater control over your business.
    </p>

    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
      <a href="https://app.hulmsolutions.com/Register" class="blog-cta-btn rounded-full !bg-[#7AE582] !text-[#0F2A26] hover:!bg-[#8ef095] font-bold text-sm sm:text-base px-8 py-3.5" style="background-color: #7AE582 !important; color: #0F2A26 !important; text-decoration: none !important;">
        START YOUR 14-DAY FREE TRIAL &rarr;
      </a>
      <a href="/book-a-demo/" class="blog-cta-outline rounded-full !bg-transparent !text-white !border-white/40 hover:!bg-white/10 text-sm sm:text-base px-6 py-3.5" style="background-color: transparent !important; color: #ffffff !important; border: 1.5px solid rgba(255, 255, 255, 0.4) !important; text-decoration: none !important;">
        Book a Live Demo
      </a>
    </div>

    <div class="pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-300 font-normal">
      <span>HulmPOS: Rs. 2,500/month (1 User &bull; 1 Branch)</span>
      <span>&bull;</span>
      <a href="/industries/retail-store/" class="!text-[#7AE582] font-semibold hover:underline" style="color: #7AE582 !important; text-decoration: underline !important;">Retail Store POS</a>
      <span>&bull;</span>
      <a href="/contact/" class="!text-[#7AE582] font-semibold hover:underline" style="color: #7AE582 !important; text-decoration: underline !important;">Contact Us</a>
    </div>
  </div>
</div>`
};
