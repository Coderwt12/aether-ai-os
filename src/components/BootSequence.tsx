import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Cpu, Activity, Database, Check, RefreshCw, Terminal, Volume2, VolumeX } from "lucide-react";

interface BootSequenceProps {
  onComplete: () => void;
}

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [bootStep, setBootStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [decryptCode, setDecryptCode] = useState("**********************");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [interactive, setInteractive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const targetCode = "AETHER_AUTH_LEVEL_1_OK";
  
  const bootMessages = [
    "ACQUIRING NEURAL SYNC...",
    "CALIBRATING COGNITIVE NODES...",
    "ESTABLISHING QUANTUM COUPLING...",
    "DECRYPTING SECURE VAULTS...",
    "SYNCHRONIZING PORTFOLIO LATTICE...",
    "INITIALIZING AETHER INTERFACE..."
  ];

  const subLogs = [
    "KERN_CORE // Clock drift resolved: -0.012ps",
    "MEM_MGR   // Allocation successful: 1.02TB Synapse cache",
    "NET_LNK   // SSL Socket bound: port 3000 -> secure proxy",
    "DECRYPT   // Cipher match: SHA-512-RSA-AES-256",
    "COGNITIVE // Neural density set to 14.2B parameter matrix",
    "AUDIO     // Synthesizer initialized: Web Audio API Active",
    "AETHER    // Decryption authorized. Handshake complete."
  ];

  // Sound generator helper using Web Audio API
  const playBeep = (freq: number, duration: number, type: OscillatorType = "sine", gainVal = 0.1) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      
      gainNode.gain.setValueAtTime(gainVal, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.warn("Audio Context blocked", e);
    }
  };

  // Play continuous pulse sound during progress ticks
  useEffect(() => {
    if (progress > 0 && progress < 100 && progress % 12 === 0) {
      playBeep(220 + progress * 2, 0.05, "sine", 0.03);
    }
  }, [progress]);

  // Handle steps logging
  useEffect(() => {
    if (bootStep < bootMessages.length) {
      const delay = 450 + Math.random() * 200;
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, bootMessages[bootStep]]);
        playBeep(587.33 + bootStep * 80, 0.15, "triangle", 0.05); // Elegant chimes as logs proceed
        setBootStep((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      setInteractive(true);
      playBeep(880, 0.3, "sine", 0.08);
      setTimeout(() => {
        playBeep(1109.73, 0.4, "sine", 0.08);
      }, 150);
    }
  }, [bootStep]);

  // Handle loading progress bar
  useEffect(() => {
    if (progress < 100) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          const increment = Math.floor(Math.random() * 6) + 3;
          const next = prev + increment;
          return next >= 100 ? 100 : next;
        });
      }, 110);
      return () => clearInterval(interval);
    }
  }, [progress]);

  // Decryption code flicker effect
  useEffect(() => {
    if (progress === 100) {
      setDecryptCode(targetCode);
      return;
    }
    
    const interval = setInterval(() => {
      let result = "";
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_@#%!$*&";
      // Lock characters progressively based on progress
      const lockedCharsCount = Math.floor((progress / 100) * targetCode.length);
      
      for (let i = 0; i < targetCode.length; i++) {
        if (i < lockedCharsCount) {
          result += targetCode[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDecryptCode(result);
    }, 50);

    return () => clearInterval(interval);
  }, [progress]);

  // Canvas visualizer rendering a futuristic pulsing cognitive core constructing itself
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    canvas.width = 300;
    canvas.height = 300;
    const cx = 150;
    const cy = 150;
    const maxRadius = 100;
    let angle = 0;

    const drawCore = () => {
      ctx.clearRect(0, 0, 300, 300);
      
      // Outer radar scanning lines
      ctx.strokeStyle = "rgba(0, 229, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius, 0, Math.PI * 2);
      ctx.arc(cx, cy, maxRadius * 0.7, 0, Math.PI * 2);
      ctx.arc(cx, cy, maxRadius * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      // Pulsing concentric indicator
      const pulseRadius = maxRadius * (0.4 + 0.6 * (progress / 100) * (0.9 + 0.1 * Math.sin(angle * 5)));
      ctx.strokeStyle = `rgba(0, 229, 255, ${0.1 + 0.25 * (progress / 100)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating dashed HUD lines
      ctx.strokeStyle = "rgba(109, 91, 255, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 15]);
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius * 0.85, angle, angle + Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]); // Reset

      // Synapse nodes mapping
      const nodeCount = 12;
      const activeNodesCount = Math.floor((progress / 100) * nodeCount);
      const points: Array<{ x: number; y: number }> = [];

      for (let i = 0; i < nodeCount; i++) {
        const theta = (i / nodeCount) * Math.PI * 2 + angle * 0.3;
        const r = maxRadius * 0.7;
        const nx = cx + r * Math.cos(theta);
        const ny = cy + r * Math.sin(theta);
        points.push({ x: nx, y: ny });

        if (i < activeNodesCount) {
          // Connected nodes glow cyan
          ctx.fillStyle = "#00E5FF";
          ctx.beginPath();
          ctx.arc(nx, ny, 4, 0, Math.PI * 2);
          ctx.fill();

          // Outer aura
          ctx.fillStyle = "rgba(0, 229, 255, 0.2)";
          ctx.beginPath();
          ctx.arc(nx, ny, 10, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Unconstructed nodes are faint white
          ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
          ctx.beginPath();
          ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw synapse connector linkages
      ctx.lineWidth = 0.8;
      for (let i = 0; i < activeNodesCount; i++) {
        for (let j = i + 1; j < activeNodesCount; j++) {
          // Draw connecting wires
          ctx.strokeStyle = `rgba(0, 229, 255, ${0.05 + 0.15 * (progress / 100)})`;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }

      // Draw center core engine
      const gradient = ctx.createRadialGradient(cx, cy, 2, cx, cy, 18);
      gradient.addColorStop(0, "#7CF7FF");
      gradient.addColorStop(0.3, "rgba(0, 229, 255, 0.8)");
      gradient.addColorStop(0.7, "rgba(109, 91, 255, 0.3)");
      gradient.addColorStop(1, "transparent");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();

      // Spinning center core star
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const offset = (i / 4) * Math.PI * 2 + angle * 2;
        ctx.moveTo(cx + 8 * Math.cos(offset), cy + 8 * Math.sin(offset));
        ctx.lineTo(cx + 25 * Math.cos(offset), cy + 25 * Math.sin(offset));
      }
      ctx.stroke();

      angle += 0.012;
      animId = requestAnimationFrame(drawCore);
    };

    drawCore();

    return () => cancelAnimationFrame(animId);
  }, [progress]);

  const handleActivate = () => {
    // Elegant system startup sound chords
    if (soundEnabled) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          
          // Cinematic sub bass sweep
          const osc1 = ctx.createOscillator();
          const gain1 = ctx.createGain();
          osc1.type = "sine";
          osc1.frequency.setValueAtTime(65.41, now); // C2 Sub
          osc1.frequency.exponentialRampToValueAtTime(130.81, now + 1.5); // ramp C3
          gain1.gain.setValueAtTime(0.6, now);
          gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
          osc1.connect(gain1);
          gain1.connect(ctx.destination);
          
          // Ethereal chord triad (Major C chord with 9th)
          const frequencies = [261.63, 329.63, 392.00, 587.33]; // C4, E4, G4, D5
          frequencies.forEach((f, index) => {
            const osc = ctx.createOscillator();
            const gainNode = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(f, now);
            osc.frequency.exponentialRampToValueAtTime(f * 2, now + 1.0 + index * 0.1);
            
            gainNode.gain.setValueAtTime(0.15, now);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
            
            osc.connect(gainNode);
            gainNode.connect(ctx.destination);
            
            osc.start(now);
            osc.stop(now + 2.6);
          });
          
          osc1.start(now);
          osc1.stop(now + 2.0);
        }
      } catch (e) {
        console.warn("Speech Context Blocked");
      }
    }

    // AI voice introduction speech
    try {
      if ('speechSynthesis' in window && soundEnabled) {
        window.speechSynthesis.cancel();
        // Spelled phonetically as "Cool-deep" for perfect articulation by standard English TTS engines
        const utterance = new SpeechSynthesisUtterance("Welcome back... Cool-deep.");
        const voices = window.speechSynthesis.getVoices();
        
        // Pick an elegant high-quality English voice if available
        const preferredVoice = voices.find(v => 
          v.lang.startsWith("en-") && 
          (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Microsoft") || v.name.includes("Samantha"))
        ) || voices.find(v => v.lang.startsWith("en-"));
        
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.rate = 0.90; // slightly paced for premium sci-fi clarity
        utterance.pitch = 1.05; // clear, elegant, highly intelligible frequency
        utterance.volume = 1.0;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn("Speech synthesis error", e);
    }

    onComplete();
  };

  return (
    <div id="boot-screen" className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070A] p-4 md:p-8 font-mono text-xs text-[#00E5FF] select-none overflow-hidden">
      
      {/* Visual cyber HUD lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_95%,rgba(0,229,255,0.015)_95%)] bg-[length:100%_10px] pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#6D5BFF]/3 via-transparent to-[#00E5FF]/3 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00E5FF]/2 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#6D5BFF]/2 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Futuristic floating sound button in the boot corner */}
      <button
        onClick={() => setSoundEnabled(!soundEnabled)}
        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/5 bg-[#0B1118]/60 hover:border-[#00E5FF]/30 transition-all duration-300 text-slate-400 hover:text-white"
      >
        {soundEnabled ? (
          <>
            <Volume2 className="h-4 w-4 text-[#00E5FF]" />
            <span className="text-[9px] uppercase tracking-widest font-semibold">AUDIO STATE: ACTIVE</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4 text-white/30" />
            <span className="text-[9px] uppercase tracking-widest font-semibold">AUDIO STATE: SILENT</span>
          </>
        )}
      </button>

      {/* Main Container */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#0B1118]/50 border border-white/10 p-6 md:p-10 rounded-2xl shadow-2xl relative backdrop-blur-2xl cyber-corners">
        
        {/* Left column: 3D-like cognitive core builder canvas */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative">
          <div className="absolute top-0 font-bold text-[10px] tracking-[0.2em] text-[#00E5FF]/60 uppercase">
            COG_CORE_ASSEMBLY_MATRIX
          </div>
          <div className="p-4 rounded-full border border-dashed border-white/5 bg-[#05070a]/40 relative mt-6">
            <canvas ref={canvasRef} className="w-[220px] h-[220px] md:w-[260px] md:h-[260px]" />
          </div>
          <div className="mt-4 font-mono text-[10px] text-[#00E5FF]/40 tracking-wider">
            SYNAPTIC LINKAGE: <span className="text-[#6DFF94] font-semibold">{progress}%</span>
          </div>
        </div>

        {/* Right column: detailed terminal data log & security decryptor */}
        <div className="md:col-span-7 space-y-6">
          
          {/* Header OS details */}
          <div className="border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <Cpu className="h-5 w-5 text-[#00E5FF] animate-pulse" />
              <div>
                <h1 className="font-sans font-bold tracking-[0.25em] text-lg text-[#7CF7FF]">
                  AETHER AI CORE V4.12
                </h1>
                <p className="text-[9px] text-[#00E5FF]/50 uppercase tracking-[0.15em] mt-0.5">
                  Quantum Sentient Shell // Author: Kuldeep Rawat
                </p>
              </div>
            </div>
          </div>

          {/* Core process steps */}
          <div className="space-y-2 min-h-[120px] max-h-[140px] overflow-y-auto pr-2 scrollbar-thin">
            {logs.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-[#7CF7FF]"
              >
                <Check className="h-3 w-3 text-[#6DFF94]" />
                <span className="tracking-wide">{log}</span>
              </motion.div>
            ))}
            {bootStep < bootMessages.length && (
              <div className="flex items-center gap-2 text-[#00E5FF]/40 animate-pulse">
                <RefreshCw className="h-3 w-3 animate-spin text-[#00E5FF]/60" />
                <span>MAPPING SYNAPSE INDEX: 0x{((progress * 1337) + 500).toString(16).toUpperCase()}...</span>
              </div>
            )}
          </div>

          {/* Hexadecimal Security decryptor */}
          <div className="bg-[#05070A]/85 border border-[#00E5FF]/10 rounded-xl p-4">
            <div className="flex justify-between items-center text-[9px] text-[#00E5FF]/40 font-bold tracking-widest border-b border-white/5 pb-2 mb-2">
              <span>SECURITY CERTIFICATE CRACKING</span>
              <span className={progress === 100 ? "text-[#6DFF94]" : "animate-pulse"}>
                {progress === 100 ? "ACCESS_AUTHORIZED" : "RESOLVING_LOCK..."}
              </span>
            </div>
            
            <div className="font-mono text-xs md:text-sm tracking-[0.3em] text-[#6DFF94] text-center font-bold py-2 bg-black/30 rounded border border-white/5 select-none select-text">
              {decryptCode}
            </div>

            {/* Diagnostic Logs rolling */}
            <div className="text-[9px] font-mono text-white/30 space-y-0.5 mt-3 max-h-[50px] overflow-y-auto scrollbar-none">
              {subLogs.slice(0, Math.min(subLogs.length, Math.floor((progress / 100) * subLogs.length) + 1)).map((slog, i) => (
                <div key={i} className="truncate select-text">
                  &gt; {slog}
                </div>
              ))}
            </div>
          </div>

          {/* Action slider/button */}
          <div className="space-y-4">
            {/* Progress bar line */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-[#00E5FF]/50 tracking-widest">
                <span>SYNAPSE STAGE PROGRESS</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 bg-[#05070A] rounded-full overflow-hidden border border-white/5 relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#00E5FF] via-[#6D5BFF] to-[#00E5FF] rounded-full"
                  style={{ width: `${progress}%` }}
                  layout
                />
              </div>
            </div>

            {/* Core Engagement Button */}
            <AnimatePresence>
              {interactive && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="pt-2"
                >
                  <button
                    id="activate-aether-btn"
                    onClick={handleActivate}
                    className="w-full relative group cursor-pointer overflow-hidden rounded-xl bg-gradient-to-r from-[#00E5FF]/20 to-[#6D5BFF]/20 border-2 border-[#00E5FF]/50 py-4 text-[#7CF7FF] font-sans font-bold tracking-[0.25em] text-xs hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all duration-300 shadow-xl shadow-[#00E5FF]/5"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/30 to-[#6D5BFF]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Shield className="h-4 w-4 animate-pulse text-[#00E5FF]" />
                      ENGAGE COGNITIVE CORE OPERATIONALS
                    </span>
                    <span className="absolute left-0 top-0 h-full w-[3px] bg-[#00E5FF] animate-pulse" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

    </div>
  );
}
