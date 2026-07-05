import React from "react";
import { motion } from "motion/react";
import { Calendar, Shield, Cpu, Network, Database } from "lucide-react";

interface TimelineEvent {
  epoch: string;
  role: string;
  sector: string;
  description: string;
  specs: string[];
  systemLog: string;
}

export default function Timeline() {
  const epochs: TimelineEvent[] = [
    {
      epoch: "2024 - 2026 // CURRENT",
      role: "CREATOR & CREATIVE ARCHITECT",
      sector: "AETHER AI SYSTEMS & INTELLIGENCE CORE",
      description: "Directing development of immersive cognitive operating environments. Spearheaded WebGL/GLSL shader architectures, advanced real-time LLM integration hooks, and high-performance React pipeline layers.",
      specs: ["REACT 19", "THREEJS", "GEMINI SDK", "TAILWIND 4", "EXPRESS"],
      systemLog: "SYS_LOG // COG_ENGINE: ACTIVE // COHERENCE 98.4%",
    },
    {
      epoch: "2022 - 2024",
      role: "SENIOR COGNITIVE DEVELOPER",
      sector: "DECENTRALIZED GRID DATABASES & WEB3 SECTOR",
      description: "Engineered ultra-high-speed decentralized dashboard visualizers and WebGL cryptographic node systems. Optimized memory buffers and utilized Web Assembly (WASM) compilers to reduce rendering overhead.",
      specs: ["TYPESCRIPT", "WEBGL", "WASM", "RUST", "ETHERS.JS"],
      systemLog: "SYS_LOG // NET_LINK: NOMINAL // SHADER_STABILITY: 100%",
    },
    {
      epoch: "2020 - 2022",
      role: "FULL-STACK CREATIVE CODER",
      sector: "AUTONOMOUS SYSTEM ORCHESTRATION & MICROSERVICES",
      description: "Developed modular multi-agent LLM routers and full-stack Express architectures. Built vector data indexes, automated pipeline runners, and designed fluid high-performance SVG animations.",
      specs: ["NODE.JS", "EXPRESS", "LANGCHAIN", "POSTGRESQL", "DOCKER"],
      systemLog: "SYS_LOG // DB_POOL: LINKED // CONCURRENCY: MATCHED",
    },
    {
      epoch: "2018 - 2020",
      role: "ENGINEERING COMMENCEMENT",
      sector: "SYSTEMS ARCHITECTURE & PROCEDURAL GRAPHICS",
      description: "Initiated development of secure database clusters, multi-threaded server nodes, and foundational procedural 3D raycasters. Focused on system complexity and memory management.",
      specs: ["C++", "GLSL", "LINUX", "COMPILER_ALGORITHMS"],
      systemLog: "SYS_LOG // ROOT_INIT: COMPLETE // CACHE_FLUSH: OK",
    }
  ];

  return (
    <div id="timeline-section" className="space-y-8 glass-panel p-6 border border-white/10 cyber-corners">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[9px] text-[#00E5FF] font-bold tracking-widest uppercase">
            TEMPORAL_COHERENCE_CHRONICLE
          </span>
          <h2 className="font-sans font-bold text-lg text-[#7CF7FF] tracking-wider mt-1">
            CREATOR SYSTEM MILESTONES
          </h2>
        </div>
        <div className="font-mono text-[9px] text-[#6DFF94] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#6DFF94] animate-ping" />
          <span>EPOCH DRIFT CORRECTED // TLS_SECURE</span>
        </div>
      </div>

      {/* Main vertical timeline construct */}
      <div className="relative mt-8 px-2 md:px-6">
        
        {/* Continuous glowing center line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#00E5FF] via-[#6D5BFF] to-transparent" />

        {/* Timeline checkpoints */}
        <div className="space-y-12">
          {epochs.map((event, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={event.epoch}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col md:flex-row items-start md:justify-between w-full"
              >
                {/* 1. Timeline center pulsing node dot */}
                <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-[7px] z-10">
                  <div className="w-4 h-4 rounded-full bg-[#05070A] border-2 border-[#00E5FF] flex items-center justify-center relative shadow-lg shadow-[#00E5FF]/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
                  </div>
                </div>

                {/* 2. Side spacing for timeline layout mapping */}
                <div className={`w-full md:w-[45%] pl-10 md:pl-0 ${isLeft ? "md:text-right" : "md:order-last md:text-left"}`}>
                  
                  {/* Event epoch year badge */}
                  <span className="font-mono text-[10px] bg-[#6D5BFF]/15 border border-[#6D5BFF]/30 text-[#7CF7FF] px-2.5 py-1 rounded-md font-bold tracking-widest uppercase">
                    {event.epoch}
                  </span>

                  {/* Sector Title details */}
                  <h3 className="font-sans font-bold text-base text-white mt-3.5 tracking-wider">
                    {event.role}
                  </h3>
                  <p className="font-mono text-[9px] text-[#00E5FF]/60 uppercase tracking-widest mt-1">
                    {event.sector}
                  </p>

                  <p className="font-sans font-light text-white/70 text-xs leading-relaxed mt-3">
                    {event.description}
                  </p>

                  {/* Systems spec tags */}
                  <div className={`flex flex-wrap gap-1 mt-4 ${isLeft ? "md:justify-end" : "md:justify-start"}`}>
                    {event.specs.map((spec) => (
                      <span key={spec} className="font-mono text-[8px] bg-white/5 border border-white/5 text-white/40 px-2 py-0.5 rounded">
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Diagnostics label */}
                  <div className={`mt-3.5 font-mono text-[8px] text-white/30 border-t border-white/5 pt-2 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                    {event.systemLog}
                  </div>

                </div>

                {/* 3. Empty opposite column spacing on desktop */}
                <div className="hidden md:block w-[45%]" />

              </motion.div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
