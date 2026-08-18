"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Achievements() {
  const achievements = [
    { label: "GITHUB", value: portfolioData.achievements.github },
    { label: "PROJECTS", value: portfolioData.achievements.projects },
    { label: "USERS", value: portfolioData.achievements.users },
    { label: "AWARDS", value: portfolioData.achievements.awards },
  ];

  return (
    <section className="py-24 bg-surface border-y border-border">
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
                04 / PROOF
              </h2>
              <div className="h-[1px] w-full bg-border" />
            </motion.div>
          </div>

          <div className="md:w-2/3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                >
                  <h4 className="font-mono text-xs text-secondary mb-3 tracking-widest">{item.label}</h4>
                  <p className="text-3xl font-display font-medium text-primary">{item.value}</p>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
            >
              <div>
                <h4 className="font-display text-xl mb-1">WANT THE FULL STORY?</h4>
                <p className="text-sm font-sans text-secondary">A detailed breakdown of my professional history.</p>
              </div>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center space-x-2 bg-primary text-background px-6 py-3 rounded-sm font-mono text-sm font-bold hover:bg-accent hover:text-white transition-all duration-300"
              >
                <span>DOWNLOAD RESUME ↗</span>
              </a>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
