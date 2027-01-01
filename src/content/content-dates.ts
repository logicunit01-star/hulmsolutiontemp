/**
 * Content dates for crawlers (Article dateModified, WebPage lastReviewed, sitemap <lastmod>, RSS).
 *
 * Rule: bump a date ONLY when the visible content of that page changes in a meaningful way
 * (new/rewritten sections, facts, FAQs). Do not bump for layout, styling or tracking changes —
 * Google ignores lastmod values that change without real content changes.
 *
 * - BLOG_CONTENT_UPDATED: posts whose text was revised on the new site. Their dateModified becomes
 *   the date specified. datePublished always stays the original live publish date.
 * - BLOG_LAST_REVIEWED: date the editorial team last reviewed each post (WebPage.lastReviewed).
 * - PAGE_CONTENT_UPDATED: non-blog pages whose copy changed after the site release date.
 */

const KEYWORD_PASS = "2026-10-02T12:00:00+05:00";

export const BLOG_CONTENT_UPDATED: Record<string, string> = {
  "supplier-purchase-stock-tracking": "2026-12-17T12:00:00+05:00",
  "manage-shop-remotely": "2026-12-03T17:30:00+05:00",
  "one-branch-profitable-another-losing-branch-performance": "2026-12-01T12:00:00+05:00",
  "forget-to-update-stock": "2026-11-27T12:00:00+05:00",
  "track-cash-card-bank-transfer-payments": "2026-11-24T12:00:00+05:00",
  "cash-drawer-management-start-end-day": "2026-11-18T12:00:00+05:00",
  "cloud-pos-vs-desktop-pos": "2026-11-17T12:00:00+05:00",
  "restaurant-food-cost-calculator": "2026-11-11T12:00:00+05:00",
  "switch-pos-software-without-losing-data": "2026-10-30T12:00:00+05:00",
  "what-is-pos": "2026-11-30T12:00:00+05:00",
  "best-point-of-sale-system-for-small-business-in-pakistan": "2024-12-30T12:00:00+05:00",
  "best-free-pos-software-and-system": "2025-01-16T12:00:00+05:00",
  "how-does-pos-machine-work": "2025-01-23T12:00:00+05:00",
  "what-is-point-of-sale-transaction": "2027-01-01T19:45:00+05:00",
  "cloud-pos-software-for-retail-stores": "2026-12-10T16:12:00+05:00",
  "what-is-pos-experience-12-tips-to-satisfy-your-customers": "2027-01-01T16:15:00+05:00",
  "pos-reconciliation": "2025-02-28T12:00:00+05:00",
  "what-is-a-pos-person-meaning-and-responsibilities": "2025-03-07T12:00:00+05:00",
  "what-is-pos-skills-understand-pos-skill-meaning": "2025-03-28T12:00:00+05:00",
  "what-is-a-pos-purchase": "2025-04-14T12:00:00+05:00",
  "best-pos-system-for-retail": "2026-12-21T18:00:00+05:00",
  "excel-vs-pos-software-for-retail-shops": "2026-11-03T12:00:00+05:00",
  "how-to-manage-multiple-retail-branches-without-separate-spreadsheets": "2026-11-04T12:00:00+05:00",
  "manage-multiple-retail-branches": "2026-11-04T12:00:00+05:00",
  "what-is-pos-debit-meaning": "2025-07-24T12:00:00+05:00",
};

/** Every post was reviewed by the editorial team in the 2 Oct 2026 pass. */
export const BLOG_LAST_REVIEWED_DEFAULT = KEYWORD_PASS;
export const BLOG_LAST_REVIEWED: Record<string, string> = {
  "what-is-point-of-sale-transaction": "2027-01-01T19:45:00+05:00",
  "what-is-pos-experience-12-tips-to-satisfy-your-customers": "2027-01-01T16:15:00+05:00",
};

export const PAGE_CONTENT_UPDATED: Record<string, string> = {
  ...Object.fromEntries(
    [
      "/features/",
      "/pricing/",
      "/integration/",
      "/mobile-pos/",
      "/fbr-integrated-pos-pakistan/",
      "/zatca/",
      "/about/",
      "/contact/",
      "/author/",
      "/customer-management/",
      "/order-management/",
      "/logistics-management-software/",
      "/cattle-management-software/",
      "/industries/",
      "/industries/bakery-pos-system/",
      "/industries/cafe/",
      "/industries/clothing-store/",
      "/industries/electric-store/",
      "/industries/furniture-store/",
      "/industries/jewellery-shop/",
      "/industries/manufacturing-industries/",
      "/industries/pharmacy-store/",
      "/industries/retail-store/",
      "/industries/salon-pos/",
      "/industries/toys-store/",
      "/pos-software-usa/",
      "/pos-software-ksa/",
      "/pos-software-qatar/",
      "/editorial-policy/",
    ].map((route) => [route, KEYWORD_PASS]),
  ),
  "/pos-software-uae/": "2026-12-04T19:20:00+05:00",
  "/pos-software-karachi/": "2026-12-03T16:07:00+05:00",
  "/pos-software-lahore/": "2026-12-03T18:15:00+05:00",
  "/pos-software-islamabad/": "2026-12-03T18:15:00+05:00",
  "/website/": "2026-12-10T19:00:00+05:00",
  "/industries/restaurant-pos/": "2026-12-22T12:00:00+05:00",
  "/reporting-module/": "2026-12-23T14:56:00+05:00",
  "/purchase-orders/": "2026-12-23T15:27:00+05:00",
  "/pos-case-studies/": "2026-12-23T15:32:00+05:00",
  "/pos-case-studies/sara-zara-baby-kids-store-pos/": "2026-12-23T15:32:00+05:00",
  "/vendors-management/": "2026-12-24T19:13:20+05:00",
  "/inventory-management/": "2026-12-24T19:13:00+05:00",
  "/pos-alternatives/": "2027-01-01T00:00:00+05:00",
  "/pos-alternatives/hulmpos-vs-mintpos/": "2026-12-30T13:42:00+05:00",
  "/pos-alternatives/hulmpos-vs-loyverse/": "2027-01-01T16:11:00+05:00",
};
