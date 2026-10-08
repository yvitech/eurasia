import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "Euro Asia Group",
  tagline: "Global Connections. Endless Possibilities.",
  description:
    "Euro Asia Group is a global enterprise connecting people, opportunities, and international experiences across Travel & Tourism, Education, and Healthcare.",
  url: "https://euroasiagroup.com", // Base URL for static canonical tags
  locale: "en_US",
};

interface MetadataProps {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description = SITE_CONFIG.description,
  path = "",
  noIndex = false,
}: MetadataProps = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`;

  const canonicalUrl = `${SITE_CONFIG.url}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/icon.png", type: "image/png" },
      ],
      apple: [{ url: "/apple-icon.png" }],
    },
  };
}
