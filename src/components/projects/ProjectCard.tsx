"use client";

import { motion } from "framer-motion";
import { GitBranch, ExternalLink, FileText } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import ProjectVisual from "./ProjectVisual";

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
          <div className="mb-8 transition-transform duration-700 ease-out group-hover:translate-x-2">
            <span className="font-mono text-xs text-secondary tracking-widest mb-4 block transition-colors duration-500 group-hover:text-primary">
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

          <div className="flex flex-wrap gap-4 mt-auto pt-6 border-t border-border/50">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 font-mono text-xs font-bold text-primary hover:text-accent transition-all duration-300 border border-border hover:border-accent bg-surface px-4 py-2 rounded-sm"
              >
                <ExternalLink className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                <span>LIVE PROJECT</span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 font-mono text-xs font-bold text-primary hover:text-accent transition-all duration-300 border border-border hover:border-accent bg-surface px-4 py-2 rounded-sm"
              >
                <GitBranch className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>GITHUB</span>
              </a>
            )}
            {portfolioData.uiFlags.showCaseStudySoon && (
              <button
                type="button"
                className="group flex items-center space-x-2 font-mono text-xs font-bold text-secondary hover:text-primary transition-all duration-300 px-4 py-2"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>CASE STUDY <span className="opacity-50 text-[10px] ml-1">[SOON]</span></span>
              </button>
            )}
          </div>
        </div>

        {/* Project Image / Visual */}
        <motion.div 
          className="lg:w-1/2 order-1 lg:order-2"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="aspect-[4/3] bg-surface border border-border relative overflow-hidden flex items-center justify-center group/visual"
            data-cursor="project"
          >
            {/* Background texture (Parallax layer 1) */}
            <div className="absolute inset-0 bg-gradient-to-br from-background to-surface opacity-50 mix-blend-overlay transition-transform duration-700 ease-out group-hover:-translate-x-1"></div>
            
            {/* The interactive visual (Parallax layer 2) */}
            <div className="absolute inset-0 w-full h-full transition-transform duration-700 ease-out group-hover:translate-x-1 scale-[1.02]">
              <ProjectVisual projectId={project.id} />
            </div>
            
            {/* Animated decorative grid */}
            <div className="absolute inset-0 transition-opacity duration-500 opacity-20 group-hover/visual:opacity-10 pointer-events-none" style={{
              backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}></div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
