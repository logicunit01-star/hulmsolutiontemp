import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Barcode,
  BellRing,
  Boxes,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  Package,
  Pill,
  Shirt,
  Stethoscope,
  Store,
  Truck,
  UtensilsCrossed,
  Warehouse,
  Wheat,
} from "lucide-react";

import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import {
  INVENTORY_MANAGEMENT_DATE_MODIFIED,
  INVENTORY_MANAGEMENT_ROUTE,
  inventoryCaseStudy,
  inventoryCompare,
  inventoryFaqItems,
  inventoryFeatures,
  inventoryFinalCta,
  inventoryHero,
  inventoryIndustries,
  inventoryMeta,
  inventoryOverview,
  inventoryReports,
  inventorySchemaFeatures,
  inventoryWorkflow,
  type InventoryFeatureIcon,
  type InventoryIndustryIcon,
  type InventoryTextPart,
} from "@/lib/apps/inventory-management-data";
import { SITE_URL } from "@/lib/seo/page-seo";

const featureIcons: Record<InventoryFeatureIcon, typeof Boxes> = {
  boxes: Boxes,
  "bell-ring": BellRing,
  barcode: Barcode,
  "calendar-clock": CalendarClock,
  layers: Layers,
  calculator: Calculator,
};

const industryIcons: Record<InventoryIndustryIcon, typeof Store> = {
  pill: Pill,
  stethoscope: Stethoscope,
  shirt: Shirt,
  store: Store,
  utensils: UtensilsCrossed,
  wheat: Wheat,
  truck: Truck,
  warehouse: Warehouse,
};

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

function RichText({ parts }: { parts: readonly InventoryTextPart[] }) {
  return (
    <>
      {parts.map((part, idx) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link
            key={`${part.href}-${idx}`}
            href={part.href}
            className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
          >
            {part.label}
          </Link>
        ),
      )}
    </>
  );
}

export function InventoryManagementPageContent() {
  const pageUrl = `${SITE_URL}${INVENTORY_MANAGEMENT_ROUTE}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: inventoryMeta.title,
        description: inventoryMeta.description,
        inLanguage: "en",
        dateModified: INVENTORY_MANAGEMENT_DATE_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Product", item: `${SITE_URL}/apps/` },
          { "@type": "ListItem", position: 3, name: "Inventory Management", item: pageUrl },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#softwareapplication`,
        name: "Hulm POS Inventory Management",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description: inventoryMeta.description,
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Hulm Solutions",
          url: `${SITE_URL}/`,
        },
        featureList: [...inventorySchemaFeatures],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: inventoryFaqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  const reportsTableStyle = {
    "--label-2": `"${inventoryReports.columns[1]}"`,
    "--label-3": `"${inventoryReports.columns[2]}"`,
  } as CSSProperties;

  const compareTableStyle = {
    "--label-2": `"${inventoryCompare.columns[1]}"`,
    "--label-3": `"${inventoryCompare.columns[2]}"`,
  } as CSSProperties;

  return (
    <div className="relative overflow-x-clip bg-white">
      <JsonLd data={schema} />

      {/* 1. Hero Section */}
      <Section className="relative overflow-hidden border-b border-line bg-ink pt-10 pb-14 text-white sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/home/cta-bg-pattern.webp')] bg-[length:600px] bg-center bg-repeat opacity-[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-logo/20 blur-3xl"
        />
        <Container className="relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70 sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <Link href="/apps/" className="transition-colors hover:text-white">
              Product
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span className="font-semibold text-white">Inventory Management</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime">
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{inventoryHero.badge}</span>
              </div>

              <h1 className="mt-5 max-w-[18ch] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[46px]">
                {inventoryHero.headline}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
                {inventoryHero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-sm font-bold text-ink shadow-sm hover:bg-lime"
                >
                  <Link href={inventoryHero.primaryCta.href}>
                    {inventoryHero.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={inventoryHero.secondaryCta.href}>
                    {inventoryHero.secondaryCta.label}
                  </Link>
                </Button>
              </div>

              <p className="mb-0 mt-5 text-sm leading-relaxed text-white/75">
                {inventoryHero.note}
              </p>
            </div>

            {/* Right example stock card table */}
            <div className="lg:col-span-5">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="stock-card-caption"
                className="overflow-x-auto rounded-2xl border border-white/15 bg-white text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.65)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                <table className="w-full min-w-[300px] border-collapse text-left tabular-nums">
                  <caption
                    id="stock-card-caption"
                    className="border-b border-line bg-paper px-5 py-3.5 text-left text-sm font-bold tracking-tight text-ink sm:text-[15px]"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{inventoryHero.stockCard.caption}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-teal-logo"
                      />
                    </span>
                  </caption>
                  <thead>
                    <tr className="border-b border-line bg-paper/60">
                      {inventoryHero.stockCard.columns.map((col, idx) => (
                        <th
                          key={col}
                          scope="col"
                          className={`px-5 py-3 text-xs font-semibold uppercase tracking-wide text-ink-soft ${
                            idx > 0 ? "text-right whitespace-nowrap" : ""
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {inventoryHero.stockCard.rows.map((row) => (
                      <tr
                        key={row.movement}
                        className={`border-b border-line last:border-b-0 ${
                          row.highlight
                            ? "bg-[#fdf0cc]"
                            : "bg-white transition-colors hover:bg-paper/40"
                        }`}
                      >
                        <th
                          scope="row"
                          className={`px-5 py-3 text-sm ${
                            row.highlight ? "font-bold text-ink" : "font-medium text-ink"
                          }`}
                        >
                          {row.movement}
                        </th>
                        <td
                          className={`px-5 py-3 text-right text-sm font-semibold whitespace-nowrap ${
                            row.change.startsWith("+") ? "text-primary" : "text-ink-soft"
                          }`}
                        >
                          {row.change}
                        </td>
                        <td className="px-5 py-3 text-right text-sm font-bold text-ink whitespace-nowrap">
                          {row.inStock}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. What is cloud based inventory management software? */}
      <Section id="what" data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-4xl">
            <SectionEyebrow>{inventoryOverview.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {inventoryOverview.heading}
            </h2>
            <div className="mt-5 rounded-r-2xl border-l-4 border-primary bg-paper px-6 py-5 sm:px-7 sm:py-6">
              <p className="mb-0 max-w-[70ch] text-[15px] leading-relaxed text-ink sm:text-base">
                {inventoryOverview.answerBefore}
                <strong className="font-bold text-ink">
                  {inventoryOverview.answerStrong}
                </strong>
                {inventoryOverview.answerAfter}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Inventory management workflow */}
      <Section
        id="workflow"
        data-reveal
        className="border-y border-line bg-paper py-14 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionEyebrow>{inventoryWorkflow.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {inventoryWorkflow.heading}
              </h2>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative m-0 list-none space-y-5 p-0">
                {inventoryWorkflow.steps.map((step, idx) => (
                  <li key={step.title} className="relative flex gap-4 sm:gap-5">
                    <div className="relative flex shrink-0 flex-col items-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-lime shadow-xs">
                        {idx + 1}
                      </span>
                      {idx < inventoryWorkflow.steps.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="mt-2 w-0 flex-1 border-l-2 border-dashed border-primary/45"
                        />
                      ) : null}
                    </div>
                    <div className="lift flex-1 rounded-2xl border border-line bg-white p-5 shadow-xs sm:p-6">
                      <h3 className="text-base font-bold text-ink sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mb-0 mt-1.5 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                        <RichText parts={step.descriptionParts} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Inventory control features */}
      <Section id="features" data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{inventoryFeatures.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {inventoryFeatures.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {inventoryFeatures.items.map((item) => {
              const Icon = featureIcons[item.icon];
              return (
                <div
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line border-t-[3px] border-t-primary bg-white p-6 shadow-xs transition-colors hover:border-primary/40"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-ink sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. Inventory reports */}
      <Section
        id="reports"
        data-reveal
        className="border-y border-line bg-paper py-14 md:py-20"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{inventoryReports.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {inventoryReports.heading}
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="inventory-reports-caption"
            className="inventory-table-wrapper mt-8 rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <table className="w-full text-left" style={reportsTableStyle}>
              <caption id="inventory-reports-caption" className="sr-only">
                {inventoryReports.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {inventoryReports.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-5 py-4 text-sm font-semibold tracking-wide"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inventoryReports.rows.map((row) => (
                  <tr
                    key={row.report}
                    className="border-t border-line bg-white transition-colors hover:bg-paper"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-bold text-ink"
                    >
                      {row.report}
                    </th>
                    <td className="px-5 py-4 text-sm text-text-muted sm:text-[15px]">
                      {row.answers}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-primary sm:text-[15px]">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-0 mt-5 text-sm leading-relaxed text-text-muted sm:text-[15px]">
            {inventoryReports.footerBefore}
            <Link
              href={inventoryReports.footerLink.href}
              className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
            >
              {inventoryReports.footerLink.label}
            </Link>
            {inventoryReports.footerAfter}
          </p>
        </Container>
      </Section>

      {/* 6. Industries */}
      <Section id="industries" data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{inventoryIndustries.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {inventoryIndustries.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {inventoryIndustries.items.map((item) => {
              const Icon = industryIcons[item.icon];
              return (
                <div
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line border-t-[3px] border-t-primary bg-paper/60 p-6 transition-colors hover:border-primary/40"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-ink">
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
                      >
                        {item.title}
                      </Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 7. How to choose / Comparison */}
      <Section
        id="compare"
        data-reveal
        className="border-y border-line bg-paper py-14 md:py-20"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{inventoryCompare.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {inventoryCompare.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {inventoryCompare.description}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="inventory-compare-caption"
            className="inventory-table-wrapper mt-8 rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <table className="w-full text-left" style={compareTableStyle}>
              <caption id="inventory-compare-caption" className="sr-only">
                {inventoryCompare.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {inventoryCompare.columns.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="px-5 py-4 text-sm font-semibold tracking-wide"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {inventoryCompare.rows.map((row) => (
                  <tr
                    key={row.need}
                    className="border-t border-line bg-white transition-colors hover:bg-paper"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-bold text-ink"
                    >
                      {row.need}
                    </th>
                    <td className="px-5 py-4 text-sm text-text-muted sm:text-[15px]">
                      {row.spreadsheet}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-primary sm:text-[15px]">
                      {row.cloudPos}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-0 mt-5 max-w-[72ch] text-sm leading-relaxed text-text-muted sm:text-[15px]">
            {inventoryCompare.planBefore}
            <Link
              href={inventoryCompare.planLink.href}
              className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
            >
              {inventoryCompare.planLink.label}
            </Link>
            {inventoryCompare.planAfter}
          </p>
        </Container>
      </Section>

      {/* 8. Case study callout */}
      <Section id="case-study" data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="flex flex-col gap-6 rounded-2xl border border-line border-l-4 border-l-primary bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="max-w-2xl">
              <SectionEyebrow>{inventoryCaseStudy.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                {inventoryCaseStudy.heading}
              </h2>
              <p className="mb-0 mt-3 text-[15px] leading-relaxed text-text-muted sm:text-base">
                {inventoryCaseStudy.descriptionBefore}
                <Link
                  href={inventoryCaseStudy.link.href}
                  className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
                >
                  {inventoryCaseStudy.link.label}
                </Link>
                {inventoryCaseStudy.descriptionAfter}
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-line bg-white px-6 py-4 text-left shadow-xs sm:text-center">
              <p className="m-0 text-3xl font-bold tracking-tight text-primary tabular-nums">
                {inventoryCaseStudy.metric}
              </p>
              <p className="mb-0 mt-1 text-xs font-medium text-text-muted">
                {inventoryCaseStudy.metricLabel}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 9. FAQs */}
      <Section
        id="faq"
        data-reveal
        className="border-t border-line bg-paper py-14 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionEyebrow>FAQs</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Quick answers about cloud stock tracking, POS sync, Excel imports,
                multi-branch transfers and pricing.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-ink-soft">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Included in every Hulm plan</span>
              </div>
            </div>
            <FaqDetails items={inventoryFaqItems} openFirst={true} />
          </div>
        </Container>
      </Section>

      {/* 10. Final Dark CTA */}
      <Section
        data-reveal
        className="relative overflow-hidden bg-ink py-16 text-white md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/home/cta-bg-pattern.webp')] bg-[length:600px] bg-center bg-repeat opacity-[0.07]"
        />
        <Container className="relative z-10 max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-lime">
            {inventoryFinalCta.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {inventoryFinalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {inventoryFinalCta.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-white px-8 text-sm font-bold text-ink shadow-sm hover:bg-lime"
            >
              <Link href={inventoryFinalCta.primaryCta.href}>
                {inventoryFinalCta.primaryCta.label}
                <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/35 bg-transparent px-7 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link
                href={inventoryFinalCta.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                {inventoryFinalCta.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
