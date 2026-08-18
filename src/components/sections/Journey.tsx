"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useState } from "react";

export default function Journey() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section id="journey" className="py-24 md:py-32 bg-background relative border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
            02 / THE JOURNEY
          </h2>
          <div className="h-[1px] w-full bg-border" />
        </motion.div>

        <div className="relative max-w-5xl mx-auto w-full md:w-[80%]">
          {/* Main vertical timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-border md:-translate-x-1/2 z-0"></div>

          <div className="flex flex-col gap-12 md:gap-8">
            {portfolioData.education.map((edu, index) => {
              const isEven = index % 2 === 0;
              const isHovered = hoveredNode === edu.id;
              
              return (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative flex flex-col md:flex-row items-center w-full group"
                  onMouseEnter={() => setHoveredNode(edu.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Desktop Layout Helper Blocks */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'pr-12 text-right' : 'order-3 pl-12 text-left'}`}>
                    <div className="p-6 bg-surface border border-border transition-all duration-500 group-hover:border-accent/50 group-hover:-translate-y-1 relative z-20">
                      <h3 className="font-display text-xl text-primary mb-1">{edu.title}</h3>
                      <p className="font-sans text-sm text-secondary mb-3">{edu.institution}</p>
                      
                      <div className={`flex items-center gap-4 text-xs font-mono mb-4 ${isEven ? 'justify-end' : 'justify-start'}`}>
                        <span className="text-accent">{edu.score}</span>
                        <span className="text-secondary opacity-50">/</span>
                        <span className="text-secondary">{edu.year}</span>
                      </div>

                      {/* Reflection reveals on hover */}
                      <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: isHovered ? '100px' : '0px', opacity: isHovered ? 1 : 0 }}>
                        <div className="pt-4 border-t border-border mt-2 font-sans text-sm text-primary/80 italic">
                          &quot;{edu.reflection}&quot;
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center Node (Desktop) */}
                  <div className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-20 transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:scale-150`}></div>

                  {/* Connection Line (Desktop) */}
                  <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[2px] bg-accent/20 z-10 transition-all duration-700
                    ${isEven ? 'right-1/2 w-12 group-hover:bg-accent' : 'left-1/2 w-12 group-hover:bg-accent'}`}
                  ></div>

                  {/* Empty Spacer (Desktop) */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'order-3' : 'order-1'}`}></div>


                  {/* Mobile Layout (Visible only on small screens) */}
                  <div className="md:hidden relative w-full pl-12 group">
                    {/* Connection Line (Mobile) */}
                    <div className="absolute left-4 top-8 w-8 h-[2px] bg-border transition-colors duration-500 group-hover:bg-accent z-10"></div>

                    {/* Node Dot (Mobile) */}
                    <div className="absolute left-4 top-8 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-background border-2 border-primary z-20 transition-all duration-500 group-hover:bg-accent group-hover:border-accent group-hover:scale-150"></div>

                    <div className="p-6 bg-surface border border-border transition-all duration-500 group-hover:border-accent/50 relative z-20 w-full">
                      <h3 className="font-display text-xl text-primary mb-1">{edu.title}</h3>
                      <p className="font-sans text-sm text-secondary mb-3">{edu.institution}</p>
                      
                      <div className="flex items-center gap-4 text-xs font-mono mb-4">
                        <span className="text-accent">{edu.score}</span>
                        <span className="text-secondary opacity-50">/</span>
                        <span className="text-secondary">{edu.year}</span>
                      </div>

                      <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: isHovered ? '100px' : '0px', opacity: isHovered ? 1 : 0 }}>
                        <div className="pt-4 border-t border-border mt-2 font-sans text-sm text-primary/80 italic">
                          &quot;{edu.reflection}&quot;
                        </div>
                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
