import "./usa-scope.css";
import { seoMetadata } from "@/lib/seo/page-seo";
import { UsaLandingPage } from "./usa-landing-page";

export const metadata = seoMetadata("/pos-software-usa/", {
  title: "Cloud Based POS System for Small Business in USA | HulmPOS",
  description:
    "Cloud based POS system in USA for retail stores, restaurants, bars and salons. Get best POS system for small business free trial now.",
  locale: "en_US",
  ogImage: "/images/home/hero-pos-terminal.webp",
  ogAlt: "Hulm POS cloud based POS system for US small businesses",
  languages: {
    "en-US": "/pos-software-usa/",
    "x-default": "/pos-software-usa/",
  },
});

export default function Page() {
  return <UsaLandingPage />;
}
