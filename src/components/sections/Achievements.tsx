"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const number = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;

  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView || number <= 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const doneId = requestAnimationFrame(() => setCount(number));
      return () => cancelAnimationFrame(doneId);
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId = 0;

    const updateCounter = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * number));

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCounter);
      } else {
        setCount(number);
      }
    };

    frameId = requestAnimationFrame(updateCounter);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, number]);

  return (
    <span ref={ref} className="tabular-nums">
      {number > 0 ? count : ""}
      {suffix}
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
    <section id="achievements" className="py-24 bg-surface border-y border-border">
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
            {/* SIH 2026 Highlight Card */}
            {portfolioData.highlights.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className="mb-12 p-6 border border-accent/40 bg-background flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-accent uppercase">
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Achievement · {item.year}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-medium text-primary">
                    {item.rank}, {item.title}
                  </h3>
                  <p className="font-sans text-sm text-secondary">
                    {item.organization} — Built{" "}
                    <span className="text-primary font-medium">{item.projectName}</span>{" "}
                    ({item.projectSummary})
                  </p>
                </div>
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 shrink-0 px-4 min-h-[40px] border border-border hover:border-accent font-mono text-xs text-primary hover:text-accent transition-colors rounded-sm"
                  >
                    <span>SkillSync Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            ))}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                >
                  <h4 className="font-mono text-xs text-secondary mb-3 tracking-widest">
                    {item.label}
                  </h4>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-primary">
                    <AnimatedCounter value={item.value} />
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-16 p-8 relative overflow-hidden group border border-border hover:border-primary/40 transition-colors duration-500 bg-background"
            >
              <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <h4 className="font-display text-xl mb-1 group-hover:text-accent transition-colors duration-500">
                    WANT THE FULL STORY?
                  </h4>
                  <p className="text-sm font-sans text-secondary">
                    A detailed breakdown of my education, projects, and experience.
                  </p>
                </div>
                <a
                  href="/mrvinayresume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center space-x-2 bg-primary text-background px-6 min-h-[48px] rounded-sm font-mono text-sm font-bold hover:opacity-90 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10">DOWNLOAD RESUME ↗</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
