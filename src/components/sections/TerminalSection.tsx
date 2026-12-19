"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function TerminalSection() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<{ command: string; response: string | React.ReactNode }[]>([
    {
      command: "",
      response: (
        <span className="text-secondary">
          Welcome to Vinay&apos;s Terminal. Type <span className="text-accent font-bold">help</span> to see available commands.
        </span>
      )
    }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    
    let response: string | React.ReactNode = "";

    switch (cmd) {
      case "help":
        response = (
          <div className="flex flex-col space-y-1">
            <span>Available commands:</span>
            <span className="text-accent">whoami <span className="text-secondary ml-2">- display basic information</span></span>
            <span className="text-accent">skills <span className="text-secondary ml-2">- list technical skills</span></span>
            <span className="text-accent">contact <span className="text-secondary ml-2">- get contact info</span></span>
            <span className="text-accent">clear <span className="text-secondary ml-2">- clear the terminal output</span></span>
          </div>
        );
        break;
      case "whoami":
        response = "Naidu Vinay Kumar Reddy - Product Engineer, AI enthusiast, and UI/UX specialist.";
        break;
      case "skills":
        response = "React, Next.js, TypeScript, Python, Node.js, Tailwind CSS, Framer Motion, GCP, Docker.";
        break;
      case "contact":
        response = (
          <div>
            Email: <a href="mailto:mr.vinay9490@gmail.com" className="text-accent hover:underline">mr.vinay9490@gmail.com</a>
            <br />
            LinkedIn: <a href="https://linkedin.com/in/n-vinay-kumar-reddy" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">linkedin.com/in/n-vinay-kumar-reddy</a>
          </div>
        );
        break;
      case "clear":
        setOutput([]);
        setInput("");
        return;
      case "":
        break;
      default:
        response = `Command not found: ${cmd}. Type 'help' for a list of commands.`;
    }

    if (cmd !== "") {
      setOutput((prev) => [...prev, { command: input, response }]);
    }
    setInput("");
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10">
        <div className="flex items-center gap-3 mb-8">
          <TerminalIcon className="w-6 h-6 text-accent" />
          <h2 className="font-mono text-sm tracking-widest text-accent uppercase">Interactive Terminal</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-border rounded-xl bg-surface/80 backdrop-blur-md overflow-hidden shadow-2xl"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Header */}
          <div className="bg-border/50 px-4 py-2 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-4 font-mono text-[10px] text-secondary">visitor@vinay-portfolio:~</span>
          </div>

          {/* Terminal Body */}
          <div 
            ref={containerRef}
            className="p-6 font-mono text-sm text-primary h-[350px] overflow-y-auto"
          >
            {output.map((item, i) => (
              <div key={i} className="mb-4">
                {item.command && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-green-500">➜</span>
                    <span className="text-cyan-400">~</span>
                    <span>{item.command}</span>
                  </div>
                )}
                <div className="text-secondary">{item.response}</div>
              </div>
            ))}

            <form onSubmit={handleCommand} className="flex items-center gap-2">
              <span className="text-green-500">➜</span>
              <span className="text-cyan-400">~</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Terminal command input"
                placeholder="type help"
                className="flex-1 bg-transparent border-none outline-none text-primary placeholder:text-secondary/40"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
