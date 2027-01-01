import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
  ReceiptText,
  Sparkles,
  Trophy,
  Wallet,
  WifiOff,
  X,
} from "lucide-react";

import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import {
  alternativesContent,
  alternativesMeta,
  type ComparisonMatrixRow,
  type MatrixCell,
} from "@/content/pages/alternatives";
import { whatsappUrl } from "@/lib/contact-info";
import { newPageMetadata, pageJsonLd, SITE_URL } from "@/lib/seo/page-seo";
import styles from "./pos-alternatives.module.css";

export const metadata: Metadata = {
  ...newPageMetadata({
    path: alternativesMeta.path,
    title: alternativesMeta.title,
    description: alternativesMeta.description,
    ogImage: alternativesMeta.ogImage,
  }),
  keywords: [...alternativesMeta.keywords],
};

const pageUrl = `${SITE_URL}${alternativesMeta.path}`;
const baseGraph = pageJsonLd({
  route: alternativesMeta.path,
  name: alternativesMeta.title,
  description: alternativesMeta.description,
  crumbs: [{ name: "Alternatives", path: alternativesMeta.path }],
  node: {
    "@type": "ItemList",
    name: "Popular POS software alternatives in Pakistan",
    itemListElement: [
      { name: "HulmPOS", url: "https://hulmsolutions.com/" },
      ...alternativesContent.competitors.officialVendors.map((v) => ({
        name: v.name,
        url: v.href,
      })),
    ].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  },
  faq: alternativesContent.faq.items,
  extra: [
    {
      "@type": "SoftwareApplication",
      "@id": `${pageUrl}#software`,
      name: "Hulm POS",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Point of sale software",
      operatingSystem: "Web browser (cloud with offline billing)",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/pricing/`,
        priceCurrency: "PKR",
        price: "2500",
        description: "Starter plan: 1 user, 1 branch, 1-month free trial with no credit card required.",
        availability: "https://schema.org/InStock",
      },
      featureList: alternativesContent.capabilities.list,
    },
    {
      "@type": "HowTo",
      "@id": `${pageUrl}#switching-steps`,
      name: "Switch to HulmPOS in 5 Steps",
      description: alternativesContent.switching.subheading,
      step: alternativesContent.switching.steps.map((item, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: item.title,
        text: item.description,
      })),
    },
  ],
});

const schema = {
  ...baseGraph,
  "@graph": baseGraph["@graph"].map((node) =>
    node["@type"] === "WebPage"
      ? {
          ...node,
          datePublished: alternativesMeta.publishedDate,
          dateModified: alternativesMeta.modifiedDate,
          lastReviewed: alternativesMeta.modifiedDate,
          reviewedBy: { "@id": `${SITE_URL}/#organization` },
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "#quick-answer", "#faq-heading"],
          },
        }
      : node,
  ),
};

const requirementIcons = {
  connected: Layers,
  offline: WifiOff,
  fbr: ReceiptText,
  pricing: Wallet,
} as const;

const waInquiryHref = whatsappUrl(
  "Hi Hulm, I am comparing POS alternatives in Pakistan and would like help choosing the right plan.",
);

function MatrixBadge({ cell, highlight = false }: { cell: MatrixCell; highlight?: boolean }) {
  if (cell.status === "yes") {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#0F2A26]">
        <CheckCircle2
          className={`h-4 w-4 shrink-0 ${highlight ? "text-[#167c70]" : "text-[#25a18e]"}`}
          aria-hidden="true"
        />
        <span>{cell.label}</span>
      </span>
    );
  }
  if (cell.status === "no") {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-sm text-zinc-500">
        <X className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
        <span>{cell.label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-[#F7F6F2] px-2.5 py-0.5 text-xs font-semibold text-[#3E4F4B] ring-1 ring-[#E4E2DA]">
      {cell.label}
    </span>
  );
}

type MatrixColumnKey = "hulm" | "offlineDesktop" | "manualExcel" | "foreignSaas";

function summarizeMatrixColumn(rows: readonly ComparisonMatrixRow[], key: MatrixColumnKey) {
  let yes = 0;
  let partial = 0;
  let no = 0;

  for (const row of rows) {
    const status = row[key].status;
    if (status === "yes") yes += 1;
    else if (status === "partial") partial += 1;
    else no += 1;
  }

  const total = rows.length;
  const pct = total > 0 ? Math.round((yes / total) * 100) : 0;

  const breakdownParts: string[] = [];
  if (partial > 0) breakdownParts.push(`${partial} partial`);
  if (no > 0) breakdownParts.push(`${no} NO`);

  const breakdown =
    breakdownParts.length > 0 ? breakdownParts.join(" · ") : "All included";

  return { total, passed: yes, pct, breakdown };
}

function MatrixResultSummary({
  summary,
  isWinner,
}: {
  summary: ReturnType<typeof summarizeMatrixColumn>;
  isWinner: boolean;
}) {
  return (
    <div className={styles.resultSummary}>
      <span
        className={
          isWinner
            ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F2A26] px-2.5 py-1 text-xs font-bold tabular-nums text-white shadow-xs"
            : "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#d6d3c8] bg-white px-2.5 py-1 text-xs font-bold tabular-nums text-[#0F2A26]"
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
      <span className="text-[11px] font-medium leading-snug text-[#3e4f4b]">
        {summary.breakdown}
      </span>
    </div>
  );
}

export default function PosAlternativesPage() {
  const {
    hero,
    requirements,
    matrix,
    verdicts,
    competitors,
    capabilities,
    switching,
    pills,
    faq,
    finalCta,
  } = alternativesContent;

  const matrixSummaries: Record<MatrixColumnKey, ReturnType<typeof summarizeMatrixColumn>> = {
    hulm: summarizeMatrixColumn(matrix.rows, "hulm"),
    offlineDesktop: summarizeMatrixColumn(matrix.rows, "offlineDesktop"),
    manualExcel: summarizeMatrixColumn(matrix.rows, "manualExcel"),
    foreignSaas: summarizeMatrixColumn(matrix.rows, "foreignSaas"),
  };
  const topMatrixScore = Math.max(...Object.values(matrixSummaries).map((s) => s.passed));
  const matrixDataOptions: Record<MatrixColumnKey, string> = {
    hulm: "HulmPOS (Recommended)",
    offlineDesktop: "Offline Desktop POS",
    manualExcel: "Manual / Excel",
    foreignSaas: "Foreign Cloud SaaS",
  };

  return (
    <div className="relative overflow-x-clip bg-white">
      <JsonLd data={schema} />
      <Breadcrumbs items={[{ name: "Alternatives" }]} className="border-b border-[#E4E2DA]/60 bg-[#f8fcfb]" />

      {/* 1. Centered Image-Free Hero */}
      <section className={`${styles.heroGlow} relative overflow-hidden pt-12 pb-12 sm:pt-16 sm:pb-16`}>
        <Container className="max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#167c70] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#25A18E]" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2A26] text-balance sm:text-5xl">
            {hero.headingLine1}{" "}
            <span className="block text-[#167c70] sm:mt-1">{hero.headingHighlight}</span>
          </h1>

          <p className="mx-auto mt-5 mb-0 max-w-2xl text-base leading-relaxed text-[#3E4F4B] sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="alternatives_hero"
              >
                {hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href={hero.secondaryCta.href} data-track-location="alternatives_hero">
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>

          <p
            id="quick-answer"
            className="mx-auto mt-6 mb-0 max-w-2xl rounded-xl border border-[#167c70]/18 bg-white/85 px-4 py-3 text-left text-xs leading-relaxed text-[#3E4F4B] shadow-xs sm:text-center sm:text-sm"
          >
            {hero.quickAnswer}
          </p>

          <p className="mt-4 mb-0 text-xs text-zinc-500">
            Reviewed by{" "}
            <Link
              href="/editorial-policy/"
              className="font-semibold text-[#167c70] underline decoration-[#167c70]/35 underline-offset-2 hover:text-[#0F2A26]"
            >
              Hulm Solutions Editorial Team
            </Link>{" "}
            · Updated <time dateTime={alternativesMeta.modifiedDate}>{alternativesMeta.reviewedLabel}</time>
          </p>
        </Container>
      </section>

      {/* 2. Requirements 2x2 Card Grid (Matches Reference Structure) */}
      <Section data-reveal className="py-12 md:py-16 lg:py-20 bg-white">
        <Container className="max-w-5xl">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
            {requirements.heading}
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {requirements.items.map((item) => {
              const Icon = requirementIcons[item.key];
              return (
                <article
                  key={item.key}
                  className="lift rounded-2xl border border-[#E4E2DA] bg-white p-6 shadow-xs sm:p-7"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#eaf7f4] text-[#167c70]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F2A26]">{item.title}</h3>
                  <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-[15px]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 3. Feature-by-Feature 5-Column Comparison Matrix */}
      <Section id="comparison-matrix" data-reveal className="scroll-mt-24 bg-[#F7F6F2] py-12 md:py-16 lg:py-20 border-y border-[#E4E2DA]">
        <Container className="max-w-[1152px]">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {matrix.heading}
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {matrix.subheading}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="matrix-table-caption"
            className={`mt-10 ${styles.matrixRegion}`}
          >
            <table className={styles.matrixTable}>
              <caption id="matrix-table-caption" className="sr-only">
                {matrix.caption}
              </caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {matrix.columns.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className={`text-center ${col.highlighted ? styles.hulmHeader : ""}`}
                    >
                      <span
                        className={`block text-base font-bold ${
                          col.highlighted ? "text-[#7AE582]" : "text-[#0F2A26]"
                        }`}
                      >
                        {col.name}
                      </span>
                      <span
                        className={`mt-1 block text-xs font-medium ${
                          col.highlighted ? "text-white/75" : "text-zinc-500"
                        }`}
                      >
                        {col.meta}
                      </span>
                      <span
                        className={`mt-2 block text-xs font-bold ${
                          col.highlighted ? "text-[#7AE582]" : "text-[#167c70]"
                        }`}
                      >
                        {col.price}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.rows.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">
                      <span className="block text-sm font-bold text-[#0F2A26] sm:text-[15px]">
                        {row.feature}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[#3E4F4B] sm:text-[13px]">
                        {row.description}
                      </span>
                    </th>
                    <td data-option="HulmPOS (Recommended)" className={styles.hulmCell}>
                      <MatrixBadge cell={row.hulm} highlight />
                    </td>
                    <td data-option="Offline Desktop POS">
                      <MatrixBadge cell={row.offlineDesktop} />
                    </td>
                    <td data-option="Manual / Excel">
                      <MatrixBadge cell={row.manualExcel} />
                    </td>
                    <td data-option="Foreign Cloud SaaS">
                      <MatrixBadge cell={row.foreignSaas} />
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
                      Out of {matrix.rows.length} compared features
                    </span>
                  </th>
                  {(["hulm", "offlineDesktop", "manualExcel", "foreignSaas"] as const).map(
                    (key) => {
                      const summary = matrixSummaries[key];
                      const isWinner = summary.passed === topMatrixScore && topMatrixScore > 0;
                      return (
                        <td
                          key={key}
                          data-option={matrixDataOptions[key]}
                          className={key === "hulm" ? styles.hulmResultCell : undefined}
                        >
                          <MatrixResultSummary summary={summary} isWinner={isWinner} />
                        </td>
                      );
                    },
                  )}
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="mx-auto mt-5 mb-0 max-w-3xl text-center text-xs italic leading-relaxed text-zinc-600 sm:text-sm">
            {matrix.footnote}
          </p>
        </Container>
      </Section>

      {/* 4. Verdict / Summary Recommendation Stack (4 Horizontal Row Cards) */}
      <Section data-reveal className="py-12 md:py-16 lg:py-20 bg-white">
        <Container className="max-w-[960px]">
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
            {verdicts.heading}
          </h2>

          <div className="mt-9 space-y-4">
            {verdicts.items.map((item) => (
              <article
                key={item.id}
                className={`flex flex-col gap-4 rounded-2xl p-6 md:flex-row md:items-center md:justify-between md:gap-6 ${
                  item.featured
                    ? "bg-[#0F2A26] text-white shadow-[0_18px_40px_-20px_rgba(15,42,38,0.45)]"
                    : "border border-[#E4E2DA] bg-white text-[#0F2A26] shadow-xs"
                }`}
              >
                <div className="md:w-52 md:shrink-0">
                  <p
                    className={`mb-0 text-lg font-bold ${
                      item.featured ? "text-[#7AE582]" : "text-[#0F2A26]"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`mt-1 mb-0 text-xs font-medium ${
                      item.featured ? "text-white/75" : "text-zinc-500"
                    }`}
                  >
                    {item.meta}
                  </p>
                </div>

                <p
                  className={`mb-0 flex-1 text-sm leading-relaxed sm:text-[15px] ${
                    item.featured ? "text-white/90" : "text-[#3E4F4B]"
                  }`}
                >
                  {item.verdict}
                </p>

                {item.cta ? (
                  <Button
                    asChild
                    size="default"
                    className="w-full shrink-0 bg-[#7AE582] text-[#0F2A26] hover:bg-white md:w-auto"
                  >
                    <Link href={item.cta.href} data-track-location="alternatives_verdict">
                      {item.cta.label}
                      <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Head-to-Head Competitor Directory (2-Column Grid of Clickable Cards) */}
      <Section id="competitors" data-reveal className="scroll-mt-24 border-y border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16 lg:py-20">
        <Container className="max-w-5xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
              {competitors.heading}
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {competitors.subheading}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {competitors.cards.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                data-track-location={`alternatives_competitor_${card.id}`}
                className="lift group flex items-center justify-between gap-4 rounded-xl border border-[#E4E2DA] bg-white px-5 py-4 transition-colors hover:border-[#167c70]"
              >
                <div className="min-w-0">
                  <span className="block text-sm font-bold text-[#0F2A26] group-hover:text-[#167c70] sm:text-[15px]">
                    {card.title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                    {card.subtitle}
                  </span>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#167c70]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-600">
            <span className="font-semibold text-[#0F2A26]">Official vendor websites:</span>
            {competitors.officialVendors.map((vendor) => (
              <a
                key={vendor.name}
                href={vendor.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#167c70] underline decoration-[#167c70]/30 underline-offset-2 hover:text-[#0F2A26]"
              >
                {vendor.name}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. HulmPOS Capabilities & Published PKR Pricing */}
      <Section id="detailed-capabilities" data-reveal className="scroll-mt-24 py-12 md:py-16 lg:py-20 bg-white">
        <Container className="max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {capabilities.heading}
            </h2>
            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {capabilities.subheading}
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-12">
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {capabilities.list.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#efede6] bg-[#FAF9F5] px-4 py-3 text-sm font-medium text-[#0F2A26]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#167c70] stroke-[2.5]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <aside className="rounded-2xl border border-[#E4E2DA] border-l-4 border-l-[#167c70] bg-white p-6 shadow-xs lg:col-span-5">
              <h3 className="text-base font-bold text-[#0F2A26]">{capabilities.questionsLead}</h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3E4F4B]">
                {capabilities.offlineQuestions.map((question) => (
                  <li key={question} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#167c70]" aria-hidden="true" />
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 mb-0 border-t border-[#efede6] pt-4 text-xs leading-relaxed text-zinc-600">
                {capabilities.offlineNote}
              </p>
            </aside>
          </div>

          <div id="pricing" className="mt-12 scroll-mt-24 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.plans.map((plan) => (
              <article
                key={plan.id}
                data-track-location={`alternatives_pricing_${plan.id}`}
                className={`lift flex h-full flex-col rounded-2xl p-5 ${
                  plan.highlighted
                    ? "border-2 border-[#167c70] bg-[#f4fbf8] shadow-[0_16px_36px_-18px_rgba(22,124,112,0.28)]"
                    : "border border-[#E4E2DA] bg-white shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#167c70]">{plan.name}</h3>
                  {plan.highlighted ? (
                    <span className="rounded-full bg-[#167c70] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 mb-0 text-2xl font-extrabold tracking-tight text-[#0F2A26]">
                  {plan.price}{" "}
                  <span className="text-xs font-medium text-zinc-500">{plan.cadence}</span>
                </p>
                <p className="mt-1 mb-0 text-xs font-semibold text-[#3E4F4B]">{plan.capacity}</p>
                <p className="mt-3 mb-5 flex-1 text-xs leading-relaxed text-[#3E4F4B] sm:text-[13px]">
                  {plan.description}
                </p>
                <Button
                  asChild
                  size="default"
                  variant={plan.highlighted ? "default" : "outline"}
                  className={
                    plan.highlighted
                      ? "w-full bg-[#0F2A26] text-white hover:bg-[#167c70]"
                      : "w-full"
                  }
                >
                  <Link
                    href={plan.cta.href}
                    target={plan.cta.external ? "_blank" : undefined}
                    rel={plan.cta.external ? "noopener noreferrer" : undefined}
                  >
                    {plan.cta.label}
                  </Link>
                </Button>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-4 mb-0 max-w-2xl text-center text-xs italic text-zinc-600">
            {capabilities.pricingNote}
          </p>
        </Container>
      </Section>

      {/* 7. Compact 5-Step Switching Strip */}
      <Section id="switching" data-reveal className="scroll-mt-24 border-y border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16">
        <Container className="max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
              {switching.heading}
            </h2>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {switching.subheading}
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {switching.steps.map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-[#E4E2DA] bg-white p-5 shadow-xs"
              >
                <span className="inline-flex rounded-md bg-[#eaf7f4] px-2.5 py-0.5 text-xs font-bold text-[#167c70]">
                  Step {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#0F2A26]">{item.title}</h3>
                <p className="mt-1.5 mb-0 text-xs leading-relaxed text-[#3E4F4B]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 mb-0 text-center text-sm">
            <Link
              href="/blog/switch-pos-software-without-losing-data/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#167c70] hover:text-[#0F2A26]"
            >
              Read full POS migration checklist
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </Container>
      </Section>

      {/* 8. City & Business Type Pill Strip (Matches Reference Structure) */}
      <Section data-reveal className="py-12 md:py-14 bg-white">
        <Container className="max-w-5xl">
          <h2 className="text-xl font-bold tracking-tight text-[#0F2A26] sm:text-2xl">
            {pills.heading}
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {pills.items.map((pill) => (
              <li key={pill.href}>
                <Link
                  href={pill.href}
                  className="inline-flex items-center rounded-full border border-[#E4E2DA] bg-white px-4 py-2 text-sm font-medium text-[#0F2A26] transition-colors hover:border-[#167c70] hover:bg-[#f2fbf9] hover:text-[#167c70]"
                >
                  {pill.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* 9. Accessible Native FAQ Accordion */}
      <Section
        id="faq"
        aria-labelledby="faq-heading"
        data-reveal
        className="scroll-mt-24 border-t border-[#E4E2DA] bg-[#FAF9F5] py-12 md:py-16"
      >
        <Container className="max-w-3xl">
          <h2 id="faq-heading" className="text-center text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
            {faq.heading}
          </h2>

          <div className="mt-8 space-y-3">
            {faq.items.map((item, index) => (
              <details key={item.q} open={index === 0} className={styles.faqItem}>
                <summary className={styles.faqSummary}>{item.q}</summary>
                <div className={styles.faqBody}>
                  <p className="mb-0">{item.a}</p>
                  {item.link ? (
                    <Link
                      href={item.link.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#167c70] hover:text-[#0F2A26]"
                    >
                      {item.link.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* 10. Centered Dark Rounded Conversion Banner (Matches Reference Structure) */}
      <Section data-reveal className="bg-white py-12 md:py-16">
        <Container className="max-w-[960px]">
          <div
            data-track-location="alternatives_final_cta"
            className="rounded-3xl bg-[#0F2A26] px-6 py-12 text-center text-white shadow-[0_24px_60px_-24px_rgba(15,42,38,0.4)] sm:px-12 sm:py-14"
          >
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {finalCta.heading}
            </h2>
            <p className="mx-auto mt-4 mb-0 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              {finalCta.subtitle}
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="w-full bg-[#7AE582] text-[#0F2A26] hover:bg-white sm:w-auto"
              >
                <Link href={finalCta.primaryCta.href} target="_blank" rel="noopener noreferrer">
                  {finalCta.primaryCta.label}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <Link href={finalCta.secondaryCta.href}>{finalCta.secondaryCta.label}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
              >
                <a href={waInquiryHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            <p className="mt-5 mb-0 text-xs text-white/75 sm:text-sm">
              <Link
                href={finalCta.guideLink.href}
                className="underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#7AE582]"
              >
                {finalCta.guideLink.label}
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </div>
  );
}
