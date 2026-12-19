export const portfolioData = {
  profile: {
    name: "NAIDU VINAY KUMAR REDDY",
    title: "Builder. Engineer. Always Learning.",
    valueProposition: "Information Technology student and hands-on software builder exploring AI, Python, web development, automation, and real-world product engineering.",
    location: "Bhimavaram, India",
    availability: "Available for internships, collaborations, and entry-level opportunities",
    email: "mr.vinay9490@gmail.com",
    github: "https://github.com/ViNaY-9490",
    linkedin: "https://www.linkedin.com/in/n-vinay-kumar-reddy/",
    image: "https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay_2026_pic-removebg-preview.png?raw=true"
  },
  identity: {
    intro: "I didn't start with a roadmap. I started with questions.",
    story: [
      "Coming from a small village near Nellore, resources were limited but curiosity was not. Every new semester brought uncertainty—new subjects, new expectations, and the constant pressure to figure life out early.",
      "When I didn't understand something, I stayed back. When code didn't work, I broke it apart. When I lacked guidance, I learned to guide myself. Late nights became normal. Confusion became familiar.",
      "Slowly, problems stopped feeling scary—they became challenges waiting to be solved. Projects like VINOVA were born from this mindset. I didn't know everything required to build it, but I knew the system I wanted to exist.",
      "This journey shaped my engineering identity: I focus on fundamentals, adapt faster than comfort allows, take ownership of what I build, and finish what I start."
    ],
    quotes: [
      "WHEN CODE DIDN'T WORK, I BROKE IT APART.",
      "EVERY PROJECT TAUGHT ME SOMETHING THE CLASSROOM COULDN'T."
    ],
    learning: ["AI systems", "Full-stack development", "System design", "Cloud / deployment", "Advanced data structures"]
  },
  education: [
    {
      id: "ssc",
      title: "SSC",
      institution: "State Board",
      score: "556 / 600",
      year: "Completed",
      reflection: "This was my first proof that discipline can change destiny."
    },
    {
      id: "polycet",
      title: "POLYCET",
      institution: "Entrance Exam",
      score: "Rank 2970",
      year: "2023",
      reflection: "Confusion dominated my mind, but I chose the Diploma route."
    },
    {
      id: "diploma",
      title: "DIPLOMA — COMPUTER ENGINEERING",
      institution: "SV Polytechnic, Tirupati",
      score: "92%",
      year: "2023 — 2026",
      reflection: "Alone, no friends, only dreams. Learned programming through self-driven experimentation."
    },
    {
      id: "ecet",
      title: "ECET",
      institution: "Entrance Exam",
      score: "Rank 344",
      year: "2026",
      reflection: "A gateway to the next level of engineering."
    },
    {
      id: "btech",
      title: "B.TECH — INFORMATION TECHNOLOGY",
      institution: "Vishnu Institute of Technology, Bhimavaram",
      score: "Lateral Entry / Second Year",
      year: "2026 — Present",
      reflection: "Actively seeking opportunities to contribute and grow."
    }
  ],
  experience: [
    // TODO: confirm exact Thoughtworks program name (existing repo says "PATH APPRENTICESHIP (6 MONTHS)"; prompt mentions "STEP — Software Technology Excellence Program, Full-Stack track") and exact start/end months.
    {
      year: "2026",
      role: "PATH APPRENTICESHIP (6 MONTHS)",
      company: "Thoughtworks",
      achievements: [
        "Completed a blended learning and internship program.",
        "Strengthened fundamentals in software engineering practices.",
        "Gained exposure to real-world development environments."
      ],
      technologies: ["Software Engineering", "Agile", "Problem Solving"]
    }
  ],
  skills: [
    {
      category: "LANGUAGES",
      items: [
        { name: "Core", technologies: ["Python", "JavaScript", "TypeScript", "Java", "C"] },
        { name: "Database", technologies: ["SQL", "MongoDB", "Vector DB"] },
      ],
    },
    {
      category: "WEB DEVELOPMENT",
      items: [
        { name: "Frontend", technologies: ["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"] },
        { name: "Backend", technologies: ["Node.js", "Express.js", "Django", "REST API"] },
      ],
    },
    {
      category: "AI / DATA",
      items: [
        { name: "Machine Learning", technologies: ["OpenAI API", "LangChain", "LLMs"] },
        { name: "Vision & Data", technologies: ["OpenCV", "MediaPipe", "Computer Vision", "Data Visualization"] },
      ],
    },
    {
      category: "DESKTOP & SYSTEMS",
      items: [
        { name: "Applications", technologies: ["Tkinter", "Pygame", "Desktop GUI"] },
        { name: "Systems", technologies: ["Linux", "Networking", "Security"] },
      ],
    },
    {
      category: "AUTOMATION",
      items: [
        { name: "Workflows", technologies: ["n8n", "Automation", "Webhooks"] },
        { name: "Tools", technologies: ["Git", "GitHub", "Speech Recognition"] },
      ],
    },
  ],
  projects: [
    {
      id: "vinova",
      title: "VINOVA",
      subtitle: "AI VOICE OPERATING SYSTEM",
      description: "An AI-powered voice assistant and system-control application built with Python and Tkinter.",
      problem: "I wanted a hands-free way to control my system and interact with an AI directly from the desktop.",
      solution: "Built a complete system that handles voice input, routes it to OpenAI for intelligent responses, or executes system-level commands like shutting down or opening applications.",
      role: "Solo Developer",
      technologies: ["Python", "Tkinter", "OpenAI API", "Speech Recognition", "Automation", "Desktop GUI"],
      impact: "Learned module integration, API handling, and system permissions through hands-on failure and fixing.",
      year: "2026",
      github: "https://github.com/ViNaY-9490",
      demo: "",
      image: "/projects/vinova.jpg"
    },
    {
      id: "innoworks",
      title: "INNOWORKS",
      subtitle: "PROJECT COLLABORATION PLATFORM",
      description: "A platform where users can post projects, discover ideas, fork them, and collaborate.",
      problem: "Students and developers needed a place to share ideas and collaboratively build on each other's work.",
      solution: "Created a web-based platform focusing on community-driven development and open collaboration workflows.",
      role: "Full-Stack Developer",
      technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "SQL"],
      impact: "Demonstrated product thinking, platform architecture, and community-driven design.",
      year: "2026",
      github: "https://github.com/ViNaY-9490",
      demo: "",
      image: "/projects/innoworks.jpg"
    },
    {
      id: "github-analyzer",
      title: "GITHUB ANALYZER",
      subtitle: "REPOSITORY INSIGHTS",
      description: "An application that analyzes GitHub repositories and profiles to present useful insights.",
      problem: "Extracting meaningful statistics and activity metrics from raw GitHub profiles.",
      solution: "Built an interactive visualization tool that displays languages, commits, stars, and contributor activity.",
      role: "Developer",
      technologies: ["JavaScript", "REST API", "Data Visualization", "HTML/CSS"],
      impact: "Deepened understanding of REST APIs and data parsing.",
      year: "2026",
      github: "https://github.com/ViNaY-9490",
      demo: "",
      image: "/projects/github.jpg"
    },
    {
      id: "virtual-mouse",
      title: "VIRTUAL MOUSE",
      subtitle: "GESTURE CONTROL",
      description: "A computer vision project that allows controlling the mouse cursor using hand gestures.",
      problem: "Exploring touchless interaction with desktop environments.",
      solution: "Used computer vision libraries to track hand landmarks and map them to screen coordinates.",
      role: "Developer",
      technologies: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
      impact: "Gained practical experience with real-time video processing and hardware control.",
      year: "2025",
      github: "https://github.com/ViNaY-9490",
      demo: "",
      image: "/projects/mouse.jpg"
    },
    {
      id: "pdf-chatbot",
      title: "PDF CHATBOT",
      subtitle: "INTELLIGENT DOCUMENT QA",
      description: "An intelligent chatbot that can answer questions extracted directly from PDF documents.",
      problem: "Manually searching through large documents for specific answers is inefficient.",
      solution: "Implemented two approaches: a Python-based LangChain script and an n8n automated workflow to parse, chunk, vectorize, and query the text.",
      role: "AI Developer",
      technologies: ["Python", "LangChain", "n8n", "Vector DB", "LLMs"],
      impact: "Mastered vectorization concepts, chunking logic, and workflow automation.",
      year: "2025",
      github: "https://github.com/ViNaY-9490",
      demo: "",
      image: "/projects/pdf.jpg"
    }
  ],
  archive: [
    {
      year: "2026",
      items: [
        { title: "VINOVA", type: "AI System" },
        { title: "INNOWORKS", type: "Web Platform" },
        { title: "GITHUB ANALYZER", type: "Data Tool" },
        { title: "COGNITIVE RADAR", type: "Experimental AI" }
      ]
    },
    {
      year: "2025",
      items: [
        { title: "PDF CHATBOT", type: "RAG System" },
        { title: "VIRTUAL MOUSE", type: "Computer Vision" },
        { title: "BROWSER TOOLS", type: "Chrome Extensions" }
      ]
    },
    {
      year: "2024",
      items: [
        { title: "ANDROID MUSIC APP", type: "Java / XML" },
        { title: "TO-DO APP", type: "Mobile Application" },
        { title: "SPACE SHOOTER", type: "Pygame" },
        { title: "MINE PREDICTION", type: "Machine Learning" }
      ]
    }
  ],
  achievements: {
    diploma: "92% Diploma",
    ssc: "556 / 600",
    polycet: "2970 Rank",
    ecet: "344 Rank"
  },
  highlights: [
    {
      id: "sih-2026",
      rank: "6th Rank",
      title: "Internal Smart India Hackathon (SIH)",
      organization: "Vishnu Institute of Technology, Bhimavaram",
      year: "2026",
      projectName: "SkillSync",
      projectSummary: "AI-powered academia-industry skill intelligence platform.",
      repoUrl: "https://github.com/ViNaY-9490/SKILL_SYNC"
    }
  ],
  // TODO: confirm LinkedIn About / Certifications / additional Experience / individual project demo & repo URLs (no LinkedIn text was supplied).
  // Verified public GitHub repositories used across modes, GitHub section, and Code Explorer.
  featuredRepos: [
    {
      id: "skill-sync",
      repoName: "SKILL_SYNC",
      title: "SkillSync",
      tagline: "AI-powered academia-industry skill intelligence platform.",
      problem: "Academic curricula often lag behind rapidly shifting industry skill requirements, leaving students unsure which skills to prioritize.",
      solution: "Architected a monorepo platform (`apps/`, `packages/`, `docker-compose.yml`) focused on academia-industry skill intelligence for Internal SIH 2026.",
      outcome: "6th Rank, Internal Smart India Hackathon (SIH), Vishnu Institute of Technology, Bhimavaram (2026).",
      stack: ["TypeScript", "Docker", "Monorepo"],
      repoUrl: "https://github.com/ViNaY-9490/SKILL_SYNC",
      liveUrl: "",
      category: "Hackathon"
    },
    {
      id: "build-club",
      repoName: "Build_Club",
      title: "Build Club VIT",
      tagline: "Full-stack web platform for the campus builder community.",
      problem: "Campus builder communities need a unified digital home for showcasing projects, onboarding members, and managing events.",
      solution: "Built a Next.js + Supabase platform with GSAP, Lenis, Three.js, Motion, and Zod validation.",
      outcome: "Shipped as an actively maintained public repository.",
      stack: ["Next.js", "TypeScript", "Supabase", "Three.js", "GSAP"],
      repoUrl: "https://github.com/ViNaY-9490/Build_Club",
      liveUrl: "",
      category: "Community"
    },
    {
      id: "lixorv",
      repoName: "Lixorv",
      title: "LIXORV",
      tagline: "Lightweight standalone web prototype (HTML).",
      problem: "Needed a fast, zero-build web presence exploring minimal frontend delivery.",
      solution: "Delivered as a single-file `index.html` web application. // TODO: confirm full product description.",
      outcome: "Published directly on GitHub as a clean static web build.",
      stack: ["HTML", "CSS", "JavaScript"],
      repoUrl: "https://github.com/ViNaY-9490/Lixorv",
      liveUrl: "",
      category: "Shipped Web"
    },
    {
      id: "livepulse",
      repoName: "LivePulse",
      title: "LivePulse",
      tagline: "React live-streaming web app built during the Thoughtworks program.",
      problem: "Practicing responsive React UI composition for real-time streaming workflows.",
      solution: "Built with JavaScript and React as a hands-on engineering project during Thoughtworks training.",
      outcome: "Live demo deployed on Vercel.",
      stack: ["React", "JavaScript", "Vercel"],
      repoUrl: "https://github.com/ViNaY-9490/LivePulse",
      liveUrl: "https://the-live-pulse.vercel.app",
      category: "Shipped Web"
    },
    {
      id: "college-website",
      repoName: "college-website",
      title: "E-Cell VITB Platform",
      tagline: "Official redesigned full-stack web platform for E-Cell VITB.",
      problem: "Entrepreneurship Cell of Vishnu Institute of Technology needed a production-grade digital platform.",
      solution: "Rebuilt from the ground up using Next.js and MongoDB Atlas with verified branding and configurable schemas.",
      outcome: "Full-stack repository published publicly for E-Cell VITB.",
      stack: ["Next.js", "TypeScript", "MongoDB Atlas"],
      repoUrl: "https://github.com/ViNaY-9490/college-website",
      liveUrl: "",
      category: "Shipped Web"
    }
  ],
  uiFlags: {
    showCaseStudySoon: false,
    showEasterEggHint: false
  },
  philosophy: [
    "I learn by building.",
    "I adapt quickly.",
    "I take ownership.",
    "I don't wait until I know everything.",
    "I solve problems by breaking them down.",
    "Consistency beats talent."
  ]
};
