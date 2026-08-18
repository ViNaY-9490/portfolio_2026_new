"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProjectType = {
  id: string;
  title: string;
  description: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  impact: string;
  year: string;
  github: string;
  demo: string;
  image: string;
};

export default function ProjectCard({ project, index }: { project: ProjectType; index: number }) {
  return (
    <motion.div
      id={project.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="group relative"
    >
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Project Info */}
        <div className="lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <div className="mb-8">
            <span className="font-mono text-xs text-secondary tracking-widest mb-4 block">
              PROJECT / 0{index + 1} — {project.year}
            </span>
            <h3 className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-4 group-hover:text-accent transition-colors duration-500">
              {project.title}
            </h3>
            <p className="text-xl font-sans font-light text-primary/80">
              {project.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-10">
            <div>
              <h4 className="font-mono text-xs text-secondary mb-2 uppercase">ROLE</h4>
              <p className="text-sm font-medium">{project.role}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs text-secondary mb-2 uppercase">IMPACT</h4>
              <p className="text-sm font-medium text-accent">{project.impact}</p>
            </div>
            <div className="col-span-2">
              <h4 className="font-mono text-xs text-secondary mb-2 uppercase">STACK</h4>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <li key={tech} className="text-xs font-mono border border-border px-2 py-1 rounded-sm text-secondary">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex space-x-6 mt-auto">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold flex items-center hover:text-accent transition-colors"
              >
                LIVE PROJECT <ArrowUpRight className="ml-1 w-3 h-3" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-bold flex items-center hover:text-accent transition-colors"
              >
                GITHUB <ArrowUpRight className="ml-1 w-3 h-3" />
              </a>
            )}
            <button className="font-mono text-xs font-bold flex items-center text-secondary hover:text-primary transition-colors">
              CASE STUDY <span className="ml-1 opacity-50 text-[10px]">[SOON]</span>
            </button>
          </div>
        </div>

        {/* Project Image / Visual */}
        <div className="lg:w-1/2 order-1 lg:order-2">
          <div 
            className="aspect-[4/3] bg-surface border border-border relative overflow-hidden flex items-center justify-center cursor-none"
            data-cursor="project"
          >
            {/* The actual image would go here. For now we use a styled placeholder that fits the Digital DNA vibe. */}
            <div className="absolute inset-0 bg-gradient-to-br from-background to-surface opacity-50 mix-blend-overlay"></div>
            
            <motion.div 
              className="text-center p-8 z-10"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            >
              <div className="font-mono text-sm text-secondary mb-2 opacity-50">INITIALIZING PREVIEW...</div>
              <div className="font-display text-2xl tracking-widest opacity-20">VISUAL DATA NOT FOUND</div>
            </motion.div>
            
            {/* Animated decorative grid */}
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              opacity: 0.2
            }}></div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
