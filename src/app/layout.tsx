import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VINAY. | Naidu Vinay Kumar Reddy",
  description: "Portfolio of Vinay Kumar Reddy, an Information Technology engineering student building software across Python, AI, and modern web development.",
  keywords: ["Vinay Kumar Reddy", "Software Engineer", "Web Developer", "Python", "AI", "Portfolio", "Vishnu Institute of Technology", "Bhimavaram"],
  openGraph: {
    title: "VINAY. | Builder & Engineer",
    description: "Portfolio of Vinay Kumar Reddy, building software across Python, AI, and modern web development.",
    url: "https://vinay-portfolio.com",
    siteName: "VINAY. Portfolio",
    images: [
      {
        url: "https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VINAY. | Software Engineer",
    description: "Portfolio of Vinay Kumar Reddy, exploring AI, Python, web development, and automation.",
    images: ["https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true"],
  },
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
      <body className="min-h-full flex flex-col bg-background text-primary selection:bg-accent/30 selection:text-white">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
