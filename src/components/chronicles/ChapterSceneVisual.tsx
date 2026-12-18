import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ChronicleChapterData } from "./chroniclesData";
import { CONVERGENCE_SPECTRUM } from "./chroniclesData";
import DigitalCharacter from "./DigitalCharacter";
import { useReducedMotion } from "../../lib/useReducedMotion";

interface ChapterSceneVisualProps {
  chapter: ChronicleChapterData;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  rgb: string;
  isRain?: boolean;
  char?: string;
}

const MATRIX_GLYPHS = "01アイウエオカキクABCDEF#$";

const CODE_POSITIONS = [
  { top: "14%", right: "6%" },
  { top: "28%", right: "10%" },
  { bottom: "26%", right: "7%" },
  { bottom: "38%", right: "16%" },
  { bottom: "20%", right: "22%" },
];

export default function ChapterSceneVisual({
  chapter,
}: ChapterSceneVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 32, stiffness: 120 });
  const smoothY = useSpring(mouseY, { damping: 32, stiffness: 120 });

  const charParallaxX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const charParallaxY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const fgParallaxX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const fgParallaxY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  // Ambient floating particles (plus Matrix rain stream on Chapter 08)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const spectrumRgb = [
      "124, 196, 255",
      "0, 229, 255",
      "157, 140, 255",
      "255, 70, 85",
      "255, 169, 77",
      "232, 121, 249",
      "242, 201, 76",
      "0, 255, 136",
    ];

    const count = isMobile ? 28 : 62;
    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const isConvergenceRain = Boolean(chapter.isConvergence) && idx % 3 === 0;
      const rgb = chapter.isConvergence
        ? idx < count * 0.45
          ? spectrumRgb[idx % spectrumRgb.length]
          : chapter.palette.particle
        : chapter.palette.particle;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: isConvergenceRain ? 0 : (Math.random() - 0.5) * 0.28,
        vy: isConvergenceRain
          ? 0.9 + Math.random() * 1.9
          : -0.18 - Math.random() * 0.42,
        r: Math.random() * 2 + 0.7,
        alpha: Math.random() * 0.48 + 0.12,
        rgb,
        isRain: isConvergenceRain,
        char: MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)],
      };
    });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      const elapsedSec = (now - startTime) / 1000;
      const greenMerge = chapter.isConvergence
        ? Math.min(elapsedSec / 3.5, 1)
        : 0;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        if (pt.y < -20) {
          pt.y = height + 20;
          pt.x = Math.random() * width;
        }
        if (pt.y > height + 20) {
          pt.y = -20;
          pt.x = Math.random() * width;
        }
        if (pt.x < -20) pt.x = width + 20;
        if (pt.x > width + 20) pt.x = -20;

        const useRgb =
          chapter.isConvergence && greenMerge > 0.65
            ? "0, 255, 136"
            : pt.rgb;

        if (pt.isRain && pt.char) {
          if (Math.random() < 0.03) {
            pt.char =
              MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
          }
          ctx.font = '12px "JetBrains Mono", monospace';
          ctx.fillStyle = `rgba(${useRgb}, ${pt.alpha * 0.72})`;
          ctx.fillText(pt.char, pt.x, pt.y);
        } else {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${useRgb}, ${pt.alpha})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [chapter.isConvergence, chapter.palette.particle, shouldReduceMotion]);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0"
      style={{ backgroundColor: chapter.palette.bg }}
      aria-hidden="true"
    >
      {/* Atmospheric Radial Depth Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 72% 48%, ${chapter.palette.fogA} 0%, transparent 56%), radial-gradient(circle at 18% 82%, ${chapter.palette.fogB} 0%, transparent 50%)`,
        }}
      />

      {/* Receding 3D Perspective Floor Grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42vh] overflow-hidden opacity-45"
        style={{ perspective: "680px" }}
      >
        <div
          className="w-[170%] -ml-[35%] h-[210%] origin-top"
          style={{
            transform: "rotateX(73deg)",
            backgroundImage: `linear-gradient(to right, rgba(${chapter.palette.particle}, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(${chapter.palette.particle}, 0.2) 1px, transparent 1px)`,
            backgroundSize: "58px 58px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 42%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 42%, transparent 100%)",
          }}
        />
      </div>

      {/* Volumetric Diagonal Light Beam */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : { x: ["-3%", "4%", "-3%"], opacity: [0.6, 0.95, 0.6] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-y-24 right-[10%] w-[52%] rotate-[-16deg] blur-[72px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${chapter.palette.beamColor}, transparent)`,
        }}
      />

      {/* Chapter 08 Spectrum Dissolving into Matrix Green */}
      {chapter.isConvergence && !shouldReduceMotion && (
        <motion.div
          initial={{ opacity: 0.72 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 4.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 mix-blend-screen"
          style={{
            background: `linear-gradient(115deg, ${CONVERGENCE_SPECTRUM.slice(0, 7)
              .map((c) => `${c}44`)
              .join(", ")})`,
          }}
        />
      )}

      {/* Living Stylized Digital Character & Chapter Environment */}
      <motion.div
        style={{
          x: shouldReduceMotion ? 0 : charParallaxX,
          y: shouldReduceMotion ? 0 : charParallaxY,
        }}
        initial={
          shouldReduceMotion
            ? { scale: 1, opacity: 1 }
            : { scale: chapter.isConvergence ? 1.07 : 0.98, opacity: 0.85 }
        }
        animate={
          shouldReduceMotion
            ? { scale: 1, opacity: 1 }
            : chapter.isConvergence
            ? { scale: [1.06, 1.0], opacity: 1 }
            : { scale: [0.99, 1.035], opacity: 1 }
        }
        transition={{
          scale: { duration: 16, ease: "easeOut" },
          opacity: { duration: 0.8, ease: "easeOut" },
        }}
        className="absolute inset-0 flex items-end justify-center lg:justify-end opacity-35 sm:opacity-55 lg:opacity-100 will-change-transform"
      >
        <DigitalCharacter
          sceneType={chapter.sceneType}
          accent={chapter.palette.accent}
          accentSoft={chapter.palette.accentSoft}
          secondary={chapter.palette.secondary}
          bg={chapter.palette.bg}
          particleRgb={chapter.palette.particle}
        />
      </motion.div>

      {/* Left Editorial Readability Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, ${chapter.palette.bg}E6 0%, ${chapter.palette.bg}B0 34%, transparent 66%)`,
        }}
      />

      {/* Ambient Canvas Particles / Matrix Stream */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Drifting Technical Code Whispers (Peripheral Depth Layer) */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ x: fgParallaxX, y: fgParallaxY }}
          className="hidden lg:block absolute inset-0"
        >
          {chapter.ambientCode.map((snippet, idx) => {
            const pos = CODE_POSITIONS[idx % CODE_POSITIONS.length];
            return (
              <motion.span
                key={snippet}
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0.12, 0.3, 0.12],
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 6 + idx * 1.4,
                  delay: idx * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute font-mono text-[10px] tracking-[0.18em] whitespace-nowrap"
                style={{
                  ...pos,
                  color: chapter.palette.accentSoft,
                }}
              >
                {snippet}
              </motion.span>
            );
          })}
        </motion.div>
      )}

      {/* Cinema Vignette */}
      <div
        className="absolute inset-0"
        style={{
          boxShadow: `inset 0 0 180px ${chapter.palette.bg}`,
        }}
      />
    </div>
  );
}
