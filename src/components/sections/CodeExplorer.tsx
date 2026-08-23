"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, FileJson, FileCode2, Terminal as TerminalIcon } from "lucide-react";

const files = [
  {
    name: "page.tsx",
    icon: FileCode2,
    color: "text-blue-400",
    content: `export default function Home() {
  return (
    <main className="min-h-screen relative">
      <InteractiveGridBackground />
      <Navbar />
      <Hero />
      {/* 
        Role-based rendering determines
        what features to show the user 
      */}
      <RoleBasedFeatures />
    </main>
  );
}`
  },
  {
    name: "useRole.ts",
    icon: FileCode2,
    color: "text-blue-400",
    content: `import { create } from 'zustand';

interface RoleState {
  role: 'developer' | 'recruiter' | 'manager';
  setRole: (role: 'developer' | 'recruiter' | 'manager') => void;
}

export const useRoleStore = create<RoleState>((set) => ({
  role: 'developer',
  setRole: (role) => set({ role }),
}));`
  },
  {
    name: "package.json",
    icon: FileJson,
    color: "text-yellow-400",
    content: `{
  "name": "portfolio-2026",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "latest",
    "tailwind-merge": "^2.0.0"
  }
}`
  }
];

export default function CodeExplorer() {
  const [activeFile, setActiveFile] = useState(0);

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <Code2 className="w-6 h-6 text-accent" />
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Code Explorer</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-border rounded-xl bg-surface/80 backdrop-blur-md overflow-hidden shadow-2xl flex flex-col md:flex-row h-[400px]"
        >
          {/* Sidebar */}
          <div className="w-full md:w-48 border-b md:border-b-0 md:border-r border-border bg-background/50 flex flex-col">
            <div className="p-4 text-xs font-mono text-secondary uppercase tracking-wider border-b border-border">
              Explorer
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              {files.map((file, idx) => {
                const Icon = file.icon;
                return (
                  <button
                    key={file.name}
                    onClick={() => setActiveFile(idx)}
                    className={`w-full flex items-center gap-2 px-4 py-1.5 text-sm font-mono transition-colors ${
                      activeFile === idx ? "bg-accent/10 text-primary" : "text-secondary hover:text-primary hover:bg-white/5"
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${file.color}`} />
                    {file.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 flex flex-col bg-[#0d0d0d]">
            <div className="flex bg-[#1a1a1a] overflow-x-auto border-b border-border">
              {files.map((file, idx) => {
                const Icon = file.icon;
                return (
                  <button
                    key={file.name}
                    onClick={() => setActiveFile(idx)}
                    className={`flex items-center gap-2 px-4 py-2 text-xs font-mono min-w-max transition-colors ${
                      activeFile === idx 
                        ? "bg-[#0d0d0d] text-primary border-t-2 border-t-accent" 
                        : "text-secondary hover:bg-[#151515]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${file.color}`} />
                    {file.name}
                  </button>
                );
              })}
            </div>
            
            <div className="flex-1 p-4 overflow-auto custom-scrollbar relative">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={activeFile}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="font-mono text-sm leading-relaxed"
                >
                  <code className="text-gray-300">
                    {files[activeFile].content.split('\n').map((line, i) => (
                      <div key={i} className="table-row">
                        <span className="table-cell text-right pr-4 text-gray-600 select-none">{i + 1}</span>
                        <span className="table-cell whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </code>
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
