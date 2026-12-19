"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { FEATURE_FLAGS } from "@/config/features";
import { GitBranch, Briefcase, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          <div className="lg:w-2/3">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-medium leading-[1.1] tracking-tight mb-8"
            >
              LET&apos;S BUILD<br />
              <span className="text-secondary">SOMETHING</span><br />
              USEFUL.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <a
                href={`mailto:${portfolioData.profile.email}`}
                className="inline-block group"
              >
                <div className="flex items-center space-x-4 border-b border-border pb-4 hover:border-accent transition-colors">
                  <span className="text-xl md:text-2xl font-mono text-primary group-hover:text-accent transition-colors">
                    GET IN TOUCH ↗
                  </span>
                </div>
              </a>
            </motion.div>
          </div>

          <div className="lg:w-1/3 flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-12"
            >
              <h3 className="font-mono text-xs text-secondary mb-4 tracking-widest uppercase">AVAILABLE FOR</h3>
              <ul className="space-y-2 text-sm font-medium">
                <li>Entry-level roles</li>
                <li>Internships</li>
                <li>Collaborations</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="font-mono text-xs text-secondary mb-6 tracking-widest uppercase">SOCIALS</h3>
              <ul className="flex flex-col space-y-4 text-sm font-mono">
                <li>
                  <a href={`mailto:${portfolioData.profile.email}`} className="group flex items-center space-x-3 text-secondary hover:text-accent transition-colors w-fit">
                    <div className="p-1.5 rounded-sm border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span>EMAIL</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </a>
                </li>
                <li>
                  <a href={portfolioData.profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center space-x-3 text-secondary hover:text-accent transition-colors w-fit">
                    <div className="p-1.5 rounded-sm border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <span>LINKEDIN</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </a>
                </li>
                <li>
                  <a href={portfolioData.profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center space-x-3 text-secondary hover:text-accent transition-colors w-fit">
                    <div className="p-1.5 rounded-sm border border-border group-hover:border-accent group-hover:bg-accent/10 transition-all duration-300">
                      <GitBranch className="w-4 h-4" />
                    </div>
                    <span>GITHUB</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
          
        </div>
        
        {/* Hidden easter egg hint (toggle FEATURE_FLAGS.SHOW_EASTER_EGG_HINT in src/config/features.ts) */}
        {FEATURE_FLAGS.SHOW_EASTER_EGG_HINT && (
          <div className="absolute bottom-8 right-12 opacity-5 font-mono text-[10px] pointer-events-none select-none text-right">
            <p>Type &apos;hello&apos;</p>
            <p>Press &apos;V&apos;</p>
            <p>Cmd+K: &apos;VINOVA&apos;</p>
          </div>
        )}
      </div>
    </section>
  );
}
