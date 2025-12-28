import type { Metadata } from "next";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
}

export function generateSEO({
  title,
  description,
  keywords = [],
  image = "/robot_profile.png",
  url = "",
  type = "website",
  publishedTime,
  author = "Infant Raj S",
}: SEOProps): Metadata {
  return {
    title,
    description,
    keywords,

    openGraph: {
      title,
      description,
      url,
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    authors: [{ name: author }],

    robots: {
      index: true,
      follow: true,
    },
  };
}
