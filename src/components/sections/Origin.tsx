"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Origin() {
  return (
    <section id="origin" className="py-24 md:py-32 bg-surface/50 relative border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row md:justify-between items-start gap-16">
          
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="sticky top-32"
            >
              <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
                01 / ORIGIN
              </h2>
              <div className="h-[1px] w-12 bg-accent mb-8"></div>
            </motion.div>
          </div>

          <div className="md:w-2/3">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl md:text-5xl font-display font-medium leading-snug mb-12 text-primary"
            >
              &ldquo;I build software by turning curiosity into working systems.&rdquo;
            </motion.h3>

            <div className="space-y-8 font-sans font-light text-lg md:text-xl text-secondary leading-relaxed">
              {portfolioData.identity.story.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.3 + (index * 0.1) }}
                >
                  {paragraph}
                </motion.p>
              ))}
              {portfolioData.highlights[0] && (
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="border-l-2 border-accent pl-4 font-mono text-xs sm:text-sm text-primary/90 tracking-wide"
                >
                  Recent milestone: {portfolioData.highlights[0].rank},{" "}
                  {portfolioData.highlights[0].title},{" "}
                  {portfolioData.highlights[0].organization},{" "}
                  {portfolioData.highlights[0].year}.
                </motion.p>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
