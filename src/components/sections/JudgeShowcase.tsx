"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Trophy, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function JudgeShowcase() {
  const skillSync = portfolioData.featuredRepos.find((r) => r.id === "skill-sync");
  const buildClub = portfolioData.featuredRepos.find((r) => r.id === "build-club");
  const sih = portfolioData.highlights[0];

  return (
    <section id="hackathon-showcase" className="py-20 md:py-24 bg-background border-t border-border">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="mb-14">
          <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
            HACKATHON &amp; BUILDER PROOF
          </h2>
          <div className="h-[1px] w-full bg-border" />
        </div>

        {skillSync && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="p-6 sm:p-10 border border-accent/40 bg-surface/60 rounded-sm mb-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-widest">
                <Trophy className="w-4 h-4" aria-hidden="true" />
                <span>{sih ? `${sih.rank} · ${sih.title} · ${sih.year}` : "Featured Hackathon Build"}</span>
              </div>
              <span className="font-mono text-[11px] px-3 py-1 border border-border rounded-full text-secondary">
                {sih?.organization}
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-medium text-primary mb-3">
              {skillSync.title}
            </h3>
            <p className="text-base sm:text-lg text-secondary max-w-2xl mb-8">
              {skillSync.tagline}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 border-y border-border/70 py-6">
              <div>
                <h4 className="font-mono text-[11px] text-secondary uppercase tracking-widest mb-2">
                  Problem
                </h4>
                <p className="text-sm text-primary/85 leading-relaxed">{skillSync.problem}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] text-secondary uppercase tracking-widest mb-2">
                  Solution
                </h4>
                <p className="text-sm text-primary/85 leading-relaxed">{skillSync.solution}</p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] text-secondary uppercase tracking-widest mb-2">
                  Outcome
                </h4>
                <p className="text-sm text-primary leading-relaxed font-medium">{skillSync.outcome}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {skillSync.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 border border-border bg-background text-secondary rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={skillSync.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 min-h-[44px] bg-primary text-background font-mono text-xs font-bold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>Inspect SkillSync Repo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        )}

        {buildClub && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="p-6 sm:p-8 border border-border bg-surface/40 hover:border-primary/40 transition-colors rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] text-secondary uppercase tracking-widest mb-2">
                <Layers className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Community Platform</span>
              </div>
              <h3 className="font-display text-2xl font-medium text-primary mb-2">
                {buildClub.title}
              </h3>
              <p className="text-sm text-secondary max-w-xl mb-4">
                {buildClub.solution}
              </p>
              <div className="flex flex-wrap gap-2">
                {buildClub.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 border border-border text-secondary rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <a
              href={buildClub.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] border border-border hover:border-accent font-mono text-xs text-primary hover:text-accent transition-colors rounded-sm whitespace-nowrap shrink-0"
            >
              <span>View Build Club</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </motion.article>
        )}
      </div>
    </section>
  );
}
