"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import ProjectCard from "../projects/ProjectCard";

export default function SelectedWork() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
            THE BUILD / SELECTED WORK
          </h2>
          <div className="h-[1px] w-full bg-border" />
        </motion.div>

        <div className="space-y-32">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
