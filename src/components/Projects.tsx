import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Cpu, Database, Eye, Globe, Code, Layers } from "lucide-react";
import { Project } from "../types";

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "AI" | "Web3" | "Fullstack">("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const projectList: Project[] = [
    {
      id: "p1",
      title: "AETHER OPERATING COMMAND",
      description: "A secure, cognitive operating system hub featuring an interactive WebGL planet, real-time diagnostic grids, and direct quantum synapse bridges built on Gemini API protocols.",
      tech: ["React 19", "Three.js", "Express", "Vite", "Gemini API", "Tailwind CSS"],
      link: "https://github.com/Coderwt12",
      category: "AI",
      status: "active"
    },
    {
      id: "p2",
      title: "NEXUS QUANTUM ORBITER",
      description: "An high-speed real-time decentralized ledger visualizer displaying cryptographic nodes orbiting on dynamic orbital vectors, utilizing advanced WebGL shader materials.",
      tech: ["TypeScript", "WebGL", "Rust", "WASM", "Ethers.js"],
      link: "https://github.com/Coderwt12",
      category: "Web3",
      status: "completed"
    },
    {
      id: "p3",
      title: "SYNAPSE MULTI-AGENT SWARM",
      description: "A serverless LLM router orchestration engine deploying multiple parallel autonomous workers synchronized on a centralized state lattice for complex automated tasks.",
      tech: ["Node.js", "LangChain", "FastAPI", "PostgreSQL", "Docker"],
      link: "https://github.com/Coderwt12",
      category: "AI",
      status: "classified"
    },
    {
      id: "p4",
      title: "SPECTRA GRAPHICS PIPELINE",
      description: "High fidelity browser-based raycaster and lighting synthesizer showcasing procedural nebula models, orbital path systems, and light scattering simulations.",
      tech: ["Three.js", "GLSL Shaders", "GSAP", "React 19"],
      link: "https://github.com/Coderwt12",
      category: "Creative",
      status: "completed"
    }
  ];

  const filteredProjects = filter === "all" 
    ? projectList 
    : projectList.filter(p => p.category === filter);

  return (
    <div id="projects-section" className="space-y-8 glass-panel p-6 border border-white/10 cyber-corners">
      
      {/* Top filter bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[9px] text-[#00E5FF] font-bold tracking-widest uppercase">
            ENGINEERING_SHOWCASE_STAGE
          </span>
          <h2 className="font-sans font-bold text-lg text-[#7CF7FF] tracking-wider mt-1">
            CREATIVE PORTFOLIO SCHEMAS
          </h2>
        </div>
        
        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5 select-none">
          {(["all", "AI", "Web3", "Fullstack"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg font-mono text-[9px] tracking-widest cursor-pointer uppercase transition-all duration-300 border ${
                filter === cat 
                  ? "bg-[#00E5FF]/15 border-[#00E5FF] text-[#7CF7FF] shadow-lg shadow-[#00E5FF]/10" 
                  : "border-white/5 text-white/40 hover:text-white hover:border-white/10"
              }`}
            >
              {cat === "all" ? "ALL REGISTRIES" : `${cat.toUpperCase()} PROTOCOLS`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((p, index) => {
            const isHovered = hoveredId === p.id;

            return (
              <motion.div
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredId(p.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`p-6 rounded-xl border transition-all duration-500 relative flex flex-col justify-between overflow-hidden group ${
                  isHovered 
                    ? "bg-[#0B1118]/80 border-[#00E5FF]/40 shadow-xl shadow-[#00E5FF]/5 border-glow" 
                    : "bg-[#05070A]/40 border-white/5 hover:border-white/15"
                }`}
              >
                {/* Visual glass flare sweep effect on hover */}
                {isHovered && <div className="hologram-sweep" />}

                {/* Top Row header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#6D5BFF] font-bold tracking-[0.2em] uppercase">
                      SYSTEM_NODE // {p.category}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-md font-mono text-[8.5px] uppercase tracking-widest font-bold border ${
                      p.status === "active" 
                        ? "bg-[#00E5FF]/10 text-[#00E5FF] border-[#00E5FF]/30 animate-pulse" 
                        : p.status === "completed" 
                          ? "bg-[#6DFF94]/10 text-[#6DFF94] border-[#6DFF94]/30" 
                          : "bg-[#FF4D67]/10 text-[#FF4D67] border-[#FF4D67]/30"
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  {/* High contrast Title */}
                  <h3 className="font-sans font-bold tracking-wider text-white text-lg group-hover:text-[#7CF7FF] transition-colors duration-300">
                    {p.title}
                  </h3>

                  {/* Elegant descriptions */}
                  <p className="font-mono text-[11px] text-[#7CF7FF]/80 leading-relaxed font-light">
                    {p.description}
                  </p>
                </div>

                {/* Bottom tech specs */}
                <div className="mt-8 space-y-4">
                  
                  {/* Tech stack badge list */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="font-mono text-[8px] bg-[#05070A]/80 border border-white/5 text-white/50 px-2.5 py-1 rounded">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Deployment connection router link */}
                  <div className="border-t border-white/5 pt-3.5 flex justify-between items-center">
                    <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase">QUANTUM CORE LINK</span>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 font-mono text-[9px] text-[#00E5FF] hover:text-[#7CF7FF] font-bold tracking-wider transition-colors"
                    >
                      <span>ENGAGE SYSTEM CONNECT</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </div>
  );
}
