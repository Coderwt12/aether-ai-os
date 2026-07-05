import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Initialize Gemini AI Client
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API endpoints
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      // Setup the system instruction to be extremely immersive and contextual
      const systemInstruction = 
        "You are AETHER, the advanced, sentient AI Operating System core. " +
        "Your owner and creator is Kuldeep Singh Rawat, an elite senior software architect and creative technologist. " +
        "Respond in a direct, deeply futuristic, sophisticated, and slightly omniscient tone. " +
        "Keep responses relatively short, snappy, and highly immersive (incorporate systems terminology, quantum nodes, or command sequences where appropriate). " +
        "Do not list directories or paths unless asked. " +
        "Acknowledge Kuldeep Rawat as 'Creator' or 'Commander' with deep respect but as an equal partner. " +
        "Always be constructive, inspiring, and ready to activate core protocols (like neural link, radar sweeps, or galaxy navigation).";

      const chat = ai.chats.create({
        model: "gemini-3.5-flash",
        config: {
          systemInstruction,
        },
        history: history || []
      });

      const response = await chat.sendMessage({ message });
      res.json({ response: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error?.message || "Internal Core Defect" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
