"use client";

import { Brain, Lightbulb, Target, Layers } from "lucide-react";

const principles = [
  {
    icon: Target,
    title: "Start with the 'Why'",
    desc: "Before writing a single line of code, I strive to deeply understand the business problem and user needs. Technology is a tool to solve problems, not the goal itself."
  },
  {
    icon: Lightbulb,
    title: "Iterative Excellence",
    desc: "I believe in shipping fast to gather feedback, but never compromising on the foundation. Technical debt should be a conscious loan, not a default."
  },
  {
    icon: Layers,
    title: "Systems over Silos",
    desc: "A great product is greater than the sum of its parts. I architect solutions with the entire ecosystem in mind—from frontend performance to database scaling."
  }
];

export default function HowIThink() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <Brain className="w-6 h-6 text-accent" />
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Philosophy</h2>
        </div>
        
        <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-16 text-primary text-center">
          How I <span className="text-secondary">Think</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {principles.map((principle, idx) => {
            const Icon = principle.icon;
            return (
              <div 
                key={idx}
                className="flex flex-col items-start p-8 border border-border bg-surface/30 rounded-2xl hover:border-accent/50 transition-colors"
              >
                <div className="p-3 bg-background border border-border rounded-xl mb-6">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-display font-bold text-xl text-primary mb-4">{principle.title}</h4>
                <p className="font-sans text-secondary leading-relaxed text-sm">
                  {principle.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
