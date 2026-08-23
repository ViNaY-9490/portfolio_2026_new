"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Lab() {
  const [activeExp, setActiveExp] = useState<string>("computer-vision");

  const experiments = [
    {
      id: "computer-vision",
      title: "VISION EXPERIMENTS",
      description: "Using OpenCV and MediaPipe to parse human movement.",
      type: "Python / AI",
      component: (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-[#050505]">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
          {/* Mock bounding box tracking */}
          <div className="relative w-48 h-64 border border-accent/50 flex flex-col items-center justify-center group-hover:border-accent transition-colors duration-500">
             <div className="absolute top-2 left-2 text-[8px] font-mono text-accent">CONF: 0.98</div>
             <div className="w-16 h-16 border border-accent/30 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-1 h-1 bg-accent rounded-full"></div>
             </div>
             <div className="absolute bottom-1/4 w-full h-[1px] bg-accent/30 flex items-center justify-between px-2">
                <div className="w-2 h-2 border border-accent/50"></div>
                <div className="w-2 h-2 border border-accent/50"></div>
             </div>
          </div>
        </div>
      )
    },
    {
      id: "automation",
      title: "WORKFLOW AUTOMATION",
      description: "Connecting discrete APIs via n8n and Python scripts.",
      type: "Logic / Webhooks",
      component: (
        <div className="w-full h-full flex items-center justify-center relative bg-[#0a0a0a]">
          <div className="flex items-center space-x-8">
            <div className="w-12 h-12 border border-secondary flex items-center justify-center text-xs font-mono text-secondary relative group-hover:border-primary transition-colors">
              API
              <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-secondary group-hover:bg-primary transition-colors overflow-hidden">
                <div className="w-full h-full bg-accent -translate-x-full group-hover:animate-[scanline_1s_ease-in-out_infinite]" style={{ animationDirection: 'normal', animationName: 'slideRight' }}></div>
              </div>
            </div>
            <div className="w-16 h-16 border border-accent bg-accent/5 flex flex-col items-center justify-center text-[10px] font-mono text-accent shadow-[0_0_15px_rgba(255,255,255,0.05)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all">
              <span>n8n</span>
              <span>NODE</span>
            </div>
            <div className="w-12 h-12 border border-secondary flex items-center justify-center text-xs font-mono text-secondary relative group-hover:border-primary transition-colors">
              DB
              <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-[1px] bg-secondary group-hover:bg-primary transition-colors"></div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "game-loops",
      title: "GAME MECHANICS",
      description: "Building 2D physics and collision detection systems.",
      type: "Pygame",
      component: (
        <div className="w-full h-full flex items-end justify-center pb-8 bg-[#080808] relative">
          {/* Ground */}
          <div className="absolute bottom-8 w-3/4 h-[1px] bg-border"></div>
          {/* Bouncing block */}
          <div className="w-8 h-8 border border-primary bg-primary/10 mb-8 animate-bounce relative group-hover:border-accent transition-colors">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] font-mono text-secondary opacity-0 group-hover:opacity-100 transition-opacity">velY: -9.8</div>
          </div>
        </div>
      )
    },
    {
      id: "ui-motion",
      title: "UI MOTION",
      description: "Exploring state-driven animations and interaction.",
      type: "Framer Motion",
      component: (
        <div className="w-full h-full flex items-center justify-center bg-[#111]">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute w-full h-full border border-border rounded-sm group-hover:rotate-45 group-hover:scale-50 transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]"></div>
            <div className="absolute w-2/3 h-2/3 bg-primary/5 border border-primary/20 rounded-full group-hover:-rotate-90 group-hover:scale-150 transition-all duration-700 delay-100 ease-[cubic-bezier(0.87,0,0.13,1)]"></div>
            <div className="absolute w-2 h-2 bg-accent rounded-full group-hover:scale-[5] transition-all duration-500 delay-200"></div>
          </div>
        </div>
      )
    }
  ];

  const activeExperiment = experiments.find(e => e.id === activeExp) || experiments[0];

  return (
    <section id="lab" className="py-24 md:py-32 bg-[#050505] border-y border-border relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: 'linear-gradient(var(--color-primary) 1px, transparent 1px), linear-gradient(90deg, var(--color-primary) 1px, transparent 1px)',
        backgroundSize: '40px 40px'
      }}></div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
            07 / THE LAB
          </h2>
          <div className="h-[1px] w-12 bg-accent" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 min-h-[500px]">
          
          {/* Interactive Console Area */}
          <div className="w-full lg:w-2/3 border border-border bg-[#0a0a0a] relative group flex flex-col" data-cursor="experiment">
            {/* Top Bar */}
            <div className="h-8 border-b border-border flex items-center px-4 bg-[#111]">
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-border"></div>
                <div className="w-2 h-2 rounded-full bg-border"></div>
                <div className="w-2 h-2 rounded-full bg-border"></div>
              </div>
              <div className="mx-auto font-mono text-[10px] text-secondary tracking-widest">
                SYSTEM.EXEC({activeExperiment.id}.py)
              </div>
            </div>

            {/* Canvas */}
            <div className="flex-1 relative overflow-hidden">
              {activeExperiment.component}
              
              {/* Overlay stats */}
              <div className="absolute bottom-4 right-4 font-mono text-[10px] text-primary/30 text-right pointer-events-none">
                <div>FPS: 60.0</div>
                <div>MEM: 24MB</div>
                <div>STATE: ACTIVE</div>
              </div>
            </div>
          </div>

          {/* Selector Panel */}
          <div className="w-full lg:w-1/3 flex flex-col space-y-4">
            <h3 className="font-mono text-xs text-secondary tracking-widest uppercase mb-4">Select Experiment</h3>
            
            <div className="flex flex-col space-y-2">
              {experiments.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setActiveExp(exp.id)}
                  className={`text-left p-4 border transition-all duration-300 font-mono flex flex-col ${
                    activeExp === exp.id 
                    ? "border-accent bg-accent/5 text-primary" 
                    : "border-border bg-transparent text-secondary hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  <span className="text-sm tracking-wide mb-1">{exp.title}</span>
                  <span className="text-[10px] font-sans opacity-70">{exp.type}</span>
                </button>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <p className="font-sans text-sm text-secondary leading-relaxed font-light">
                {activeExperiment.description}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
