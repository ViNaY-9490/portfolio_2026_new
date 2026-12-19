"use client";

import { useRole } from "@/context/RoleContext";
import { Briefcase, Code, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function RoleSelector() {
  const { role, setRole } = useRole();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const roles = [
    { id: "developer", label: "Developer Mode", icon: Code },
    { id: "recruiter", label: "Recruiter Mode", icon: Briefcase },
    { id: "manager", label: "Hiring Manager Mode", icon: User },
  ] as const;

  const currentRole = roles.find(r => r.id === role) || roles[0];
  const CurrentIcon = currentRole.icon;

  return (
    <div ref={rootRef} className="relative z-50">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`Viewing mode: ${currentRole.label}`}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 min-h-[40px] rounded-full border border-border bg-background/50 backdrop-blur hover:border-accent/50 transition-colors"
        data-cursor="interactive"
      >
        <CurrentIcon className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
        <span className="text-xs font-mono hidden sm:inline whitespace-nowrap">{currentRole.label}</span>
        <span className="text-[11px] font-mono sm:hidden uppercase">{currentRole.id}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 bg-surface border border-border rounded-xl shadow-xl overflow-hidden flex flex-col"
          >
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <button
                  key={r.id}
                  onClick={() => {
                    setRole(r.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-mono text-left transition-colors ${
                    role === r.id ? "bg-accent/10 text-accent" : "hover:bg-accent/5 text-secondary hover:text-primary"
                  }`}
                  data-cursor="interactive"
                >
                  <Icon className="w-4 h-4" />
                  {r.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
