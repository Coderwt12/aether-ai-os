export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  category: "AI" | "Web3" | "Fullstack" | "Creative";
  status: "active" | "completed" | "classified";
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: "Core Intelligence" | "Frontend Architecture" | "Quantum Systems" | "Creative Design";
  icon: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "system" | "aether";
  text: string;
  timestamp: Date;
}

export interface DashboardMetric {
  label: string;
  value: number;
  unit: string;
  history: number[];
}
