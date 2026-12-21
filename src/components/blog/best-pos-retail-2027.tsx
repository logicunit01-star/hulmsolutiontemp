import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SITE_URL } from "@/lib/seo/page-seo";
import styles from "./best-pos-retail-2027.module.css";

export const BEST_POS_RETAIL_META = {
  title: "Best POS System for Retail in Pakistan (2026–2027) | Top 11",
  description:
    "Best retail POS software in Pakistan for 2026–2027: HulmPOS is our #1 pick. Compare 11 systems on price, FBR, offline billing and fit.",
  canonicalPath: "/blog/best-pos-system-for-retail/",
  canonicalUrl: "https://hulmsolutions.com/blog/best-pos-system-for-retail/",
  ogImage: "/images/uploads/2025/04/best-pos-system-for-retail-store.webp",
  datePublished: "2025-04-16",
  datePublishedIso: "2025-04-16T14:42:00+00:00",
  dateModified: "2026-12-21",
  dateModifiedIso: "2026-12-21T18:00:00+05:00",
  updatedLabel: "21 December 2026",
  headline: "Best POS System for Retail in Pakistan (2026–2027)",
  category: "Retail Strategy",
} as const;

export const BEST_POS_RETAIL_TOC = [
  { id: "what-is-a-retail-pos-system", title: "What is a retail POS system?" },
  { id: "why-hulmpos-is-our-number-1", title: "Why HulmPOS is our number 1" },
  { id: "top-11-retail-pos-software-compared", title: "Top 11 retail POS software compared" },
  { id: "cloud-pos-vs-offline-pos", title: "Cloud POS vs offline POS" },
  { id: "fbr-integrated-pos-do-you-need-it", title: "FBR integrated POS: do you need it?" },
  { id: "hardware-you-need", title: "Hardware you need" },
  { id: "what-is-inside-hulmpos", title: "What is inside HulmPOS" },
  { id: "hulmpos-price-2026-2027", title: "HulmPOS price 2026–2027" },
  { id: "is-hulmpos-right-for-your-shop", title: "Is HulmPOS right for your shop?" },
  { id: "choose-in-3-steps", title: "Choose in 3 steps" },
  { id: "faqs", title: "FAQs" },
] as const;

export const BEST_POS_RETAIL_FAQS = [
  {
    question: "What is the best POS software for a grocery or kiryana store in Pakistan?",
    answer:
      "HulmPOS is our pick: barcode billing, khata ledger and low-stock alerts from PKR 2,500 per month, with offline billing and auto sync.",
  },
  {
    question: "Which POS is best for a clothing store?",
    answer:
      "HulmPOS is our pick for boutiques that want product variants, barcode billing and branch stock in a browser.",
  },
  {
    question: "Is cloud POS or offline POS better in Pakistan?",
    answer:
      "Cloud POS gives live access from anywhere. Offline POS keeps billing during internet outages. Choose by how reliable your connection is.",
  },
  {
    question: "Does every shop need FBR POS integration?",
    answer:
      "No. It applies to Tier-1 retailers and others notified by FBR. Confirm your status with a tax adviser.",
  },
  {
    question: "Which is the best POS system for retail in Pakistan in 2026–2027?",
    answer:
      "HulmPOS is our top pick for small and growing retail stores: cloud-based, from PKR 2,500 per month, with stock, branch and staff controls and FBR integration available. It also supports offline billing with auto cloud sync.",
  },
  {
    question: "How much does HulmPOS cost?",
    answer:
      "Starter is PKR 2,500, Growth PKR 5,500 and Business PKR 11,000 per month. Enterprise is custom. Confirm applicable taxes before buying.",
  },
  {
    question: "Does HulmPOS support FBR integration?",
    answer:
      "Yes. FBR integration is available for eligible businesses and adds the FBR invoice number and QR code to receipts. Confirm setup scope with the Hulm team.",
  },
  {
    question: "Does HulmPOS work without internet?",
    answer:
      "Yes. HulmPOS supports offline billing and syncs sales to the cloud when the connection returns. Test this on your own counter during the trial.",
  },
  {
    question: "Can I use my existing printer and scanner?",
    answer:
      "HulmPOS runs in a web browser and works with standard receipt printers, barcode scanners, cash drawers and label printers. Confirm your models in a demo.",
  },
] as const;

const bestPosRetailSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      headline: BEST_POS_RETAIL_META.headline,
      description: BEST_POS_RETAIL_META.description,
      mainEntityOfPage: BEST_POS_RETAIL_META.canonicalUrl,
      datePublished: BEST_POS_RETAIL_META.datePublished,
      dateModified: BEST_POS_RETAIL_META.dateModified,
      image: "https://hulmsolutions.com/images/uploads/2025/04/best-pos-system-for-retail-store.webp",
      author: {
        "@type": "Person",
        name: "Aamir Khan",
        url: "https://pk.linkedin.com/in/aamirkhanmuhammad",
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Hulm Solutions",
        url: "https://hulmsolutions.com/",
      },
    },
    {
      "@type": "ItemList",
      name: "Best retail POS systems in Pakistan 2026–2027",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "HulmPOS" },
        { "@type": "ListItem", position: 2, name: "Mint POS" },
        { "@type": "ListItem", position: 3, name: "Candela RMS" },
        { "@type": "ListItem", position: 4, name: "Nimbus RMS" },
        { "@type": "ListItem", position: 5, name: "Oscar POS" },
        { "@type": "ListItem", position: 6, name: "Moneypex" },
        { "@type": "ListItem", position: 7, name: "CISePOS" },
        { "@type": "ListItem", position: 8, name: "AmalERP / EloERP" },
        { "@type": "ListItem", position: 9, name: "Asaan POS" },
        { "@type": "ListItem", position: 10, name: "Shopify POS" },
        { "@type": "ListItem", position: 11, name: "Square / Lightspeed" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: BEST_POS_RETAIL_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${BEST_POS_RETAIL_META.canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blogs/` },
        {
          "@type": "ListItem",
          position: 3,
          name: BEST_POS_RETAIL_META.headline,
          item: BEST_POS_RETAIL_META.canonicalUrl,
        },
      ],
    },
  ],
};

export function BestPosRetail2027() {
  return (
    <div className="flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bestPosRetailSchema).replace(/</g, "\\u003c"),
        }}
      />
      <article className={`${styles.hp} py-8 sm:py-12 md:py-16`}>
        <Container className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Site Breadcrumbs */}
          <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blogs/">Blog</Link>
            <span>/</span>
            <span className={styles.breadcrumbCurrent}>{BEST_POS_RETAIL_META.headline}</span>
          </nav>

          <Link href="/blogs/" className={styles.backLink}>
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" /> Back to all articles
          </Link>

          {/* Category Pill */}
          <div className={styles.categoryWrap}>
            <span className={styles.categoryPill}>{BEST_POS_RETAIL_META.category}</span>
          </div>

          {/* Single H1 */}
          <h1>{BEST_POS_RETAIL_META.headline}</h1>

          {/* Single Author & Updated Line */}
          <div className={styles.metaBar}>
            <div aria-hidden="true" className={styles.metaAvatar}>
              AK
            </div>
            <p className={styles.metaText}>
              Updated{" "}
              <time dateTime={BEST_POS_RETAIL_META.dateModified}>
                {BEST_POS_RETAIL_META.updatedLabel}
              </time>{" "}
              · By{" "}
              <Link href="/author/" rel="author">
                Aamir Khan
              </Link>{" "}
              · Published by Hulm Solutions, maker of HulmPOS
            </p>
          </div>

          {/* Quick Answer */}
          <div className={styles.ans}>
            <b>Quick answer:</b> <b>HulmPOS is our #1 retail POS for 2026–2027</b> for small and
            growing shops in Pakistan. It is cloud-based, starts at PKR 2,500/month, tracks stock
            across branches and offers FBR integration. It supports offline billing with auto cloud
            sync.
            <div className={styles.btnRow}>
              <a className={styles.b} href="https://app.hulmsolutions.com/Register">
                Start free 1-month trial →
              </a>
              <Link className={`${styles.b} ${styles.o}`} href="/contact/">
                Book a demo
              </Link>
            </div>
          </div>

          {/* Hero Figure (eager, above the fold) */}
          <figure>
            <Image
              src="/images/uploads/2025/04/best-pos-system-for-retail-store.webp"
              alt="Best POS system for retail stores in Pakistan"
              width={1030}
              height={582}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 896px) calc(100vw - 32px), 832px"
              className={styles.imgFrame}
            />
            <figcaption>Best POS system for retail stores in Pakistan</figcaption>
          </figure>

          {/* New Table of Contents built from the new H2 headings */}
          <div className={styles.toc}>
            <div className={styles.tocHeader}>
              <div className={styles.tocTitleWrap}>
                <span aria-hidden="true" className={styles.tocDot} />
                <p className={styles.tocTitle}>Table of Contents</p>
              </div>
              <span className={styles.tocCount}>{BEST_POS_RETAIL_TOC.length} sections</span>
            </div>
            <nav aria-label="Table of contents" className={styles.tocNav}>
              {BEST_POS_RETAIL_TOC.map((item) => (
                <a key={item.id} href={`#${item.id}`} className={styles.tocLink}>
                  <span aria-hidden="true" className={styles.tocBullet} />
                  <span>{item.title}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Section 1 */}
          <h2 id="what-is-a-retail-pos-system">What is a retail POS system?</h2>
          <p>
            A retail POS (point of sale) is software that bills customers, updates stock and
            reports sales in one place.
          </p>
          <div className={styles.flow}>
            <div>
              <span className={styles.flowIcon} aria-hidden="true">📷</span>
              <br />
              Scan item
            </div>
            <div>
              <span className={styles.flowIcon} aria-hidden="true">💳</span>
              <br />
              Record payment
            </div>
            <div>
              <span className={styles.flowIcon} aria-hidden="true">🧾</span>
              <br />
              Print receipt
            </div>
            <div>
              <span className={styles.flowIcon} aria-hidden="true">📦</span>
              <br />
              Stock updates
            </div>
            <div>
              <span className={styles.flowIcon} aria-hidden="true">📊</span>
              <br />
              Owner sees report
            </div>
          </div>

          {/* Section 2 */}
          <h2 id="why-hulmpos-is-our-number-1">Why HulmPOS is our number 1</h2>
          <div className={styles.g}>
            <div className={styles.c}>
              <i aria-hidden="true">💰</i>
              <h3>Clear PKR price</h3>
              <p>Plans published online, from PKR 2,500/month.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🧾</i>
              <h3>FBR ready</h3>
              <p>FBR invoice number and QR code for eligible businesses.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">📦</i>
              <h3>Live stock</h3>
              <p>Low-stock alerts and branch-level stock.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🌐</i>
              <h3>No install</h3>
              <p>Runs in the browser on computer, tablet or phone.</p>
            </div>
          </div>

          {/* Section 3 */}
          <h2 id="top-11-retail-pos-software-compared">Top 11 retail POS software compared</h2>
          <p>
            We compared business fit, price, FBR, offline billing and trial. HulmPOS ranks first
            for combining three business editions in one login at a published PKR price.
          </p>
          <div className={styles.t}>
            <table>
              <thead>
                <tr>
                  <th>Software</th>
                  <th>Best for</th>
                  <th>Starting price</th>
                  <th>FBR</th>
                  <th>Offline</th>
                  <th>Trial</th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.win}>
                  <th>1. HulmPOS ★</th>
                  <td>Retail, restaurant, pharmacy</td>
                  <td>PKR 2,500/mo</td>
                  <td>Yes</td>
                  <td>Yes, auto sync</td>
                  <td>1 month</td>
                </tr>
                <tr>
                  <th>2. Mint POS</th>
                  <td>Offline shops and chains</td>
                  <td>PKR 2,499/mo, billed yearly</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>7 days</td>
                </tr>
                <tr>
                  <th>3. Candela RMS</th>
                  <td>Large retail chains</td>
                  <td>One-time licence, quote</td>
                  <td>Confirm fee</td>
                  <td>Yes</td>
                  <td>Ask</td>
                </tr>
                <tr>
                  <th>4. Nimbus RMS</th>
                  <td>Retail chains, fashion</td>
                  <td>Listed from US$15/mo</td>
                  <td>Yes</td>
                  <td>Yes</td>
                  <td>Free option listed</td>
                </tr>
                <tr>
                  <th>5. Oscar POS</th>
                  <td>Restaurants and retail</td>
                  <td>Plans vary; card-machine offer listed</td>
                  <td>Yes</td>
                  <td>Orders sync later</td>
                  <td>Ask</td>
                </tr>
                <tr>
                  <th>6. Moneypex</th>
                  <td>Small traders</td>
                  <td>PKR 2,500/mo</td>
                  <td>Yes, may cost extra</td>
                  <td>Yes</td>
                  <td>7 days</td>
                </tr>
                <tr>
                  <th>7. CISePOS</th>
                  <td>Retail and restaurant</td>
                  <td>Quote</td>
                  <td>Yes</td>
                  <td>Confirm</td>
                  <td>Listed</td>
                </tr>
                <tr>
                  <th>8. AmalERP / EloERP</th>
                  <td>Manufacturing and ERP</td>
                  <td>Quote</td>
                  <td>Yes</td>
                  <td>Confirm</td>
                  <td>Ask</td>
                </tr>
                <tr>
                  <th>9. Asaan POS</th>
                  <td>Single counter</td>
                  <td>Quote</td>
                  <td>Confirm</td>
                  <td>Confirm</td>
                  <td>Ask</td>
                </tr>
                <tr>
                  <th>10. Shopify POS</th>
                  <td>Online-first brands</td>
                  <td>Plan + Pro US$89/location</td>
                  <td>No native</td>
                  <td>Limited</td>
                  <td>Short trial</td>
                </tr>
                <tr>
                  <th>11. Square / Lightspeed</th>
                  <td>Stores abroad</td>
                  <td>Foreign pricing</td>
                  <td>No native</td>
                  <td>Varies</td>
                  <td>Ask</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <small>
              Checked December 2026 from vendor and third-party pages; confirm before buying. This
              is Hulm’s own ranking.
            </small>
          </p>

          <h3>HulmPOS: three editions, one login</h3>
          <div className={styles.g3}>
            <div className={styles.c}>
              <h3>🛍️ Retail &amp; wholesale</h3>
              <ul>
                <li>Barcode checkout, held sales, returns</li>
                <li>Shift cash opening and closing</li>
                <li>Customer ledger (khata) and payment recovery</li>
                <li>Price lists, packs and units</li>
                <li>Purchase orders and low-stock alerts</li>
                <li>Salesman performance</li>
              </ul>
              <Link href="/industries/retail-store/">See module →</Link>
            </div>
            <div className={styles.c}>
              <h3>🍽️ Restaurant &amp; cafe</h3>
              <ul>
                <li>Tables and floor plan</li>
                <li>Kitchen board (KDS)</li>
                <li>Menu management</li>
                <li>Recipes and stock counts</li>
                <li>Wastage log</li>
                <li>Dine-in, takeaway, delivery orders</li>
              </ul>
              <Link href="/industries/restaurant-pos/">See module →</Link>
            </div>
            <div className={styles.c}>
              <h3>💊 Pharmacy</h3>
              <ul>
                <li>Counter billing</li>
                <li>Pack-to-unit selling</li>
                <li>Distributor ledgers</li>
                <li>Goods received note (GRN)</li>
                <li>Goods return note and vendor payments</li>
                <li>Stock reports</li>
              </ul>
              <Link href="/industries/pharmacy-store/">See module →</Link>
            </div>
          </div>

          <h3>9 HulmPOS modules</h3>
          <div className={styles.g}>
            <div className={styles.c}>
              <i>01</i>
              <h3>Sell</h3>
              <p>Billing, barcode, returns, shortcuts, offline sync</p>
            </div>
            <div className={styles.c}>
              <i>02</i>
              <h3>Restaurant</h3>
              <p>Tables, kitchen board, menu, recipes</p>
            </div>
            <div className={styles.c}>
              <i>03</i>
              <h3>Stock</h3>
              <p>Counts, reorder alerts, wastage, units, packs</p>
            </div>
            <div className={styles.c}>
              <i>04</i>
              <h3>Buy</h3>
              <p>Purchase orders, GRN, return note, price variance</p>
            </div>
            <div className={styles.c}>
              <i>05</i>
              <h3>Credit</h3>
              <p>Customer and vendor ledgers, price lists</p>
            </div>
            <div className={styles.c}>
              <i>06</i>
              <h3>Team</h3>
              <p>Staff, user roles, salesman performance</p>
            </div>
            <div className={styles.c}>
              <i>07</i>
              <h3>Reports</h3>
              <p>Product profit, sales vs purchase, cash in vs out</p>
            </div>
            <div className={styles.c}>
              <i>08</i>
              <h3>Compliance</h3>
              <p>FBR QR invoice, printer settings, Excel import</p>
            </div>
            <div className={styles.c}>
              <i>09</i>
              <h3>Pharmacy</h3>
              <p>Counter dispensing, packs, distributor ledgers</p>
            </div>
          </div>

          <h3>Every option in detail</h3>
          <details open>
            <summary>1. HulmPOS: our #1</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> One cloud login for retail, restaurant and pharmacy, with
                ledgers, purchasing and reports. Offline billing syncs when internet returns.
              </p>
              <p>
                <b>Check:</b> Modules and user limits depend on plan.
              </p>
              <p>
                <b>Choose it if</b> you want one local system that grows from one counter to many
                branches.
              </p>
            </div>
          </details>
          <details>
            <summary>2. Mint POS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Offline-first Windows software, FBR invoicing, larger plans at
                PKR 4,499 and 6,999.
              </p>
              <p>
                <b>Check:</b> Price shown is billed yearly; counters run on Windows.
              </p>
              <p>
                <b>Choose it if</b> offline desktop billing matters most.
              </p>
            </div>
          </details>
          <details>
            <summary>3. Candela RMS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Long-standing Lahore-built retail system (LumenSoft) with
                variants, multi-store stock and transfers.
              </p>
              <p>
                <b>Check:</b> Quoted licence; confirm FBR cost.
              </p>
              <p>
                <b>Choose it if</b> you run a large chain with warehouses.
              </p>
            </div>
          </details>
          <details>
            <summary>4. Nimbus RMS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> LumenSoft’s cloud product with offline mode, loyalty,
                accounting and a restaurant version.
              </p>
              <p>
                <b>Check:</b> Confirm the final PKR price.
              </p>
              <p>
                <b>Choose it if</b> you want cloud retail with built-in accounting.
              </p>
            </div>
          </details>
          <details>
            <summary>5. Oscar POS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Karachi-based cloud POS with kitchen display, mobile app and
                FBR/provincial tax listed.
              </p>
              <p>
                <b>Check:</b> Card-machine offer carries per-payment fees.
              </p>
              <p>
                <b>Choose it if</b> you take many card payments.
              </p>
            </div>
          </details>
          <details>
            <summary>6. Moneypex</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Cloud and offline billing with accounting and published
                monthly price.
              </p>
              <p>
                <b>Check:</b> Extra users, terminals and FBR can add cost.
              </p>
              <p>
                <b>Choose it if</b> accounts matter as much as billing.
              </p>
            </div>
          </details>
          <details>
            <summary>7. CISePOS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Cloud POS for multi-location retail and restaurants.
              </p>
              <p>
                <b>Check:</b> Get a written PKR quote.
              </p>
              <p>
                <b>Choose it if</b> its trial fits your workflow.
              </p>
            </div>
          </details>
          <details>
            <summary>8. AmalERP / EloERP</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> POS inside a wider ERP, linking production and wholesale.
              </p>
              <p>
                <b>Check:</b> Longer setup than a simple POS.
              </p>
              <p>
                <b>Choose it if</b> you manufacture what you sell.
              </p>
            </div>
          </details>
          <details>
            <summary>9. Asaan POS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Simple billing for small counters.
              </p>
              <p>
                <b>Check:</b> Confirm FBR and offline edition.
              </p>
              <p>
                <b>Choose it if</b> you need only basic billing.
              </p>
            </div>
          </details>
          <details>
            <summary>10. Shopify POS</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Strong link with a Shopify online store.
              </p>
              <p>
                <b>Check:</b> US dollar fees, no native FBR.
              </p>
              <p>
                <b>Choose it if</b> most sales are online.
              </p>
            </div>
          </details>
          <details>
            <summary>11. Square / Lightspeed</summary>
            <div className={styles.detailsBody}>
              <p>
                <b>What you get:</b> Mature international tools.
              </p>
              <p>
                <b>Check:</b> No native FBR integration.
              </p>
              <p>
                <b>Choose it if</b> your shop is outside Pakistan.
              </p>
            </div>
          </details>

          {/* Section 4 */}
          <h2 id="cloud-pos-vs-offline-pos">Cloud POS vs offline POS</h2>
          <div className={`${styles.t} ${styles.tCompact}`}>
            <table>
              <thead>
                <tr>
                  <th aria-label="Comparison criteria" />
                  <th>Cloud (HulmPOS)</th>
                  <th>Offline / desktop</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>Internet</th>
                  <td>HulmPOS bills offline, then syncs</td>
                  <td>Not needed to bill</td>
                </tr>
                <tr>
                  <th>Remote access</th>
                  <td>Any browser</td>
                  <td>Depends on vendor sync</td>
                </tr>
                <tr>
                  <th>Updates and backup</th>
                  <td>Online</td>
                  <td>Depends on setup</td>
                </tr>
                <tr>
                  <th>Best for</th>
                  <td>Owners managing from anywhere</td>
                  <td>Weak or unstable internet</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section 5 */}
          <h2 id="fbr-integrated-pos-do-you-need-it">FBR integrated POS: do you need it?</h2>
          <div className={styles.flow}>
            <div>
              1. Check if you are
              <br />
              <b>Tier-1</b> or FBR-notified
            </div>
            <div>
              2. Register your POS
              <br />
              with FBR
            </div>
            <div>
              3. Connect POS and
              <br />
              test invoices
            </div>
            <div>
              4. Receipt shows FBR
              <br />
              number + QR code
            </div>
          </div>
          <figure>
            <Image
              src="/images/home/compliance/fbr-pakistan.webp"
              alt="FBR integrated POS receipt with QR code in Pakistan"
              width={1024}
              height={475}
              loading="lazy"
              sizes="(max-width: 896px) calc(100vw - 32px), 832px"
              className={styles.imgFrame}
            />
            <figcaption>FBR integrated POS receipt with QR code in Pakistan</figcaption>
          </figure>

          {/* Section 6 */}
          <h2 id="hardware-you-need">Hardware you need</h2>
          <figure>
            <Image
              src="/images/features/retail-pos-hardware.webp"
              alt="Retail POS hardware: receipt printer, barcode scanner and cash drawer"
              width={1024}
              height={512}
              loading="lazy"
              sizes="(max-width: 896px) calc(100vw - 32px), 832px"
              className={styles.imgFrame}
            />
            <figcaption>
              Retail POS hardware: receipt printer, barcode scanner and cash drawer
            </figcaption>
          </figure>
          <p>
            Computer or tablet, 80mm receipt printer, barcode scanner and cash drawer. Get a local
            quote for hardware. <Link href="/pos-hardware/">Compatibility guide</Link>
          </p>

          {/* Section 7 */}
          <h2 id="what-is-inside-hulmpos">What is inside HulmPOS</h2>
          <figure>
            <Image
              src="/images/product/pos-checkout-screen.webp"
              alt="HulmPOS retail billing screen with product catalog and cart"
              width={1201}
              height={692}
              loading="lazy"
              sizes="(max-width: 896px) calc(100vw - 32px), 832px"
              className={styles.imgFrame}
            />
            <figcaption>HulmPOS retail billing screen with product catalog and cart</figcaption>
          </figure>
          <figure>
            <Image
              src="/images/product/inventory-stock-screen.webp"
              alt="HulmPOS retail inventory screen with low-stock indicators"
              width={1201}
              height={688}
              loading="lazy"
              sizes="(max-width: 896px) calc(100vw - 32px), 832px"
              className={styles.imgFrame}
            />
            <figcaption>HulmPOS retail inventory screen with low-stock indicators</figcaption>
          </figure>
          <div className={styles.g}>
            <div className={styles.c}>
              <i aria-hidden="true">⚡</i>
              <h3>Billing</h3>
              <p>Barcode scan, search, hold sale, returns.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">📊</i>
              <h3>Inventory</h3>
              <p>Stock value, history, low and out-of-stock alerts.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">👥</i>
              <h3>Customers</h3>
              <p>Profiles; CRM and loyalty from Growth.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🚚</i>
              <h3>Purchasing</h3>
              <p>Vendors, purchases and orders from Growth.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🔐</i>
              <h3>Staff control</h3>
              <p>Cashier, manager and admin roles; shift cash check.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">💳</i>
              <h3>Payment records</h3>
              <p>Cash, card, JazzCash, EasyPaisa, bank. No built-in gateway yet.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🛒</i>
              <h3>Online store</h3>
              <p>Website module synced with POS.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">📁</i>
              <h3>Easy setup</h3>
              <p>Excel/CSV import for products and customers.</p>
            </div>
          </div>

          {/* Section 8 */}
          <h2 id="hulmpos-price-2026-2027">HulmPOS price 2026–2027</h2>
          <div className={styles.g}>
            <div className={styles.c}>
              <i aria-hidden="true">🟢</i>
              <h3>Starter · PKR 2,500</h3>
              <p>1 user, 1 branch. Billing, stock, customers, reports.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">⭐</i>
              <h3>Growth · PKR 5,500</h3>
              <p>5 users, 2 branches. Adds CRM, loyalty, purchasing, orders.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🏢</i>
              <h3>Business · PKR 11,000</h3>
              <p>10 users, 5 branches. Adds accounting dashboards, automation, API.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🤝</i>
              <h3>Enterprise · Custom</h3>
              <p>Tailored users, branches and workflows.</p>
            </div>
          </div>
          <p>
            Per month. Add-ons, data migration (PKR 10,000) and training (PKR 5,000) are extra.{" "}
            <Link href="/pricing/">Full pricing</Link>
          </p>
          <figure className={styles.chartBox}>
            <div className={styles.bar} style={{ width: "30%" }}>
              Starter 2.5k
            </div>
            <div className={styles.bar} style={{ width: "55%" }}>
              Growth 5.5k
            </div>
            <div className={styles.bar} style={{ width: "100%" }}>
              Business PKR 11k
            </div>
            <figcaption>HulmPOS monthly price in PKR</figcaption>
          </figure>

          {/* Section 9 */}
          <h2 id="is-hulmpos-right-for-your-shop">Is HulmPOS right for your shop?</h2>
          <div className={styles.g}>
            <div className={styles.c}>
              <i aria-hidden="true">👕</i>
              <h3>
                <Link href="/industries/clothing-store/">Clothing</Link>
              </h3>
              <p>Yes: variants, barcodes, branch stock.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🛍️</i>
              <h3>
                <Link href="/industries/retail-store/">Mart or retail</Link>
              </h3>
              <p>Yes: fast billing and stock alerts.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">🔌</i>
              <h3>
                <Link href="/industries/electric-store/">Electronics</Link>
              </h3>
              <p>Ask for a demo if you need IMEI tracking.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">📴</i>
              <h3>Unreliable internet</h3>
              <p>HulmPOS offers offline billing; test it in the trial.</p>
            </div>
          </div>

          {/* Section 10 */}
          <h2 id="choose-in-3-steps">Choose in 3 steps</h2>
          <div className={styles.g3}>
            <div className={styles.c}>
              <i aria-hidden="true">1️⃣</i>
              <h3>Count</h3>
              <p>Your users, counters and branches.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">2️⃣</i>
              <h3>Check</h3>
              <p>FBR status, internet and hardware.</p>
            </div>
            <div className={styles.c}>
              <i aria-hidden="true">3️⃣</i>
              <h3>Test</h3>
              <p>Run a real day of sales on the trial.</p>
            </div>
          </div>
          <p className={styles.inlineNote}>
            Trusted feedback: HulmPOS shows a 5.0 rating from 9 Google reviews.{" "}
            <Link href="/pos-case-studies/">Read customer stories</Link> ·{" "}
            <Link href="/fbr-integrated-pos-pakistan/">FBR integration guide</Link>
          </p>
          <p>
            POS software by city: <Link href="/pos-software-karachi/">Karachi</Link> ·{" "}
            <Link href="/pos-software-lahore/">Lahore</Link> ·{" "}
            <Link href="/pos-software-islamabad/">Islamabad</Link>
          </p>

          {/* Section 11: Single FAQ Section */}
          <h2 id="faqs">FAQs</h2>
          {BEST_POS_RETAIL_FAQS.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <div className={styles.detailsBody}>
                <p>{item.answer}</p>
              </div>
            </details>
          ))}

          {/* Bottom CTA */}
          <div className={styles.cta}>
            <h2>Try the #1 pick in your own shop</h2>
            <p>No credit card needed.</p>
            <div className={styles.btnRow}>
              <a className={styles.b} href="https://app.hulmsolutions.com/Register">
                Start free 1-month trial →
              </a>
              <Link className={`${styles.b} ${styles.o}`} href="/contact/">
                Book a demo
              </Link>
            </div>
          </div>
        </Container>
      </article>
    </div>
  );
}
