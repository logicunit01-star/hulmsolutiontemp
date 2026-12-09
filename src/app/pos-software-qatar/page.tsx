import {
  QATAR_META_DESCRIPTION,
  QATAR_META_TITLE,
  QatarLandingPage,
} from "@/components/country/qatar-landing-page";
import { seoMetadata } from "@/lib/seo/page-seo";

export const metadata = seoMetadata("/pos-software-qatar/", {
  title: QATAR_META_TITLE,
  description: QATAR_META_DESCRIPTION,
  locale: "en_QA",
  ogImage: "/images/home/hero-pos-terminal.webp",
  ogAlt: "Hulm POS cloud point of sale software for businesses in Doha and Qatar",
});

export default function Page() {
  return <QatarLandingPage />;
}
