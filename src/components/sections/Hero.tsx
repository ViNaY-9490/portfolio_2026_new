"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, FileText } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30, clipPath: "inset(100% 0 0 0)" },
    show: { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-12 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-8 mt-8 lg:mt-0">
        
        {/* Left Column: Typography */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full lg:w-3/5 flex flex-col justify-center relative z-20"
        >
          <motion.h1
            variants={item}
            className="font-display font-medium leading-[0.9] tracking-tight mb-8 flex flex-col"
          >
            <span className="text-[54px] sm:text-[80px] md:text-[100px] lg:text-[140px] text-primary tracking-tighter hover:tracking-widest transition-all duration-700 cursor-default select-none flex flex-wrap justify-start overflow-hidden">
              {"VINAY".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 100, rotate: 15 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
            <span className="text-5xl sm:text-[40px] md:text-[50px] lg:text-[70px] text-secondary ml-1 lg:ml-2 mt-2 leading-[0.95]">
              KUMAR<br />REDDY
            </span>
          </motion.h1>

          <motion.h2
            variants={item}
            className="text-lg md:text-xl font-mono tracking-widest text-accent mb-6"
          >
            BUILDER. ENGINEER.
          </motion.h2>

          <motion.p
            variants={item}
            className="text-base md:text-lg text-primary/70 max-w-xl mb-8 font-sans font-light leading-relaxed"
          >
            B.Tech IT student at Vishnu Institute of Technology, building software across Python, web development, AI, automation, and real-world product engineering.
          </motion.p>

          <motion.div variants={item} className="mb-12 border-l-2 border-accent pl-4 flex flex-col justify-center">
            <p className="font-mono text-xs text-secondary mb-1">STATUS</p>
            <p className="font-sans text-sm font-medium text-primary">AVAILABLE FOR INTERNSHIPS, COLLABORATIONS, ENTRY-LEVEL ROLES</p>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <MagneticButton href="#work">
              <div className="group flex items-center justify-center space-x-2 bg-primary text-background px-8 py-4 rounded-sm font-medium transition-all duration-300 hover:px-10 cursor-none" data-cursor="interactive">
                <span>VIEW SELECTED WORK</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </div>
            </MagneticButton>
            
            <MagneticButton href="/mrvinayresume.pdf">
              <div className="group flex items-center justify-center space-x-3 border border-border bg-transparent text-primary px-8 py-4 rounded-sm font-medium hover:border-primary transition-all duration-300 relative overflow-hidden cursor-none" data-cursor="interactive">
                <span className="relative z-10">DOWNLOAD RESUME</span>
                <FileText className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity relative z-10 group-hover:-translate-y-1" />
                {/* Subtle sweep effect */}
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              </div>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Column: Interactive Portrait */}
        <motion.div
          className="w-full lg:w-2/5 flex justify-center lg:justify-end relative mt-8 lg:mt-0"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative group cursor-none w-[280px] h-[340px] md:w-[320px] md:h-[400px]" data-cursor="project">
            
            {/* Architectural Frame / Background */}
            <div className="absolute inset-0 border border-border translate-x-3 translate-y-3 transition-transform duration-700 ease-out group-hover:translate-x-0 group-hover:translate-y-0 opacity-50 group-hover:opacity-100"></div>
            
            {/* Image Container */}
            <div className="absolute inset-0 overflow-hidden bg-surface border border-border transition-transform duration-700 ease-out group-hover:scale-[1.02]">
              
              <img 
                src="https://github.com/ViNaY-9490/Dom_Assignments/blob/master/vinay.jpeg?raw=true" 
                alt="Vinay Kumar Reddy" 
                className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-luminosity opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-out"
              />
              
              {/* Grain / Noise */}
              <div className="absolute inset-0 opacity-15 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

              {/* Grid overlay (visible on hover) */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>

              {/* Scanline effect on hover */}
              <div className="absolute inset-x-0 h-[2px] bg-accent/40 opacity-0 group-hover:opacity-100 -translate-y-full group-hover:animate-scanline pointer-events-none"></div>
            </div>

            {/* Focus indicators (corners) visible on hover */}
            <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
            <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
            <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100"></div>

            {/* Dynamic Micro Data */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 font-mono text-[8px] tracking-widest text-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:-translate-x-2">
              LAT 16.5448 / LON 81.5212
            </div>
            
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 rotate-90 font-mono text-[8px] tracking-widest text-secondary opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-2">
              MODE / BUILD — YEAR / 2026
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
