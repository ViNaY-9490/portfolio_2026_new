"use client";

import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Origin from "@/components/sections/Origin";
import Journey from "@/components/sections/Journey";
import Experience from "@/components/sections/Experience";
import SelectedWork from "@/components/sections/SelectedWork";
import ProjectArchive from "@/components/projects/ProjectArchive";
import GitHubDashboard from "@/components/sections/GitHubDashboard";
import CapabilityMap from "@/components/sections/CapabilityMap";
import Lab from "@/components/sections/Lab";
import Achievements from "@/components/sections/Achievements";
import Philosophy from "@/components/sections/Philosophy";
import Contact from "@/components/sections/Contact";
import InteractiveGridBackground from "@/components/ui/InteractiveGridBackground";
import ChatBot from "@/components/ui/ChatBot";
import ModeBar from "@/components/ui/ModeBar";
import { GitBranch, Briefcase, Mail } from "lucide-react";
import { useRole } from "@/context/RoleContext";
import { FEATURE_FLAGS } from "@/config/features";

import TerminalSection from "@/components/sections/TerminalSection";
import CodeExplorer from "@/components/sections/CodeExplorer";
import PerformanceDashboard from "@/components/sections/PerformanceDashboard";
import EngineeringPlayground from "@/components/sections/EngineeringPlayground";
import SystemArchitecture from "@/components/sections/SystemArchitecture";
import HowIThink from "@/components/sections/HowIThink";
import JudgeShowcase from "@/components/sections/JudgeShowcase";
import ClientShowcase from "@/components/sections/ClientShowcase";

export default function Home() {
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
        <motion.div
          key={role}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Developer Mode */}
          {role === "developer" && (
            <>
              <Origin />
              <Experience />
              <GitHubDashboard />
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
              <GitHubDashboard />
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
              <GitHubDashboard />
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
              <GitHubDashboard />
              <Experience />
              <Achievements />
            </>
          )}
        </motion.div>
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
                className="group flex flex-col items-center gap-2 hover:text-accent transition-colors"
              >
                <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300 group-hover:-translate-y-1">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:mr.vinay9490@gmail.com"
                className="group flex flex-col items-center gap-2 hover:text-accent transition-colors"
              >
                <div className="p-2 rounded-full border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300 group-hover:-translate-y-1">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <span>Email</span>
              </a>
            </div>

            <p className="font-mono text-[10px] text-secondary/50 pt-8">
              © {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
      <ChatBot />
    </main>
  );
}
