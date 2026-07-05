import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Cpu, Radio, Network, ArrowDown, Terminal as TermIcon, Shield, ChevronDown } from "lucide-react";
import Lenis from "lenis";

import BootSequence from "./components/BootSequence";
import GalaxyBackground from "./components/GalaxyBackground";
import ThreeCanvas from "./components/ThreeCanvas";
import Dashboard from "./components/Dashboard";
import AIAssistant from "./components/AIAssistant";
import Terminal from "./components/Terminal";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import RadarWidget from "./components/RadarWidget";
import NeuralNetwork from "./components/NeuralNetwork";
import Contact from "./components/Contact";

export default function App() {
  const [booted, setBooted] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "projects" | "skills" | "timeline" | "contact">("dashboard");
  const [globeExpanded, setGlobeExpanded] = useState(false);

  // Initialize smooth scrolling using Lenis after system is booted
  useEffect(() => {
    if (!booted) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [booted]);

  // Framer Motion reveal transitions
  const letterReveal = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  };

  const heroWord = "WELCOME TO AETHER".split(" ");

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-100 font-sans relative overflow-x-hidden select-none">
      
      {/* 1. Cinematic Boot Sequence Overlay */}
      <AnimatePresence>
        {!booted && (
          <motion.div
            key="boot"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50"
          >
            <BootSequence onComplete={() => setBooted(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Desktop OS Interface */}
      {booted && (
        <>
          {/* Animated space parallax particle backdrop */}
          <GalaxyBackground />

          {/* Grid visual scan line overlays */}
          <div className="fixed inset-0 grid-overlay pointer-events-none -z-5" />

          {/* Core HUD Header */}
          <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#05070A]/85 backdrop-blur-xl px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#00E5FF]/10 rounded-lg border border-[#00E5FF]/30 animate-pulse">
                <Brain className="h-5 w-5 text-[#00E5FF]" />
              </div>
              <div>
                <h1 className="font-sans font-bold tracking-widest text-base text-[#7CF7FF]">
                  AETHER AI COMMAND SYSTEM
                </h1>
                <p className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                  Beyond Intelligence. Beyond Interface.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono text-[10px]">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6DFF94] animate-ping" />
                <span className="text-[#6DFF94] font-semibold">NEURAL COHERENCE: OPTIMAL [99.2%]</span>
              </div>
              <div className="hidden md:block text-white/40">
                CREATOR AUTH: <span className="text-[#00E5FF] font-semibold uppercase">Kuldeep S. Rawat</span>
              </div>
            </div>
          </header>

          {/* 3. Massive Cinematic Hero Section */}
          <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 md:px-8 text-center border-b border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-radial-at-c from-[#00E5FF]/5 via-transparent to-transparent pointer-events-none" />
            
            {/* Tech tag marker */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 font-mono text-[10px] text-[#00E5FF] border border-[#00E5FF]/30 px-3.5 py-1.5 rounded-full bg-[#00E5FF]/5 uppercase tracking-[0.25em] font-semibold animate-pulse"
            >
              SECURE QUANTUM PROTOCOL LOADED
            </motion.div>

            {/* Headline with animated word reveal */}
            <h1 className="font-sans font-extrabold tracking-[0.25em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white flex flex-wrap justify-center gap-x-4 gap-y-2 select-none">
              {heroWord.map((word, wordIdx) => (
                <span key={wordIdx} className="overflow-hidden inline-block py-2">
                  <motion.span
                    custom={wordIdx}
                    initial="hidden"
                    animate="visible"
                    variants={letterReveal}
                    className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#7CF7FF] font-['Times_New_Roman']"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Glowing Holographic underline */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "160px", opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.8, ease: "easeOut" }}
              className="h-1 bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent my-6"
            />

            {/* Animated Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="font-mono text-sm sm:text-base text-[#7CF7FF]/80 tracking-[0.35em] uppercase font-light"
            >
              Beyond Intelligence. Beyond Interface.
            </motion.p>

            {/* Cybernetic telemetry badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 1.2, delay: 1.2 }}
              className="mt-12 hidden md:flex items-center gap-8 font-mono text-[9px] text-white/50"
            >
              <div>AUTH_LEVEL_1_OK</div>
              <div>•</div>
              <div>LOC_REF_GRID_MAPPED</div>
              <div>•</div>
              <div>SYNAPSE_DRIFT_0.00ms</div>
            </motion.div>

            {/* Action prompt down indicator */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.5, repeat: Infinity, repeatType: "reverse" }}
              className="absolute bottom-8 flex flex-col items-center gap-1 cursor-pointer font-mono text-[9px] text-white/30 hover:text-[#00E5FF] transition-colors"
              onClick={() => {
                window.scrollTo({
                  top: window.innerHeight * 0.85,
                  behavior: "smooth"
                });
              }}
            >
              <span>ACCESS COMMAND SYSTEMS</span>
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </section>

          {/* 4. Core Command Center Grid */}
          <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-12">
            
            {/* Bento Grid Top Layer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (Main Stage / Holographic Earth / Active Console Tabs) */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* 3D Holographic Earth Sphere Stage */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`glass-panel border border-white/10 relative overflow-hidden transition-all duration-500 ease-in-out ${
                    globeExpanded ? "h-[500px]" : "h-[340px]"
                  }`}
                >
                  {/* Stage markings */}
                  <div className="absolute top-4 left-4 z-20 font-mono text-[10px] text-[#00E5FF]/80 select-none pointer-events-none">
                    <span className="font-bold tracking-widest block text-white">COGNITION_SURFACE_STAGE</span>
                    <span className="text-white/40">ORBITAL DATA ACCUMULATION ACTIVE</span>
                  </div>

                  <button
                    onClick={() => setGlobeExpanded(!globeExpanded)}
                    className="absolute top-4 right-4 z-20 font-mono text-[9px] px-2.5 py-1 rounded border border-white/10 bg-[#05070A]/80 text-[#7CF7FF] hover:border-[#00E5FF]/40 cursor-pointer transition-colors"
                  >
                    {globeExpanded ? "COMPACT STAGE" : "EXPAND STAGE"}
                  </button>

                  <ThreeCanvas />
                </motion.div>

                {/* Sub-System Controller Navigation Tab Bar */}
                <div className="flex border-b border-white/10 pb-2 gap-2 overflow-x-auto select-none">
                  {(["dashboard", "projects", "skills", "timeline", "contact"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2.5 rounded-lg font-mono text-xs tracking-widest cursor-pointer uppercase transition-all duration-300 relative ${
                        activeTab === tab 
                          ? "text-[#00E5FF] font-bold" 
                          : "text-white/50 hover:text-white"
                      }`}
                    >
                      <span>{tab}</span>
                      {activeTab === tab && (
                        <motion.div 
                          layoutId="activeTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00E5FF] to-[#6D5BFF]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Switchable Panel Stage with scroll-view storytelling reveals */}
                <div className="min-h-[300px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                    >
                      {activeTab === "dashboard" && <Dashboard />}
                      {activeTab === "projects" && <Projects />}
                      {activeTab === "skills" && <Skills />}
                      {activeTab === "timeline" && <Timeline />}
                      {activeTab === "contact" && <Contact />}
                    </motion.div>
                  </AnimatePresence>
                </div>

              </div>

              {/* Right Column (Fixed AI Assistant & Terminal Control Deck) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Secure Shell Terminal */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Terminal />
                </motion.div>

                {/* Cognitive Coupler AI Chat Interface */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <AIAssistant />
                </motion.div>

              </div>

            </div>

            {/* Tactical Scan Sub-Grids Bento Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              
              {/* Sweeping Radar Scanner Widget */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <RadarWidget />
              </motion.div>

              {/* Drifting Synaptic Neural Network Node Graph */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <NeuralNetwork />
              </motion.div>

            </div>

          </main>

          {/* Footer marking */}
          <footer className="w-full border-t border-white/5 bg-[#05070A] py-12 px-4 text-center select-none mt-12">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] text-white/30">
              <div>
                AETHER SECURITY PROTOCOLS REGISTRY // ALL SYSTEMS OPERATIONAL
              </div>
              <div className="tracking-widest">
                TEMPORAL COUPLING ID: v4.12 // SECURE DATA SHIELD ACTIVE
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
