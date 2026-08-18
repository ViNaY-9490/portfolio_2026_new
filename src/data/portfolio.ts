export const portfolioData = {
  profile: {
    name: "ALEXANDER CHEN",
    title: "Software Engineer · Creative Technologist",
    valueProposition: "I build fast, thoughtful digital products at the intersection of engineering, design, and emerging technology.",
    location: "San Francisco, CA",
    availability: "Available for opportunities",
    email: "hello@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
  identity: {
    intro: "I’m a developer who enjoys turning complex problems into simple, useful experiences. With a background in both systems architecture and interaction design, I bridge the gap between technical execution and human-centered product development.",
    focus: ["Frontend Architecture", "UI/UX Engineering", "Web Animation", "Performance Optimization"],
    learning: ["Rust", "WebGL", "GenAI Agents"],
  },
  skills: [
    {
      category: "ENGINEERING",
      items: [
        { name: "Frontend", technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"] },
        { name: "Backend", technologies: ["Node.js", "Python", "REST APIs", "GraphQL", "PostgreSQL"] },
      ],
    },
    {
      category: "DATA / AI",
      items: [
        { name: "Machine Learning", technologies: ["PyTorch", "TensorFlow", "Scikit-Learn"] },
        { name: "Applied AI", technologies: ["LLMs", "OpenAI API", "LangChain", "Vector Databases"] },
      ],
    },
    {
      category: "TOOLS",
      items: [
        { name: "DevOps", technologies: ["Git", "Docker", "CI/CD", "AWS", "Vercel"] },
        { name: "Design", technologies: ["Figma", "Adobe CC", "Spline"] },
      ],
    },
  ],
  projects: [
    {
      id: "ai-workflow-platform",
      title: "AI WORKFLOW PLATFORM",
      description: "An intelligent automation platform that reduces repetitive operational work.",
      problem: "Operations teams were spending 20+ hours a week manually triaging and categorizing incoming requests from various channels.",
      solution: "Built a centralized platform that uses LLMs to automatically categorize, route, and draft responses for incoming requests.",
      role: "Full-Stack Developer",
      technologies: ["Next.js", "TypeScript", "Python", "OpenAI API", "PostgreSQL"],
      impact: "Reduced manual processing time by 60% and improved response times.",
      year: "2025",
      github: "https://github.com/example/project",
      demo: "https://example.com",
      image: "/projects/project-1.jpg" // Placeholder
    },
    {
      id: "fintech-dashboard",
      title: "FINTECH ANALYTICS",
      description: "A high-performance data visualization dashboard for financial analysts.",
      problem: "Existing tools were slow and couldn't handle rendering thousands of data points smoothly in the browser.",
      solution: "Developed a custom WebGL charting engine and optimized React rendering pipeline for complex datasets.",
      role: "Frontend Architect",
      technologies: ["React", "TypeScript", "WebGL", "Tailwind CSS"],
      impact: "Achieved 60fps rendering for 100k+ data points, adopted by 3 enterprise clients.",
      year: "2024",
      github: "https://github.com/example/project2",
      demo: "https://example.com",
      image: "/projects/project-2.jpg"
    },
    {
      id: "developer-tool",
      title: "CLI COMPANION",
      description: "A terminal-based workflow manager for fast-moving engineering teams.",
      problem: "Onboarding new developers took days due to complex local environment setups.",
      solution: "Created an interactive CLI tool that automates environment provisioning and securely manages secrets.",
      role: "Systems Engineer",
      technologies: ["Go", "Cobra", "Docker API"],
      impact: "Reduced developer onboarding time from 3 days to 15 minutes.",
      year: "2024",
      github: "https://github.com/example/project3",
      demo: "",
      image: "/projects/project-3.jpg"
    }
  ],
  experience: [
    {
      year: "2025 – PRESENT",
      role: "SOFTWARE ENGINEER",
      company: "Stark Industries",
      achievements: [
        "Architected and deployed a new micro-frontend architecture using Next.js, reducing build times by 40%.",
        "Led a team of 3 developers to migrate a legacy React application to TypeScript.",
        "Implemented a custom design system that increased design-to-code velocity by 30%."
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Storybook"]
    },
    {
      year: "2023 – 2025",
      role: "FRONTEND DEVELOPER",
      company: "Acme Corp",
      achievements: [
        "Developed 15+ interactive landing pages that generated over $2M in pipeline revenue.",
        "Optimized web performance, achieving a 95+ Lighthouse score across all key pages.",
        "Integrated deeply with headless CMS platforms (Sanity) for dynamic content delivery."
      ],
      technologies: ["React", "Gatsby", "GraphQL", "Sanity"]
    }
  ],
  achievements: {
    github: "50+ Repositories",
    projects: "12 Shipped",
    users: "10k+ Monthly",
    awards: "2 Hackathon Wins"
  }
};
