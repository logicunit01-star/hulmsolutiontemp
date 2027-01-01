import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  Globe,
  HelpCircle,
  Layers,
  MessageCircle,
  Monitor,
  PackageCheck,
  Smartphone,
  Sparkles,
  Store,
  Trophy,
  WifiOff,
  XCircle,
} from "lucide-react";

import { IndustryComparisonTabs } from "@/components/alternatives/industry-comparison-tabs";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  mintComparisonContent,
  mintComparisonMeta,
  type ComparisonRow,
  type FeatureCell,
} from "@/content/pages/mintposComparison";
import { whatsappUrl } from "@/lib/contact-info";
import { newPageMetadata, pageJsonLd, SITE_URL } from "@/lib/seo/page-seo";
import styles from "./mintpos-comparison.module.css";

export const metadata: Metadata = {
  ...newPageMetadata({
    path: mintComparisonMeta.path,
    title: mintComparisonMeta.title,
    description: mintComparisonMeta.description,
    ogImage: mintComparisonMeta.ogImage,
  }),
  keywords: [...mintComparisonMeta.keywords],
};

const pageUrl = `${SITE_URL}${mintComparisonMeta.path}`;
const baseGraph = pageJsonLd({
  route: mintComparisonMeta.path,
  name: mintComparisonMeta.title,
  description: mintComparisonMeta.description,
  crumbs: [
    { name: "Alternatives", path: "/pos-alternatives/" },
    { name: "HulmPOS vs Mint POS", path: mintComparisonMeta.path },
  ],
  faq: mintComparisonContent.faq.items,
  extra: [
    {
      "@type": "SoftwareApplication",
      "@id": `${pageUrl}#software`,
      name: "HulmPOS",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Point of sale software",
      operatingSystem: "Web browser, Android, iPad (cloud with offline billing)",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/pricing/`,
        priceCurrency: "PKR",
        price: "2500",
        description:
          "Starter plan: 1 user, 1 branch, 1-month free trial with no credit card required.",
        availability: "https://schema.org/InStock",
      },
      featureList: mintComparisonContent.whyChoose.items.map((item) => item.title),
    },
  ],
});

const schema = {
  ...baseGraph,
  "@graph": baseGraph["@graph"].map((node) =>
    node["@type"] === "WebPage"
      ? {
          ...node,
          datePublished: mintComparisonMeta.publishedDate,
          dateModified: mintComparisonMeta.modifiedDate,
          lastReviewed: mintComparisonMeta.modifiedDate,
          reviewedBy: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: `${SITE_URL}${mintComparisonMeta.ogImage}`,
          },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#overall-comparison", "#faq-heading"],
          },
        }
      : node,
  ),
};

const whyIcons = [
  Layers,
  Globe,
  Smartphone,
  PackageCheck,
  Calculator,
  Store,
  WifiOff,
  Building2,
] as const;

const waInquiryHref = whatsappUrl(
  "Hi Hulm, I read the HulmPOS vs Mint POS comparison and would like to discuss the right plan for my business.",
);

function StatusBadge({ cell }: { cell: FeatureCell }) {
  if (cell.status === "yes" || cell.status === "yes_conditional") {
    return (
      <span className="inline-flex flex-col items-end gap-1 sm:items-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b9e5c9] bg-[#e9f8ee] px-2.5 py-0.5 text-xs font-bold tracking-wide text-[#146535]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#15803d]" aria-hidden="true" />
          <span>{cell.label}</span>
        </span>
        {cell.note ? (
          <span className="max-w-[200px] text-[11px] font-medium leading-snug text-[#3e4f4b]">
            {cell.note}
          </span>
        ) : null}
      </span>
    );
  }

  if (cell.status === "no") {
    return (
      <span className="inline-flex flex-col items-end gap-1 sm:items-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdca] bg-[#fef2f2] px-2.5 py-0.5 text-xs font-bold tracking-wide text-[#b42318]">
          <XCircle className="h-3.5 w-3.5 shrink-0 text-[#d92d20]" aria-hidden="true" />
          <span>{cell.label}</span>
        </span>
        {cell.note ? (
          <span className="max-w-[200px] text-[11px] font-medium leading-snug text-[#667085]">
            {cell.note}
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col items-end gap-1 sm:items-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e2da] bg-[#f7f6f2] px-2.5 py-0.5 text-xs font-semibold text-[#3e4f4b]">
        <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[#667085]" aria-hidden="true" />
        <span>{cell.label}</span>
      </span>
      {cell.note ? (
        <span className="max-w-[210px] text-[11px] font-medium leading-snug text-[#52525b]">
          {cell.note}
        </span>
      ) : null}
    </span>
  );
}

function summarizeMintColumn(rows: readonly ComparisonRow[], key: "hulm" | "mint") {
  let yes = 0;
  let conditional = 0;
  let no = 0;
  let unclear = 0;

  for (const row of rows) {
    const status = row[key].status;
    if (status === "yes") yes += 1;
    else if (status === "yes_conditional") conditional += 1;
    else if (status === "no") no += 1;
    else unclear += 1;
  }

  const total = rows.length;
  const passed = yes + conditional;
  const pct = total > 0 ? Math.round((passed / total) * 100) : 0;

  const breakdownParts: string[] = [];
  if (conditional > 0) {
    breakdownParts.push(`${yes} YES`, `${conditional} YES*`);
  }
  if (no > 0) breakdownParts.push(`${no} NO`);
  if (unclear > 0) breakdownParts.push(`${unclear} unclear`);

  const breakdown =
    breakdownParts.length > 0 ? breakdownParts.join(" · ") : "All included";

  return { total, passed, pct, breakdown };
}

function ResultSummary({
  summary,
  isWinner,
}: {
  summary: ReturnType<typeof summarizeMintColumn>;
  isWinner: boolean;
}) {
  return (
    <div className={styles.resultSummary}>
      <span
        className={
          isWinner
            ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F2A26] px-3 py-1 text-xs font-bold tabular-nums text-white shadow-xs"
            : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d6d3c8] bg-white px-3 py-1 text-xs font-bold tabular-nums text-[#0F2A26]"
        }
      >
        <CheckCircle2
          className={`h-3.5 w-3.5 shrink-0 ${isWinner ? "text-[#7AE582]" : "text-[#667085]"}`}
          aria-hidden="true"
        />
        <span>
          {summary.passed} of {summary.total} passed
        </span>
      </span>
      <span className={styles.resultBar} aria-hidden="true">
        <span
          className={`${styles.resultBarFill} block ${isWinner ? styles.resultBarFillWinner : ""}`}
          style={{ inlineSize: `${summary.pct}%` }}
        />
      </span>
      <span className="max-w-[220px] text-[11px] font-medium leading-snug text-[#3e4f4b]">
        {summary.breakdown}
      </span>
    </div>
  );
}

function ComparisonTable({
  id,
  captionId,
  caption,
  featureColumnLabel,
  rows,
}: {
  id?: string;
  captionId: string;
  caption: string;
  featureColumnLabel: string;
  rows: readonly ComparisonRow[];
}) {
  const hulmSummary = summarizeMintColumn(rows, "hulm");
  const mintSummary = summarizeMintColumn(rows, "mint");
  const hulmLeads = hulmSummary.passed > mintSummary.passed;
  const mintLeads = mintSummary.passed > hulmSummary.passed;

  return (
    <div
      id={id}
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className={styles.tableRegion}
    >
      <table className={styles.comparisonTable}>
        <caption id={captionId} className="sr-only">
          {caption}
        </caption>
        <thead>
          <tr>
            <th scope="col">{featureColumnLabel}</th>
            <th scope="col" className={styles.hulmHeader}>
              HulmPOS
            </th>
            <th scope="col" className={styles.mintHeader}>
              Mint POS
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <th scope="row">{row.feature}</th>
              <td data-brand="HulmPOS" className={styles.hulmCell}>
                <StatusBadge cell={row.hulm} />
              </td>
              <td data-brand="Mint POS">
                <StatusBadge cell={row.mint} />
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">
              <span className={styles.resultHeading}>
                <Trophy className={`h-4 w-4 shrink-0 ${styles.resultIcon}`} aria-hidden="true" />
                <span>Result</span>
              </span>
              <span className={styles.resultSubtext}>
                Out of {rows.length} compared features
              </span>
            </th>
            <td data-brand="HulmPOS" className={styles.hulmResultCell}>
              <ResultSummary summary={hulmSummary} isWinner={hulmLeads} />
            </td>
            <td data-brand="Mint POS">
              <ResultSummary summary={mintSummary} isWinner={mintLeads} />
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default function HulmPosVsMintPosPage() {
  const {
    hero,
    overallComparison,
    industryIntro,
    industries,
    whyChoose,
    finalVerdict,
    faq,
    internalLinks,
  } = mintComparisonContent;

  const industryTabs = industries.map((industry) => ({
    id: industry.id,
    stepNumber: industry.stepNumber,
    label: industry.navLabel,
    content: (
      <div className="min-w-0 rounded-3xl border border-[#E4E2DA] bg-[#FAF9F5] p-4 shadow-xs sm:p-7 lg:p-9">
        <div className="max-w-3xl">
          <h3 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
            {industry.heading}
          </h3>
          <p className="mt-2 mb-0 text-base font-semibold text-[#167c70] sm:text-lg">
            {industry.subheading}
          </p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E4F4B] sm:text-[15px]">
            {industry.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Industry Feature Table */}
        <div className="mt-8">
          <h4 className="mb-4 text-lg font-bold text-[#0F2A26] sm:text-xl">
            {industry.tableTitle}
          </h4>
          <ComparisonTable
            captionId={`${industry.id}-table-caption`}
            caption={industry.tableCaption}
            featureColumnLabel={industry.tableColumnLabel}
            rows={industry.rows}
          />
          <p className="mt-3 mb-0 text-xs italic text-zinc-600">
            * {overallComparison.footnote}
          </p>
        </div>

        {/* Why HulmPOS + Recommended for + Industry CTA */}
        <div className="mt-8 rounded-2xl border border-[#E4E2DA] bg-white p-6 shadow-xs sm:p-7">
          <h4 className="text-lg font-bold text-[#0F2A26]">{industry.whyHeading}</h4>
          <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#3E4F4B] sm:text-[15px]">
            {industry.whyParagraphs.map((paragraph) => (
              <p key={paragraph} className="mb-0">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-4 mb-0 text-sm text-[#3E4F4B]">
            <strong className="font-bold text-[#0F2A26]">Recommended for:</strong>{" "}
            {industry.recommendedFor}
          </p>
          <div className="mt-5">
            <Button asChild size="default" className="w-full sm:w-auto">
              <Link
                href={industry.cta.href}
                data-track-location={`mintpos_${industry.id}_cta`}
              >
                {industry.cta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    ),
  }));

  return (
    <div className="relative overflow-x-clip bg-white">
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[
          { name: "Alternatives", path: "/pos-alternatives/" },
          { name: "HulmPOS vs Mint POS" },
        ]}
        className="border-b border-[#E4E2DA]/60 bg-[#f8fcfb]"
      />

      {/* 1. Minimal SXO Comparison Hero — keeps comparison table right below the fold */}
      <section className={`${styles.heroGlow} relative pt-8 pb-8 sm:pt-11 sm:pb-10`}>
        <Container className="text-center">
          <p className="mb-0 inline-flex items-center gap-1.5 rounded-full border border-[#167c70]/20 bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#167c70] shadow-xs">
            <Sparkles className="h-3 w-3 text-[#25A18E]" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-[#0F2A26] text-balance sm:text-[44px]">
            {hero.headingLine1}{" "}
            <span className="block text-[#167c70] sm:mt-0.5">{hero.headingHighlight}</span>
          </h1>

          <p className="mx-auto mt-3.5 mb-0 max-w-2xl text-[15px] leading-relaxed text-[#3E4F4B] sm:text-base">
            {hero.summary}
          </p>

          <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row sm:items-center sm:gap-3">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="mintpos_hero"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href={hero.secondaryCta.href} data-track-location="mintpos_hero">
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>

          <p className="mt-4 mb-0 text-xs text-zinc-600">
            Updated{" "}
            <time dateTime={mintComparisonMeta.modifiedDate} className="font-semibold text-[#0F2A26]">
              {mintComparisonMeta.lastUpdatedLabel}
            </time>{" "}
            ·{" "}
            <Link
              href="/editorial-policy/"
              className="font-medium text-[#167c70] underline decoration-[#167c70]/30 underline-offset-2 hover:text-[#0F2A26]"
            >
              Hulm Editorial Team
            </Link>{" "}
            ·{" "}
            <a
              href="#overall-comparison"
              className="whitespace-nowrap font-semibold text-[#0F2A26] underline decoration-[#0F2A26]/25 underline-offset-2 hover:text-[#167c70]"
            >
              Jump to table ↓
            </a>
          </p>

          {/* Compact single-row highlight strip aligned to navbar container width */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#E4E2DA]/80 pt-5 text-xs font-medium text-[#3E4F4B] sm:text-[13px]">
            {hero.highlights.map((highlight) => (
              <li key={highlight} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#167c70]" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 2. Quick Overall Feature Comparison immediately below hero */}
      <Section
        id="overall-comparison"
        data-reveal
        className="scroll-mt-24 border-y border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16 lg:py-20"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {overallComparison.heading}
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {overallComparison.subheading}
            </p>
          </div>

          <div className="mt-9">
            <ComparisonTable
              captionId="overall-comparison-caption"
              caption={overallComparison.caption}
              featureColumnLabel="Feature"
              rows={overallComparison.rows}
            />
          </div>

          <p className="mt-4 mb-0 text-center text-xs italic leading-relaxed text-zinc-600 sm:text-sm">
            * {overallComparison.footnote} {hero.reviewNote}
          </p>

          <div className="mt-8 rounded-2xl border border-[#167c70]/20 border-l-4 border-l-[#167c70] bg-white p-6 shadow-xs sm:p-7">
            <h3 className="text-lg font-bold text-[#0F2A26]">{overallComparison.meaningHeading}</h3>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-[15px]">
              {overallComparison.meaningBody}
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. Industry-by-Industry Comparison Tabs (only the selected tab is shown) */}
      <Section data-reveal className="bg-white py-12 md:py-16 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-[#167c70]">
              {industryIntro.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {industryIntro.heading}
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {industryIntro.subheading}
            </p>
          </div>

          <div className="mt-8">
            <IndustryComparisonTabs tabs={industryTabs} />
          </div>
        </Container>
      </Section>

      {/* 4. Why Choose HulmPOS Over Mint POS? (8 Connected Advantages) */}
      <Section
        data-reveal
        className="border-t border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16 lg:py-20"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {whyChoose.heading}
            </h2>
            <p className="mt-2 mb-0 text-base font-semibold text-[#167c70] sm:text-lg">
              {whyChoose.subheading}
            </p>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {whyChoose.lead}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.items.map((item, idx) => {
              const Icon = whyIcons[idx] ?? Layers;
              return (
                <article
                  key={item.number}
                  className="lift flex flex-col rounded-2xl border border-[#E4E2DA] bg-white p-5 shadow-xs sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf7f4] text-[#167c70]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold text-[#167c70]">0{item.number}</span>
                  </div>
                  <h3 className="mt-4 text-base font-bold leading-snug text-[#0F2A26]">
                    {item.title}
                  </h3>
                  <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link
              href="/apps/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#167c70] hover:text-[#0F2A26]"
            >
              Explore all 16 connected HulmPOS apps
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <span className="hidden text-[#cfd5d2] sm:inline" aria-hidden="true">
              ·
            </span>
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#167c70] hover:text-[#0F2A26]"
            >
              Compare HulmPOS pricing plans
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* 5. Final Verdict Conversion Section */}
      <Section id="final-verdict" data-reveal className="scroll-mt-24 bg-white py-12 md:py-16 lg:py-20">
        <Container>
          <div
            data-track-location="mintpos_final_verdict"
            className={`${styles.verdictCard} relative overflow-hidden rounded-3xl border border-white/10 p-6 text-white shadow-[0_28px_70px_-28px_rgba(15,42,38,0.55)] sm:p-8 lg:p-10`}
          >
            {/* Subtle brand POS equipment texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[url('/images/home/cta-bg-pattern.webp')] bg-[length:560px] bg-center bg-repeat opacity-[0.055]"
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#7AE582]/30 bg-[#7AE582]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.07em] text-[#7AE582]">
                  <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Final Verdict</span>
                </div>

                <h2 className="mt-3.5 text-2xl font-bold leading-[1.16] tracking-[-0.025em] text-white text-balance sm:text-3xl lg:text-[34px]">
                  {finalVerdict.heading}
                </h2>

                <p className="mt-3.5 mb-0 border-l-2 border-[#7AE582] pl-4 text-sm font-semibold leading-relaxed text-[#b9f6c0] sm:text-[15px]">
                  {finalVerdict.recommendedParagraph}
                </p>
              </div>

              {/* Two-column verdict breakdown + action card */}
              <div className="mt-7 grid items-start gap-5 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-7">
                {/* Left: Comparison takeaway cards */}
                <div className="flex flex-col gap-4 lg:col-span-7">
                  <article className="rounded-2xl border border-[#7AE582]/30 bg-white/[0.08] p-5 backdrop-blur-sm sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-base font-bold text-white">
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[#7AE582]"
                          aria-hidden="true"
                        />
                        HulmPOS
                      </span>
                      <span className="rounded-full bg-[#7AE582] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#0F2A26]">
                        Recommended
                      </span>
                    </div>
                    <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                      <p className="mb-0">{finalVerdict.paragraphs[1]}</p>
                      <p className="mb-0">{finalVerdict.paragraphs[2]}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["Retail stores", "Restaurants", "Pharmacies"].map((label) => (
                        <span
                          key={label}
                          className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </article>

                  <article className="rounded-2xl border border-white/12 bg-black/20 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-bold text-white/95 sm:text-base">
                        <Monitor
                          className="h-4 w-4 shrink-0 text-white/65"
                          aria-hidden="true"
                        />
                        Mint POS
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-white/75">
                        Windows offline-first
                      </span>
                    </div>
                    <p className="mt-2.5 mb-0 text-sm leading-relaxed text-white/80">
                      {finalVerdict.paragraphs[0]}
                    </p>
                  </article>
                </div>

                {/* Right: Elevated white conversion action card */}
                <aside className="min-w-0 lg:col-span-5">
                  <div className="rounded-2xl bg-white p-5 text-[#0F2A26] shadow-[0_24px_54px_-22px_rgba(0,0,0,0.5)] sm:p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf7f4] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#167c70]">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#25A18E]" aria-hidden="true" />
                      Connected Platform
                    </span>

                    <h3 className="mt-3.5 text-lg font-bold leading-snug tracking-tight text-[#0F2A26]">
                      {finalVerdict.closingLine}
                    </h3>

                    <div className="mt-4 rounded-xl border border-[#E4E2DA] bg-[#F7F6F2] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#3E4F4B]">Starts from</span>
                        <span className="whitespace-nowrap rounded-md bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#167c70] ring-1 ring-[#E4E2DA]">
                          1 user · 1 branch
                        </span>
                      </div>
                      <p className="mt-1 mb-0 whitespace-nowrap text-2xl font-extrabold tracking-tight text-[#0F2A26]">
                        PKR 2,500
                        <span className="ml-1 text-xs font-medium text-zinc-500">/month</span>
                      </p>

                      <ul className="mt-3 space-y-1.5 border-t border-[#E4E2DA] pt-3 text-xs font-medium text-[#3E4F4B]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#167c70]"
                            aria-hidden="true"
                          />
                          <span>1-month free trial, no credit card required</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#167c70]"
                            aria-hidden="true"
                          />
                          <span>Import supported products via Excel</span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-5 space-y-2.5">
                      <Button
                        asChild
                        size="lg"
                        className="h-12 w-full bg-[#7AE582] px-4 text-[15px] font-bold text-[#0F2A26] shadow-xs hover:bg-[#0F2A26] hover:text-white"
                      >
                        <Link
                          href={finalVerdict.primaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{finalVerdict.primaryCta.label}</span>
                          <ArrowRight className="ml-2 h-4 w-4 shrink-0" aria-hidden="true" />
                        </Link>
                      </Button>

                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="h-12 w-full border-[#cfd5d2] bg-white px-4 text-[15px] text-[#0F2A26] hover:border-[#167c70] hover:bg-[#f2fbf9]"
                      >
                        <a href={waInquiryHref} target="_blank" rel="noopener noreferrer">
                          <MessageCircle
                            className="mr-2 h-4 w-4 shrink-0 text-[#167c70]"
                            aria-hidden="true"
                          />
                          <span>{finalVerdict.secondaryCtaLabel}</span>
                        </a>
                      </Button>

                      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-1.5 text-xs text-zinc-600">
                        <Link
                          href="/pricing/"
                          className="font-semibold text-[#167c70] underline decoration-[#167c70]/30 underline-offset-2 hover:text-[#0F2A26]"
                        >
                          View pricing plans
                        </Link>
                        <span className="text-zinc-300" aria-hidden="true">
                          ·
                        </span>
                        <Link
                          href="/pos-alternatives/"
                          className="font-semibold text-[#167c70] underline decoration-[#167c70]/30 underline-offset-2 hover:text-[#0F2A26]"
                        >
                          Compare all alternatives
                        </Link>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. Accessible Native FAQ Accordion */}
      <Section
        id="faq"
        aria-labelledby="faq-heading"
        data-reveal
        className="scroll-mt-24 border-y border-[#E4E2DA] bg-[#FAF9F5] py-12 md:py-16"
      >
        <Container>
          <h2
            id="faq-heading"
            className="text-center text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl"
          >
            {faq.heading}
          </h2>

          <div className="mt-8 grid gap-3 lg:grid-cols-2 lg:items-start">
            {faq.items.map((item, index) => (
              <details key={item.q} open={index === 0} className={styles.faqItem}>
                <summary className={styles.faqSummary}>{item.q}</summary>
                <div className={styles.faqBody}>
                  <p className="mb-0">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. Contextual Internal Links Strip */}
      <Section data-reveal className="bg-white py-12 md:py-16">
        <Container>
          <h2 className="text-xl font-bold tracking-tight text-[#0F2A26] sm:text-2xl">
            {internalLinks.heading}
          </h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {internalLinks.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="lift group flex flex-col justify-between rounded-xl border border-[#E4E2DA] bg-white p-4 transition-colors hover:border-[#167c70] hover:bg-[#f8fcfb]"
              >
                <div>
                  <span className="block text-sm font-bold text-[#0F2A26] group-hover:text-[#167c70]">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#3E4F4B]">
                    {item.description}
                  </span>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#167c70]">
                  Visit page
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
