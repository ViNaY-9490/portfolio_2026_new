import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";
import { portfolioData } from "@/data/portfolio";
import { SITE_META, SITE_URL } from "@/lib/siteConfig";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_META.defaultTitle,
    template: SITE_META.titleTemplate,
  },
  description: SITE_META.description,
  keywords: [
    "Naidu Vinay Kumar Reddy",
    "Vinay Kumar Reddy",
    "Vinay Reddy ViNaY-9490",
    "full stack developer portfolio India",
    "Next.js developer Bhimavaram",
    "SkillSync Smart India Hackathon",
    "Software Engineer India",
    "Thoughtworks Apprentice",
    "Vishnu Institute of Technology",
    "React",
    "TypeScript",
    "Python",
    "AI",
  ],
  authors: [{ name: SITE_META.fullName, url: SITE_URL }],
  creator: SITE_META.fullName,
  publisher: SITE_META.fullName,
  applicationName: "Vinay Kumar Reddy Portfolio",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: SITE_META.defaultTitle,
    description: SITE_META.description,
    siteName: "Vinay Kumar Reddy Portfolio",
    locale: SITE_META.locale,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Naidu Vinay Kumar Reddy — Full-Stack Software Engineer in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.defaultTitle,
    description: SITE_META.description,
    images: ["/twitter-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

function buildJsonLd() {
  const personId = `${SITE_URL}#person`;
  const websiteId = `${SITE_URL}#website`;

  const graph = [
    {
      "@type": "Person",
      "@id": personId,
      name: SITE_META.name,
      alternateName: [SITE_META.fullName, SITE_META.handle],
      jobTitle: "Full-Stack Software Engineer",
      url: SITE_URL,
      image: SITE_META.portraitUrl,
      email: `mailto:${SITE_META.email}`,
      sameAs: [SITE_META.github, SITE_META.linkedin],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhimavaram",
        addressRegion: "Andhra Pradesh",
        addressCountry: "IN",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Vishnu Institute of Technology, Bhimavaram",
        },
        {
          "@type": "EducationalOrganization",
          name: "SV Polytechnic, Tirupati",
        },
      ],
      affiliation: {
        "@type": "Organization",
        name: "Thoughtworks",
      },
      knowsAbout: [
        "Python",
        "JavaScript",
        "TypeScript",
        "Java",
        "C",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "Django",
        "SQL",
        "MongoDB",
        "Vector DB",
        "OpenAI API",
        "LangChain",
        "OpenCV",
        "MediaPipe",
        "n8n",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Vinay Kumar Reddy Portfolio",
      url: SITE_URL,
      publisher: { "@id": personId },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profilepage`,
      url: SITE_URL,
      name: SITE_META.defaultTitle,
      dateModified: SITE_META.lastUpdated,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    // Verified public repositories only — programmingLanguage strictly contains languages; tools go in keywords
    ...portfolioData.featuredRepos.map((repo) => {
      const REAL_LANGUAGES = new Set([
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Python",
        "Java",
        "C",
      ]);
      const languages = repo.stack.filter((item) => REAL_LANGUAGES.has(item));
      const tools = repo.stack.filter((item) => !REAL_LANGUAGES.has(item));
      return {
        "@type": "SoftwareSourceCode",
        name: repo.title,
        description: repo.tagline,
        codeRepository: repo.repoUrl,
        url: repo.liveUrl || repo.repoUrl,
        ...(languages.length > 0 ? { programmingLanguage: languages } : {}),
        ...(tools.length > 0 ? { keywords: tools.join(", ") } : {}),
        author: { "@id": personId },
      };
    }),
  ];

  // Escape `<` to prevent script-tag breakout
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://avatars.githubusercontent.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: buildJsonLd() }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-primary selection:bg-accent/30 selection:text-white">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
