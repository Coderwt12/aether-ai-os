import React, { useEffect, useRef, useState } from "react";

export default function RadarWidget() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeTargets, setActiveTargets] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 250);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 250);
    let angle = 0;

    // Fixed targets with angular coordinates
    const targets = [
      { id: "TGT-04", r: width * 0.28, theta: 0.8, alpha: 0, label: "AETH-NODE" },
      { id: "TGT-12", r: width * 0.38, theta: 2.4, alpha: 0, label: "NXS-SATELLITE" },
      { id: "TGT-89", r: width * 0.18, theta: 4.8, alpha: 0, label: "QUANTUM-CORE" }
    ];

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    const drawRadar = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const maxRadius = Math.min(width, height) / 2 - 15;

      // 1. Draw outer glowing boundary ring
      ctx.strokeStyle = "rgba(0, 229, 255, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius, 0, Math.PI * 2);
      ctx.stroke();

      // 2. Draw inner concentric helper rings
      ctx.strokeStyle = "rgba(0, 229, 255, 0.08)";
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius * 0.75, 0, Math.PI * 2);
      ctx.arc(cx, cy, maxRadius * 0.5, 0, Math.PI * 2);
      ctx.arc(cx, cy, maxRadius * 0.25, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Draw crosshair axial indicators
      ctx.strokeStyle = "rgba(0, 229, 255, 0.12)";
      ctx.beginPath();
      ctx.moveTo(cx - maxRadius, cy);
      ctx.lineTo(cx + maxRadius, cy);
      ctx.moveTo(cx, cy - maxRadius);
      ctx.lineTo(cx, cy + maxRadius);
      ctx.stroke();

      // 4. Update and draw radar target blips
      targets.forEach((tgt) => {
        // Calculate angular difference with current sweep angle
        let diff = angle - tgt.theta;
        // Normalize diff to 0 to 2*PI
        while (diff < 0) diff += Math.PI * 2;
        while (diff > Math.PI * 2) diff -= Math.PI * 2;

        // If sweep has just passed over the target, light it up!
        if (diff < 0.1) {
          tgt.alpha = 1.0;
        } else {
          // Slowly decay the light intensity
          tgt.alpha -= 0.005;
          if (tgt.alpha < 0) tgt.alpha = 0;
        }

        if (tgt.alpha > 0) {
          const tx = cx + tgt.r * Math.cos(tgt.theta);
          const ty = cy + tgt.r * Math.sin(tgt.theta);

          // Glowing dot blip
          ctx.fillStyle = `rgba(109, 255, 148, ${tgt.alpha})`;
          ctx.beginPath();
          ctx.arc(tx, ty, 4, 0, Math.PI * 2);
          ctx.fill();

          // Pulse ring
          ctx.strokeStyle = `rgba(109, 255, 148, ${tgt.alpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(tx, ty, 10 * (1 - tgt.alpha) + 4, 0, Math.PI * 2);
          ctx.stroke();

          // Target tag text
          ctx.fillStyle = `rgba(0, 229, 255, ${tgt.alpha})`;
          ctx.font = "8px monospace";
          ctx.fillText(`${tgt.id}: ${tgt.label}`, tx + 8, ty - 2);
        }
      });

      // 5. Draw rotating glowing scan sweep (Cone gradient pie slice)
      const sweepSegments = 60;
      for (let i = 0; i < sweepSegments; i++) {
        const segmentAngle = angle - (i * 0.015);
        const opacity = (1 - (i / sweepSegments)) * 0.25;

        ctx.strokeStyle = `rgba(0, 229, 255, ${opacity})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(
          cx + maxRadius * Math.cos(segmentAngle),
          cy + maxRadius * Math.sin(segmentAngle)
        );
        ctx.stroke();
      }

      // Draw direct scan line
      ctx.strokeStyle = "rgba(0, 229, 255, 0.7)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(
        cx + maxRadius * Math.cos(angle),
        cy + maxRadius * Math.sin(angle)
      );
      ctx.stroke();

      // Slow sweep step
      angle += 0.015;
      if (angle > Math.PI * 2) angle -= Math.PI * 2;

      animFrame = requestAnimationFrame(drawRadar);
    };

    drawRadar();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="glass-panel border border-white/10 p-4 h-[280px] flex flex-col justify-between overflow-hidden relative">
      <div className="flex justify-between items-center text-[10px] font-mono text-[#00E5FF]/60 border-b border-white/5 pb-2">
        <span className="font-sans font-bold tracking-widest text-[#7CF7FF]">ACTIVE ORBITAL SWEEP</span>
        <span className="text-[#6DFF94] animate-pulse">SWEEP_ONLINE</span>
      </div>
      
      <div className="flex-1 flex items-center justify-center relative my-1">
        <canvas ref={canvasRef} className="w-full max-w-[210px] h-[210px] aspect-square" />
      </div>

      <div className="text-[9px] font-mono text-white/40 flex justify-between">
        <span>SWEEP RATE: 1.2 Hz</span>
        <span>COORDINATES: SEC-D4</span>
      </div>
    </div>
  );
}
