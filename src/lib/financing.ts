import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aduverified.com";

/** Date primary sources on the financing pages were opened and checked. */
export const FINANCING_CHECKED = "2026-12-29";

export const FINANCING_NOTICE =
  "This is general education, not a loan offer, a quote, an approval, or financial, tax, or legal advice. ADUVerified does not make loans, take applications, or send you to a lender. Rules and program funding change. Confirm current requirements with the linked source and with professionals you choose.";

export type FinancingSource = {
  label: string;
  url: string;
  note: string;
};

export function financingMetadata({
  title,
  description,
  path,
  type = "article",
}: {
  title: string;
  description: string;
  path: string;
  type?: "article" | "website";
}): Metadata {
  const preview = process.env.VERCEL_ENV === "preview";
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: preview
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      title,
      description,
      url: `${SITE_URL}${path}`,
      ...(type === "article"
        ? { publishedTime: FINANCING_CHECKED, modifiedTime: FINANCING_CHECKED }
        : {}),
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function financingArticleJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    datePublished: FINANCING_CHECKED,
    dateModified: FINANCING_CHECKED,
    author: { "@type": "Organization", name: "ADUVerified", url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "ADUVerified",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
    description,
  };
}

export const FINANCING_GUIDE_SLUGS = [
  "adu-financing",
  "home-equity-loan-vs-heloc",
  "adu-after-completion-value",
  "adu-rental-income-qualifying",
  "adu-assistance-programs",
] as const;
