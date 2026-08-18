"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Identity() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          
          {/* Section Header */}
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
                01 / IDENTITY
              </h2>
              <div className="h-[1px] w-full bg-border" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="md:w-2/3">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-display font-medium leading-snug mb-16"
            >
              {portfolioData.identity.intro}
            </motion.h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h4 className="font-mono text-xs text-secondary mb-2 tracking-wider">LOCATION</h4>
                <p className="text-sm font-medium">{portfolioData.profile.location}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h4 className="font-mono text-xs text-secondary mb-2 tracking-wider">EXPERIENCE</h4>
                <p className="text-sm font-medium">5+ Years</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h4 className="font-mono text-xs text-secondary mb-2 tracking-wider">FOCUS</h4>
                <ul className="text-sm font-medium space-y-1">
                  {portfolioData.identity.focus.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h4 className="font-mono text-xs text-secondary mb-2 tracking-wider">LEARNING</h4>
                <ul className="text-sm font-medium space-y-1">
                  {portfolioData.identity.learning.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
