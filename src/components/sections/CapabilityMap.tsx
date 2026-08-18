"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { ArrowRight } from "lucide-react";

export default function CapabilityMap() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  // Find projects that use the hovered tech
  const relatedProjects = hoveredTech
    ? portfolioData.projects.filter((p) => p.technologies.includes(hoveredTech))
    : [];

  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-2/3">
            <h2 className="font-mono text-sm tracking-widest text-secondary mb-12 uppercase">
              06 / SYSTEM (CAPABILITY MAP)
            </h2>

            <div className="space-y-16">
              {portfolioData.skills.map((category) => (
                <div key={category.category} className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <h3 className="font-mono text-sm text-primary border-l-2 border-accent pl-3">
                      {category.category}
                    </h3>
                  </div>
                  <div className="md:col-span-2 grid grid-cols-2 gap-8">
                    {category.items.map((item) => (
                      <div key={item.name}>
                        <h4 className="font-sans text-secondary text-sm mb-3">{item.name}</h4>
                        <ul className="space-y-2">
                          {item.technologies.map((tech) => (
                            <li
                              key={tech}
                              className="font-mono text-sm cursor-none transition-colors duration-300 w-fit"
                              onMouseEnter={() => setHoveredTech(tech)}
                              onMouseLeave={() => setHoveredTech(null)}
                              data-cursor="technology"
                              style={{
                                color: hoveredTech === tech ? "var(--color-accent)" : "var(--color-primary)",
                                transform: hoveredTech === tech ? "translateX(4px)" : "none",
                              }}
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contextual Info Panel (desktop only) */}
          <div className="hidden lg:block lg:w-1/3 relative">
            <div className="sticky top-32 p-8 border border-border bg-background/50 backdrop-blur-sm h-[400px] flex flex-col">
              {hoveredTech ? (
                <motion.div
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  key={hoveredTech}
                  className="flex-1"
                >
                  <h4 className="font-mono text-xs text-secondary mb-4 uppercase">TECHNOLOGY</h4>
                  <p className="text-2xl font-display font-medium text-accent mb-8">{hoveredTech}</p>
                  
                  {relatedProjects.length > 0 ? (
                    <div>
                      <h4 className="font-mono text-xs text-secondary mb-4 uppercase">APPLIED IN</h4>
                      <ul className="space-y-4">
                        {relatedProjects.map(p => (
                          <li key={p.id} className="group">
                            <a href={`#${p.id}`} className="flex items-center space-x-2">
                              <span className="text-sm font-medium group-hover:text-primary text-secondary transition-colors">{p.title}</span>
                              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-accent" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="text-sm text-secondary italic">Core capability</p>
                  )}
                </motion.div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center">
                  <p className="font-mono text-xs text-secondary max-w-[200px]">
                    HOVER OVER A TECHNOLOGY TO SEE WHERE IT WAS APPLIED
                  </p>
                </div>
              )}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
