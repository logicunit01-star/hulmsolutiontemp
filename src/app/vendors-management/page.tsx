import type { Metadata } from "next";

import { VendorsManagementPageContent } from "@/components/apps/vendors-management-page";
import {
  VENDORS_ROUTE,
  vendorsMeta,
} from "@/lib/apps/vendors-management-data";
import { SITE_FEEDS } from "@/lib/seo/page-seo";

export const metadata: Metadata = {
  title: { absolute: vendorsMeta.title },
  description: vendorsMeta.description,
  alternates: { canonical: VENDORS_ROUTE, types: SITE_FEEDS },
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
    title: vendorsMeta.ogTitle,
    description: vendorsMeta.ogDescription,
    url: VENDORS_ROUTE,
    images: [
      {
        url: vendorsMeta.ogImage,
        width: 1293,
        height: 698,
        alt: vendorsMeta.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: vendorsMeta.ogTitle,
    description: vendorsMeta.ogDescription,
    images: [vendorsMeta.ogImage],
  },
};

export default function Page() {
  return <VendorsManagementPageContent />;
}
