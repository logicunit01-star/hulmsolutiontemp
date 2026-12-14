import { KsaLandingPage } from "@/components/country/ksa-landing-page";
import { seoMetadata } from "@/lib/seo/page-seo";

// Section 3: Meta tags & URL signals for KSA
export const metadata = seoMetadata("/pos-software-ksa/", {
  title: "POS Software in Saudi Arabia | ZATCA-Ready Cloud POS | Hulm",
  description:
    "Cloud POS system for Saudi businesses: fast SAR billing, ZATCA Phase 2 e-invoicing support, live inventory and multi-branch control. Start a 1-month free trial.",
  locale: "en_SA",
  languages: {
    "en-SA": "/pos-software-ksa/",
    "ar-SA": "/ar/pos-software-ksa/",
    "x-default": "/pos-software-ksa/",
  },
});

export default function Page() {
  return <KsaLandingPage />;
}
