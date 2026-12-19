import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://vinayfolio.vercel.app/sitemap.xml",
    host: "https://vinayfolio.vercel.app",
  };
}
