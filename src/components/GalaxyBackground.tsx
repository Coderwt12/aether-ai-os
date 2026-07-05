import React, { useEffect, useRef } from "react";

export default function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle pools for performance
    const starsCount = 1200;
    const stars: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      twinkleSpeed: number;
      depth: number; // For multi-layered parallax depth
    }> = [];

    // Initialize dense star field
    for (let i = 0; i < starsCount; i++) {
      const depth = Math.random() * 0.8 + 0.2;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: (Math.random() * 1.3 + 0.2) * depth,
        speed: (Math.random() * 0.03 + 0.008) * depth,
        opacity: Math.random(),
        twinkleSpeed: (Math.random() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
        depth,
      });
    }

    // Volumetric Nebula Gas Clusters
    const nebulaCount = 5;
    const nebulae: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      color: string;
      glowIntensity: number;
    }> = [
      { x: width * 0.2, y: height * 0.3, radius: Math.max(width, height) * 0.5, vx: 0.015, vy: -0.01, color: "rgba(109, 91, 255, 0.08)", glowIntensity: 0.8 },
      { x: width * 0.7, y: height * 0.6, radius: Math.max(width, height) * 0.6, vx: -0.01, vy: 0.015, color: "rgba(0, 229, 255, 0.06)", glowIntensity: 0.9 },
      { x: width * 0.5, y: height * 0.2, radius: Math.max(width, height) * 0.45, vx: 0.008, vy: 0.008, color: "rgba(124, 247, 255, 0.04)", glowIntensity: 0.7 },
      { x: width * 0.8, y: height * 0.1, radius: Math.max(width, height) * 0.35, vx: -0.02, vy: -0.005, color: "rgba(255, 77, 103, 0.025)", glowIntensity: 0.6 },
    ];

    // Synaptic glowing dust particles (drifting nodes)
    const dustCount = 180;
    const dustParticles: Array<{
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      oscillationOffset: number;
    }> = [];

    const colors = ["#00E5FF", "#6D5BFF", "#7CF7FF", "#6DFF94", "#FFFFFF"];

    for (let i = 0; i < dustCount; i++) {
      dustParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.5,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -(Math.random() * 0.35 + 0.1),
        alpha: Math.random() * 0.6 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        oscillationOffset: Math.random() * Math.PI * 2,
      });
    }

    // Capture mouse coordinate parallax variables
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      // Map screen coords relative to center
      targetMouseX = (e.clientX - width / 2) * 0.025;
      targetMouseY = (e.clientY - height / 2) * 0.025;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      
      // Re-scale nebulae radii
      nebulae[0].radius = Math.max(width, height) * 0.5;
      nebulae[1].radius = Math.max(width, height) * 0.6;
      nebulae[2].radius = Math.max(width, height) * 0.45;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // 60 FPS animation loop
    const render = () => {
      // Smooth interpolation for mouse parallax
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Solid space background color
      ctx.fillStyle = "#05070A";
      ctx.fillRect(0, 0, width, height);

      // 1. Draw volumetric shifting nebula glow clusters
      for (let i = 0; i < nebulae.length; i++) {
        const neb = nebulae[i];
        
        // Drifting motion
        neb.x += neb.vx;
        neb.y += neb.vy;

        // Bounce boundaries
        if (neb.x < -neb.radius || neb.x > width + neb.radius) neb.vx = -neb.vx;
        if (neb.y < -neb.radius || neb.y > height + neb.radius) neb.vy = -neb.vy;

        // Apply mouse parallax to nebula coordinates
        const nX = neb.x + mouseX * 0.35;
        const nY = neb.y + mouseY * 0.35;

        // Radial gradient representing volumetric light scattering
        const grad = ctx.createRadialGradient(nX, nY, 1, nX, nY, neb.radius);
        grad.addColorStop(0, neb.color);
        grad.addColorStop(0.5, "rgba(5, 7, 10, 0.15)");
        grad.addColorStop(1, "rgba(5, 7, 10, 0.0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nX, nY, neb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw dense star fields with depth parallax
      ctx.fillStyle = "#FFFFFF";
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        // Twinkle effect
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1.0 || star.opacity < 0.1) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Compute parallax offset based on star layer depth
        const sX = star.x + mouseX * star.depth * 5;
        const sY = star.y + mouseY * star.depth * 5;

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(sX, sY, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Slow galactic drift upwards
        star.y -= star.speed;
        if (star.y < -10) {
          star.y = height + 10;
          star.x = Math.random() * width;
        }
      }

      // 3. Draw active synaptic floating neural dust
      for (let i = 0; i < dustParticles.length; i++) {
        const p = dustParticles[i];

        // Wave side-oscillation
        p.oscillationOffset += 0.01;
        const driftOffset = Math.sin(p.oscillationOffset) * 0.12;

        p.x += p.vx + driftOffset + mouseX * 0.12;
        p.y += p.vy + mouseY * 0.12;

        // Recycle particles
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
          p.alpha = Math.random() * 0.6 + 0.2;
        }
        if (p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Node aura glow on select particles
        if (p.size > 1.8) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * 0.25;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1.0; // Reset

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none block"
    />
  );
}
