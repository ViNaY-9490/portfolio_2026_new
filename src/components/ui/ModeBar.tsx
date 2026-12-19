"use client";

import { useRole, type RoleMode } from "@/context/RoleContext";
import {
  Briefcase,
  Code,
  Trophy,
  Rocket,
  Users,
  User,
} from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

export const ROLE_OPTIONS: {
  id: RoleMode;
  label: string;
  shortLabel: string;
  description: string;
  icon: typeof Code;
}[] = [
  {
    id: "recruiter",
    label: "Recruiter",
    shortLabel: "Recruiter",
    description: "Role, skills, SIH rank, Thoughtworks & resume",
    icon: Briefcase,
  },
  {
    id: "developer",
    label: "Developer",
    shortLabel: "Dev",
    description: "GitHub activity, repos, Code Explorer & terminal",
    icon: Code,
  },
  {
    id: "judge",
    label: "Hackathon Judge",
    shortLabel: "Judge",
    description: "SkillSync, SIH 2026 rank & Build Club",
    icon: Trophy,
  },
  {
    id: "client",
    label: "Client / Founder",
    shortLabel: "Client",
    description: "Shipped web products, process & contact CTA",
    icon: Rocket,
  },
  {
    id: "collaborator",
    label: "Collaborator",
    shortLabel: "Collab",
    description: "Learning journey, open-source & community builds",
    icon: Users,
  },
  {
    id: "manager",
    label: "Manager",
    shortLabel: "Manager",
    description: "Architecture, thinking & engineering principles",
    icon: User,
  },
];

export default function ModeBar() {
  const { role, setRole } = useRole();
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const delta = e.key === "ArrowRight" ? 1 : -1;
    const nextIdx = (idx + delta + ROLE_OPTIONS.length) % ROLE_OPTIONS.length;
    const next = ROLE_OPTIONS[nextIdx];
    setRole(next.id);
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>("button");
    buttons?.[nextIdx]?.focus();
  };

  const activeMeta =
    ROLE_OPTIONS.find((opt) => opt.id === role) || ROLE_OPTIONS[0];

  return (
    <section
      aria-label="Portfolio audience view selector"
      className="py-6 border-y border-border bg-surface/40 backdrop-blur-sm sticky top-[64px] lg:top-[66px] z-30"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-[10px] tracking-[0.18em] text-secondary uppercase">
            View Mode
          </span>
          <span className="hidden xl:inline font-sans text-xs text-secondary/80">
            · {activeMeta.description}
          </span>
        </div>

        {/* Scrollable on mobile, clean segmented pill on desktop */}
        <div
          ref={listRef}
          role="group"
          aria-label="Choose audience mode"
          className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ROLE_OPTIONS.map((opt, idx) => {
            const Icon = opt.icon;
            const active = role === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setRole(opt.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative inline-flex items-center gap-1.5 px-3.5 min-h-[44px] md:min-h-[38px] rounded-full font-mono text-[11px] whitespace-nowrap transition-colors shrink-0 ${
                  active
                    ? "text-background font-bold"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-role-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" aria-hidden="true" />
                <span className="relative z-10 hidden sm:inline">{opt.label}</span>
                <span className="relative z-10 sm:hidden">{opt.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
