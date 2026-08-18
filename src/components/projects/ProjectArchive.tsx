"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function ProjectArchive() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-12 bg-surface/50 border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between py-6 border-b border-border/50 group cursor-none"
          data-cursor="interactive"
        >
          <div className="flex items-center space-x-4">
            <h3 className="font-display text-2xl text-primary group-hover:text-accent transition-colors">PROJECT ARCHIVE</h3>
            <span className="font-mono text-xs text-secondary bg-background px-2 py-1 border border-border">
              {portfolioData.archive.reduce((acc, curr) => acc + curr.items.length, 0)} EXPERIMENTS
            </span>
          </div>
          {isExpanded ? (
            <Minus className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
          ) : (
            <Plus className="w-5 h-5 text-secondary group-hover:text-primary transition-colors" />
          )}
        </button>

        <motion.div 
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="py-12 space-y-16">
            {portfolioData.archive.map((group, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="font-mono text-xl text-secondary md:col-span-1">{group.year}</div>
                <div className="md:col-span-3 space-y-4">
                  {group.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center py-4 border-b border-border/30 hover:border-accent/50 transition-colors group cursor-none" data-cursor="project">
                      <span className="font-display text-xl text-primary group-hover:text-accent transition-colors">{item.title}</span>
                      <span className="font-mono text-sm text-secondary">{item.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
