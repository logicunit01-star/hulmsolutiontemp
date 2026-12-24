import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ChevronRight,
  Handshake,
  Pill,
  ShieldCheck,
  Store,
  TrendingUp,
  Truck,
  UtensilsCrossed,
} from "lucide-react";

import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  VENDORS_DATE_MODIFIED,
  VENDORS_ROUTE,
  vendorsCaseStudy,
  vendorsCompare,
  vendorsFaqItems,
  vendorsFeatures,
  vendorsFinalCta,
  vendorsHero,
  vendorsIndustries,
  vendorsMeta,
  vendorsOverview,
  vendorsReports,
  vendorsWorkflow,
  type VendorBusinessIcon,
  type VendorFeatureIcon,
  type VendorTextPart,
} from "@/lib/apps/vendors-management-data";
import { SITE_URL } from "@/lib/seo/page-seo";

const featureIcons: Record<VendorFeatureIcon, typeof Building2> = {
  "building-2": Building2,
  "book-open-check": BookOpenCheck,
  "trending-up": TrendingUp,
  "bar-chart-3": BarChart3,
  "shield-check": ShieldCheck,
  "bell-ring": BellRing,
};

const businessIcons: Record<VendorBusinessIcon, typeof Store> = {
  store: Store,
  utensils: UtensilsCrossed,
  pill: Pill,
  truck: Truck,
};

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

function RichParts({ parts }: { parts: readonly VendorTextPart[] }) {
  return (
    <>
      {parts.map((part) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link
            key={part.href}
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

export function VendorsManagementPageContent() {
  const pageUrl = `${SITE_URL}${VENDORS_ROUTE}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: vendorsMeta.title,
        description: vendorsMeta.description,
        inLanguage: "en",
        dateModified: VENDORS_DATE_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Product", item: `${SITE_URL}/apps/` },
          { "@type": "ListItem", position: 3, name: "Vendor Management", item: pageUrl },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#softwareapplication`,
        name: "Hulm Vendor Management",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: pageUrl,
        description: vendorsMeta.description,
        publisher: {
          "@type": "Organization",
          name: "Hulm Solutions",
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: vendorsFaqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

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
            <span className="font-semibold text-white">Vendor Management</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime">
                <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{vendorsHero.badge}</span>
              </div>

              <h1 className="mt-5 max-w-[18ch] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[46px]">
                {vendorsHero.headline}
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-white/85 sm:text-lg">
                {vendorsHero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-sm font-bold text-ink shadow-sm hover:bg-lime"
                >
                  <Link href={vendorsHero.primaryCta.href}>
                    {vendorsHero.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={vendorsHero.secondaryCta.href}>
                    {vendorsHero.secondaryCta.label}
                  </Link>
                </Button>
              </div>

              <p className="mb-0 mt-5 text-sm leading-relaxed text-white/75">
                {vendorsHero.planNote}{" "}
                <Link
                  href={vendorsHero.planLink.href}
                  className="font-semibold text-lime underline underline-offset-4 transition-colors hover:text-white"
                >
                  {vendorsHero.planLink.label}
                </Link>
              </p>
            </div>

            {/* Right example supplier ledger */}
            <div className="lg:col-span-6">
              <div
                tabIndex={0}
                role="region"
                aria-labelledby="vendor-ledger-caption"
                className="overflow-x-auto rounded-2xl border border-white/15 bg-white text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
              >
                <table className="w-full min-w-[340px] border-collapse text-left tabular-nums">
                  <caption
                    id="vendor-ledger-caption"
                    className="border-b border-line bg-paper px-5 py-4 text-left text-base font-bold tracking-tight text-ink sm:px-6"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{vendorsHero.ledger.caption}</span>
                      <span
                        className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-teal-logo"
                        aria-hidden="true"
                      />
                    </span>
                  </caption>
                  <thead>
                    <tr className="border-b border-line bg-paper/60 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                      <th scope="col" className="px-4 py-3 sm:px-6">
                        {vendorsHero.ledger.columns[0]}
                      </th>
                      <th scope="col" className="px-3 py-3 text-right sm:px-4">
                        {vendorsHero.ledger.columns[1]}
                      </th>
                      <th scope="col" className="px-4 py-3 text-right sm:px-6">
                        {vendorsHero.ledger.columns[2]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dashed divide-line">
                    {vendorsHero.ledger.rows.map((row, idx) => {
                      const isLast = idx === vendorsHero.ledger.rows.length - 1;
                      return (
                        <tr key={row.entry} className={isLast ? "bg-paper/60" : "bg-white"}>
                          <th
                            scope="row"
                            className="px-4 py-3.5 text-sm font-medium text-ink sm:px-6 sm:text-[15px]"
                          >
                            {row.entry}
                          </th>
                          <td
                            className={`px-3 py-3.5 text-right text-sm font-medium whitespace-nowrap sm:px-4 sm:text-[15px] ${
                              row.kind === "payment" ? "text-primary" : "text-ink-soft"
                            }`}
                          >
                            {row.amount ? (
                              row.amount
                            ) : (
                              <span className="sr-only">No amount</span>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-right text-sm font-bold whitespace-nowrap text-ink sm:px-6 sm:text-[15px]">
                            {row.balance}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. What is a vendor management system? */}
      <Section
        id="what"
        data-reveal
        className="scroll-mt-20 bg-white py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="max-w-4xl">
            <SectionEyebrow>{vendorsOverview.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {vendorsOverview.heading}
            </h2>
            <div className="mt-5 rounded-r-2xl border-l-4 border-primary bg-paper px-6 py-5 sm:px-7 sm:py-6">
              <p className="mb-0 max-w-[70ch] text-[15px] leading-relaxed text-ink sm:text-base">
                <strong className="font-bold text-ink">
                  {vendorsOverview.answerLead}
                </strong>{" "}
                {vendorsOverview.answerBody}
              </p>
            </div>
            <p className="mb-0 mt-5 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {vendorsOverview.followUp}
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. Vendor management workflow: how it works */}
      <Section
        id="workflow"
        data-reveal
        className="scroll-mt-20 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionEyebrow>{vendorsWorkflow.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {vendorsWorkflow.heading}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-text-muted">
                {vendorsWorkflow.description}
              </p>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative m-0 list-none space-y-5 p-0">
                {vendorsWorkflow.steps.map((step, idx) => (
                  <li key={step.title} className="relative flex gap-4 sm:gap-5">
                    <div className="relative flex shrink-0 flex-col items-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-lime shadow-xs">
                        {idx + 1}
                      </span>
                      {idx < vendorsWorkflow.steps.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="mt-2 w-0 flex-1 border-l-2 border-dashed border-line"
                        />
                      ) : null}
                    </div>
                    <div className="lift flex-1 rounded-2xl border border-line bg-white p-5 shadow-xs sm:p-6">
                      <h3 className="text-base font-bold text-ink sm:text-lg">
                        {step.title}
                      </h3>
                      <p className="mb-0 mt-1.5 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                        <RichParts parts={step.descriptionParts} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Vendor management software features */}
      <Section
        id="features"
        data-reveal
        className="scroll-mt-20 bg-white py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{vendorsFeatures.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {vendorsFeatures.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vendorsFeatures.items.map((item) => {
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

      {/* 5. Vendor and procurement reports */}
      <Section
        id="reports"
        data-reveal
        className="scroll-mt-20 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{vendorsReports.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {vendorsReports.heading}
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="vendor-reports-table-caption"
            className="stacked-table-wrapper mt-8 rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table
              className="w-full text-left"
              style={
                {
                  "--label-2": '"Question it answers"',
                  "--label-3": '"Your next action"',
                } as CSSProperties
              }
            >
              <caption id="vendor-reports-table-caption" className="sr-only">
                {vendorsReports.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {vendorsReports.columns.map((col) => (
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
                {vendorsReports.rows.map((row) => (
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
                      {row.question}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-primary sm:text-[15px]">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-0 mt-5 text-sm text-text-muted sm:text-[15px]">
            {vendorsReports.footerLink.prefix}
            <Link
              href={vendorsReports.footerLink.href}
              className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
            >
              {vendorsReports.footerLink.label}
            </Link>
            {vendorsReports.footerLink.suffix}
          </p>
        </Container>
      </Section>

      {/* 6. Vendor management solutions by business type */}
      <Section
        id="industries"
        data-reveal
        className="scroll-mt-20 bg-white py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{vendorsIndustries.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {vendorsIndustries.heading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vendorsIndustries.items.map((item) => {
              const Icon = businessIcons[item.icon];
              return (
                <div
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line border-t-[3px] border-t-primary bg-paper/60 p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary shadow-xs">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-ink">{item.title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mb-0 mt-8 text-sm text-text-muted sm:text-[15px]">
            <RichParts parts={vendorsIndustries.footerParts} />
          </p>
        </Container>
      </Section>

      {/* 7. How to choose the best vendor management software */}
      <Section
        id="compare"
        data-reveal
        className="scroll-mt-20 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{vendorsCompare.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {vendorsCompare.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {vendorsCompare.description}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="vendor-compare-table-caption"
            className="stacked-table-wrapper mt-8 rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table
              className="w-full text-left"
              style={
                {
                  "--label-2": '"Spreadsheet"',
                  "--label-3": '"Cloud vendor management"',
                } as CSSProperties
              }
            >
              <caption id="vendor-compare-table-caption" className="sr-only">
                {vendorsCompare.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {vendorsCompare.columns.map((col) => (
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
                {vendorsCompare.rows.map((row) => (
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
                      {row.cloud}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-0 mt-5 text-sm text-text-muted sm:text-[15px]">
            {vendorsCompare.footerLink.prefix}
            <Link
              href={vendorsCompare.footerLink.href}
              className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
            >
              {vendorsCompare.footerLink.label}
            </Link>
            {vendorsCompare.footerLink.suffix}
          </p>
        </Container>
      </Section>

      {/* 8. Case study */}
      <Section
        id="case-study"
        data-reveal
        className="scroll-mt-20 bg-white py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <article className="grid overflow-hidden rounded-2xl border border-line bg-paper lg:grid-cols-[1.35fr_0.65fr]">
            <div className="p-7 sm:p-10">
              <SectionEyebrow>{vendorsCaseStudy.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {vendorsCaseStudy.heading}
              </h2>
              <p className="mb-0 mt-4 max-w-[62ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
                {vendorsCaseStudy.description}
              </p>
              <Link
                href={vendorsCaseStudy.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
              >
                {vendorsCaseStudy.linkLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-col justify-center border-t border-line bg-ink p-7 text-white sm:p-10 lg:border-l lg:border-t-0">
              <p className="mb-0 text-4xl font-bold text-lime">
                {vendorsCaseStudy.metric}
              </p>
              <p className="mb-0 mt-2 text-sm leading-6 text-white/80">
                {vendorsCaseStudy.metricDescription}
              </p>
              <p className="mb-0 mt-4 text-xs text-white/60">
                {vendorsCaseStudy.location}
              </p>
            </div>
          </article>
        </Container>
      </Section>

      {/* 9. FAQs */}
      <Section
        id="faq"
        data-reveal
        className="scroll-mt-20 border-t border-line bg-paper py-14 md:py-20 lg:scroll-mt-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionEyebrow>FAQs</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                Frequently asked questions
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Quick answers about vendor management systems, credit tracking,
                price alerts, Excel imports and plan availability.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-ink-soft">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Supplier ledger &amp; price history</span>
              </div>
            </div>
            <FaqDetails items={vendorsFaqItems} openFirst={true} />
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
            {vendorsFinalCta.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {vendorsFinalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {vendorsFinalCta.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-white px-8 text-sm font-bold text-ink shadow-sm hover:bg-lime"
            >
              <Link href={vendorsFinalCta.primaryCta.href}>
                {vendorsFinalCta.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/35 bg-transparent px-7 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              <Link href={vendorsFinalCta.secondaryCta.href}>
                {vendorsFinalCta.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
