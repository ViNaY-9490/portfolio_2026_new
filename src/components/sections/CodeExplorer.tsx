"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  FileCode2,
  FileJson,
  FileText,
  GitBranch,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";

interface ExplorerFile {
  name: string;
  language: string;
  icon: typeof FileCode2;
  color: string;
  content: string;
}

function buildFiles(): ExplorerFile[] {
  const skillsByKey = {
    frontend: ["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"],
    backend: ["Node.js", "Express.js", "Django", "REST API"],
    databases: ["SQL", "MongoDB", "Vector DB"],
    ai: ["OpenAI API", "LangChain", "LLMs", "OpenCV", "MediaPipe"],
    tools: ["Git", "GitHub", "n8n", "Webhooks", "Linux", "Tkinter", "Pygame"],
  };

  const aboutMd = `# ${portfolioData.profile.name}

> Early-Career Full-Stack Software Engineer · ${portfolioData.profile.location}

## Status
${portfolioData.profile.availability}

## Summary
${portfolioData.profile.valueProposition}

## Currently Learning
${portfolioData.identity.learning.map((item) => `- ${item}`).join("\n")}`;

  const skillsTs = `export const skills = ${JSON.stringify(skillsByKey, null, 2)} as const;

export type SkillDomain = keyof typeof skills;`;

  const projectsTs = `export const featuredProjects = ${JSON.stringify(
    portfolioData.featuredRepos.map((p) => ({
      name: p.title,
      repo: p.repoUrl,
      ...(p.liveUrl ? { live: p.liveUrl } : {}),
      stack: p.stack,
      outcome: p.outcome,
    })),
    null,
    2
  )};`;

  const achievementsTs = `export const achievements = {
  hackathon: {
    rank: "${portfolioData.highlights[0].rank}",
    event: "${portfolioData.highlights[0].title}",
    institution: "${portfolioData.highlights[0].organization}",
    project: "${portfolioData.highlights[0].projectName}",
    year: ${portfolioData.highlights[0].year},
  },
  apprenticeship: {
    company: "${portfolioData.experience[0].company}",
    program: "${portfolioData.experience[0].role}",
    year: ${portfolioData.experience[0].year},
  },
  academics: {
    diploma: "${portfolioData.achievements.diploma}",
    ssc: "${portfolioData.achievements.ssc}",
    polycet: "${portfolioData.achievements.polycet}",
    ecet: "${portfolioData.achievements.ecet}",
  },
} as const;`;

  const contactJson = JSON.stringify(
    {
      name: portfolioData.profile.name,
      email: portfolioData.profile.email,
      github: portfolioData.profile.github,
      linkedin: portfolioData.profile.linkedin,
      resume: "/mrvinayresume.pdf",
      location: portfolioData.profile.location,
    },
    null,
    2
  );

  const packageJson = JSON.stringify(
    {
      name: "portfolio-web",
      version: "0.1.0",
      private: true,
      dependencies: {
        next: "16.3.1",
        react: "19.2.8",
        "framer-motion": "^13.1.0",
        zustand: "^5.0.15",
        "lucide-react": "^1.31.0",
      },
      devDependencies: {
        typescript: "^5",
        tailwindcss: "^4",
      },
    },
    null,
    2
  );

  return [
    { name: "about.md", language: "Markdown", icon: FileText, color: "text-emerald-400", content: aboutMd },
    { name: "skills.ts", language: "TypeScript", icon: FileCode2, color: "text-sky-400", content: skillsTs },
    { name: "projects.ts", language: "TypeScript", icon: FileCode2, color: "text-sky-400", content: projectsTs },
    { name: "achievements.ts", language: "TypeScript", icon: FileCode2, color: "text-amber-300", content: achievementsTs },
    { name: "contact.json", language: "JSON", icon: FileJson, color: "text-yellow-300", content: contactJson },
    { name: "package.json", language: "JSON", icon: FileJson, color: "text-yellow-300", content: packageJson },
  ];
}

function renderHighlightedLine(line: string, language: string) {
  if (language === "Markdown") {
    if (line.startsWith("#")) {
      return <span className="text-primary font-semibold">{line}</span>;
    }
    if (line.startsWith(">")) {
      return <span className="text-accent/90 italic">{line}</span>;
    }
    if (line.startsWith("- ")) {
      return (
        <>
          <span className="text-accent">- </span>
          <span className="text-zinc-300">{line.slice(2)}</span>
        </>
      );
    }
    return <span className="text-zinc-300">{line}</span>;
  }

  // Highlight TS/JSON keys, strings, numbers, and keywords safely without dangerouslySetInnerHTML
  const tokenRegex =
    /(\b(?:export|const|type|keyof|typeof|as|return)\b|"[^"]*"(?=\s*:)|"[^"]*"|\b\d+\b)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (/^(export|const|type|keyof|typeof|as|return)$/.test(part)) {
      return (
        <span key={idx} className="text-purple-300">
          {part}
        </span>
      );
    }
    if (part.startsWith('"') && part.endsWith('"')) {
      const isKey = parts[idx + 1]?.trimStart().startsWith(":");
      return (
        <span key={idx} className={isKey ? "text-sky-300" : "text-emerald-300"}>
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-amber-300">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-zinc-300">
        {part}
      </span>
    );
  });
}

export default function CodeExplorer() {
  const files = useMemo(() => buildFiles(), []);
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [typedCount, setTypedCount] = useState(files[0].content.length);
  const seenFilesRef = useRef<Set<number>>(new Set());

  const activeFile = files[activeIdx];

  useEffect(() => {
    const fullLen = activeFile.content.length;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || seenFilesRef.current.has(activeIdx)) {
      const id = requestAnimationFrame(() => setTypedCount(fullLen));
      return () => cancelAnimationFrame(id);
    }

    seenFilesRef.current.add(activeIdx);
    const startId = requestAnimationFrame(() => setTypedCount(0));
    const step = Math.max(8, Math.ceil(fullLen / 28));
    const interval = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + step >= fullLen) {
          window.clearInterval(interval);
          return fullLen;
        }
        return prev + step;
      });
    }, 14);

    return () => {
      cancelAnimationFrame(startId);
      window.clearInterval(interval);
    };
  }, [activeIdx, activeFile.content.length]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const displayedText = activeFile.content.slice(0, typedCount);
  const lines = displayedText.split("\n");
  const isTyping = typedCount < activeFile.content.length;

  return (
    <section id="code-explorer" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="w-5 h-5 text-accent" aria-hidden="true" />
            <h2 className="font-mono text-sm tracking-widest text-secondary uppercase">
              Code Explorer
            </h2>
          </div>
          <div className="h-[1px] w-20 bg-accent mb-4" />
          <p className="text-sm sm:text-base text-secondary max-w-xl">
            Live files generated straight from the same data powering this site.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-border rounded-xl bg-[#0b0b0b] overflow-hidden shadow-2xl flex flex-col md:flex-row md:h-[460px]"
        >
          {/* Desktop Sidebar */}
          <div className="hidden md:flex md:w-52 border-r border-border bg-background/70 flex-col shrink-0">
            <div className="px-4 py-3 text-[11px] font-mono text-secondary uppercase tracking-wider border-b border-border">
              Explorer · vinay/
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {files.map((file, idx) => {
                const Icon = file.icon;
                const active = activeIdx === idx;
                return (
                  <button
                    key={file.name}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full flex items-center gap-2 px-4 min-h-[38px] text-xs font-mono transition-colors ${
                      active
                        ? "bg-accent/10 text-primary border-l-2 border-l-accent"
                        : "text-secondary hover:text-primary hover:bg-white/5 border-l-2 border-l-transparent"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${file.color}`} aria-hidden="true" />
                    <span className="truncate">{file.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 flex flex-col min-w-0 bg-[#0d0d0d]">
            {/* Tab Bar (horizontal scroll on mobile) */}
            <div className="flex items-center justify-between bg-[#141414] border-b border-border">
              <div className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {files.map((file, idx) => {
                  const Icon = file.icon;
                  const active = activeIdx === idx;
                  return (
                    <button
                      key={file.name}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`flex items-center gap-2 px-4 min-h-[44px] md:min-h-[40px] text-xs font-mono whitespace-nowrap transition-colors border-r border-border/40 ${
                        active
                          ? "bg-[#0d0d0d] text-primary border-t-2 border-t-accent"
                          : "text-secondary hover:bg-[#191919] border-t-2 border-t-transparent"
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${file.color}`} aria-hidden="true" />
                      <span>{file.name}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Copied file contents" : "Copy file contents"}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 min-h-[40px] font-mono text-[11px] text-secondary hover:text-primary border-l border-border transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="hidden sm:inline text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Viewport with fade edge */}
            <div className="relative flex-1 min-h-[300px] overflow-auto p-4 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeFile.name}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  className="font-mono text-[13px] sm:text-sm leading-relaxed"
                >
                  <code>
                    {lines.map((line, i) => (
                      <div key={i} className="table-row">
                        <span className="table-cell text-right pr-4 text-zinc-600 select-none tabular-nums sticky left-0 bg-[#0d0d0d]">
                          {i + 1}
                        </span>
                        <span className="table-cell whitespace-pre">
                          {renderHighlightedLine(line, activeFile.language)}
                          {i === lines.length - 1 && (
                            <span
                              aria-hidden="true"
                              className={`inline-block w-[7px] h-[14px] align-middle ml-0.5 bg-accent ${
                                isTyping ? "opacity-100" : "animate-pulse opacity-70"
                              }`}
                            />
                          )}
                        </span>
                      </div>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="pointer-events-none sticky right-0 top-0 bottom-0 w-6 float-right bg-gradient-to-l from-[#0d0d0d] to-transparent md:hidden"
              />
            </div>

            {/* VS Code-style Status Bar */}
            <div className="flex items-center justify-between px-4 py-1.5 bg-[#141414] border-t border-border font-mono text-[10px] text-secondary">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <GitBranch className="w-3 h-3 text-accent" aria-hidden="true" />
                  main
                </span>
                <span>{activeFile.language}</span>
              </div>
              <div className="flex items-center gap-4 tabular-nums">
                <span>
                  Ln {lines.length}, Col {(lines[lines.length - 1]?.length ?? 0) + 1}
                </span>
                <span className="hidden sm:inline">UTF-8</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
