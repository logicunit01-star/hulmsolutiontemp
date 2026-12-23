import type { Metadata } from "next";

import { PurchaseOrdersPageContent } from "@/components/apps/purchase-orders-page";
import {
  PURCHASE_ORDERS_ROUTE,
  purchaseOrdersMeta,
} from "@/lib/apps/purchase-orders-data";
import { SITE_FEEDS } from "@/lib/seo/page-seo";

export const metadata: Metadata = {
  title: { absolute: purchaseOrdersMeta.title },
  description: purchaseOrdersMeta.description,
  alternates: { canonical: PURCHASE_ORDERS_ROUTE, types: SITE_FEEDS },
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
    title: purchaseOrdersMeta.ogTitle,
    description: purchaseOrdersMeta.ogDescription,
    url: PURCHASE_ORDERS_ROUTE,
    images: [
      {
        url: purchaseOrdersMeta.ogImage,
        width: 1201,
        height: 688,
        alt: purchaseOrdersMeta.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: purchaseOrdersMeta.ogTitle,
    description: purchaseOrdersMeta.ogDescription,
    images: [purchaseOrdersMeta.ogImage],
  },
};

export default function Page() {
  return <PurchaseOrdersPageContent />;
}
