import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const CANONICAL_URL = "https://vinayfolio.vercel.app";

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
  metadataBase: new URL(CANONICAL_URL),
  title: "Vinay Kumar Reddy | Early-Career Full-Stack Software Engineer",
  description:
    "Portfolio of Naidu Vinay Kumar Reddy — B.Tech IT student in India building full-stack web apps, Python automation, AI workflows, and real-world software.",
  keywords: [
    "Naidu Vinay Kumar Reddy",
    "Vinay Kumar Reddy",
    "Full-Stack Software Engineer",
    "Software Engineer India",
    "Next.js",
    "React",
    "Python",
    "AI",
    "Portfolio",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: "Vinay Kumar Reddy | Full-Stack Software Engineer",
    description:
      "B.Tech IT student and Thoughtworks apprentice building in Python, React, Next.js, AI, and automation.",
    url: CANONICAL_URL,
    siteName: "Vinay Kumar Reddy Portfolio",
    images: [
      {
        url: "https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true",
        width: 1200,
        height: 630,
        alt: "Vinay Kumar Reddy portrait",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VINAY. | Software Engineer",
    description:
      "Portfolio of Vinay Kumar Reddy, exploring AI, Python, full-stack web development, and automation.",
    images: [
      "https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true",
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Naidu Vinay Kumar Reddy",
  alternateName: "Vinay Kumar Reddy",
  url: CANONICAL_URL,
  email: "mailto:mr.vinay9490@gmail.com",
  jobTitle: "Early-Career Full-Stack Software Engineer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhimavaram",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Vishnu Institute of Technology, Bhimavaram",
  },
  sameAs: [
    "https://github.com/ViNaY-9490",
    "https://www.linkedin.com/in/n-vinay-kumar-reddy/",
  ],
};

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-primary selection:bg-accent/30 selection:text-white">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
