"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, GitBranch } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ClientShowcase() {
  const shipped = portfolioData.featuredRepos.filter((r) =>
    ["lixorv", "build-club", "college-website", "livepulse"].includes(r.id)
  );

  const steps = [
    { step: "01", title: "Scope", text: "Clarify the problem, constraints, and what 'done' looks like." },
    { step: "02", title: "Build", text: "Ship clean, typed, responsive slices early so you can test real UI." },
    { step: "03", title: "Verify", text: "Check mobile widths, accessibility, performance, and edge cases." },
  ];

  return (
    <section id="shipped-work" className="py-20 md:py-24 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
              SHIPPED WEB PRODUCTS
            </h2>
            <div className="h-[1px] w-24 bg-accent mb-5" />
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-primary">
              Web platforms built end-to-end.
            </h3>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 min-h-[46px] bg-primary text-background font-mono text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap w-fit"
          >
            <span>Work with me</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {shipped.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group p-6 sm:p-8 border border-border bg-surface/50 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 rounded-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[10px] tracking-widest text-accent uppercase">
                    {proj.category}
                  </span>
                  <span className="font-mono text-[10px] text-secondary">{proj.repoName}</span>
                </div>
                <h4 className="font-display text-2xl font-medium text-primary mb-2 group-hover:text-accent transition-colors">
                  {proj.title}
                </h4>
                <p className="text-sm text-secondary leading-relaxed mb-5">
                  {proj.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 border border-border text-secondary rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60">
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-primary hover:text-accent transition-colors min-h-[36px]"
                >
                  <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Repository</span>
                </a>
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline min-h-[36px]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Process strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border pt-10">
          {steps.map((s) => (
            <div key={s.step} className="border-l border-border pl-5">
              <span className="font-mono text-xs text-accent">{s.step}</span>
              <h4 className="font-display text-lg text-primary mt-1 mb-1">{s.title}</h4>
              <p className="text-sm text-secondary leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
