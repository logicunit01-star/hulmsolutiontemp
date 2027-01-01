import { SITE_FEEDS } from "@/lib/seo/page-seo";
import { Metadata } from "next";
import SingleInsightPage, { generateMetadata as insightMetadata, generateStaticParams as insightStaticParams } from "@/app/insights/[slug]/page";
import { getProductionParityPage, productionMetadata } from "@/lib/production-parity";
import { blogDates } from "@/lib/blog-seo";
import { BLOG_BYLINE, bylineEntity } from "@/lib/authors";
import { allBlogsData } from "@/content/pages/allBlogsData";
import { BEST_POS_RETAIL_META } from "@/components/blog/best-pos-retail-2027";
import {
  POS_EXPERIENCE_META,
  POS_EXPERIENCE_SLUG,
} from "@/content/pages/blogs/what-is-pos-experience-12-tips-to-satisfy-your-customers";
import {
  POS_TRANSACTION_META,
  POS_TRANSACTION_SLUG,
} from "@/content/pages/blogs/what-is-point-of-sale-transaction";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return insightStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const route = `/blog/${slug}/`;

  if (slug === "best-pos-system-for-retail") {
    const existingOgImage =
      getProductionParityPage(route)?.openGraphImage || BEST_POS_RETAIL_META.ogImage;
    return {
      title: { absolute: BEST_POS_RETAIL_META.title },
      description: BEST_POS_RETAIL_META.description,
      alternates: { canonical: BEST_POS_RETAIL_META.canonicalPath, types: SITE_FEEDS },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      authors: [{ name: bylineEntity(BLOG_BYLINE.author).name, url: bylineEntity(BLOG_BYLINE.author).url }],
      openGraph: {
        type: "article",
        title: BEST_POS_RETAIL_META.title,
        description: BEST_POS_RETAIL_META.description,
        url: BEST_POS_RETAIL_META.canonicalPath,
        images: [{ url: existingOgImage }],
        publishedTime: BEST_POS_RETAIL_META.datePublishedIso,
        modifiedTime: BEST_POS_RETAIL_META.dateModifiedIso,
      },
      twitter: {
        card: "summary_large_image",
        title: BEST_POS_RETAIL_META.title,
        description: BEST_POS_RETAIL_META.description,
        images: [existingOgImage],
      },
    };
  }

  if (slug === POS_TRANSACTION_SLUG) {
    return {
      title: { absolute: POS_TRANSACTION_META.title },
      description: POS_TRANSACTION_META.description,
      alternates: { canonical: POS_TRANSACTION_META.canonicalPath, types: SITE_FEEDS },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      authors: [{ name: bylineEntity(BLOG_BYLINE.author).name, url: bylineEntity(BLOG_BYLINE.author).url }],
      openGraph: {
        type: "article",
        title: POS_TRANSACTION_META.title,
        description: POS_TRANSACTION_META.description,
        url: POS_TRANSACTION_META.canonicalPath,
        images: [{ url: POS_TRANSACTION_META.ogImage }],
        publishedTime: POS_TRANSACTION_META.datePublishedIso,
        modifiedTime: POS_TRANSACTION_META.dateModifiedIso,
      },
      twitter: {
        card: "summary_large_image",
        title: POS_TRANSACTION_META.title,
        description: POS_TRANSACTION_META.description,
        images: [POS_TRANSACTION_META.ogImage],
      },
    };
  }

  if (slug === POS_EXPERIENCE_SLUG) {
    return {
      title: { absolute: POS_EXPERIENCE_META.title },
      description: POS_EXPERIENCE_META.description,
      alternates: { canonical: POS_EXPERIENCE_META.canonicalPath, types: SITE_FEEDS },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      authors: [{ name: bylineEntity(BLOG_BYLINE.author).name, url: bylineEntity(BLOG_BYLINE.author).url }],
      openGraph: {
        type: "article",
        title: POS_EXPERIENCE_META.title,
        description: POS_EXPERIENCE_META.description,
        url: POS_EXPERIENCE_META.canonicalPath,
        images: [{ url: POS_EXPERIENCE_META.ogImage }],
        publishedTime: POS_EXPERIENCE_META.datePublishedIso,
        modifiedTime: POS_EXPERIENCE_META.dateModifiedIso,
      },
      twitter: {
        card: "summary_large_image",
        title: POS_EXPERIENCE_META.title,
        description: POS_EXPERIENCE_META.description,
        images: [POS_EXPERIENCE_META.ogImage],
      },
    };
  }

  if (getProductionParityPage(route)) {
    // Live title/description (rankings) + crawler dates from src/content/content-dates.ts.
    const base = productionMetadata(route);
    const { published, modified } = blogDates(slug, allBlogsData[slug]);
    return {
      ...base,
      authors: [{ name: bylineEntity(BLOG_BYLINE.author).name, url: bylineEntity(BLOG_BYLINE.author).url }],
      openGraph: { ...base.openGraph, type: "article", publishedTime: published, modifiedTime: modified },
    };
  }

  const metadata = await insightMetadata({ params: Promise.resolve({ slug }) });
  return {
    ...metadata,
    alternates: { canonical: `/blog/${slug}/`, types: SITE_FEEDS },
  };
}

export default async function BlogSlugPage({ params }: Props) {
  return SingleInsightPage({ params });
}
