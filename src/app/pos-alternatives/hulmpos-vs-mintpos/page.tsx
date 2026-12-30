import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  Globe,
  HelpCircle,
  Layers,
  MessageCircle,
  PackageCheck,
  Smartphone,
  Sparkles,
  Store,
  WifiOff,
  XCircle,
} from "lucide-react";

import { IndustryStickyNav } from "@/components/alternatives/industry-sticky-nav";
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

  const navItems = industries.map((industry) => ({
    id: industry.id,
    stepNumber: industry.stepNumber,
    label: industry.navLabel,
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

      {/* 1. Short Hero with H1, concise explanation, 2 CTAs & Quick Highlights */}
      <section className={`${styles.heroGlow} relative pt-10 pb-12 sm:pt-14 sm:pb-16`}>
        <Container className="max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#167c70]/20 bg-white/90 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-[#167c70] shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#25A18E]" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2A26] text-balance sm:text-5xl">
            {hero.heading}
          </h1>

          <div className="mx-auto mt-5 max-w-3xl space-y-3.5 text-base leading-relaxed text-[#3E4F4B] sm:text-[17px]">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-0">
                {paragraph}
              </p>
            ))}
            <p className="mb-0">
              {hero.compareLinePrefix}
              <strong className="font-semibold text-[#0F2A26]">{hero.compareLineBold}</strong>
              {hero.compareLineSuffix}
            </p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link
                href={hero.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track-location="mintpos_hero"
              >
                {hero.primaryCta.label}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href={hero.secondaryCta.href} data-track-location="mintpos_hero">
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </div>

          {/* Quick Highlights Strip */}
          <div className="mt-9 rounded-2xl border border-[#E4E2DA] bg-white/95 p-5 text-left shadow-xs sm:p-6 sm:text-center">
            <p className="mb-3.5 text-xs font-bold uppercase tracking-[0.06em] text-[#167c70]">
              {hero.highlightsHeading}
            </p>
            <ul className="grid gap-2.5 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-6 sm:gap-y-3">
              {hero.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm font-medium leading-snug text-[#0F2A26] sm:items-center"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#167c70] sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 mb-0 text-xs leading-relaxed text-zinc-600">
            Last updated:{" "}
            <time dateTime={mintComparisonMeta.modifiedDate} className="font-semibold text-[#0F2A26]">
              {mintComparisonMeta.lastUpdatedLabel}
            </time>{" "}
            · Reviewed by{" "}
            <Link
              href="/editorial-policy/"
              className="font-semibold text-[#167c70] underline decoration-[#167c70]/35 underline-offset-2 hover:text-[#0F2A26]"
            >
              Hulm Solutions Editorial Team
            </Link>
            . {hero.reviewNote}
          </p>
        </Container>
      </section>

      {/* 2. Quick Overall Feature Comparison immediately below hero */}
      <Section
        id="overall-comparison"
        data-reveal
        className="scroll-mt-24 border-y border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16 lg:py-20"
      >
        <Container className="max-w-4xl">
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
            * {overallComparison.footnote}
          </p>

          <div className="mt-8 rounded-2xl border border-[#167c70]/20 border-l-4 border-l-[#167c70] bg-white p-6 shadow-xs sm:p-7">
            <h3 className="text-lg font-bold text-[#0F2A26]">{overallComparison.meaningHeading}</h3>
            <p className="mt-2 mb-0 text-sm leading-relaxed text-[#3E4F4B] sm:text-[15px]">
              {overallComparison.meaningBody}
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. Industry-by-Industry Comparison with Sticky Navigation (all content always visible) */}
      <div className={styles.industryScrollArea}>
        <div className="bg-white pt-12 pb-6 md:pt-16">
          <Container className="max-w-4xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-[#167c70]">
              {industryIntro.eyebrow}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl lg:text-4xl">
              {industryIntro.heading}
            </h2>
            <p className="mx-auto mt-3 mb-0 max-w-2xl text-sm leading-relaxed text-[#3E4F4B] sm:text-base">
              {industryIntro.subheading}
            </p>
          </Container>
        </div>

        <IndustryStickyNav items={navItems} />

        {industries.map((industry, index) => (
          <Section
            key={industry.id}
            id={industry.id}
            tabIndex={-1}
            data-reveal
            className={`scroll-mt-36 lg:scroll-mt-40 py-12 md:py-16 focus:outline-none ${
              index % 2 === 1 ? "border-y border-[#E4E2DA] bg-[#F7F6F2]" : "bg-white"
            }`}
          >
            <Container className="max-w-4xl">
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl">
                  {industry.heading}
                </h2>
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

              {/* Real HulmPOS Screenshots */}
              <div
                className={`mt-8 grid items-stretch gap-5 ${
                  industry.screenshots.length > 1 ? "md:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {industry.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E2DA] bg-[#f8fbfa] shadow-[0_18px_46px_-30px_rgba(15,42,38,0.4)]"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      sizes={
                        industry.screenshots.length > 1
                          ? "(max-width: 768px) calc(100vw - 32px), 440px"
                          : "(max-width: 1024px) calc(100vw - 32px), 896px"
                      }
                      className="h-auto w-full"
                    />
                    <figcaption className="flex-1 border-t border-[#E4E2DA] bg-white px-4 py-3 text-xs leading-relaxed text-[#3E4F4B] sm:text-[13px]">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Industry Feature Table */}
              <div className="mt-9">
                <h3 className="mb-4 text-lg font-bold text-[#0F2A26] sm:text-xl">
                  {industry.tableTitle}
                </h3>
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
              <div
                className={`mt-8 rounded-2xl border border-[#E4E2DA] p-6 shadow-xs sm:p-7 ${
                  index % 2 === 1 ? "bg-white" : "bg-[#FAF9F5]"
                }`}
              >
                <h3 className="text-lg font-bold text-[#0F2A26]">{industry.whyHeading}</h3>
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
            </Container>
          </Section>
        ))}
      </div>

      {/* 4. Why Choose HulmPOS Over Mint POS? (8 Connected Advantages) */}
      <Section
        data-reveal
        className="border-t border-[#E4E2DA] bg-[#F7F6F2] py-12 md:py-16 lg:py-20"
      >
        <Container className="max-w-5xl">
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

      {/* 5. Final Verdict Conversion Banner */}
      <Section data-reveal className="bg-white py-12 md:py-16 lg:py-20">
        <Container className="max-w-4xl">
          <div
            data-track-location="mintpos_final_verdict"
            className="rounded-3xl bg-[#0F2A26] px-6 py-10 text-white shadow-[0_24px_60px_-24px_rgba(15,42,38,0.45)] sm:px-10 sm:py-14"
          >
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {finalVerdict.heading}
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-white/85 sm:text-base">
                <p className="mb-0">{finalVerdict.paragraphs[0]}</p>
                <p className="mb-0 font-semibold text-[#7AE582]">
                  {finalVerdict.recommendedParagraph}
                </p>
                <p className="mb-0">{finalVerdict.paragraphs[1]}</p>
                <p className="mb-0">{finalVerdict.paragraphs[2]}</p>
                <p className="mb-0 text-base font-bold text-white sm:text-lg">
                  {finalVerdict.closingLine}
                </p>
              </div>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-[#7AE582] text-[#0F2A26] hover:bg-white sm:w-auto"
                >
                  <Link
                    href={finalVerdict.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {finalVerdict.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white sm:w-auto"
                >
                  <a href={waInquiryHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                    {finalVerdict.secondaryCtaLabel}
                  </a>
                </Button>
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
        <Container className="max-w-3xl">
          <h2
            id="faq-heading"
            className="text-center text-2xl font-bold tracking-tight text-[#0F2A26] sm:text-3xl"
          >
            {faq.heading}
          </h2>

          <div className="mt-8 space-y-3">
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
        <Container className="max-w-5xl">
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
