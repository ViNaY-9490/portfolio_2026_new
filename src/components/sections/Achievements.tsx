"use client";

import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ value }: { value: string }) {
  // Extract number and suffix (like "50+", "10k+", "2")
  const match = value.match(/^(\d+)(.*)$/);
  const number = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && number > 0) {
      const duration = 2000;
      const startTime = performance.now();
      
      const updateCounter = (currentTime: number) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // easeOutQuart
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * number));
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          setCount(number);
        }
      };
      
      requestAnimationFrame(updateCounter);
    }
  }, [isInView, number]);

  return (
    <span ref={ref}>
      {number > 0 ? count : ""}{suffix}
    </span>
  );
}

export default function Achievements() {
  const achievements = [
    { label: "DIPLOMA", value: portfolioData.achievements.diploma },
    { label: "SSC", value: portfolioData.achievements.ssc },
    { label: "POLYCET", value: portfolioData.achievements.polycet },
    { label: "ECET", value: portfolioData.achievements.ecet },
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
                08 / PROOF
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
                  <p className="text-3xl md:text-4xl font-display font-medium text-primary">
                    <AnimatedCounter value={item.value} />
                  </p>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-16 p-8 relative overflow-hidden group border border-border hover:border-transparent transition-colors duration-500 bg-background"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-accent opacity-0 group-hover:opacity-20 animate-[scanline_3s_linear_infinite] pointer-events-none transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <h4 className="font-display text-xl mb-1 group-hover:text-accent transition-colors duration-500">WANT THE FULL STORY?</h4>
                  <p className="text-sm font-sans text-secondary">A detailed breakdown of my professional history.</p>
                </div>
                <a
                  href="/mrvinayresume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center space-x-2 bg-primary text-background px-6 py-3 rounded-sm font-mono text-sm font-bold hover:bg-accent hover:text-white transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">DOWNLOAD RESUME ↗</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
