"use client";

import { motion } from "framer-motion";
import { LineChart, Activity, Zap, Server, ShieldCheck, Gauge } from "lucide-react";

const metrics = [
  { label: "Performance", value: 99, color: "text-green-400" },
  { label: "Accessibility", value: 100, color: "text-green-400" },
  { label: "Best Practices", value: 100, color: "text-green-400" },
  { label: "SEO", value: 100, color: "text-green-400" }
];

const stats = [
  { label: "Global Uptime", value: "99.99%", icon: Activity, desc: "Last 90 days" },
  { label: "Avg Latency", value: "42ms", icon: Zap, desc: "Edge network" },
  { label: "Bundle Size", value: "128kb", icon: Server, desc: "Gzipped, optimized" },
  { label: "Security", value: "A+", icon: ShieldCheck, desc: "Mozilla Observatory" },
];

export default function PerformanceDashboard() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <LineChart className="w-6 h-6 text-accent" />
              <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Metrics & KPIs</h2>
            </div>
            <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4 text-primary">
              Performance <span className="text-secondary">Dashboard</span>
            </h3>
            <p className="font-sans text-secondary text-lg leading-relaxed">
              Engineering for scale means zero compromises on speed, accessibility, or security.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="border border-border bg-surface/50 backdrop-blur-sm p-6 rounded-2xl hover:border-accent/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-secondary uppercase tracking-wider">{stat.label}</span>
                  <Icon className="w-4 h-4 text-accent" />
                </div>
                <div className="font-display text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="font-sans text-xs text-secondary">{stat.desc}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-border bg-surface/50 backdrop-blur-sm p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8 justify-around"
        >
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <Gauge className="w-8 h-8 text-accent" />
            <div>
              <h4 className="font-display font-bold text-lg text-primary">Lighthouse Scores</h4>
              <p className="text-sm text-secondary">Simulated automated audit</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {metrics.map((metric, idx) => (
              <div key={metric.label} className="flex flex-col items-center">
                <div className="relative w-20 h-20 mb-3 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-border"
                      strokeWidth="3"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <motion.path
                      className={metric.color}
                      strokeWidth="3"
                      strokeDasharray={`${metric.value}, 100`}
                      stroke="currentColor"
                      fill="none"
                      initial={{ strokeDasharray: "0, 100" }}
                      whileInView={{ strokeDasharray: `${metric.value}, 100` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute font-mono font-bold text-lg">{metric.value}</span>
                </div>
                <span className="font-mono text-[10px] uppercase text-secondary tracking-wider text-center max-w-[80px]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
