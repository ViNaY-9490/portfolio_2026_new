"use client";

import { useRole } from "@/context/RoleContext";
import { ROLE_OPTIONS } from "@/components/ui/ModeBar";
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

  const currentRole =
    ROLE_OPTIONS.find((r) => r.id === role) || ROLE_OPTIONS[0];
  const CurrentIcon = currentRole.icon;

  return (
    <div ref={rootRef} className="relative z-50">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={`Viewing mode: ${currentRole.label}`}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 min-h-[40px] rounded-full border border-border bg-background/60 backdrop-blur hover:border-accent/50 transition-colors"
      >
        <CurrentIcon className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
        <span className="text-xs font-mono hidden sm:inline whitespace-nowrap">
          {currentRole.label}
        </span>
        <span className="text-[11px] font-mono sm:hidden uppercase">
          {currentRole.shortLabel}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2 w-56 bg-surface border border-border rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {ROLE_OPTIONS.map((r) => {
              const Icon = r.icon;
              const active = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setRole(r.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 min-h-[44px] text-xs font-mono text-left transition-colors ${
                    active
                      ? "bg-primary text-background font-bold"
                      : "hover:bg-white/5 text-secondary hover:text-primary"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
