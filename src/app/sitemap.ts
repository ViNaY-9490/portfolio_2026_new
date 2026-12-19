import type { MetadataRoute } from "next";
import { SITE_META, SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(SITE_META.lastUpdated),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
