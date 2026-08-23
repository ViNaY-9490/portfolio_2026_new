"use client";

import { motion } from "framer-motion";
import { Network, Server, Database, Globe, ArrowRight } from "lucide-react";

export default function SystemArchitecture() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="mb-16 max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <Network className="w-6 h-6 text-accent" />
            <h2 className="font-mono text-sm tracking-widest text-accent uppercase">System Architecture</h2>
          </div>
          <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
            How I Build <span className="text-secondary">Systems</span>
          </h3>
          <p className="font-sans text-secondary text-lg leading-relaxed">
            A high-level view of my preferred modern web architecture, optimized for scale, security, and developer experience.
          </p>
        </div>

        <div className="border border-border rounded-xl bg-surface/50 backdrop-blur-md p-8 md:p-16 shadow-2xl relative">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 relative z-10">
            
            {/* Client Node */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-6 border border-border bg-background rounded-xl w-full md:w-1/4 z-10 relative"
              data-cursor="interactive"
            >
              <Globe className="w-8 h-8 text-blue-400 mb-3" />
              <h4 className="font-mono font-bold text-primary mb-1">Client</h4>
              <span className="text-[10px] text-secondary text-center uppercase tracking-wider">Next.js / React</span>
            </motion.div>

            <ArrowRight className="w-6 h-6 text-border hidden md:block" />
            <div className="h-8 w-[1px] bg-border md:hidden" />

            {/* API Gateway Node */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-6 border border-accent/30 bg-accent/5 rounded-xl w-full md:w-1/4 z-10 relative shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              data-cursor="interactive"
            >
              <Network className="w-8 h-8 text-accent mb-3" />
              <h4 className="font-mono font-bold text-primary mb-1">Gateway</h4>
              <span className="text-[10px] text-secondary text-center uppercase tracking-wider">Edge / GraphQL</span>
            </motion.div>

            <ArrowRight className="w-6 h-6 text-border hidden md:block" />
            <div className="h-8 w-[1px] bg-border md:hidden" />

            {/* Services Node */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-6 border border-border bg-background rounded-xl w-full md:w-1/4 z-10 relative"
              data-cursor="interactive"
            >
              <Server className="w-8 h-8 text-purple-400 mb-3" />
              <h4 className="font-mono font-bold text-primary mb-1">Services</h4>
              <span className="text-[10px] text-secondary text-center uppercase tracking-wider">Node.js / Python</span>
            </motion.div>

            <ArrowRight className="w-6 h-6 text-border hidden md:block" />
            <div className="h-8 w-[1px] bg-border md:hidden" />

            {/* Database Node */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center p-6 border border-border bg-background rounded-xl w-full md:w-1/4 z-10 relative"
              data-cursor="interactive"
            >
              <Database className="w-8 h-8 text-green-400 mb-3" />
              <h4 className="font-mono font-bold text-primary mb-1">Database</h4>
              <span className="text-[10px] text-secondary text-center uppercase tracking-wider">PostgreSQL / Redis</span>
            </motion.div>

          </div>

          {/* Background connection lines (decorative) */}
          <div className="absolute top-1/2 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2 hidden md:block" />
        </div>
      </div>
    </section>
  );
}
