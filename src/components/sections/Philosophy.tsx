"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useRef } from "react";

export default function Philosophy() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section ref={ref} id="philosophy" className="py-24 md:py-32 bg-background relative border-t border-border overflow-hidden">
      {/* Decorative large typography */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none opacity-[0.03]"
      >
        <h2 className="font-display text-[15vw] md:text-[15vw] leading-[0.8] tracking-tighter">PHILOSOPHY</h2>
      </motion.div>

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
              className="relative group p-8 border border-border/50 bg-surface/30 hover:bg-surface hover:border-accent/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,255,255,0.05)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-accent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <div className="font-mono text-xs text-accent mb-6 opacity-50 font-bold tracking-widest">0{index + 1}</div>
              <h3 className="font-display text-2xl md:text-3xl leading-tight text-primary group-hover:text-accent transition-colors duration-500">
                {idea}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
