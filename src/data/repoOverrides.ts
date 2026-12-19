export interface RepoOverride {
  description: string;
  homepage?: string;
  featured?: boolean;
  /** Pin order (lower comes first) */
  order?: number;
}

/**
 * Real one-line descriptions written strictly from inspecting each repository's
 * README, package.json, and file tree on github.com/ViNaY-9490.
 * Items marked `// TODO: confirm` should be refined by Vinay if desired.
 */
export const REPO_OVERRIDES: Record<string, RepoOverride> = {
  SKILL_SYNC: {
    description:
      "AI-powered academia-industry skill intelligence monorepo built for Internal SIH 2026 (6th Rank).",
    featured: true,
    order: 1,
  },
  Build_Club: {
    description:
      "Full-stack Next.js + Supabase web platform for Build Club VIT with GSAP, Lenis, Three.js, and Zod.",
    featured: true,
    order: 2,
  },
  Lixorv: {
    // TODO: confirm exact product description for Lixorv (repo currently contains index.html only)
    description: "Lightweight standalone single-file HTML web build.",
    featured: true,
    order: 3,
  },
  LivePulse: {
    description:
      "React live-streaming web application built during the Thoughtworks program.",
    homepage: "https://the-live-pulse.vercel.app",
    featured: true,
    order: 4,
  },
  Portfolio: {
    description:
      "Role-based personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.",
    homepage: "https://portfolio-weld-nine-rtfvik3wc5.vercel.app",
    featured: true,
    order: 5,
  },
  "college-website": {
    description:
      "Redesigned official full-stack Next.js + MongoDB Atlas platform for E-Cell VITB.",
    featured: true,
    order: 6,
  },
  Portfolio_generator: {
    description: "React + Vite frontend for generating personal portfolio sites.",
    homepage: "https://portfolio-generator-khaki.vercel.app",
  },
  Portfolio_generator_backend: {
    // TODO: confirm exact API stack / endpoints
    description: "Backend service paired with the Portfolio Generator app.",
  },
  Task_Manager_Backend: {
    // TODO: confirm framework & database
    description: "JavaScript backend API for task management workflows.",
  },
  multifactor_authentication: {
    // TODO: confirm MFA method (OTP/TOTP/email)
    description: "JavaScript implementation exploring multi-factor authentication flows.",
  },
  AI_agents: {
    // TODO: confirm agent framework used
    description: "Python experiments building autonomous AI agent workflows.",
  },
  ML_Projects: {
    description: "Jupyter Notebook collection of machine learning practice projects.",
  },
  Todo_List_Project: {
    description: "Browser-based To-Do list web app built with HTML and JavaScript.",
  },
  Dom_Assignments: {
    // TODO: confirm scope
    description: "HTML/JavaScript DOM manipulation assignments and practice assets.",
  },
  Javascript_Practice: {
    description: "Core JavaScript exercises and language fundamentals practice.",
  },
  "thought-works-repository": {
    description: "JavaScript practice repository created during Thoughtworks training.",
  },
  "vinay-thoughtworks-intern": {
    description: "HTML/web internship exercise repository from Thoughtworks.",
  },
  localstorageassignment_thoughtworks: {
    description: "Browser localStorage assignment completed during Thoughtworks training.",
  },
  "vinay-9490.github.io": {
    description: "GitHub Pages static site repository.",
  },
  "portfolio-storage": {
    description: "Static HTML repository storing portfolio assets.",
  },
};

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  Java: "#b07219",
  C: "#555555",
};
