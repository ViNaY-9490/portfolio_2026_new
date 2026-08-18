"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mic, Share2, GitBranch, Hand, FileText } from "lucide-react";

export default function ProjectVisual({ projectId }: { projectId: string }) {
  if (projectId === "vinova") {
    return <VinovaVisual />;
  }
  if (projectId === "innoworks") {
    return <InnoworksVisual />;
  }
  if (projectId === "github-analyzer") {
    return <GithubAnalyzerVisual />;
  }
  if (projectId === "virtual-mouse") {
    return <VirtualMouseVisual />;
  }
  if (projectId === "pdf-chatbot") {
    return <PdfChatbotVisual />;
  }

  // Fallback
  return (
    <div className="flex flex-col items-center text-center p-8">
      <div className="font-mono text-sm text-secondary mb-2 opacity-50">INITIALIZING PREVIEW...</div>
      <div className="font-display text-2xl tracking-widest opacity-20">VISUAL DATA NOT FOUND</div>
    </div>
  );
}

// 1. VINOVA VISUAL
function VinovaVisual() {
  const nodes = [
    { id: 1, label: "VOICE INPUT", icon: <Mic className="w-4 h-4" />, desc: "Captures audio via STT" },
    { id: 2, label: "INTENT", desc: "Extracts core action" },
    { id: 3, label: "AI PROCESSING", desc: "Processes natural language" },
    { id: 4, label: "ROUTER", desc: "Maps to OS execution" },
    { id: 5, label: "SYSTEM ACTION", desc: "Runs local script" },
  ];

  const [activeNode, setActiveNode] = useState(1);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev % 5) + 1);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 z-10 w-full h-full bg-surface/30">
      <div className="w-full max-w-sm relative h-full flex flex-col items-center justify-between py-2 sm:py-6">
        {nodes.map((node, i) => {
          const isActive = activeNode === node.id;
          const isPast = activeNode > node.id;
          const isHovered = hoveredNode === node.id;
          return (
            <div 
              key={node.id} 
              className="relative w-full flex flex-col items-center group cursor-pointer"
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <motion.div 
                className={`w-full py-1.5 px-3 sm:py-2 sm:px-4 border ${isActive ? 'border-accent bg-accent/10 text-accent' : isPast ? 'border-primary/30 text-primary/70' : 'border-border text-secondary'} backdrop-blur-sm transition-all duration-500 rounded-sm flex justify-between items-center relative overflow-hidden`}
                animate={{
                  scale: isActive ? 1.02 : 1,
                  boxShadow: isActive ? "0 0 15px rgba(139, 92, 246, 0.15)" : "none"
                }}
              >
                <div className="flex items-center space-x-2 relative z-10">
                  {node.icon && <span className={`${isActive ? 'animate-pulse' : ''}`}>{node.icon}</span>}
                  <span className="font-mono text-[10px] sm:text-xs font-bold tracking-widest">{node.label}</span>
                </div>
                
                {/* Hover explanation */}
                <div className={`absolute right-2 text-[8px] sm:text-[10px] font-sans text-secondary italic transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                  {node.desc}
                </div>

                {isActive && <motion.div layoutId="pulse-vinova" className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent animate-ping absolute right-3" />}
              </motion.div>
              
              {/* Connector */}
              {i < nodes.length - 1 && (
                <div className="w-[1px] h-3 sm:h-4 bg-border relative">
                  {isPast && (
                    <motion.div 
                      className="absolute inset-0 bg-accent origin-top"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  )}
                  {/* Data traveling particle */}
                  {isActive && (
                    <motion.div
                      className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-accent rounded-full -left-[1px] sm:-left-[2px]"
                      initial={{ top: 0, opacity: 1 }}
                      animate={{ top: "100%", opacity: 0 }}
                      transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 2. INNOWORKS VISUAL
function InnoworksVisual() {
  const baseWorkflow = ["IDEA", "POST", "DISCOVER"];
  const [activeSteps, setActiveSteps] = useState(baseWorkflow);
  const [forks, setForks] = useState(0);
  const [collaborators, setCollaborators] = useState(0);

  const handleFork = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeSteps.includes("FORK")) setActiveSteps([...activeSteps, "FORK"]);
    setForks(f => f + 1);
  };

  const handleCollaborate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeSteps.includes("COLLABORATE")) setActiveSteps([...activeSteps, "COLLABORATE"]);
    setCollaborators(c => c + 1);
    
    // Auto ship after collaboration
    if (!activeSteps.includes("SHIP")) {
      setTimeout(() => setActiveSteps(prev => [...prev, "SHIP"]), 1000);
    }
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10 w-full h-full bg-[#0a0a0e]/80">
      
      {/* Workflow nodes */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {activeSteps.map((item, index) => (
          <motion.div 
            key={item + index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`flex items-center space-x-2 font-mono text-xs px-3 py-2 border rounded-sm border-primary text-primary`}
          >
            <span>{item}</span>
          </motion.div>
        ))}
      </div>

      {/* Interactive Controls */}
      <div className="flex space-x-4 mt-auto">
        <button 
          onClick={handleFork}
          className="group relative px-4 py-2 border border-accent bg-accent/10 text-accent font-mono text-xs hover:bg-accent hover:text-background transition-colors flex items-center"
        >
          <GitBranch className="w-3 h-3 mr-2" />
          CLICK TO FORK
          {forks > 0 && <span className="absolute -top-2 -right-2 bg-background border border-accent w-4 h-4 rounded-full flex items-center justify-center text-[8px] group-hover:text-accent">{forks}</span>}
        </button>

        <button 
          onClick={handleCollaborate}
          className="group relative px-4 py-2 border border-primary text-primary font-mono text-xs hover:bg-primary hover:text-background transition-colors flex items-center"
        >
          <Share2 className="w-3 h-3 mr-2" />
          COLLABORATE
          {collaborators > 0 && (
            <div className="absolute -top-4 right-1/2 translate-x-1/2 flex space-x-1">
              {Array.from({length: Math.min(collaborators, 3)}).map((_, i) => (
                <motion.div key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 rounded-full bg-accent" />
              ))}
            </div>
          )}
        </button>
      </div>

    </div>
  );
}

// 3. GITHUB ANALYZER VISUAL
function GithubAnalyzerVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6 z-10 w-full h-full">
      <div className="w-full h-full bg-background border border-border rounded-sm p-4 flex flex-col">
        <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-border">
          <GitBranch className="w-6 h-6 text-primary" />
          <div>
            <div className="font-mono text-xs text-primary font-bold">ViNaY-9490</div>
            <div className="font-sans text-[10px] text-secondary">50+ Repositories analyzed</div>
          </div>
        </div>
        
        <div className="flex-1 grid grid-cols-2 gap-4">
          <div className="bg-surface border border-border p-3 flex flex-col justify-center items-center">
            <span className="font-mono text-[10px] text-secondary mb-1">TOP LANGUAGE</span>
            <span className="font-display text-xl text-accent">Python</span>
          </div>
          <div className="bg-surface border border-border p-3 flex flex-col justify-center items-center">
            <span className="font-mono text-[10px] text-secondary mb-1">TOTAL COMMITS</span>
            <span className="font-display text-xl text-primary">1,240</span>
          </div>
          <div className="col-span-2 bg-surface border border-border p-3">
            <span className="font-mono text-[10px] text-secondary block mb-2">ACTIVITY GRAPH</span>
            <div className="flex space-x-1 h-8 items-end">
              {[4, 2, 8, 5, 10, 3, 7, 9, 6, 8, 4, 10, 5, 2, 7].map((h, i) => (
                <motion.div 
                  key={i} 
                  className="w-full bg-accent/40"
                  initial={{ height: 0 }}
                  animate={{ height: `${h * 10}%` }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. VIRTUAL MOUSE VISUAL
function VirtualMouseVisual() {
  const [position, setPosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition({
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 60
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-10 w-full h-full bg-surface">
      {/* Target area */}
      <div className="absolute inset-0 border-[4px] border-border/30 m-8 rounded-lg border-dashed"></div>
      
      <motion.div 
        className="absolute flex flex-col items-center"
        animate={{ left: `${position.x}%`, top: `${position.y}%` }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <Hand className="w-12 h-12 text-primary opacity-80" />
        <div className="font-mono text-[10px] text-accent mt-2 bg-background px-2 py-1 rounded-sm border border-border">TRACKING ACTIVE</div>
      </motion.div>
      
      {/* Grid lines tracing position */}
      <motion.div 
        className="absolute top-0 bottom-0 w-[1px] bg-accent/20"
        animate={{ left: `${position.x + 2}%` }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />
      <motion.div 
        className="absolute left-0 right-0 h-[1px] bg-accent/20"
        animate={{ top: `${position.y + 4}%` }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />
    </div>
  );
}

// 5. PDF CHATBOT VISUAL
function PdfChatbotVisual() {
  const [flow, setFlow] = useState<"python" | "n8n">("python");

  useEffect(() => {
    const interval = setInterval(() => {
      setFlow(prev => prev === "python" ? "n8n" : "python");
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center p-6 z-10 w-full h-full bg-background">
      <div className="w-full h-full flex flex-col">
        <div className="flex justify-center mb-6">
          <FileText className="w-10 h-10 text-primary" />
        </div>
        
        <div className="flex justify-between w-full relative flex-1">
          {/* Paths diverging */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-border -translate-x-1/2"></div>
          
          {/* Path 1: Python/Langchain */}
          <div className={`w-1/2 pr-4 flex flex-col items-end space-y-4 transition-opacity duration-500 ${flow === 'python' ? 'opacity-100' : 'opacity-20'}`}>
            <span className="font-mono text-[10px] text-accent border border-accent px-2 py-0.5">LANGCHAIN</span>
            <div className="text-[10px] font-mono text-secondary text-right border-r-2 border-primary pr-2">Document Parsing</div>
            <div className="text-[10px] font-mono text-secondary text-right border-r-2 border-primary pr-2">Chunking</div>
            <div className="text-[10px] font-mono text-secondary text-right border-r-2 border-primary pr-2">Vector DB</div>
          </div>
          
          {/* Path 2: n8n */}
          <div className={`w-1/2 pl-4 flex flex-col items-start space-y-4 transition-opacity duration-500 ${flow === 'n8n' ? 'opacity-100' : 'opacity-20'}`}>
             <span className="font-mono text-[10px] text-primary border border-primary px-2 py-0.5 bg-surface">n8n AUTOMATION</span>
            <div className="text-[10px] font-mono text-secondary text-left border-l-2 border-primary pl-2">Webhook Trigger</div>
            <div className="text-[10px] font-mono text-secondary text-left border-l-2 border-primary pl-2">API Extraction</div>
            <div className="text-[10px] font-mono text-secondary text-left border-l-2 border-primary pl-2">Automated Reply</div>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <div className="font-mono text-xs text-primary bg-surface py-2 border border-border">AI ANSWER GENERATED</div>
        </div>
      </div>
    </div>
  );
}
