import {
  UAE_META_DESCRIPTION,
  UAE_META_TITLE,
  UaeLandingPage,
} from "@/components/country/uae-landing-page";
import { seoMetadata } from "@/lib/seo/page-seo";

export const metadata = seoMetadata("/pos-software-uae/", {
  title: UAE_META_TITLE,
  description: UAE_META_DESCRIPTION,
  locale: "en_AE",
  ogImage: "/images/home/hero-pos-terminal.webp",
  ogAlt: "Hulm POS cloud point of sale software for businesses in Dubai and the UAE",
});

export default function Page() {
  return <UaeLandingPage />;
}
