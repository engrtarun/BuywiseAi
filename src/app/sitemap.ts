import type { MetadataRoute } from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://buywiseai.pages.dev").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/login`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/signup`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/docs`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/docs/whatsnew`, changeFrequency: "weekly", priority: 0.8 },
  ];
}
