"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TestTube, RefreshCw } from "lucide-react";

export default function EngineeringPlayground() {
  const [particles, setParticles] = useState<number[]>(Array.from({ length: 9 }, (_, i) => i));

  const shuffle = () => {
    setParticles((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <TestTube className="w-6 h-6 text-accent" />
              <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Playground</h2>
            </div>
            <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
              Engineering <span className="text-secondary">Sandbox</span>
            </h3>
            <p className="font-sans text-secondary text-lg leading-relaxed">
              A space for interactive experiments, micro-interactions, and testing React state management with Framer Motion.
            </p>
          </div>
          <button 
            onClick={shuffle}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-primary border border-border px-6 py-3 rounded-full hover:border-accent hover:bg-accent/10 transition-all duration-300"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Shuffle State</span>
          </button>
        </div>

        <div className="border border-border rounded-xl bg-surface/50 backdrop-blur-md p-8 md:p-12 shadow-2xl flex flex-col items-center justify-center min-h-[400px]">
          <div className="grid grid-cols-3 gap-4">
            {particles.map((id, index) => (
              <motion.div
                key={id}
                layout
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20
                }}
                className={`w-20 h-20 md:w-28 md:h-28 rounded-2xl flex items-center justify-center font-mono text-2xl font-bold cursor-pointer shadow-lg
                  ${index % 3 === 0 ? 'bg-accent/20 text-accent border border-accent/50' : 
                    index % 3 === 1 ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 
                    'bg-purple-500/20 text-purple-400 border border-purple-500/50'}`}
                data-cursor="interactive"
              >
                {id + 1}
              </motion.div>
            ))}
          </div>
          <p className="mt-8 font-mono text-xs text-secondary text-center">
            * Layout animations handled by Framer Motion. Try clicking the shuffle button or hovering over the tiles.
          </p>
        </div>
      </div>
    </section>
  );
}
