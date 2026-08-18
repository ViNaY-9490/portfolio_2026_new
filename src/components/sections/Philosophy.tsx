"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-background relative border-t border-border overflow-hidden">
      {/* Decorative large typography */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
        <h2 className="font-display text-[15vw] leading-none whitespace-nowrap">PHILOSOPHY</h2>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
            08 / PHILOSOPHY
          </h2>
          <div className="h-[1px] w-full bg-border" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {portfolioData.philosophy.map((idea, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative group"
            >
              <div className="font-mono text-xs text-accent mb-4 opacity-50">0{index + 1}</div>
              <h3 className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight text-primary group-hover:text-accent transition-colors duration-500">
                {idea}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
