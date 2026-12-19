"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, m } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Origin from "@/components/sections/Origin";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import { GitBranch, Briefcase, Mail } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import { FEATURE_FLAGS } from "@/config/features";
import type { GitHubDashboardPayload } from "@/lib/githubServer";

// Reserved height fallback prevents CLS when dynamic chunks mount
const SectionSkeleton = () => (
  <div className="min-h-[320px] w-full border-t border-border/40 bg-background" aria-hidden="true" />
);

// Heavy below-the-fold sections & alternate role views are dynamically code-split
const InteractiveGridBackground = dynamic(
  () => import("@/components/ui/InteractiveGridBackground"),
  { ssr: false }
);
const ChatBot = dynamic(() => import("@/components/ui/ChatBot"), { ssr: false });
const ModeBar = dynamic(() => import("@/components/ui/ModeBar"), { loading: () => null });
const GitHubDashboard = dynamic(
  () => import("@/components/sections/GitHubDashboard"),
  { loading: SectionSkeleton }
);
const CodeExplorer = dynamic(
  () => import("@/components/sections/CodeExplorer"),
  { loading: SectionSkeleton }
);
const TerminalSection = dynamic(
  () => import("@/components/sections/TerminalSection"),
  { loading: SectionSkeleton }
);
const SelectedWork = dynamic(
  () => import("@/components/sections/SelectedWork"),
  { loading: SectionSkeleton }
);
const ProjectArchive = dynamic(
  () => import("@/components/projects/ProjectArchive"),
  { loading: SectionSkeleton }
);
const CapabilityMap = dynamic(
  () => import("@/components/sections/CapabilityMap"),
  { loading: SectionSkeleton }
);
const Lab = dynamic(() => import("@/components/sections/Lab"), {
  loading: SectionSkeleton,
});
const Achievements = dynamic(
  () => import("@/components/sections/Achievements"),
  { loading: SectionSkeleton }
);
const Journey = dynamic(() => import("@/components/sections/Journey"), {
  loading: SectionSkeleton,
});
const PerformanceDashboard = dynamic(
  () => import("@/components/sections/PerformanceDashboard"),
  { loading: SectionSkeleton }
);
const EngineeringPlayground = dynamic(
  () => import("@/components/sections/EngineeringPlayground"),
  { loading: SectionSkeleton }
);
const SystemArchitecture = dynamic(
  () => import("@/components/sections/SystemArchitecture"),
  { loading: SectionSkeleton }
);
const HowIThink = dynamic(() => import("@/components/sections/HowIThink"), {
  loading: SectionSkeleton,
});
const Philosophy = dynamic(() => import("@/components/sections/Philosophy"), {
  loading: SectionSkeleton,
});
const JudgeShowcase = dynamic(
  () => import("@/components/sections/JudgeShowcase"),
  { loading: SectionSkeleton }
);
const ClientShowcase = dynamic(
  () => import("@/components/sections/ClientShowcase"),
  { loading: SectionSkeleton }
);

export default function PortfolioHomeClient({
  initialGitHubData,
}: {
  initialGitHubData: GitHubDashboardPayload;
}) {
  const { role } = useRole();

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen relative selection:bg-accent/30 selection:text-white focus:outline-none"
    >
      <InteractiveGridBackground />
      <Navbar />

      <Hero />
      {FEATURE_FLAGS.SHOW_MODE_BAR && <ModeBar />}

      <AnimatePresence mode="wait">
        <m.div
          key={role}
          initial={{ opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Developer Mode */}
          {role === "developer" && (
            <>
              <Origin />
              <Experience />
              <GitHubDashboard initialData={initialGitHubData} />
              <CodeExplorer />
              <TerminalSection />
              <SelectedWork />
              <ProjectArchive />
              {FEATURE_FLAGS.SHOW_ENGINEERING_SANDBOX && <EngineeringPlayground />}
              <CapabilityMap />
              <Lab />
              <Achievements />
            </>
          )}

          {/* Recruiter Mode */}
          {role === "recruiter" && (
            <>
              <Achievements />
              <Experience />
              <CapabilityMap />
              <SelectedWork />
              <Journey />
              <Origin />
            </>
          )}

          {/* Hackathon Judge / Mentor Mode */}
          {role === "judge" && (
            <>
              <JudgeShowcase />
              <Achievements />
              <SelectedWork />
              <GitHubDashboard initialData={initialGitHubData} />
              <Origin />
            </>
          )}

          {/* Client / Founder Mode */}
          {role === "client" && (
            <>
              <ClientShowcase />
              <SelectedWork />
              <Experience />
              <Achievements />
            </>
          )}

          {/* Collaborator / Student Mode */}
          {role === "collaborator" && (
            <>
              <Journey />
              <GitHubDashboard initialData={initialGitHubData} />
              <Origin />
              <ProjectArchive />
              <CapabilityMap />
              <Lab />
            </>
          )}

          {/* Manager Mode */}
          {role === "manager" && (
            <>
              {FEATURE_FLAGS.SHOW_SIMULATED_PERFORMANCE && <PerformanceDashboard />}
              <SystemArchitecture />
              <HowIThink />
              <Philosophy />
              <SelectedWork />
              <GitHubDashboard initialData={initialGitHubData} />
              <Experience />
              <Achievements />
            </>
          )}
        </m.div>
      </AnimatePresence>

      <Contact />

      <footer className="py-16 bg-background border-t border-border text-center relative z-10">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="flex flex-col items-center justify-center space-y-6">
            <h3 className="font-display font-bold text-2xl tracking-tight text-primary">
              VINAY<span className="text-accent">.</span>
            </h3>

            <div className="font-mono text-xs text-secondary space-y-1">
              <p className="text-primary font-bold">NAIDU VINAY KUMAR REDDY</p>
              <p>B.Tech Information Technology</p>
              <p>Vishnu Institute of Technology</p>
              <p>Bhimavaram, India</p>
            </div>

            <div className="flex space-x-8 font-mono text-xs text-primary pt-6 border-t border-border/50 w-full max-w-sm justify-center">
              <a
                href="https://github.com/ViNaY-9490"
                target="_blank"
                rel="noopener noreferrer"
                title="Naidu Vinay Kumar Reddy on GitHub"
                aria-label="Naidu Vinay Kumar Reddy on GitHub (opens in a new tab)"
                className="group flex flex-col items-center gap-2 hover:text-accent transition-colors"
              >
                <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300 group-hover:-translate-y-1">
                  <GitBranch className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/n-vinay-kumar-reddy"
                target="_blank"
                rel="noopener noreferrer"
                title="Naidu Vinay Kumar Reddy on LinkedIn"
                aria-label="Naidu Vinay Kumar Reddy on LinkedIn (opens in a new tab)"
                className="group flex flex-col items-center gap-2 hover:text-accent transition-colors"
              >
                <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300 group-hover:-translate-y-1">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:mr.vinay9490@gmail.com"
                title="Email Naidu Vinay Kumar Reddy"
                aria-label="Send email to mr.vinay9490@gmail.com"
                className="group flex flex-col items-center gap-2 hover:text-accent transition-colors"
              >
                <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300 group-hover:-translate-y-1">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>Email</span>
              </a>
            </div>

            <nav
              aria-label="Footer sections"
              className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-wider text-secondary"
            >
              <a href="#origin" className="hover:text-primary transition-colors">Origin</a>
              <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
              <a href="#github" className="hover:text-primary transition-colors">GitHub</a>
              <a href="#code-explorer" className="hover:text-primary transition-colors">Code Explorer</a>
              <a href="#work" className="hover:text-primary transition-colors">Projects</a>
              <a href="#achievements" className="hover:text-primary transition-colors">Proof</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              <a href="/mrvinayresume.pdf" className="hover:text-primary transition-colors">Resume PDF</a>
            </nav>

            <p className="font-mono text-[10px] text-secondary pt-4">
              © 2026 Naidu Vinay Kumar Reddy
              <span className="sr-only"> — Last updated December 19, 2026</span>
            </p>
          </div>
        </div>
      </footer>
      <ChatBot />
    </main>
  );
}
