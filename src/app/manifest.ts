import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinay Kumar Reddy — Portfolio",
    short_name: "VINAY.",
    description:
      "Early-career Full-Stack Software Engineer building in Python, React, Next.js, AI, and automation.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
