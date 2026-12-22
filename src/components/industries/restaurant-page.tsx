import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  ExternalLink,
  Flame,
  Gift,
  LayoutGrid,
  Lock,
  MessageSquareWarning,
  PackageX,
  Printer,
  Receipt,
  ShieldCheck,
  Split,
  Sunrise,
  Tags,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";

import { RestaurantServiceTabs } from "@/components/industries/restaurant-service-tabs";
import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { SITE_URL } from "@/lib/seo/page-seo";
import {
  RESTAURANT_DATE_MODIFIED,
  RESTAURANT_ROUTE,
  restaurantBackOffice,
  restaurantCaseStudy,
  restaurantComparison,
  restaurantDayInLife,
  restaurantFaqItems,
  restaurantFeatures,
  restaurantFinalCta,
  restaurantHero,
  restaurantMeta,
  restaurantOnboarding,
  restaurantOverview,
  restaurantPainPoints,
  restaurantPricing,
  restaurantScreens,
  restaurantServiceModes,
  restaurantSwitchGuide,
  restaurantTax,
  restaurantWorkflow,
} from "@/lib/industries/restaurant-data";

const painIcons = {
  "message-square-warning": MessageSquareWarning,
  clock: Clock,
  "package-x": PackageX,
  calculator: Calculator,
} as const;

const dayIcons = {
  sunrise: Sunrise,
  flame: Flame,
  receipt: Receipt,
  lock: Lock,
} as const;

const backOfficeIcons = {
  boxes: Boxes,
  "clipboard-list": ClipboardList,
  "book-open": BookOpen,
  gift: Gift,
} as const;

const featureIcons = {
  tags: Tags,
  "layout-grid": LayoutGrid,
  printer: Printer,
  split: Split,
  "wifi-off": WifiOff,
  "shield-check": ShieldCheck,
} as const;

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
      {children}
    </span>
  );
}

export function RestaurantPageContent() {
  const pageUrl = `${SITE_URL}${RESTAURANT_ROUTE}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        name: "POS Software for Restaurant in Pakistan",
        description: restaurantMeta.description,
        url: pageUrl,
        inLanguage: "en-PK",
        dateModified: RESTAURANT_DATE_MODIFIED,
        about: "Restaurant POS software",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#softwareapplication`,
        name: "Hulm Restaurant POS",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          price: "2500",
          priceCurrency: "PKR",
          url: `${SITE_URL}/pricing/`,
        },
        publisher: {
          "@type": "Organization",
          name: "Hulm Solutions",
          url: `${SITE_URL}/`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Industries",
            item: `${SITE_URL}/industries/`,
          },
          { "@type": "ListItem", position: 3, name: "Restaurant POS", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: restaurantFaqItems.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="relative overflow-hidden bg-white">
      <JsonLd data={schema} />

      {/* 1. Hero Section */}
      <Section className="relative overflow-hidden border-b border-line bg-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="bg-grid-fade pointer-events-none absolute inset-0"
        />
        <Container className="relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-text-muted sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <Link href="/industries/" className="transition-colors hover:text-ink">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            <span className="font-semibold text-ink">Restaurant POS</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background-muted px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{restaurantHero.badge}</span>
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-text text-balance sm:text-4xl lg:text-[46px]">
                {restaurantHero.headlineLead}
                <span className="mark-lime">{restaurantHero.headlineHighlight}</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
                {restaurantHero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-primary px-7 text-sm font-semibold text-white shadow-sm hover:bg-primary-hover"
                >
                  <Link
                    href={restaurantHero.primaryCta.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {restaurantHero.primaryCta.label}
                    <ExternalLink className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-line bg-white px-6 text-sm font-semibold text-ink hover:bg-paper"
                >
                  <Link href={restaurantHero.secondaryCta.href}>
                    {restaurantHero.secondaryCta.label}
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm font-medium text-ink-soft sm:grid-cols-2">
                {restaurantHero.trustPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right column: Sample KOT ticket visual */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-primary/15 via-lime/15 to-transparent blur-2xl"
                />
                <div
                  aria-label="Sample order ticket"
                  className="overflow-hidden rounded-2xl border border-line bg-white shadow-elevation-2"
                >
                  {/* Ticket header bar */}
                  <div className="flex items-center justify-between border-b-4 border-lime bg-ink px-6 py-4 text-white">
                    <div>
                      <p className="mb-0 text-[11px] font-semibold uppercase tracking-widest text-lime">
                        {restaurantHero.sampleTicket.station}
                      </p>
                      <h2 className="mt-1 text-lg font-bold text-white">
                        {restaurantHero.sampleTicket.title}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-white">
                      <span className="h-2 w-2 rounded-full bg-lime" />
                      {restaurantHero.sampleTicket.ticketRef}
                    </span>
                  </div>

                  {/* Ticket line items */}
                  <div className="divide-y divide-dashed divide-line px-6 py-2">
                    {restaurantHero.sampleTicket.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 py-3.5 text-[15px] text-ink"
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-mono text-sm font-bold text-primary">
                            {item.qty}
                          </span>
                          <span className="font-semibold">{item.name}</span>
                        </div>
                        {item.note ? (
                          <span className="shrink-0 rounded-md bg-paper px-2.5 py-0.5 text-xs font-semibold text-ink-soft">
                            {item.note}
                          </span>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Ticket flow footer */}
                  <div className="border-t border-line bg-paper px-6 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-bold text-ink">
                      {restaurantHero.sampleTicket.stages.map((stage, idx) => (
                        <span key={stage} className="inline-flex items-center gap-1.5">
                          <span
                            className={
                              idx === restaurantHero.sampleTicket.stages.length - 1
                                ? "rounded-full bg-primary px-2.5 py-0.5 text-white"
                                : "text-ink"
                            }
                          >
                            {stage}
                          </span>
                          {idx < restaurantHero.sampleTicket.stages.length - 1 ? (
                            <span aria-hidden="true" className="text-primary">
                              →
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. What is restaurant POS software? */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-4xl">
            <SectionEyebrow>{restaurantOverview.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantOverview.heading}
            </h2>
            <div className="mt-5 rounded-r-2xl border-l-4 border-primary bg-paper px-6 py-5 sm:px-7 sm:py-6">
              <p className="mb-0 text-[15px] leading-relaxed text-ink sm:text-base">
                <strong className="font-bold text-ink">
                  {restaurantOverview.answerLead}
                </strong>{" "}
                {restaurantOverview.answerBody}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantOverview.stats.map((stat) => (
              <div
                key={stat.label}
                className="lift rounded-2xl border border-line bg-white p-6 shadow-xs"
              >
                <div className="text-3xl font-extrabold leading-none tracking-tight text-primary">
                  {stat.value}
                </div>
                <p className="mb-0 mt-2.5 text-sm leading-snug text-text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <p className="mb-0 mt-6 text-xs text-text-muted sm:text-sm">
            {restaurantOverview.byline}
          </p>
        </Container>
      </Section>

      {/* 3. Where restaurants lose time and money */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantPainPoints.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantPainPoints.heading}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantPainPoints.items.map((item) => {
              const Icon = painIcons[item.icon];
              return (
                <article
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line bg-white p-6 shadow-xs hover:border-primary/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-text">{item.title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 4. How restaurant POS software works, step by step */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantWorkflow.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantWorkflow.heading}
            </h2>
          </div>

          <div
            aria-label="Restaurant order flow"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {restaurantWorkflow.strip.map((stage, idx) => (
              <span key={stage} className="inline-flex items-center gap-2">
                <span className="rounded-full bg-ink px-4 py-1.5 text-sm font-semibold text-white">
                  {stage}
                </span>
                {idx < restaurantWorkflow.strip.length - 1 ? (
                  <span aria-hidden="true" className="font-bold text-primary">
                    →
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {restaurantWorkflow.steps.map((step, idx) => (
              <li
                key={step.title}
                className="lift relative flex flex-col rounded-2xl border border-line bg-paper p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-lime">
                    {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-text">{step.title}</h3>
                </div>
                <p className="mb-0 mt-3 text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 5. Restaurant POS for every way you serve */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantServiceModes.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantServiceModes.heading}
            </h2>
          </div>
          <RestaurantServiceTabs tabs={restaurantServiceModes.tabs} />
        </Container>
      </Section>

      {/* 6. See the restaurant POS screens */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantScreens.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantScreens.heading}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {restaurantScreens.items.map((screen) => (
              <figure
                key={screen.src}
                className="lift overflow-hidden rounded-2xl border border-line bg-background-muted shadow-xs"
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  loading="lazy"
                  sizes="(max-width: 768px) calc(100vw - 32px), 580px"
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-line bg-white px-5 py-3.5 text-sm font-semibold text-ink">
                  {screen.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. A day in your restaurant on Hulm POS */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantDayInLife.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantDayInLife.heading}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantDayInLife.phases.map((item) => {
              const Icon = dayIcons[item.icon];
              return (
                <article
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {item.phase}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-paper text-ink">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-text">{item.title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 8. How to switch to Hulm from your current restaurant POS */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <SectionEyebrow>{restaurantSwitchGuide.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                {restaurantSwitchGuide.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted sm:text-base">
                {restaurantSwitchGuide.description}
              </p>
              <p className="mb-0 mt-6 rounded-xl border border-primary/20 bg-paper px-5 py-4 text-sm font-medium text-ink">
                <Link
                  href={restaurantSwitchGuide.ctaHref}
                  className="font-bold text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
                >
                  {restaurantSwitchGuide.ctaText}
                </Link>
                {restaurantSwitchGuide.ctaSuffix}
              </p>
            </div>
            <ol className="relative space-y-6 border-l-2 border-dashed border-primary/40 pl-7">
              {restaurantSwitchGuide.steps.map((step, idx) => (
                <li key={step.title} className="relative">
                  <span className="absolute -left-[45px] top-0 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-white ring-4 ring-white">
                    {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-text">{step.title}</h3>
                  <p className="mb-0 mt-1.5 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* 9. What you can run behind the till */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantBackOffice.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantBackOffice.heading}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantBackOffice.items.map((item) => {
              const Icon = backOfficeIcons[item.icon];
              return (
                <article
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-lime">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-text">{item.title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 10. Restaurant POS features, explained */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantFeatures.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantFeatures.heading}
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {restaurantFeatures.items.map((item) => {
              const Icon = featureIcons[item.icon];
              return (
                <article
                  key={item.title}
                  className="lift flex flex-col rounded-2xl border border-line bg-paper p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary ring-1 ring-line">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-text">{item.title}</h3>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                    {"description" in item ? (
                      item.description
                    ) : (
                      <>
                        {item.descriptionBefore}
                        <Link
                          href={item.link.href}
                          className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
                        >
                          {item.link.label}
                        </Link>
                        {item.descriptionAfter}
                      </>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 11. Tax on every restaurant receipt */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-line bg-white p-7 shadow-xs sm:p-10 lg:grid-cols-[auto_1fr_auto]">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-lime shadow-sm">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <SectionEyebrow>{restaurantTax.eyebrow}</SectionEyebrow>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text md:text-3xl">
                {restaurantTax.heading}
              </h2>
              <p className="mb-0 mt-3 max-w-3xl text-[15px] leading-relaxed text-text-muted">
                {restaurantTax.description}
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full border-line bg-paper px-6 text-sm font-semibold text-ink hover:border-primary hover:bg-white lg:self-center"
            >
              <Link href={restaurantTax.ctaHref}>
                {restaurantTax.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* 12. What restaurant POS software costs */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantPricing.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantPricing.heading}
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="restaurant-pricing-caption"
            className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption id="restaurant-pricing-caption" className="sr-only">
                {restaurantPricing.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {restaurantPricing.columns.map((col) => (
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
              <tbody className="divide-y divide-line">
                {restaurantPricing.rows.map((row) => (
                  <tr
                    key={row.plan}
                    className={`transition-colors hover:bg-paper ${
                      row.recommended ? "bg-primary/[0.04]" : "bg-white"
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-bold text-ink"
                    >
                      <span className="inline-flex items-center gap-2">
                        {row.plan}
                        {row.recommended ? (
                          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                            Order management
                          </span>
                        ) : null}
                      </span>
                    </th>
                    <td className="px-5 py-4 text-sm font-semibold text-primary">
                      {row.perMonth}
                    </td>
                    <td className="px-5 py-4 text-sm text-text-muted">
                      {row.capacity}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-ink">
                      {row.firstYear}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mb-0 mt-5 max-w-4xl text-sm leading-relaxed text-text-muted">
            {restaurantPricing.noteBefore}
            <Link
              href={restaurantPricing.noteLink.href}
              className="font-semibold text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
            >
              {restaurantPricing.noteLink.label}
            </Link>
            {restaurantPricing.noteAfter}
          </p>
        </Container>
      </Section>

      {/* 13. How to choose a POS system for your restaurant */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantComparison.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantComparison.heading}
            </h2>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="restaurant-comparison-caption"
            className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <table className="w-full min-w-[540px] border-collapse text-left">
              <caption id="restaurant-comparison-caption" className="sr-only">
                {restaurantComparison.caption}
              </caption>
              <thead>
                <tr className="bg-ink text-white">
                  {restaurantComparison.columns.map((col) => (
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
              <tbody className="divide-y divide-line">
                {restaurantComparison.rows.map((row) => (
                  <tr key={row.check} className="bg-white transition-colors hover:bg-paper">
                    <th
                      scope="row"
                      className="px-5 py-4 text-sm font-bold text-ink"
                    >
                      {row.check}
                    </th>
                    <td className="px-5 py-4 text-sm text-text-muted">{row.ask}</td>
                    <td className="px-5 py-4 text-sm font-semibold text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {row.hulm}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 14. Getting started with Hulm */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <SectionEyebrow>{restaurantOnboarding.eyebrow}</SectionEyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
              {restaurantOnboarding.heading}
            </h2>
          </div>
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {restaurantOnboarding.steps.map((step, idx) => (
              <li
                key={step.title}
                className="lift flex flex-col rounded-2xl border border-line bg-paper p-6"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-sm font-bold text-lime">
                  {idx + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-text">{step.title}</h3>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-text-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 15. Smash & Grill case study */}
      <Section data-reveal className="border-y border-line bg-paper py-14 md:py-20">
        <Container>
          <article className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-xs lg:grid-cols-[1.25fr_0.75fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <SectionEyebrow>{restaurantCaseStudy.eyebrow}</SectionEyebrow>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                {restaurantCaseStudy.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-text-muted sm:text-base">
                {restaurantCaseStudy.description}
              </p>
              <Link
                href={restaurantCaseStudy.ctaHref}
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
              >
                <span>{restaurantCaseStudy.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-col justify-center border-t border-line bg-ink p-7 text-white sm:p-10 lg:border-l lg:border-t-0">
              <div className="relative mb-5 h-36 w-full overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={restaurantCaseStudy.image}
                  alt={restaurantCaseStudy.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) calc(100vw - 64px), 380px"
                  className="object-cover"
                />
              </div>
              <p className="mb-0 text-4xl font-extrabold tracking-tight text-lime">
                {restaurantCaseStudy.metric}
              </p>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-white/85">
                {restaurantCaseStudy.metricLabel}
              </p>
              <p className="mb-0 mt-3 text-xs font-medium text-white/60">
                {restaurantCaseStudy.location}
              </p>
            </div>
          </article>
        </Container>
      </Section>

      {/* 16. Restaurant POS FAQs */}
      <Section data-reveal className="bg-white py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <SectionEyebrow>FAQs</SectionEyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text md:text-4xl">
                Restaurant POS FAQs
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-text-muted">
                Straight answers about pricing, offline billing, kitchen tickets,
                switching and multi-branch setup.
              </p>
            </div>
            <FaqDetails items={restaurantFaqItems} openFirst={false} />
          </div>
        </Container>
      </Section>

      {/* 17. Final Dark CTA */}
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
            {restaurantFinalCta.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {restaurantFinalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base">
            Also see{" "}
            <Link
              href={restaurantFinalCta.links[0].href}
              className="font-semibold text-lime underline underline-offset-4 transition-colors hover:text-white"
            >
              {restaurantFinalCta.links[0].label}
            </Link>
            ,{" "}
            <Link
              href={restaurantFinalCta.links[1].href}
              className="font-semibold text-lime underline underline-offset-4 transition-colors hover:text-white"
            >
              {restaurantFinalCta.links[1].label}
            </Link>{" "}
            and{" "}
            <Link
              href={restaurantFinalCta.links[2].href}
              className="font-semibold text-lime underline underline-offset-4 transition-colors hover:text-white"
            >
              {restaurantFinalCta.links[2].label}
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-lime px-8 text-sm font-bold text-ink shadow-sm hover:bg-white"
            >
              <Link
                href={restaurantFinalCta.primaryCta.href}
                target="_blank"
                rel="noreferrer"
              >
                {restaurantFinalCta.primaryCta.label}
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
                href={restaurantFinalCta.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="mr-2 h-4 w-4" />
                {restaurantFinalCta.secondaryCta.label}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
