import type { Metadata } from "next";

import { InventoryManagementPageContent } from "@/components/apps/inventory-management-page";
import {
  INVENTORY_MANAGEMENT_ROUTE,
  inventoryMeta,
} from "@/lib/apps/inventory-management-data";
import { SITE_FEEDS } from "@/lib/seo/page-seo";

export const metadata: Metadata = {
  title: { absolute: inventoryMeta.title },
  description: inventoryMeta.description,
  alternates: { canonical: INVENTORY_MANAGEMENT_ROUTE, types: SITE_FEEDS },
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
    title: inventoryMeta.ogTitle,
    description: inventoryMeta.ogDescription,
    url: INVENTORY_MANAGEMENT_ROUTE,
    images: [
      {
        url: inventoryMeta.ogImage,
        width: 1201,
        height: 688,
        alt: inventoryMeta.ogAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: inventoryMeta.ogTitle,
    description: inventoryMeta.ogDescription,
    images: [inventoryMeta.ogImage],
  },
};

export default function Page() {
  return <InventoryManagementPageContent />;
}
