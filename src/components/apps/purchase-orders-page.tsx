import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Barcode,
  BookOpenCheck,
  Boxes,
  Building2,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  FileQuestion,
  Scale,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";

import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import {
  PURCHASE_ORDERS_DATE_MODIFIED,
  PURCHASE_ORDERS_ROUTE,
  purchaseOrdersCompare,
  purchaseOrdersFaqItems,
  purchaseOrdersFeatures,
  purchaseOrdersFinalCta,
  purchaseOrdersHero,
  purchaseOrdersHowTo,
  purchaseOrdersJumpLinks,
  purchaseOrdersMeta,
  purchaseOrdersOverview,
  purchaseOrdersReports,
  purchaseOrdersSchemaFeatures,
  purchaseOrdersWorkflow,
  type PurchaseOrderFeatureIcon,
} from "@/lib/apps/purchase-orders-data";
import { SITE_URL } from "@/lib/seo/page-seo";

const featureIcons: Record<PurchaseOrderFeatureIcon, typeof FileQuestion> = {
  "file-question": FileQuestion,
  "clipboard-check": ClipboardCheck,
  scale: Scale,
  boxes: Boxes,
  barcode: Barcode,
  "calendar-clock": CalendarClock,
  "building-2": Building2,
  "book-open-check": BookOpenCheck,
  "shield-check": ShieldCheck,
};

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

export function PurchaseOrdersPageContent() {
  const pageUrl = `${SITE_URL}${PURCHASE_ORDERS_ROUTE}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: purchaseOrdersMeta.title,
        description: purchaseOrdersMeta.description,
        inLanguage: "en",
        dateModified: PURCHASE_ORDERS_DATE_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Product", item: `${SITE_URL}/apps/` },
          { "@type": "ListItem", position: 3, name: "Purchase Orders", item: pageUrl },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#softwareapplication`,
        name: "HULM Purchase Order Management Software",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        url: pageUrl,
        description: purchaseOrdersMeta.description,
        publisher: {
          "@type": "Organization",
          name: "Hulm Solutions",
          url: `${SITE_URL}/`,
        },
        featureList: [...purchaseOrdersSchemaFeatures],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: purchaseOrdersFaqItems.map((item) => ({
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
            <span className="font-semibold text-white">Purchase Orders</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-lime">
                <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{purchaseOrdersHero.badge}</span>
              </div>

              <h1 className="mt-5 max-w-[19ch] text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white text-balance sm:text-4xl lg:text-[46px]">
                {purchaseOrdersHero.headline}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/85 sm:text-lg">
                {purchaseOrdersHero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-sm font-bold text-ink shadow-sm hover:bg-lime"
                >
                  <Link href={purchaseOrdersHero.primaryCta.href}>
                    {purchaseOrdersHero.primaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/35 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10 hover:text-white"
                >
                  <Link href={purchaseOrdersHero.secondaryCta.href}>
                    {purchaseOrdersHero.secondaryCta.label}
                  </Link>
                </Button>
              </div>

              <p className="mb-0 mt-5 text-sm leading-relaxed text-white/75">
                {purchaseOrdersHero.planNoteBefore}{" "}
                <Link
                  href={purchaseOrdersHero.planLink.href}
                  className="font-semibold text-lime underline underline-offset-4 transition-colors hover:text-white"
                >
                  {purchaseOrdersHero.planLink.label}
                </Link>
              </p>
            </div>

            {/* Right connected record sheet */}
            <div className="lg:col-span-5">
              <div
                role="img"
                aria-label={purchaseOrdersHero.recordCard.ariaLabel}
                className="overflow-hidden rounded-2xl border border-white/15 bg-white text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.65)]"
              >
                <div className="border-b border-line bg-paper px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-base font-bold tracking-tight text-ink">
                      {purchaseOrdersHero.recordCard.title}
                    </span>
                    <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-teal-logo" aria-hidden="true" />
                  </div>
                </div>
                <div className="divide-y divide-dashed divide-line px-6 py-2">
                  {purchaseOrdersHero.recordCard.steps.map((step, idx) => (
                    <div
                      key={step.label}
                      className="flex items-center justify-between gap-3 py-3.5"
                    >
                      <span className="flex items-center gap-3 text-sm font-medium text-ink sm:text-[15px]">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {idx + 1}
                        </span>
                        {step.label}
                      </span>
                      <span className="shrink-0 rounded-md bg-[#F2B134] px-2.5 py-1 text-xs font-bold text-ink whitespace-nowrap">
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Jump navigation */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur-sm lg:top-[72px]"
      >
        <Container className="flex items-center gap-6 overflow-x-auto py-3.5 text-sm font-semibold whitespace-nowrap">
          {purchaseOrdersJumpLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 text-ink-soft transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </Container>
      </nav>

      {/* 2. What is purchase order management software? */}
      <Section id="what" data-reveal className="scroll-mt-32 bg-white py-14 md:py-20 lg:scroll-mt-36">
        <Container>
          <div className="max-w-4xl">
            <SectionEyebrow>{purchaseOrdersOverview.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {purchaseOrdersOverview.heading}
            </h2>
            <div className="mt-5 rounded-r-2xl border-l-4 border-primary bg-paper px-6 py-5 sm:px-7 sm:py-6">
              <p className="mb-0 max-w-[70ch] text-[15px] leading-relaxed text-ink sm:text-base">
                <strong className="font-bold text-ink">
                  {purchaseOrdersOverview.answerLead}
                </strong>{" "}
                {purchaseOrdersOverview.answerBody}
              </p>
            </div>
            <p className="mb-0 mt-5 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {purchaseOrdersOverview.followUp}
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. Purchase order workflow: request to payment */}
      <Section
        id="workflow"
        data-reveal
        className="scroll-mt-32 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-36"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <SectionEyebrow>{purchaseOrdersWorkflow.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {purchaseOrdersWorkflow.heading}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-text-muted">
                {purchaseOrdersWorkflow.description}
              </p>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative m-0 list-none space-y-5 p-0">
                {purchaseOrdersWorkflow.steps.map((step, idx) => (
                  <li key={step.title} className="relative flex gap-4 sm:gap-5">
                    <div className="relative flex shrink-0 flex-col items-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-lime shadow-xs">
                        {idx + 1}
                      </span>
                      {idx < purchaseOrdersWorkflow.steps.length - 1 ? (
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
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. How to create a purchase order in HULM */}
      <Section id="how" data-reveal className="scroll-mt-32 bg-white py-14 md:py-20 lg:scroll-mt-36">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionEyebrow>{purchaseOrdersHowTo.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {purchaseOrdersHowTo.heading}
              </h2>
              <ol className="m-0 mt-6 list-none space-y-3.5 p-0">
                {purchaseOrdersHowTo.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {idx + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mb-0 mt-6 max-w-[60ch] text-sm leading-relaxed text-text-muted sm:text-[15px]">
                {purchaseOrdersHowTo.note}
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="lift overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <Image
                  src={purchaseOrdersHowTo.image.src}
                  alt={purchaseOrdersHowTo.image.alt}
                  width={purchaseOrdersHowTo.image.width}
                  height={purchaseOrdersHowTo.image.height}
                  loading="lazy"
                  sizes="(max-width: 1024px) calc(100vw - 32px), 580px"
                  className="h-auto w-full"
                />
              </figure>
            </div>
          </div>
        </Container>
      </Section>

      {/* 5. Features */}
      <Section
        id="features"
        data-reveal
        className="scroll-mt-32 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-36"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{purchaseOrdersFeatures.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {purchaseOrdersFeatures.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {purchaseOrdersFeatures.description}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {purchaseOrdersFeatures.items.map((item) => {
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
                    {item.descriptionParts.map((part) =>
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
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 6. Purchasing reports */}
      <Section id="reports" data-reveal className="scroll-mt-32 bg-white py-14 md:py-20 lg:scroll-mt-36">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{purchaseOrdersReports.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {purchaseOrdersReports.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {purchaseOrdersReports.introBefore}
              <Link
                href={purchaseOrdersReports.introLink.href}
                className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition-colors hover:text-primary-hover hover:decoration-primary"
              >
                {purchaseOrdersReports.introLink.label}
              </Link>
              {purchaseOrdersReports.introAfter}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="po-reports-table-caption"
            className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full min-w-[520px] border-collapse text-left">
              <caption id="po-reports-table-caption" className="sr-only">
                {purchaseOrdersReports.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {purchaseOrdersReports.columns.map((col) => (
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
                {purchaseOrdersReports.rows.map((row) => (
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 7. Compare & Who uses */}
      <Section
        id="compare"
        data-reveal
        className="scroll-mt-32 border-y border-line bg-paper py-14 md:py-20 lg:scroll-mt-36"
      >
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{purchaseOrdersCompare.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {purchaseOrdersCompare.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {purchaseOrdersCompare.description}
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="po-compare-table-caption"
            className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full min-w-[560px] border-collapse text-left">
              <caption id="po-compare-table-caption" className="sr-only">
                {purchaseOrdersCompare.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {purchaseOrdersCompare.columns.map((col) => (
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
                {purchaseOrdersCompare.rows.map((row) => (
                  <tr
                    key={row.check}
                    className="border-t border-line bg-white transition-colors hover:bg-paper"
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-bold text-ink"
                    >
                      {row.check}
                    </th>
                    <td className="px-5 py-4 text-sm text-text-muted sm:text-[15px]">
                      {row.manual}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-primary sm:text-[15px]">
                      {row.hulm}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 max-w-4xl rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
              {purchaseOrdersCompare.whoUses.heading}
            </h2>
            <p className="mb-0 mt-3 max-w-[70ch] text-[15px] leading-relaxed text-text-muted sm:text-base">
              {purchaseOrdersCompare.whoUses.parts.map((part) =>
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
            </p>
          </div>
        </Container>
      </Section>

      {/* 8. FAQs */}
      <Section id="faq" data-reveal className="scroll-mt-32 bg-white py-14 md:py-20 lg:scroll-mt-36">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionEyebrow>FAQs</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                Purchase order management FAQs
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Quick answers about PO numbers, three-way matching, purchase requests,
                inventory sync and multi-branch control.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-ink-soft">
                <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Connected to stock &amp; accounts</span>
              </div>
            </div>
            <FaqDetails items={purchaseOrdersFaqItems} openFirst={true} />
          </div>
        </Container>
      </Section>

      {/* 9. Final Dark CTA */}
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
            {purchaseOrdersFinalCta.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {purchaseOrdersFinalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {purchaseOrdersFinalCta.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-white px-8 text-sm font-bold text-ink shadow-sm hover:bg-lime"
            >
              <Link href={purchaseOrdersFinalCta.primaryCta.href}>
                {purchaseOrdersFinalCta.primaryCta.label}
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
                href={purchaseOrdersFinalCta.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                {purchaseOrdersFinalCta.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
