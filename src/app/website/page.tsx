import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
} from "lucide-react";

import { WebsiteStoreDemo } from "@/components/apps/website-store-demo";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { LinkChips } from "@/components/seo/link-chips";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { preloadHeroPattern } from "@/lib/hero-pattern";
import { pageJsonLd, seoMetadata, SITE_URL } from "@/lib/seo/page-seo";
import { linksExcept, productLinks } from "@/lib/seo/site-links";
import { WEBSITE_PAGE_META, websiteContent as c } from "@/content/pages/website";

export const metadata = seoMetadata(WEBSITE_PAGE_META.route, {
  title: WEBSITE_PAGE_META.title,
  description: WEBSITE_PAGE_META.description,
});

const schema = pageJsonLd({
  route: WEBSITE_PAGE_META.route,
  name: WEBSITE_PAGE_META.title,
  description: WEBSITE_PAGE_META.description,
  crumbs: [
    { name: "Product", path: "/apps/" },
    { name: "Website and ecommerce store", path: WEBSITE_PAGE_META.route },
  ],
  node: {
    "@type": "Service",
    name: "Hulm POS Website and Ecommerce Store",
    serviceType: "POS with online store",
    url: `${SITE_URL}${WEBSITE_PAGE_META.route}`,
    areaServed: "PK",
    provider: { "@id": `${SITE_URL}/#organization` },
  },
  faq: c.faq.items,
});

const problemIcons = [Code2, PackageCheck, ShieldCheck, ClipboardList];

export default function WebsitePage() {
  preloadHeroPattern();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-white">
      <JsonLd data={schema} />

      <Breadcrumbs
        items={[
          { name: "Product", path: "/apps/" },
          { name: "Website and ecommerce store" },
        ]}
        className="border-b border-line bg-white"
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border bg-white pt-14 pb-16 sm:pt-20 md:pb-24">
        <div
          aria-hidden="true"
          className="bg-grid-fade pointer-events-none absolute inset-0"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            {/* Left Column: Narrative & CTAs */}
            <div className="flex flex-col items-start">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background-muted px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
                <span>{c.hero.badge}</span>
              </div>

              <h1 className="text-display mb-5 text-balance text-text">
                {c.hero.headlineStart}{" "}
                <span className="mark-lime">{c.hero.headlineHighlight}</span>
              </h1>

              <p className="mb-4 text-lg font-medium leading-relaxed text-text sm:text-xl">
                {c.hero.lead}
              </p>

              <p className="mb-8 text-base sm:text-lg leading-relaxed text-text-muted">
                {c.hero.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary-hover w-full sm:w-auto"
                >
                  <Link
                    href={c.hero.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{c.hero.primaryCta.label}</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white border-border text-text w-full sm:w-auto"
                >
                  <a href={c.hero.secondaryCta.href}>{c.hero.secondaryCta.label}</a>
                </Button>
              </div>
            </div>

            {/* Right Column: Visual Storefront Summary Card */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/15 via-lime/15 to-transparent blur-2xl"
              />
              <div className="relative rounded-2xl border border-line bg-background-muted p-6 sm:p-8 shadow-elevation-2">
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-line pb-5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-lime shadow-elevation-1">
                      <Store className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="mb-0 truncate text-base font-bold text-text">
                        {c.hero.previewCard.domain}
                      </p>
                      <p className="mb-0 text-xs font-medium text-text-muted">
                        {c.hero.previewCard.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary/25 bg-white px-3 py-1 text-xs font-semibold text-primary">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    Online
                  </span>
                </div>

                <dl className="space-y-3">
                  {c.hero.previewCard.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white px-4 py-3 text-sm"
                    >
                      <dt className="font-medium text-text-muted">{item.label}</dt>
                      <dd className="font-bold text-text text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. INTERACTIVE ONE-TAP DEMO & QUICK ANSWER */}
      <Section
        id="demo"
        muted
        data-reveal
        className="border-b border-line scroll-mt-20"
      >
        <Container className="max-w-5xl">
          <div className="mb-10 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>{c.demo.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-text">
              {c.demo.heading}
            </h2>
          </div>

          <WebsiteStoreDemo />

          <div className="mt-8 rounded-2xl border border-line border-l-4 border-l-primary bg-white p-6 shadow-elevation-1">
            <p className="mb-0 text-base leading-relaxed text-text">
              <strong className="font-bold text-text">
                {c.demo.quickAnswerLabel}
              </strong>{" "}
              <span className="text-text-muted">{c.demo.quickAnswer}</span>
            </p>
          </div>
        </Container>
      </Section>

      {/* 3. HOW DO YOU CREATE A WEBSITE FROM YOUR POS? */}
      <Section data-reveal className="bg-white border-b border-line">
        <Container>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>{c.steps.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-text">
              {c.steps.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {c.steps.items.map((item) => (
              <article
                key={item.step}
                className="lift flex flex-col rounded-2xl border border-line bg-background-muted p-6 shadow-xs"
              >
                <span className="mb-5 inline-grid h-10 w-10 place-items-center rounded-full bg-lime text-sm font-bold text-ink">
                  {item.step}
                </span>
                <h3 className="mb-2 text-lg font-bold text-text">
                  {item.title}
                </h3>
                <p className="mb-0 text-sm leading-relaxed text-text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. WHAT PROBLEMS DOES IT SOLVE FOR YOUR SHOP? */}
      <Section muted data-reveal className="border-b border-line">
        <Container>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>{c.problems.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-text">
              {c.problems.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {c.problems.items.map((item, idx) => {
              const Icon = problemIcons[idx] || Layers;
              return (
                <article
                  key={item.id}
                  className="lift rounded-2xl border border-line bg-white p-7 shadow-xs"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-background-muted border border-line text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-text">
                    {item.title}
                  </h3>
                  <p className="mb-0 text-[15px] leading-relaxed text-text-muted">
                    {"description" in item ? (
                      item.description
                    ) : (
                      <>
                        {item.linkPrefix}
                        <Link
                          href={item.linkHref}
                          className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                        >
                          {item.linkLabel}
                        </Link>
                        {item.linkSuffix}
                      </>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. WHAT DOES THE ECOMMERCE STORE INCLUDE? + GOOGLE SEO */}
      <Section data-reveal className="bg-white border-b border-line">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Inclusions */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <span>{c.includes.eyebrow}</span>
              </div>
              <h2 className="mb-6 text-3xl md:text-4xl font-semibold text-text">
                {c.includes.heading}
              </h2>

              <ul className="space-y-3.5">
                {c.includes.items.map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-3 rounded-xl border border-line bg-background-muted px-4 py-3.5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="text-[15px] leading-relaxed text-text">
                      {item.text}
                    </span>
                  </li>
                ))}

                <li className="flex items-start gap-3 rounded-xl border border-line bg-background-muted px-4 py-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-relaxed text-text">
                    {c.includes.combinedItem.prefix}
                    <Link
                      href={c.includes.combinedItem.firstLink.href}
                      className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                    >
                      {c.includes.combinedItem.firstLink.label}
                    </Link>
                    {c.includes.combinedItem.middle}
                    <Link
                      href={c.includes.combinedItem.secondLink.href}
                      className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                    >
                      {c.includes.combinedItem.secondLink.label}
                    </Link>
                  </span>
                </li>
              </ul>
            </div>

            {/* Google Search Visibility Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-background-muted p-7 sm:p-8 shadow-xs">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-white text-primary shadow-xs">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                  <span>{c.seo.eyebrow}</span>
                </div>
                <h2 className="mb-4 text-2xl font-bold text-text">
                  {c.seo.heading}
                </h2>
                <p className="mb-0 text-[15px] leading-relaxed text-text-muted">
                  {c.seo.prefix}
                  <a
                    href={c.seo.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    <span>{c.seo.linkLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {c.seo.suffix}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 6. COMPARISON TABLE */}
      <Section muted data-reveal className="border-b border-line">
        <Container className="max-w-5xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>{c.comparison.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-text">
              {c.comparison.heading}
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-elevation-1">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <caption className="sr-only">
                Comparison between Hulm website module and a separately built website
              </caption>
              <thead>
                <tr className="border-b border-line bg-background-muted">
                  <th className="px-6 py-4 text-sm font-bold text-text">
                    {c.comparison.columns[0]}
                  </th>
                  <th className="bg-primary/10 px-6 py-4 text-sm font-bold text-primary">
                    {c.comparison.columns[1]}
                  </th>
                  <th className="px-6 py-4 text-sm font-bold text-text">
                    {c.comparison.columns[2]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {c.comparison.rows.map((row) => (
                  <tr
                    key={row.question}
                    className="border-b border-line/70 last:border-0"
                  >
                    <th
                      scope="row"
                      className="px-6 py-4 text-sm font-semibold text-text"
                    >
                      {row.question}
                    </th>
                    <td className="bg-primary/[0.04] px-6 py-4 text-sm font-medium text-text">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{row.hulm}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-text-muted">
                      {row.separate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* 7. WHICH SHOPS IS IT FOR? & WHAT DOES IT COST? */}
      <Section data-reveal className="bg-white border-b border-line">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Which shops is it for? */}
            <article className="rounded-2xl border border-line bg-background-muted p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <span>{c.shops.eyebrow}</span>
                </div>
                <h2 className="mb-4 text-2xl sm:text-3xl font-semibold text-text">
                  {c.shops.heading}
                </h2>
                <p className="mb-6 text-[15px] leading-relaxed text-text-muted">
                  <Link
                    href={c.shops.industries[0].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.industries[0].label}
                  </Link>
                  ,{" "}
                  <Link
                    href={c.shops.industries[1].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.industries[1].label}
                  </Link>
                  ,{" "}
                  <Link
                    href={c.shops.industries[2].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.industries[2].label}
                  </Link>{" "}
                  and{" "}
                  <Link
                    href={c.shops.industries[3].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.industries[3].label}
                  </Link>
                  . New to POS? Read{" "}
                  <Link
                    href={c.shops.guides[0].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.guides[0].label}
                  </Link>{" "}
                  or our{" "}
                  <Link
                    href={c.shops.guides[1].href}
                    className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:text-primary-hover"
                  >
                    {c.shops.guides[1].label}
                  </Link>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                {c.shops.industries.map((ind) => (
                  <Link
                    key={ind.href}
                    href={ind.href}
                    className="inline-flex items-center rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold text-text capitalize transition-colors hover:border-primary hover:text-primary"
                  >
                    {ind.label}
                  </Link>
                ))}
              </div>
            </article>

            {/* What does it cost? */}
            <article className="rounded-2xl border border-line bg-background-muted p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  <span>{c.pricing.eyebrow}</span>
                </div>
                <h2 className="mb-4 text-2xl sm:text-3xl font-semibold text-text">
                  {c.pricing.heading}
                </h2>
                <p className="mb-6 text-[15px] leading-relaxed text-text-muted">
                  {c.pricing.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-4 border-t border-line">
                <Button
                  asChild
                  className="bg-primary text-white hover:bg-primary-hover"
                >
                  <Link href={c.pricing.pricingLink.href}>
                    <span>{c.pricing.pricingLink.label}</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="bg-white border-border text-text"
                >
                  <a
                    href={c.pricing.whatsappLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-primary" />
                    <span className="capitalize">
                      {c.pricing.whatsappLink.label}
                    </span>
                  </a>
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <Section muted data-reveal className="border-b border-line">
        <Container className="max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <span>{c.faq.eyebrow}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-text">
              {c.faq.heading}
            </h2>
          </div>

          <FaqDetails items={c.faq.items} />
        </Container>
      </Section>

      {/* 9. FINAL CTA BANNER & RELATED MODULES */}
      <Section data-reveal className="bg-white">
        <Container>
          <div className="relative overflow-hidden rounded-2xl bg-ink px-7 py-12 text-center text-white sm:px-12 sm:py-16 shadow-elevation-2">
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
                {c.finalCta.heading}
              </h2>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="bg-lime text-ink hover:bg-white font-bold w-full sm:w-auto"
                >
                  <Link
                    href={c.finalCta.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{c.finalCta.primaryCta.label}</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/35 bg-transparent text-white hover:bg-white/10 hover:text-white w-full sm:w-auto"
                >
                  <Link href={c.finalCta.secondaryCta.href}>
                    {c.finalCta.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-line">
            <h3 className="text-center text-xl font-bold text-text">
              More apps in the same Hulm POS login
            </h3>
            <LinkChips
              items={linksExcept(productLinks, WEBSITE_PAGE_META.route)}
              centered
              className="mt-6"
            />
          </div>
        </Container>
      </Section>

      <GoogleReviewsSection focus="website" />
    </div>
  );
}
