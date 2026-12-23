import type { Metadata } from "next";

import { ReportingPageContent } from "@/components/apps/reporting-page";
import { REPORTING_ROUTE, reportingMeta } from "@/lib/apps/reporting-data";
import { SITE_FEEDS } from "@/lib/seo/page-seo";

export const metadata: Metadata = {
  title: { absolute: reportingMeta.title },
  description: reportingMeta.description,
  alternates: { canonical: REPORTING_ROUTE, types: SITE_FEEDS },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Hulm Solutions",
    locale: "en_PK",
    title: reportingMeta.ogTitle,
    description: reportingMeta.ogDescription,
    url: REPORTING_ROUTE,
    images: [
      {
        url: reportingMeta.ogImage,
        width: 1203,
        height: 687,
        alt: reportingMeta.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: reportingMeta.ogTitle,
    description: reportingMeta.ogDescription,
    images: [reportingMeta.ogImage],
  },
};

export default function Page() {
  return <ReportingPageContent />;
}
