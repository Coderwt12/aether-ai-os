import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Layers, HardDrive, Layout, Brain, Zap, Sparkles, Sun, Network } from "lucide-react";
import { Skill } from "../types";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<"All" | "Core" | "Frontend" | "Systems">("All");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skillInventory: Skill[] = [
    { name: "NEURAL NETWORK ALGORITHMS", level: 98, category: "Core Intelligence", icon: "Brain" },
    { name: "REINFORCEMENT LEARNING", level: 92, category: "Core Intelligence", icon: "Zap" },
    { name: "REACT 19 / NEXT.JS PIPELINES", level: 96, category: "Frontend Architecture", icon: "Layout" },
    { name: "TAILWIND STYLE SYSTEMS", level: 98, category: "Frontend Architecture", icon: "Layers" },
    { name: "NODE.JS EXPRESS INFRASTRUCTURE", level: 88, category: "Quantum Systems", icon: "Cpu" },
    { name: "POSTGRESQL & FIRESTORE CLUSTERS", level: 85, category: "Quantum Systems", icon: "HardDrive" },
    { name: "THREE.JS HOLOGRAPHIC RENDERING", level: 90, category: "Creative Design", icon: "Sparkles" },
    { name: "WEBGL & GLSL PROCEDURAL SHADERS", level: 84, category: "Creative Design", icon: "Sun" },
  ];

  const categories = {
    All: skillInventory,
    Core: skillInventory.filter(s => s.category === "Core Intelligence"),
    Frontend: skillInventory.filter(s => s.category === "Frontend Architecture"),
    Systems: skillInventory.filter(s => s.category === "Quantum Systems"),
  };

  const currentSkills = categories[activeTab];

  // SVG coordinates for our interactive Synaptic Mesh map
  const nodePositions: { [key: string]: { x: number; y: number } } = {
    "NEURAL NETWORK ALGORITHMS": { x: 150, y: 70 },
    "REINFORCEMENT LEARNING": { x: 350, y: 70 },
    "REACT 19 / NEXT.JS PIPELINES": { x: 100, y: 220 },
    "TAILWIND STYLE SYSTEMS": { x: 230, y: 290 },
    "NODE.JS EXPRESS INFRASTRUCTURE": { x: 380, y: 220 },
    "POSTGRESQL & FIRESTORE CLUSTERS": { x: 480, y: 150 },
    "THREE.JS HOLOGRAPHIC RENDERING": { x: 260, y: 160 },
    "WEBGL & GLSL PROCEDURAL SHADERS": { x: 500, y: 270 },
  };

  // Synaptic linkage wire pathways
  const connections = [
    { from: "NEURAL NETWORK ALGORITHMS", to: "REINFORCEMENT LEARNING" },
    { from: "NEURAL NETWORK ALGORITHMS", to: "THREE.JS HOLOGRAPHIC RENDERING" },
    { from: "REINFORCEMENT LEARNING", to: "POSTGRESQL & FIRESTORE CLUSTERS" },
    { from: "THREE.JS HOLOGRAPHIC RENDERING", to: "WEBGL & GLSL PROCEDURAL SHADERS" },
    { from: "REACT 19 / NEXT.JS PIPELINES", to: "TAILWIND STYLE SYSTEMS" },
    { from: "REACT 19 / NEXT.JS PIPELINES", to: "THREE.JS HOLOGRAPHIC RENDERING" },
    { from: "NODE.JS EXPRESS INFRASTRUCTURE", to: "POSTGRESQL & FIRESTORE CLUSTERS" },
    { from: "NODE.JS EXPRESS INFRASTRUCTURE", to: "REACT 19 / NEXT.JS PIPELINES" },
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Brain": return <Brain className="h-4 w-4" />;
      case "Zap": return <Zap className="h-4 w-4" />;
      case "Layout": return <Layout className="h-4 w-4" />;
      case "Layers": return <Layers className="h-4 w-4" />;
      case "Cpu": return <Cpu className="h-4 w-4" />;
      case "HardDrive": return <HardDrive className="h-4 w-4" />;
      case "Sparkles": return <Sparkles className="h-4 w-4" />;
      case "Sun": return <Sun className="h-4 w-4" />;
      default: return <Cpu className="h-4 w-4" />;
    }
  };

  return (
    <div id="skills-section" className="space-y-8 cyber-corners glass-panel p-6 border border-white/10">
      
      {/* Top HUD Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[9px] text-[#00E5FF] font-bold tracking-widest uppercase">
            COGNITIVE INDEXING MODULE
          </span>
          <h2 className="font-sans font-bold text-lg text-[#7CF7FF] tracking-wider mt-1">
            CORE SYNAPSE CAPABILITIES
          </h2>
        </div>
        
        {/* Tab selectors */}
        <div className="flex flex-wrap gap-1.5 select-none">
          {(["All", "Core", "Frontend", "Systems"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg font-mono text-[9px] tracking-widest cursor-pointer uppercase transition-all duration-300 border ${
                activeTab === tab 
                  ? "bg-[#6D5BFF]/15 border-[#6D5BFF] text-[#7CF7FF] shadow-lg shadow-[#6D5BFF]/10" 
                  : "border-white/5 text-white/40 hover:text-white hover:border-white/10"
              }`}
            >
              {tab === "All" ? "ALL SCHEMAS" : `${tab.toUpperCase()} SECTORS`}
            </button>
          ))}
        </div>
      </div>

      {/* Main Dual View Section (Interactive Map + Detailed Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Interactive SVG Synaptic Mesh Network */}
        <div className="lg:col-span-7 border border-white/10 bg-[#05070a]/60 rounded-xl p-4 overflow-hidden relative">
          
          <div className="absolute top-3 left-3 z-10 font-mono text-[9px] text-[#00E5FF]/40 uppercase tracking-widest">
            SYNAPTIC_MAPPING_MATRIX
          </div>
          
          <div className="w-full aspect-[5/3] min-h-[250px] relative mt-4">
            <svg viewBox="0 0 600 350" className="w-full h-full">
              {/* Backing structural coordinates grid */}
              <defs>
                <pattern id="skillGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="1" />
                </pattern>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#6D5BFF" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#skillGrid)" />

              {/* Render structural connection wires */}
              {connections.map((conn, idx) => {
                const p1 = nodePositions[conn.from];
                const p2 = nodePositions[conn.to];
                if (!p1 || !p2) return null;
                
                // Highlight wire if hovered
                const isHighlighted = hoveredSkill === conn.from || hoveredSkill === conn.to;

                return (
                  <g key={idx}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={isHighlighted ? "url(#lineGrad)" : "rgba(255,255,255,0.06)"}
                      strokeWidth={isHighlighted ? 2 : 1}
                      className="transition-all duration-300"
                    />
                    {isHighlighted && (
                      <circle r="3" fill="#00E5FF">
                        <animateMotion
                          path={`M ${p1.x} ${p1.y} L ${p2.x} ${p2.y}`}
                          dur="1.5s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Render synapse nodes */}
              {skillInventory.map((skill) => {
                const pos = nodePositions[skill.name];
                if (!pos) return null;

                const isHovered = hoveredSkill === skill.name;
                const isSelectedTab = activeTab === "All" || skill.category.toLowerCase().includes(activeTab.toLowerCase().replace("systems", "quantum"));
                
                return (
                  <g
                    key={skill.name}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    className="cursor-pointer group select-none"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    style={{ opacity: isSelectedTab ? 1 : 0.2, transition: "opacity 0.4s" }}
                  >
                    {/* Pulsing outer aura if hovered */}
                    {isHovered && (
                      <circle
                        r="24"
                        fill="none"
                        stroke="#00E5FF"
                        strokeWidth="1.5"
                        strokeDasharray="4, 4"
                        className="animate-[spin_10s_linear_infinite]"
                      />
                    )}
                    <circle
                      r="16"
                      fill={isHovered ? "rgba(0, 229, 255, 0.15)" : "rgba(11, 17, 24, 0.85)"}
                      stroke={isHovered ? "#00E5FF" : "rgba(255, 255, 255, 0.12)"}
                      strokeWidth={isHovered ? 2 : 1}
                      className="transition-all duration-300"
                    />
                    
                    {/* SVG labels */}
                    <text
                      y="-22"
                      textAnchor="middle"
                      fill={isHovered ? "#7CF7FF" : "rgba(255, 255, 255, 0.6)"}
                      fontSize="7"
                      fontWeight="bold"
                      fontFamily="monospace"
                      letterSpacing="0.05em"
                      className="pointer-events-none transition-colors"
                    >
                      {skill.name.split(" ")[0]}
                    </text>
                    <circle
                      r="4"
                      fill={isHovered ? "#00E5FF" : "#6D5BFF"}
                      className="transition-all duration-300"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Holographic detail overlay popup */}
          <div className="mt-4 border-t border-white/5 pt-3 flex items-center justify-between font-mono text-[9px] text-white/30">
            <div>HOVER NODES TO QUERY COGNITIVE DEVIATION</div>
            <div className="flex items-center gap-1.5">
              <Network className="h-3 w-3 text-[#00E5FF]" />
              <span className="text-[#00E5FF] font-semibold">SYNAPSES_LINKED_STATE: NOMINAL</span>
            </div>
          </div>
        </div>

        {/* Right: Detailed Capabilities Cards (List View) */}
        <div className="lg:col-span-5 space-y-4">
          <AnimatePresence mode="popLayout">
            {currentSkills.map((skill, index) => {
              const isHovered = hoveredSkill === skill.name;

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className={`p-4 rounded-xl border transition-all duration-300 relative overflow-hidden ${
                    isHovered 
                      ? "bg-[#6D5BFF]/10 border-[#00E5FF]/40 shadow-lg shadow-[#00E5FF]/5" 
                      : "bg-[#0B1118]/40 border-white/5 hover:border-white/15"
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-md border ${
                        isHovered ? "bg-[#00E5FF]/10 border-[#00E5FF]/30 text-[#00E5FF]" : "bg-white/5 border-white/5 text-slate-400"
                      }`}>
                        {getIconComponent(skill.icon)}
                      </div>
                      <span className="font-mono text-[10px] font-bold text-white/90 tracking-wider">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#00E5FF] font-bold">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="h-1.5 bg-[#05070A] rounded-full overflow-hidden border border-white/5 relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#00E5FF] to-[#6D5BFF] rounded-full"
                    />
                  </div>

                  {/* Bottom tags */}
                  <div className="mt-2.5 flex justify-between items-center text-[8px] font-mono text-white/40">
                    <span className="uppercase">SECTOR: {skill.category}</span>
                    <span className={isHovered ? "text-[#6DFF94] font-semibold" : "text-white/30"}>
                      {isHovered ? "ACTIVE_STREAMING_NOMINAL" : "COHERENCE_OK"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
