import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Terminal as TermIcon, Brain, Volume2, VolumeX, Sparkles, Loader2, Mic, MicOff } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "aether",
      text: "Greetings, Commander Rawat. I am AETHER, your cognitive core operating system. All sub-modules are initialized and running on nominal power. How may I assist you today in navigating your digital realm?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Handle send message logic (abstracted for reuse by voice)
  const processMessage = useCallback(async (text: string) => {
    if (!text.trim() || isThinking) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const formattedHistory = messages.map(m => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: formattedHistory
        })
      });

      if (!response.ok) {
        throw new Error("Link latency too high. Core synch disconnected.");
      }

      const data = await response.json();

      const aetherMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "aether",
        text: data.response || "No reply recorded from core.",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aetherMsg]);

      if (voiceEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(aetherMsg.text);
        const voices = window.speechSynthesis.getVoices();
        const targetVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Natural") || v.lang.startsWith("en"));
        if (targetVoice) utterance.voice = targetVoice;
        utterance.rate = 1.05;
        utterance.pitch = 0.85;
        window.speechSynthesis.speak(utterance);
      }

    } catch (error: any) {
      console.error("AI Assistant link fault:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 2).toString(),
          sender: "system",
          text: `[SYSTEM COGNITIVE DETOUR]: Failed to connect to core. Error: ${error?.message || "SSL link timeout"}`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsThinking(false);
    }
  }, [messages, isThinking, voiceEnabled]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const currentInput = input;
    setInput("");
    await processMessage(currentInput);
  };

  // Wake Word Logic (Jarvis)
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition && isListening) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
        const wakeWords = ["hey jarvis", "hello jarvis", "jarvis"];

        let detectedWakeWord = wakeWords.find(word => transcript.startsWith(word));

        if (detectedWakeWord) {
          // Extract the command after the wake word
          const command = transcript.replace(detectedWakeWord, "").trim();
          if (command) {
            processMessage(command);
          }
        }
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.start();
    } else {
      recognitionRef.current?.stop();
    }

    return () => recognitionRef.current?.stop();
  }, [isListening, processMessage]);

  return (
    <div className="glass-panel border border-white/10 h-[520px] flex flex-col justify-between relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00E5FF]/40 to-transparent" />

      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#0B1118]/40">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-[#00E5FF] animate-pulse" />
          <div>
            <span className="font-sans font-bold tracking-widest text-sm text-[#7CF7FF]">AETHER COGNITIVE COUPLER</span>
            <div className="text-[9px] font-mono text-[#00E5FF]/50 uppercase tracking-widest">GEMINI 3.5 FLASH ACTIVE</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Wake Word / Mic Toggle */}
          <button
            onClick={() => setIsListening(!isListening)}
            className={`p-1.5 rounded-lg border cursor-pointer transition-all duration-300 ${isListening
                ? "bg-red-500/15 border-red-500 text-red-500 animate-pulse"
                : "border-white/10 text-white/40 hover:text-white hover:border-white/20"
              }`}
            title={isListening ? "Stop Listening for Jarvis" : "Enable Wake Word (Jarvis)"}
          >
            {isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          </button>

          {/* TTS Toggle Button */}
          <button
            onClick={() => {
              setVoiceEnabled(!voiceEnabled);
              if (voiceEnabled) window.speechSynthesis.cancel();
            }}
            className={`p-1.5 rounded-lg border cursor-pointer transition-all duration-300 ${voiceEnabled
                ? "bg-[#00E5FF]/15 border-[#00E5FF] text-[#00E5FF]"
                : "border-white/10 text-white/40 hover:text-white hover:border-white/20"
              }`}
            title={voiceEnabled ? "Mute Voice Synthesis" : "Enable Voice Synthesis"}
          >
            {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <span className="h-2 w-2 rounded-full bg-[#6DFF94] animate-ping" />
        </div>
      </div>

      {/* Messages List */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 font-mono text-xs scrollbar-thin select-text">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex flex-col ${msg.sender === "user"
                  ? "items-end"
                  : msg.sender === "system"
                    ? "items-center"
                    : "items-start"
                }`}
            >
              <span className={`text-[9px] font-semibold uppercase tracking-wider mb-1 ${msg.sender === "user"
                  ? "text-[#6D5BFF]"
                  : msg.sender === "system"
                    ? "text-[#FF4D67]"
                    : "text-[#00E5FF]/80"
                }`}>
                {msg.sender === "user" ? "Commander Rawat" : msg.sender === "system" ? "CORE DETOUR" : "AETHER OS"}
              </span>

              <div className={`p-3 rounded-lg max-w-[85%] text-left border ${msg.sender === "user"
                  ? "bg-[#6D5BFF]/10 border-[#6D5BFF]/30 text-slate-100"
                  : msg.sender === "system"
                    ? "bg-[#FF4D67]/10 border-[#FF4D67]/30 text-[#FF4D67]"
                    : "bg-[#05070A]/60 border-white/5 text-[#7CF7FF]"
                }`}>
                <p className="leading-relaxed select-text whitespace-pre-wrap">{msg.text}</p>
              </div>
            </motion.div>
          ))}

          {isThinking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-[#00E5FF]/60 font-mono text-[10px]"
            >
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>SYNCHRONIZING CORE SYNAPSES...</span>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messageEndRef} />
      </div>

      {/* Chat Form */}
      <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-[#05070A]/60 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? "LISTENING FOR 'JARVIS'..." : "SEND DIRECT SYSTEM REQUESTS TO AETHER..."}
          disabled={isThinking}
          className="flex-1 bg-[#0B1118]/60 border border-white/10 rounded-lg py-2 px-3 text-xs text-[#7CF7FF] font-mono placeholder-[#00E5FF]/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors"
        />
        <button
          type="submit"
          disabled={isThinking || !input.trim()}
          className="bg-gradient-to-r from-[#00E5FF]/20 to-[#6D5BFF]/20 border border-[#00E5FF]/30 p-2 rounded-lg cursor-pointer text-[#7CF7FF] hover:border-[#00E5FF] hover:text-[#00E5FF] disabled:opacity-30 disabled:pointer-events-none transition-all duration-300"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}