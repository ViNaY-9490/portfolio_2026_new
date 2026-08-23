"use client";

import { useRole } from "@/context/RoleContext";
import { Briefcase, Code, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function RoleSelector() {
  const { role, setRole } = useRole();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    { id: "developer", label: "Developer Mode", icon: Code },
    { id: "recruiter", label: "Recruiter Mode", icon: Briefcase },
    { id: "manager", label: "Hiring Manager Mode", icon: User },
  ] as const;

  const currentRole = roles.find(r => r.id === role) || roles[0];
  const CurrentIcon = currentRole.icon;

  return (
    <div className="relative z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-background/50 backdrop-blur hover:border-accent/50 transition-colors"
        data-cursor="interactive"
      >
        <CurrentIcon className="w-4 h-4 text-accent" />
        <span className="text-xs font-mono hidden sm:inline-block">{currentRole.label}</span>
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
