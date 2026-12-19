/**
 * Single canonical production URL resolver.
 * Never defaults to localhost; override via NEXT_PUBLIC_SITE_URL in AWS Amplify/env.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL =
  rawUrl && rawUrl.startsWith("http")
    ? rawUrl.replace(/\/+$/, "")
    : "https://portfolio-2026-new.amplify.app";

export const SITE_META = {
  name: "Vinay Kumar Reddy",
  fullName: "Naidu Vinay Kumar Reddy",
  handle: "ViNaY-9490",
  defaultTitle: "Vinay | Full-Stack Software Engineer",
  titleTemplate: "%s | Vinay",
  /** 152 characters — value proposition + CTA */
  description:
    "Naidu Vinay Kumar Reddy — Full-Stack Software Engineer in India building Next.js, Python & AI apps. 6th Rank SIH 2026. View projects & download resume.",
  locale: "en_IN",
  location: "Bhimavaram, Andhra Pradesh, India",
  lastUpdated: "2026-12-19T21:50:00+05:30",
  email: "mr.vinay9490@gmail.com",
  github: "https://github.com/ViNaY-9490",
  linkedin: "https://www.linkedin.com/in/n-vinay-kumar-reddy/",
  portraitUrl:
    "https://raw.githubusercontent.com/ViNaY-9490/Dom_Assignments/master/vinay.jpeg",
} as const;
