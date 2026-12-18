import { useEffect, useRef } from "react";
import { useReducedMotion } from "../lib/useReducedMotion";

const MATRIX_CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF$#@*+";

interface Drop {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  fontSize: number;
  char: string;
  layer: number;
}

interface NodeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

export default function MatrixRainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000, active: false };

    const columnWidth = isMobile ? 28 : 20;
    let columns = Math.ceil(width / columnWidth);
    let drops: Drop[] = [];

    const initDrops = () => {
      columns = Math.ceil(width / columnWidth);
      drops = Array.from({ length: columns }, (_, i) => {
        const layer = Math.random(); // depth illusion: 0 = far, 1 = near
        return {
          x: i * columnWidth,
          y: Math.random() * -height,
          speed: 0.7 + layer * 2.1,
          opacity: 0.08 + layer * 0.24,
          fontSize: isMobile ? 12 : Math.round(11 + layer * 5),
          char: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
          layer,
        };
      });
    };

    const nodeCount = isMobile ? 14 : 34;
    const nodes: NodeParticle[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.8,
      alpha: Math.random() * 0.35 + 0.15,
    }));

    initDrops();

    let scanY = -100;
    let animId = 0;
    let lastTime = performance.now();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initDrops();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(620px circle at ${e.clientX}px ${e.clientY}px, rgba(0, 255, 136, 0.085), rgba(0, 200, 83, 0.03) 40%, transparent 70%)`;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("mouseleave", handleMouseLeave);
    }

    const renderStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(5, 8, 7, 1)";
      ctx.fillRect(0, 0, width, height);

      // Subtle grid
      ctx.strokeStyle = "rgba(0, 255, 136, 0.035)";
      ctx.lineWidth = 1;
      const gridSize = 64;
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }
    };

    if (shouldReduceMotion) {
      renderStatic();
      return () => {
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseleave", handleMouseLeave);
      };
    }

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      // Stronger rain in hero, subtler further down for readability
      const scrollRatio = Math.min(window.scrollY / Math.max(height * 0.9, 1), 1);
      const rainIntensity = 1 - scrollRatio * 0.52;

      ctx.fillStyle = "rgba(5, 8, 7, 0.22)";
      ctx.fillRect(0, 0, width, height);

      // Faint cyber grid
      ctx.strokeStyle = "rgba(0, 255, 136, 0.025)";
      ctx.lineWidth = 1;
      const gridSize = 72;
      ctx.beginPath();
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Digital rain columns
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        d.y += d.speed * dt * 2.2;

        if (Math.random() < 0.045) {
          d.char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        }

        const alpha = d.opacity * rainIntensity;
        ctx.font = `${d.fontSize}px "JetBrains Mono", monospace`;

        // Brighter phosphor head
        ctx.fillStyle = `rgba(164, 255, 203, ${Math.min(alpha * 2.1, 0.72)})`;
        ctx.fillText(d.char, d.x, d.y);

        // Trailing character
        const trailChar =
          MATRIX_CHARS[(i + Math.floor(d.y * 0.15)) % MATRIX_CHARS.length];
        ctx.fillStyle = `rgba(0, 255, 136, ${alpha * 0.7})`;
        ctx.fillText(trailChar, d.x, d.y - d.fontSize * 1.15);

        if (d.y > height + 40) {
          d.y = Math.random() * -240;
          d.speed = 0.7 + d.layer * 2.1;
        }
      }

      // Connected digital nodes & mouse proximity reaction
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (mouse.active && !isMobile) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            const force = ((180 - dist) / 180) * 0.045 * dt;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        n.vx *= 0.985;
        n.vy *= 0.985;
        n.x += n.vx * dt;
        n.y += n.vy * dt;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 136, ${n.alpha * rainIntensity})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(0, 255, 136, ${(1 - dist / 130) * 0.12 * rainIntensity})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      // Occasional horizontal scanning line
      scanY += 1.35 * dt;
      if (scanY > height + 160) {
        scanY = -160;
      }
      const scanGrad = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2);
      scanGrad.addColorStop(0, "transparent");
      scanGrad.addColorStop(0.5, "rgba(0, 255, 136, 0.09)");
      scanGrad.addColorStop(1, "transparent");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 2, width, 4);

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div
        ref={glowRef}
        className="absolute inset-0 transition-opacity duration-300"
      />
      {/* Subtle ambient corner glow */}
      <div className="absolute -top-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#00FF88]/[0.04] blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[380px] h-[380px] rounded-full bg-[#00C853]/[0.035] blur-[130px]" />
    </div>
  );
}
