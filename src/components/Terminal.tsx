import React, { useState, useRef, useEffect } from "react";
import { Terminal as TermIcon, Shield, RefreshCw } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "input" | "output" | "error" | "success" | "header";
}

export default function Terminal() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: "AETHER SECURE SHELL [v4.12.0]", type: "header" },
    { text: "AUTHORIZED ACCESSIBILITY LEVEL: CREATOR", type: "header" },
    { text: "TYPE 'help' TO QUERY LIST OF SYSTEM PROTOCOLS.", type: "output" },
    { text: "", type: "output" }
  ]);
  const [input, setInput] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isScanning]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmdText = input.trim().toLowerCase();
    if (!cmdText) return;

    // Add command to history
    const newHistory = [...history, { text: `creator@aether:~$ ${input}`, type: "input" as const }];

    switch (cmdText) {
      case "help":
        newHistory.push(
          { text: "AVAILABLE PROTOCOLS IN SECURE VAULT:", type: "success" },
          { text: "  help       - Print this protocol registry documentation", type: "output" },
          { text: "  projects   - Output high-priority engineering ventures", type: "output" },
          { text: "  skills     - Interrogate neural core technical expertise", type: "output" },
          { text: "  contact    - Retrieve creator's coordinates (Kuldeep S. Rawat)", type: "output" },
          { text: "  github     - Link directly to central code repository", type: "output" },
          { text: "  linkedin   - Link directly to professional network node", type: "output" },
          { text: "  status     - Interrogate AETHER operating engine core health", type: "output" },
          { text: "  scan       - Deploy a diagnostic radar scan sweep", type: "output" },
          { text: "  clear      - Clear terminal registry memories", type: "output" }
        );
        break;

      case "projects":
        newHistory.push(
          { text: "VENTURE REGISTRY ACTIVE:", type: "success" },
          { text: "  1. NEXUS QUANTUM DASHBOARD (Category: AI | Status: Classifed)", type: "output" },
          { text: "     - Advanced telemetry visualizer using high-speed WebGL", type: "output" },
          { text: "  2. OMNISCIENT NEURAL CORE (Category: Web3 | Status: Completed)", type: "output" },
          { text: "     - Real-time LLM-backed blockchain audit inspector", type: "output" },
          { text: "  3. AETHER OS CONTROL CENTER (Category: Fullstack | Status: Active)", type: "output" },
          { text: "     - This pristine quantum console interface", type: "output" }
        );
        break;

      case "skills":
        newHistory.push(
          { text: "NEURAL SKILLS INVENTORY CAPABILITY INDEX:", type: "success" },
          { text: "  - CORE INTELLIGENCE       [====================] 98%", type: "output" },
          { text: "  - FRONTEND ARCHITECTURE   [==================--] 92%", type: "output" },
          { text: "  - QUANTUM SYSTEMS (NODE)  [=================---] 86%", type: "output" },
          { text: "  - CREATIVE THREEJS/WEBGL   [=================---] 88%", type: "output" }
        );
        break;

      case "contact":
        newHistory.push(
          { text: "CREATOR COORDINATES ACQUIRED:", type: "success" },
          { text: "  OWNER     : Kuldeep Singh Rawat", type: "output" },
          { text: "  EMAIL     : kdeepsingh.rawat@gmail.com", type: "output" },
          { text: "  PHONE     : +91 7042906240", type: "output" },
          { text: "  LOCATION  : Greater Delhi Area, IN", type: "output" }
        );
        break;

      case "github":
        newHistory.push({ text: "LAUCHING GITHUB NODE: https://github.com/Coderwt12 ...", type: "success" });
        setTimeout(() => window.open("https://github.com/Coderwt12", "_blank"), 500);
        break;

      case "linkedin":
        newHistory.push({ text: "LAUNCHING LINKEDIN NODE: https://www.linkedin.com/in/kuldeepsinghrawat17 ...", type: "success" });
        setTimeout(() => window.open("https://www.linkedin.com/in/kuldeepsinghrawat17", "_blank"), 500);
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      case "status":
        newHistory.push(
          { text: "AETHER ENGINE DIAGNOSTIC LOGS // NOMINAL", type: "success" },
          { text: "  - COGNITIVE COMPILER   : ONLINE", type: "output" },
          { text: "  - TELEMETRY RECEPTORS  : SYNCHRONIZED", type: "output" },
          { text: "  - GEMINI CORE BRIDGE   : OPERATIONAL", type: "output" },
          { text: "  - CORE TEMPERATURE     : 38.2°C (STABLE)", type: "output" },
          { text: "  - SECURE NODE EXPONENT : 14.2B", type: "output" }
        );
        break;

      case "scan":
        setIsScanning(true);
        setTimeout(() => {
          setIsScanning(false);
          setHistory((prev) => [
            ...prev,
            { text: "SYS_DIAG_SCAN // COMPLETE", type: "success" },
            { text: "  - No leaks detected in containment fields.", type: "output" },
            { text: "  - Sub-grid linkages at 99.98% coherence.", type: "output" },
            { text: "  - All orbits tracking normal vectors.", type: "output" }
          ]);
        }, 2200);
        setInput("");
        return;

      default:
        newHistory.push({
          text: `AETHER SHELL ERR: INVALID PROTOCOL RECOGNIZED: '${cmdText}'. Type 'help' to query protocols.`,
          type: "error"
        });
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  return (
    <div className="glass-panel border border-white/10 h-[520px] flex flex-col justify-between relative overflow-hidden font-mono text-xs text-[#00E5FF]">
      {/* Top Header */}
      <div className="p-3 border-b border-white/10 flex items-center justify-between bg-[#0B1118]/80 select-none">
        <div className="flex items-center gap-2">
          <TermIcon className="h-4 w-4 text-[#00E5FF] animate-pulse" />
          <span className="font-sans font-semibold tracking-wider text-[#7CF7FF]">SECURE SHELL PROTOCOL</span>
        </div>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D67]/30 border border-[#FF4D67]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#6D5BFF]/30 border border-[#6D5BFF]/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF]/30 border border-[#00E5FF]/60 animate-pulse" />
        </div>
      </div>

      {/* Terminal History Display */}
      <div 
        onClick={() => inputRef.current?.focus()}
        className="flex-1 p-4 overflow-y-auto space-y-1.5 scrollbar-thin select-text"
      >
        {history.map((line, idx) => (
          <div 
            key={idx} 
            className={`leading-relaxed whitespace-pre-wrap select-text ${
              line.type === "header" 
                ? "text-[#6D5BFF]/80 font-bold" 
                : line.type === "input" 
                  ? "text-white" 
                  : line.type === "success" 
                    ? "text-[#6DFF94]" 
                    : line.type === "error" 
                      ? "text-[#FF4D67]" 
                      : "text-[#7CF7FF]"
            }`}
          >
            {line.text}
          </div>
        ))}

        {isScanning && (
          <div className="space-y-1.5 text-[#00E5FF]/80 animate-pulse">
            <div>DEPLOYING SCAN SWEEPS ON SYSTEM LATTICE...</div>
            <div className="flex items-center gap-2">
              <RefreshCw className="h-3 w-3 animate-spin" />
              <span>SCANNING CACHE MODULES [0x7FF0E14B]...</span>
            </div>
          </div>
        )}

        <div ref={terminalEndRef} />
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleCommand} className="p-3 border-t border-white/10 bg-[#05070A]/80 flex items-center gap-2">
        <span className="text-[#6D5BFF] select-none font-bold">creator@aether:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isScanning}
          autoFocus
          className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0 font-mono text-xs uppercase"
          placeholder="ENTER SYSTEM DIRECTIVES..."
        />
      </form>
    </div>
  );
}
