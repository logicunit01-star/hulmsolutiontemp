import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Sparkles } from "lucide-react";

import { FinalCta } from "@/components/home/final-cta";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { IntegrationCatalog } from "@/components/pages/integration/integration-catalog";
import {
  CATALOG_SECTION,
  EXPLORE_LINKS,
  INTEGRATION_FAQ_ITEMS,
  INTEGRATION_FAQ_SECTION,
  INTEGRATION_HERO,
  SETUP_SECTION,
  WHATSAPP_CALLOUT,
} from "@/components/pages/integration/integration-data";
import { IntegrationHubDiagram } from "@/components/pages/integration/integration-hub-diagram";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { FaqDetails } from "@/components/seo/faq-details";
import { JsonLd } from "@/components/seo/json-ld";
import { LinkChips } from "@/components/seo/link-chips";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/contact-info";
import { preloadHeroPattern } from "@/lib/hero-pattern";
import { pageJsonLd, seoMetadata, softwareNode } from "@/lib/seo/page-seo";

// Live WordPress title + meta description (they carry the current rankings).
export const metadata = seoMetadata("/integration/");

const schema = pageJsonLd({
  route: "/integration/",
  crumbs: [{ name: "Integrations", path: "/integration/" }],
  node: {
    ...softwareNode(
      "Hulm POS",
      "Hulm POS integrations for tax invoicing, online stores, accounting, CRM, inventory and custom APIs."
    ),
    featureList: [
      "Tax and e-invoicing (FBR, ZATCA, GTA)",
      "Online stores (Shopify, WooCommerce, Hulm Store)",
      "Accounting and ERP exports",
      "CRM, loyalty and inventory",
      "Custom API integrations",
    ],
  },
  faq: INTEGRATION_FAQ_ITEMS,
});

export default function IntegrationPage() {
  preloadHeroPattern();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-white">
      <JsonLd data={schema} />
      <Breadcrumbs
        items={[{ name: "Integrations" }]}
        className="border-b border-line bg-white"
      />

      {/* Hero + Interactive Hub Diagram */}
      <Section className="relative overflow-hidden border-b border-border bg-white pt-14 pb-16 sm:pt-20 md:pb-24">
        <div
          aria-hidden="true"
          className="bg-grid-fade pointer-events-none absolute inset-0"
        />
        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left Column: Narrative & CTAs */}
            <div className="flex flex-col items-start">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background-muted px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                <Sparkles
                  className="h-3.5 w-3.5 text-secondary"
                  aria-hidden="true"
                />
                <span>{INTEGRATION_HERO.badge}</span>
              </div>

              <h1 className="text-display mb-5 text-balance text-text">
                {INTEGRATION_HERO.headlineStart}{" "}
                <span className="mark-lime">
                  {INTEGRATION_HERO.headlineHighlight}
                </span>
              </h1>

              <p className="mb-8 text-lg leading-relaxed text-text-muted">
                {INTEGRATION_HERO.description}
              </p>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-primary text-white hover:bg-primary-hover sm:w-auto"
                >
                  <Link href={INTEGRATION_HERO.primaryCta.href}>
                    <span>{INTEGRATION_HERO.primaryCta.label}</span>
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full border-border bg-white text-text sm:w-auto"
                >
                  <Link
                    href={INTEGRATION_HERO.secondaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{INTEGRATION_HERO.secondaryCta.label}</span>
                    <ExternalLink
                      className="ml-2 h-4 w-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Column: Hub Diagram */}
            <IntegrationHubDiagram />
          </div>
        </Container>
      </Section>

      {/* Filterable Integration Catalog */}
      <Section
        id="integration-catalog"
        muted
        data-reveal
        className="border-b border-line"
      >
        <Container>
          <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {CATALOG_SECTION.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold text-text md:text-4xl">
              {CATALOG_SECTION.heading}
            </h2>
            <p className="text-base leading-relaxed text-text-muted">
              {CATALOG_SECTION.description}
            </p>
          </div>

          <IntegrationCatalog />
        </Container>
      </Section>

      {/* Setup Steps */}
      <Section data-reveal className="border-b border-line bg-white">
        <Container>
          <div className="mx-auto mb-12 max-w-3xl space-y-3 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {SETUP_SECTION.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold text-text md:text-4xl">
              {SETUP_SECTION.heading}
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SETUP_SECTION.steps.map((step, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");
              return (
                <li
                  key={step}
                  className="lift flex flex-col justify-between rounded-2xl border border-line bg-background-muted p-6"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-mono text-sm font-bold text-lime">
                        {stepNumber}
                      </span>
                      <CheckCircle2
                        className="h-5 w-5 text-primary/60"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mb-0 text-base font-semibold leading-snug text-text">
                      {step}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      {/* FAQs + WhatsApp Callout + Related Chips */}
      <Section
        data-reveal
        muted
        className="border-b border-line py-16 md:py-24"
      >
        <Container className="max-w-3xl">
          <div className="mb-10 space-y-3 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              {INTEGRATION_FAQ_SECTION.eyebrow}
            </span>
            <h2 className="text-3xl font-semibold text-text md:text-4xl">
              {INTEGRATION_FAQ_SECTION.heading}
            </h2>
          </div>

          <FaqDetails items={INTEGRATION_FAQ_ITEMS} />

          {/* WhatsApp Conversion Card */}
          <div className="mt-12 rounded-3xl border border-primary/30 bg-ink p-8 text-center text-white shadow-elevation-2 sm:p-10">
            <h2 className="mt-0 mb-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {WHATSAPP_CALLOUT.heading}
            </h2>
            <p className="mx-auto mb-6 max-w-md text-base text-white/85">
              {WHATSAPP_CALLOUT.description}
            </p>
            <Link
              href={whatsappUrl(WHATSAPP_CALLOUT.whatsappPrompt)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-lime px-7 py-3.5 text-sm font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:bg-lime/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>{WHATSAPP_CALLOUT.ctaLabel}</span>
            </Link>
          </div>

          <LinkChips
            heading="Explore Hulm POS apps"
            items={EXPLORE_LINKS}
            centered
            className="mt-12"
          />
        </Container>
      </Section>

      <GoogleReviewsSection />
      <FinalCta />
    </div>
  );
}
