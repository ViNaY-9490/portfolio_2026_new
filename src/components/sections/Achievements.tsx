"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, FileText, Trophy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

interface StatSpec {
  prefix?: string;
  target: number;
  suffix?: string;
  label: string;
}

function CountUpStat({ spec }: { spec: StatSpec }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setCount(spec.target));
      return () => cancelAnimationFrame(id);
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * spec.target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(spec.target);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, spec.target]);

  return (
    <span ref={ref} className="tabular-nums whitespace-nowrap">
      {spec.prefix || ""}
      {count}
      {spec.suffix || ""}
    </span>
  );
}

const STATS: StatSpec[] = [
  { target: 92, suffix: "%", label: "Diploma" },
  { target: 556, suffix: "/600", label: "SSC" },
  { prefix: "#", target: 2970, label: "POLYCET Rank" },
  { prefix: "#", target: 344, label: "ECET Rank" },
];

export default function Achievements() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const milestones = [
    { label: "SSC · State Board", meta: portfolioData.achievements.ssc },
    { label: "POLYCET · Entrance", meta: "#2970" },
    { label: "Diploma · Computer Engg", meta: "92%" },
    { label: "ECET · Entrance", meta: "#344" },
    { label: "B.Tech IT · VIT Bhimavaram", meta: "2026–Present" },
    { label: "Thoughtworks Apprenticeship", meta: "6 Months" },
    { label: "Internal SIH · SkillSync", meta: "6th Rank · 2026" },
  ];

  return (
    <section
      id="achievements"
      className="py-24 bg-surface border-y border-border"
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left column — sticky on desktop, moves above cards on mobile */}
          <div className="lg:w-1/3">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-mono text-sm tracking-widest text-secondary mb-4 uppercase">
                PROOF
              </h2>
              <div className="h-[1px] w-full bg-border mb-6" />

              <h3 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-primary mb-3">
                Results, not claims.
              </h3>
              <p className="font-sans text-sm text-secondary leading-relaxed mb-8 max-w-sm">
                Verified academic milestones, competitive rankings, industry
                training, and hackathon recognition — zero inflated metrics.
              </p>

              {/* Scroll-linked mini milestone checklist */}
              <div ref={timelineRef} className="relative pl-6">
                <div
                  aria-hidden="true"
                  className="absolute left-[7px] top-1.5 bottom-1.5 w-[1px] bg-border"
                />
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: lineScale, transformOrigin: "top" }}
                  className="absolute left-[7px] top-1.5 bottom-1.5 w-[1.5px] bg-accent"
                />

                <ul className="space-y-3.5">
                  {milestones.map((m) => (
                    <li
                      key={m.label}
                      className="relative flex items-baseline justify-between gap-3 text-xs font-mono"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[21px] top-1.5 w-2 h-2 rounded-full bg-background border border-accent"
                      />
                      <span className="text-primary/90 truncate">{m.label}</span>
                      <span className="text-secondary whitespace-nowrap shrink-0 tabular-nums">
                        {m.meta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right column — Stats + SIH Card + Resume CTA */}
          <div className="lg:w-2/3 flex flex-col gap-8">
            {/* Consistent 2x2 mobile / 4-col desktop stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="border border-border bg-background/80 p-4 sm:p-5 rounded-sm hover:border-primary/40 transition-colors min-w-0 overflow-hidden"
                >
                  <p className="font-display font-medium text-primary text-[clamp(1.35rem,2.1vw,1.95rem)] leading-none mb-2.5">
                    <CountUpStat spec={stat} />
                  </p>
                  <p className="font-mono text-[11px] text-secondary tracking-wider uppercase whitespace-nowrap">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* SIH 2026 Highlight Card */}
            {portfolioData.highlights.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="group relative overflow-hidden p-6 sm:p-8 border border-accent/40 hover:border-accent bg-background rounded-sm transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-accent/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
                <div className="relative z-10 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-widest uppercase">
                    <span className="inline-flex items-center gap-1.5 text-accent">
                      <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                      Achievement
                    </span>
                    <span className="px-2 py-0.5 rounded-full border border-border text-secondary text-[10px]">
                      {item.year}
                    </span>
                  </div>
                  <h4
                    data-cursor="text"
                    className="font-display text-xl sm:text-2xl font-medium text-primary leading-snug"
                  >
                    {item.rank}, {item.title}
                  </h4>
                  <p className="font-sans text-sm text-secondary leading-relaxed">
                    {item.organization} — Built{" "}
                    <span className="text-primary font-medium">
                      {item.projectName}
                    </span>{" "}
                    ({item.projectSummary})
                  </p>
                </div>
                {item.repoUrl && (
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex items-center justify-center gap-2 shrink-0 px-5 min-h-[44px] border border-border hover:border-accent bg-surface font-mono text-xs text-primary hover:text-accent transition-colors rounded-sm whitespace-nowrap"
                  >
                    <span>SkillSync Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </motion.div>
            ))}

            {/* Download Resume CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 sm:p-8 border border-border hover:border-primary/40 transition-colors duration-300 bg-background rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
            >
              <div>
                <h4 className="font-display text-xl text-primary mb-1">
                  Want the full story?
                </h4>
                <p className="text-sm font-sans text-secondary">
                  A concise PDF covering my education, Thoughtworks training, and builds.
                </p>
              </div>
              <a
                href="/mrvinayresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-background px-6 min-h-[48px] rounded-sm font-mono text-xs sm:text-sm font-bold hover:opacity-90 transition-all duration-300 whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>DOWNLOAD RESUME</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
