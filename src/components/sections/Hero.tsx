"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ArrowDownRight, FileText } from "lucide-react";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={item} className="flex items-center space-x-3 mb-6">
            <div className="flex h-2 w-2 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </div>
            <span className="font-mono text-sm tracking-wider text-secondary uppercase">
              {portfolioData.profile.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-medium leading-[1.1] tracking-tight mb-6"
          >
            {portfolioData.profile.name}
            <br />
            <span className="text-secondary">{portfolioData.profile.title}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-lg md:text-2xl text-primary/80 max-w-2xl mb-12 font-sans font-light leading-relaxed"
          >
            {portfolioData.profile.valueProposition}
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group flex items-center justify-center space-x-2 bg-primary text-background px-8 py-4 rounded-sm font-medium hover:bg-accent hover:text-white transition-all duration-300"
            >
              <span>VIEW SELECTED WORK</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </a>
            
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center space-x-2 border border-border bg-transparent text-primary px-8 py-4 rounded-sm font-medium hover:border-primary transition-all duration-300"
            >
              <span>DOWNLOAD RESUME</span>
              <FileText className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
