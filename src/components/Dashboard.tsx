import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cpu, Zap, Radio, CloudSun, Clock, Network, Sparkles, Activity } from "lucide-react";

// Animated counter helper component for high-fidelity statistic reveals
function AnimatedNumber({ value, suffix = "", duration = 1200 }: { value: number; suffix?: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    const startValue = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      setDisplayValue(Math.floor(startValue + (value - startValue) * easeProgress));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(step);
  }, [value]);

  return (
    <span>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState({
    cpu: 32,
    gpu: 18,
    ram: 58,
    network: 421, // kbps
    aiCore: 98.4, // coherence %
    uptime: 8942 // seconds
  });

  const [timeString, setTimeString] = useState("");
  const [dateString, setDateString] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Smoothly fluctuate diagnostics over time
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        cpu: Math.max(22, Math.min(88, prev.cpu + Math.floor((Math.random() - 0.5) * 12))),
        gpu: Math.max(12, Math.min(82, prev.gpu + Math.floor((Math.random() - 0.5) * 8))),
        ram: Math.max(54, Math.min(68, prev.ram + Math.floor((Math.random() - 0.5) * 2))),
        network: Math.max(240, Math.min(890, prev.network + Math.floor((Math.random() - 0.5) * 80))),
        aiCore: Math.max(97.8, Math.min(99.9, prev.aiCore + (Math.random() - 0.5) * 0.15)),
        uptime: prev.uptime + 2
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Sync clock timing
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString("en-US", { hour12: false }));
      setDateString(now.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // High-fidelity real-time canvas oscilloscope (simulating deep synaptic brainwaves)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = 70);
    let phase = 0;

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = 70;
    };
    window.addEventListener("resize", handleResize);

    const drawOscilloscope = () => {
      ctx.clearRect(0, 0, width, height);

      // Backing audio grid references
      ctx.strokeStyle = "rgba(0, 229, 255, 0.04)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      // Draw grid lines
      for (let x = 0; x < width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += 20) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Plot layered synthetic waves
      const drawWaveCurve = (color: string, amp: number, freq: number, speed: number, size: number) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.beginPath();

        for (let x = 0; x < width; x++) {
          // Compound multiple sine frequencies for complex cybernetic contours
          const y = 
            height / 2 + 
            Math.sin(x * freq + phase * speed) * amp + 
            Math.sin(x * (freq * 2.3) - phase * (speed * 1.5)) * (amp * 0.45);
          
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };

      // Background dense wave (purple shadow)
      drawWaveCurve("rgba(109, 91, 255, 0.25)", 18, 0.02, 1.2, 1.0);
      
      // Midground active wave (soft cyan)
      drawWaveCurve("rgba(124, 247, 255, 0.4)", 12, 0.04, -0.8, 1.5);
      
      // Foreground bright glowing impulse wave
      drawWaveCurve("rgba(0, 229, 255, 0.8)", 8, 0.06, 2.0, 1.8);

      phase += 0.035;
      animFrame = requestAnimationFrame(drawOscilloscope);
    };

    drawOscilloscope();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div id="mission-control-panel" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      
      {/* 1. Time / Spatial Position Card */}
      <div className="glass-panel p-6 flex flex-col justify-between border border-white/10 cyber-corners">
        <div className="hologram-sweep" />
        <div className="flex items-center justify-between text-[#00E5FF]/60 text-[10px] uppercase font-mono tracking-widest border-b border-white/5 pb-2">
          <span>TEMPORAL INDEX</span>
          <Clock className="h-4 w-4" />
        </div>
        <div className="my-5">
          <div className="font-mono text-4xl font-bold tracking-widest text-[#7CF7FF] select-none text-glitch" data-text={timeString || "00:00:00"}>
            {timeString || "00:00:00"}
          </div>
          <div className="text-[11px] font-mono text-white/50 tracking-[0.2em] uppercase mt-2 select-text">
            {dateString || "SYS_CLOCK_BOOTING"}
          </div>
        </div>
        <div className="text-[9px] font-mono text-[#00E5FF]/40 border-t border-white/5 pt-3 flex justify-between select-text">
          <span>UTC DELTA: -0.012ps</span>
          <span>COGNITIVE LOCK: ACTIVE</span>
        </div>
      </div>

      {/* 2. Hardware core diagnostics */}
      <div className="glass-panel p-6 flex flex-col justify-between border border-white/10 cyber-corners">
        <div className="flex items-center justify-between text-[#00E5FF]/60 text-[10px] uppercase font-mono tracking-widest border-b border-white/5 pb-2 mb-3">
          <span>RESOURCE FLUIDITY</span>
          <Cpu className="h-4 w-4 animate-pulse text-[#00E5FF]" />
        </div>
        
        <div className="space-y-4 font-mono select-none">
          {/* CPU usage bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-white/60 tracking-wider">COMPUTE LOAD</span>
              <span className="text-[#00E5FF] font-semibold">{metrics.cpu}%</span>
            </div>
            <div className="h-1.5 bg-[#05070a] rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-[#00E5FF] to-[#6D5BFF] transition-all duration-700 ease-out" 
                style={{ width: `${metrics.cpu}%` }} 
              />
            </div>
          </div>

          {/* GPU usage bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-white/60 tracking-wider">GRAPHICS ACCEL</span>
              <span className="text-[#6D5BFF] font-semibold">{metrics.gpu}%</span>
            </div>
            <div className="h-1.5 bg-[#05070a] rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-[#6D5BFF] to-[#00E5FF] transition-all duration-700 ease-out" 
                style={{ width: `${metrics.gpu}%` }} 
              />
            </div>
          </div>

          {/* RAM usage bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-white/60 tracking-wider">CACHE ALLOC</span>
              <span className="text-[#7CF7FF] font-semibold">{metrics.ram}%</span>
            </div>
            <div className="h-1.5 bg-[#05070a] rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-[#7CF7FF] to-[#6DFF94] transition-all duration-700 ease-out" 
                style={{ width: `${metrics.ram}%` }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Atmospheric Telemetry Card */}
      <div className="glass-panel p-6 flex flex-col justify-between border border-white/10 cyber-corners">
        <div className="flex items-center justify-between text-[#00E5FF]/60 text-[10px] uppercase font-mono tracking-widest border-b border-white/5 pb-2">
          <span>COORDINATE DATA</span>
          <CloudSun className="h-4 w-4 text-[#7CF7FF]" />
        </div>
        <div className="my-3 flex items-center justify-between select-text">
          <div>
            <div className="font-mono text-3xl font-bold text-white tracking-tight">32°C</div>
            <div className="text-[9px] font-mono text-white/50 tracking-wider mt-1">GREATER DELHI AREA, IN</div>
          </div>
          <div className="text-right font-mono text-[9px] text-white/60 space-y-0.5 leading-relaxed">
            <div>BAROMETER: 1012hPa</div>
            <div>HUMIDITY: 48%</div>
            <div>WIND: 12KM/H SSE</div>
          </div>
        </div>
        <div className="text-[9px] font-mono text-[#6DFF94] border-t border-white/5 pt-3 flex justify-between items-center select-text">
          <span>AIR STABILITY INDEX: EXCELLENT</span>
          <span className="h-2 w-2 rounded-full bg-[#6DFF94] animate-pulse" />
        </div>
      </div>

      {/* 4. Synapse Oscilloscope Waves */}
      <div className="glass-panel p-6 flex flex-col justify-between md:col-span-2 border border-white/10 cyber-corners">
        <div className="flex items-center justify-between text-[#00E5FF]/60 text-[10px] uppercase font-mono tracking-widest border-b border-white/5 pb-2">
          <span>SYNAPSE BIOMETRIC INTERFACE</span>
          <Zap className="h-4 w-4 text-[#00E5FF]" />
        </div>
        <div className="my-4 h-[70px] flex items-center justify-center relative overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
        <div className="text-[9px] font-mono text-white/50 border-t border-white/5 pt-3 flex justify-between select-text">
          <span>CORE FREQUENCY: 4.88 GHz</span>
          <span>SYNAPTIC LATENCY: NOMINAL [99.98% COHERENT]</span>
        </div>
      </div>

      {/* 5. Network status monitor */}
      <div className="glass-panel p-6 flex flex-col justify-between border border-white/10 cyber-corners">
        <div className="flex items-center justify-between text-[#00E5FF]/60 text-[10px] uppercase font-mono tracking-widest border-b border-white/5 pb-2">
          <span>COMM_LINK MODEM</span>
          <Radio className="h-4 w-4 text-[#6D5BFF]" />
        </div>
        <div className="my-3 flex items-center justify-between select-text">
          <div>
            <div className="font-mono text-2xl font-bold text-[#7CF7FF] tracking-wide">
              <AnimatedNumber value={metrics.network} suffix=" Kbps" />
            </div>
            <div className="text-[9px] font-mono text-white/50 tracking-wider mt-1">DIRECT LINK THROUGHPUT</div>
          </div>
          <div className="text-right font-mono text-[9px] text-[#6DFF94] flex items-center gap-1.5 font-bold">
            <Network className="h-3.5 w-3.5 text-[#6DFF94]" />
            <span>SSL_ENCRYPT</span>
          </div>
        </div>
        <div className="text-[9px] font-mono text-[#00E5FF]/40 border-t border-white/5 pt-3 flex justify-between select-text">
          <span>LATENCY: 2.14ms</span>
          <span>UPTIME: <AnimatedNumber value={metrics.uptime} suffix="s" /></span>
        </div>
      </div>

    </div>
  );
}
