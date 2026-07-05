import React, { useEffect, useRef } from "react";

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 280);

    const nodesCount = Math.min(Math.floor((width * height) / 8000), 24);
    const nodes: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      glowIntensity: number;
      pulseDirection: number;
    }> = [];

    // Initialize nodes
    for (let i = 0; i < nodesCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.5,
        glowIntensity: Math.random(),
        pulseDirection: Math.random() > 0.5 ? 0.01 : -0.01,
      });
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    const drawNetwork = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Move and update nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Wall collisions with friction
        if (node.x < 10 || node.x > width - 10) node.vx = -node.vx;
        if (node.y < 10 || node.y > height - 10) node.vy = -node.vy;

        // Glow pulse
        node.glowIntensity += node.pulseDirection;
        if (node.glowIntensity > 1.0 || node.glowIntensity < 0.2) {
          node.pulseDirection = -node.pulseDirection;
        }

        // Draw node points
        ctx.fillStyle = `rgba(0, 229, 255, ${node.glowIntensity})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();

        // Node glow aura
        ctx.fillStyle = `rgba(0, 229, 255, ${node.glowIntensity * 0.15})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Draw node-to-node connecting links
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];

          // Calculate distance
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxLinkDist = Math.max(width, height) * 0.35;

          if (dist < maxLinkDist) {
            // Draw link with alpha based on proximity
            const linkAlpha = (1.0 - dist / maxLinkDist) * 0.28;
            ctx.strokeStyle = `rgba(109, 91, 255, ${linkAlpha})`;
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();

            // Random firing synapses (small pulses traversing the link lines)
            if (Math.random() < 0.0004) {
              ctx.fillStyle = "#7CF7FF";
              ctx.beginPath();
              // Spawn a small synapse travel dot
              ctx.arc(n1.x + dx * 0.5, n1.y + dy * 0.5, 1.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      animFrame = requestAnimationFrame(drawNetwork);
    };

    drawNetwork();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="glass-panel border border-white/10 p-4 h-[280px] flex flex-col justify-between overflow-hidden relative">
      <div className="flex justify-between items-center text-[10px] font-mono text-[#6D5BFF]/80 border-b border-white/5 pb-2">
        <span className="font-sans font-bold tracking-widest text-[#7CF7FF]">NEURAL SYNAPSE NETWORK</span>
        <span className="text-[#6DFF94] animate-pulse">SYNAPSE_LINKED</span>
      </div>

      <div className="flex-1 relative my-2 min-h-[170px]">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      <div className="text-[9px] font-mono text-white/40 flex justify-between">
        <span>GRID LATENCY: 0.12ms</span>
        <span>INTELLIGENCE INDEX: v4.12</span>
      </div>
    </div>
  );
}
