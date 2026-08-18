"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
                03 / EXPERIENCE
              </h2>
              <div className="h-[1px] w-full bg-border" />
            </motion.div>
          </div>

          <div className="md:w-2/3">
            <div className="space-y-20">
              {portfolioData.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative group"
                >
                  <div className="flex flex-col lg:flex-row lg:items-baseline gap-4 lg:gap-12 mb-6">
                    <div className="lg:w-1/4 font-mono text-sm text-secondary tracking-wider">
                      {exp.year}
                    </div>
                    <div className="lg:w-3/4">
                      <h3 className="text-2xl font-display font-medium text-primary mb-1 group-hover:text-accent transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-lg font-sans font-light text-secondary">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row gap-4 lg:gap-12">
                    <div className="lg:w-1/4"></div>
                    <div className="lg:w-3/4">
                      <ul className="space-y-4 mb-8">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex">
                            <span className="mr-4 text-accent font-mono mt-1 opacity-70">▹</span>
                            <span className="text-primary/90 leading-relaxed font-sans font-light">
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map(tech => (
                          <span key={tech} className="font-mono text-xs text-secondary bg-surface px-2 py-1 rounded-sm border border-border">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
