"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { ArrowDownRight, FileText, GitBranch, Briefcase, Mail, Trophy } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
  const topHighlight = portfolioData.highlights[0];

  // Transform-only micro-settle — text is immediately visible (opacity: 1) in SSR HTML for optimal LCP
  const settle = (delay = 0) => ({
    initial: { y: 12 },
    animate: { y: 0 },
    transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-14 overflow-x-clip">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 mt-6 lg:mt-0">
        {/* Left Column: Typography */}
        <div className="w-full lg:w-3/5 flex flex-col justify-center relative z-20">
          <m.h1
            {...settle(0)}
            className="font-display font-medium leading-[0.9] tracking-tight mb-8 flex flex-col"
          >
            <span className="text-[52px] sm:text-[80px] md:text-[100px] lg:text-[136px] text-primary tracking-tighter select-none flex flex-wrap justify-start">
              VINAY
            </span>
            <span className="text-4xl sm:text-[44px] md:text-[54px] lg:text-[70px] text-secondary ml-0.5 lg:ml-2 mt-2 leading-[0.95]">
              KUMAR
              <br />
              REDDY
            </span>
            <span className="sr-only">
              {" "}— Early-Career Full-Stack Software Engineer in India (Naidu Vinay Kumar Reddy, ViNaY-9490)
            </span>
          </m.h1>

          <m.h2
            {...settle(0.05)}
            className="text-base sm:text-lg md:text-xl font-mono tracking-widest text-accent mb-5"
          >
            EARLY-CAREER FULL-STACK ENGINEER · INDIA
          </m.h2>

          <p
            className="text-base md:text-lg text-primary/75 max-w-xl mb-7 font-sans font-light leading-relaxed"
          >
            B.Tech IT student at Vishnu Institute of Technology, building software across Python, web development, AI, automation, and real-world product engineering.
          </p>

          <m.div
            {...settle(0.1)}
            className="mb-8 flex flex-col sm:flex-row sm:items-stretch gap-4 sm:gap-8"
          >
            <div className="border-l-2 border-accent pl-4 flex flex-col justify-center">
              <p className="font-mono text-[11px] text-secondary mb-1">STATUS</p>
              <p className="font-sans text-sm font-medium text-primary">
                AVAILABLE FOR INTERNSHIPS, COLLABORATIONS &amp; ENTRY-LEVEL ROLES
              </p>
            </div>

            {topHighlight && (
              <a
                href={topHighlight.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-l-2 border-border hover:border-accent pl-4 flex flex-col justify-center transition-colors group"
              >
                <p className="font-mono text-[11px] text-secondary mb-1 flex items-center gap-1.5">
                  <Trophy className="w-3 h-3 text-accent" aria-hidden="true" />
                  <span>HIGHLIGHT · {topHighlight.year}</span>
                </p>
                <p className="font-sans text-sm font-medium text-primary group-hover:text-accent transition-colors">
                  {topHighlight.rank}, Internal SIH ({topHighlight.projectName})
                </p>
              </a>
            )}
          </m.div>

          <m.div {...settle(0.12)} className="flex flex-wrap items-center gap-3 sm:gap-4">
            <MagneticButton href="#work">
              <div
                className="group flex items-center justify-center space-x-2 bg-primary text-background px-6 sm:px-8 min-h-[48px] rounded-sm font-mono text-xs sm:text-sm font-medium transition-all duration-300 hover:bg-primary/90"
                data-cursor="interactive"
              >
                <span>VIEW PROJECTS</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
              </div>
            </MagneticButton>

            <MagneticButton href="/mrvinayresume.pdf">
              <div
                className="group flex items-center justify-center space-x-2.5 border border-border bg-transparent text-primary px-6 sm:px-8 min-h-[48px] rounded-sm font-mono text-xs sm:text-sm font-medium hover:border-primary transition-all duration-300 relative overflow-hidden"
                data-cursor="interactive"
              >
                <span className="relative z-10">DOWNLOAD RESUME</span>
                <FileText className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity relative z-10 group-hover:-translate-y-0.5" aria-hidden="true" />
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              </div>
            </MagneticButton>
          </m.div>

          {/* Recruiter one-click links above the fold */}
          <m.div
            {...settle(0.14)}
            className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-secondary"
          >
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>
            <a
              href={portfolioData.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-primary transition-colors"
            >
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </m.div>
        </div>

        {/* Right Column: Interactive Portrait (next/image with priority for LCP) */}
        <m.div
          className="w-full lg:w-2/5 flex justify-center lg:justify-end relative mt-4 lg:mt-0"
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="relative group w-[260px] h-[325px] sm:w-[280px] sm:h-[340px] md:w-[320px] md:h-[400px]"
            data-cursor="project"
          >
            {/* Architectural Frame / Background */}
            <div className="absolute inset-0 border border-border translate-x-3 translate-y-3 transition-transform duration-700 ease-out group-hover:translate-x-0 group-hover:translate-y-0 opacity-50 group-hover:opacity-100" />

            {/* Image Container */}
            <div className="absolute inset-0 overflow-hidden bg-surface border border-border transition-transform duration-700 ease-out group-hover:scale-[1.02]">
              <Image
                src="https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true"
                alt="Portrait of Naidu Vinay Kumar Reddy"
                fill
                priority
                sizes="(max-width: 640px) 260px, (max-width: 768px) 280px, 320px"
                className="object-cover grayscale mix-blend-luminosity opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
              />

              {/* Grain / Noise (inline SVG — zero external network failure) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.14] mix-blend-overlay pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                }}
              />

              {/* Grid overlay (visible on hover) */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Scanline effect on hover */}
              <div className="absolute inset-x-0 h-[2px] bg-accent/40 opacity-0 group-hover:opacity-100 -translate-y-full group-hover:animate-scanline pointer-events-none" />
            </div>

            {/* Focus indicators (corners) visible on hover */}
            <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
            <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
            <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />

            {/* Dynamic Micro Data */}
            <div className="hidden sm:block absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 font-mono text-[8px] tracking-widest text-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:-translate-x-2">
              LAT 16.5448 / LON 81.5212
            </div>

            <div className="hidden sm:block absolute -right-8 top-1/2 -translate-y-1/2 rotate-90 font-mono text-[8px] tracking-widest text-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-2">
              MODE / BUILD — YEAR / 2026
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
