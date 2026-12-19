"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store";
import { useKeyPressEvent } from "react-use";
import { useRouter } from "next/navigation";
import { Search, Monitor, Code, FileText, Mail, Home } from "lucide-react";

export default function CommandPalette() {
  const { commandPaletteOpen, setCommandPaletteOpen, setVisualMode } = useAppStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Toggle command palette on Cmd+K or Ctrl+K
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [commandPaletteOpen, setCommandPaletteOpen]);

  useKeyPressEvent("Escape", () => {
    if (commandPaletteOpen) setCommandPaletteOpen(false);
  });

  useEffect(() => {
    if (commandPaletteOpen && inputRef.current) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [commandPaletteOpen]);

  const handleAction = (action: () => void) => {
    action();
    setCommandPaletteOpen(false);
  };

  const commands = [
    { name: "Go to Work", icon: <Monitor className="w-4 h-4" />, action: () => router.push("/#work") },
    { name: "Go to Origin", icon: <Code className="w-4 h-4" />, action: () => router.push("/#origin") },
    { name: "Go to Journey", icon: <Home className="w-4 h-4" />, action: () => router.push("/#journey") },
    { name: "Open Lab", icon: <Search className="w-4 h-4" />, action: () => router.push("/#lab") },
    { name: "Contact Vinay", icon: <Mail className="w-4 h-4" />, action: () => router.push("/#contact") },
    { name: "View VINOVA", icon: <Monitor className="w-4 h-4 text-accent" />, action: () => { setVisualMode("signal"); router.push("/#vinova"); } },
    { name: "Download Resume", icon: <FileText className="w-4 h-4" />, action: () => window.open("/mrvinayresume.pdf", "_blank") },
    { name: "Mode: Mono", icon: <Monitor className="w-4 h-4" />, action: () => setVisualMode("mono") },
    { name: "Mode: Grid", icon: <Monitor className="w-4 h-4" />, action: () => setVisualMode("grid") },
    { name: "Mode: Signal", icon: <Monitor className="w-4 h-4" />, action: () => setVisualMode("signal") },
    { name: "Mode: Default", icon: <Monitor className="w-4 h-4" />, action: () => setVisualMode("default") },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] px-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setCommandPaletteOpen(false)}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-xl bg-surface border border-border shadow-2xl rounded-sm overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-border">
              <Search className="w-4 h-4 text-secondary mr-3" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Filter commands"
                className="w-full bg-transparent py-4 outline-none font-mono text-sm text-primary placeholder:text-secondary/50"
                placeholder="Type a command or search..."
              />
              <div className="flex space-x-1">
                <span className="font-mono text-[10px] bg-border px-1.5 py-0.5 rounded-sm text-secondary">ESC</span>
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto py-2">
              <div className="px-2 font-mono text-xs text-secondary/70 mb-2 mt-2 px-4 uppercase tracking-widest">
                Actions
              </div>
              <ul className="px-2 pb-2">
                {filteredCommands.length === 0 ? (
                  <li className="px-4 py-6 font-mono text-xs text-secondary text-center">
                    No commands match &ldquo;{query}&rdquo;.
                  </li>
                ) : (
                  filteredCommands.map((cmd, idx) => (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => handleAction(cmd.action)}
                        className="w-full flex items-center px-4 py-3 text-left hover:bg-primary/10 rounded-sm group transition-colors"
                      >
                        <div className="text-secondary group-hover:text-primary transition-colors mr-3">
                          {cmd.icon}
                        </div>
                        <span className="font-mono text-sm text-secondary group-hover:text-primary transition-colors">
                          {cmd.name}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
