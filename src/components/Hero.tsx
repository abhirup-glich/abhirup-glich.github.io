import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ChevronDown, Shield, Terminal } from "lucide-react";
import WordMorph from "./WordMorph";
import { useLoading } from "../lib/LoadingContext";
import { useReducedMotion } from "../lib/useReducedMotion";
import { cn } from "../lib/utils";

import pythonLogo from "../assets/bg_logo/Python-logo-notext.svg.webp";
import reactLogo from "../assets/bg_logo/React-icon.svg.webp";
import kaliLogo from "../assets/bg_logo/Kali-dragon-icon.svg.png";
import dockerLogo from "../assets/bg_logo/docker.svg";
import typescriptLogo from "../assets/bg_logo/typescript.svg";
import vscodeLogo from "../assets/bg_logo/Visual_Studio_Code_1.35_icon.svg.webp";
import wiresharkLogo from "../assets/bg_logo/Wireshark_icon_new.png";
import supabaseLogo from "../assets/bg_logo/supabase.svg";

const bgLogos = [
  { src: pythonLogo, name: "Python", size: 74, top: "16%", left: "7%", depth: 1.4, blur: 0 },
  { src: reactLogo, name: "React", size: 88, top: "18%", left: "84%", depth: 2.1, blur: 0.5 },
  { src: kaliLogo, name: "Kali Linux", size: 68, top: "67%", left: "9%", depth: 1.8, blur: 0 },
  { src: dockerLogo, name: "Docker", size: 82, top: "70%", left: "83%", depth: 1.5, blur: 0.5 },
  { src: typescriptLogo, name: "TypeScript", size: 64, top: "11%", left: "58%", depth: 1.1, blur: 1 },
  { src: vscodeLogo, name: "VS Code", size: 72, top: "82%", left: "46%", depth: 1.2, blur: 1.5 },
  { src: wiresharkLogo, name: "Wireshark", size: 68, top: "42%", left: "5%", depth: 2.3, blur: 0 },
  { src: supabaseLogo, name: "Supabase", size: 70, top: "44%", left: "89%", depth: 1.9, blur: 0.5 },
];

const hudTags = [
  { label: "NETWORK STATUS", value: "SECURE" },
  { label: "ENCRYPTION", value: "ACTIVE" },
  { label: "FIREWALL", value: "ENABLED" },
  { label: "SYSTEM INTEGRITY", value: "VERIFIED" },
];

const DEPTH_LAYERS = [
  { z: -8, x: 1.5, y: 1.5, color: "rgba(0, 255, 136, 0.32)" },
  { z: -16, x: 3, y: 3, color: "rgba(0, 200, 83, 0.25)" },
  { z: -24, x: 4.5, y: 4.5, color: "rgba(0, 200, 83, 0.18)" },
  { z: -32, x: 6, y: 6, color: "rgba(0, 255, 136, 0.12)" },
  { z: -40, x: 7.5, y: 7.5, color: "rgba(0, 255, 136, 0.06)" },
];

const CIPHER_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";
const TARGET_NAME = "ABHIRUP SARKAR";

function FloatingToolLogo({
  logo,
  index,
  smoothMouseX,
  smoothMouseY,
}: {
  logo: (typeof bgLogos)[number];
  index: number;
  smoothMouseX: MotionValue<number>;
  smoothMouseY: MotionValue<number>;
}) {
  const x = useTransform(
    smoothMouseX,
    [-0.5, 0.5],
    [-logo.depth * 28, logo.depth * 28]
  );
  const y = useTransform(
    smoothMouseY,
    [-0.5, 0.5],
    [-logo.depth * 22, logo.depth * 22]
  );

  return (
    <motion.div
      className={cn(
        "absolute pointer-events-none select-none",
        index >= 4 && "hidden md:block"
      )}
      style={{
        top: logo.top,
        left: logo.left,
        x,
        y,
        filter: logo.blur ? `blur(${logo.blur}px)` : undefined,
      }}
    >
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, index % 2 === 0 ? 7 : -7, 0],
        }}
        transition={{
          duration: 5.5 + index * 0.7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex flex-col items-center gap-1.5"
      >
        <div className="p-3 rounded-2xl bg-[#0D1C16]/55 border border-[#00FF88]/25 backdrop-blur-md opacity-45 shadow-[0_0_28px_rgba(0,255,136,0.12)]">
          <img
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            className="object-contain opacity-90"
            style={{
              width: `${Math.round(logo.size * 0.65)}px`,
              height: `${Math.round(logo.size * 0.65)}px`,
            }}
          />
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#00FF88]/45">
          {logo.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { state } = useLoading();
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const isTouch =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const [displayName, setDisplayName] = useState(TARGET_NAME);

  const yParallax = useTransform(
    scrollY,
    [0, 900],
    shouldReduceMotion ? [0, 0] : [0, 220]
  );
  const opacityFade = useTransform(
    scrollY,
    [0, 520],
    shouldReduceMotion ? [1, 1] : [1, 0]
  );

  // Mouse-responsive 3D tilt & spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 28, stiffness: 200 });
  const smoothMouseY = useSpring(mouseY, { damping: 28, stiffness: 200 });

  const nameRotateX = useTransform(smoothMouseY, [-0.5, 0.5], ["16deg", "-16deg"]);
  const nameRotateY = useTransform(smoothMouseX, [-0.5, 0.5], ["-18deg", "18deg"]);
  const nameShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-20, 20]);
  const nameShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [-12, 12]);

  const haloBackground = useTransform(
    [smoothMouseX, smoothMouseY],
    ([mx, my]) =>
      `radial-gradient(460px circle at ${((mx as number) + 0.5) * 100}% ${
        ((my as number) + 0.5) * 100
      }%, rgba(0, 255, 136, 0.16), rgba(0, 200, 83, 0.05) 45%, transparent 72%)`
  );

  useEffect(() => {
    if (shouldReduceMotion || isTouch) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldReduceMotion, isTouch, mouseX, mouseY]);

  // Brief cipher-decode animation on reveal
  useEffect(() => {
    if (state !== "hero-entering" || shouldReduceMotion) return;
    let frame = 0;
    const totalFrames = 16;
    const interval = setInterval(() => {
      frame++;
      const resolvedCount = Math.floor((frame / totalFrames) * TARGET_NAME.length);
      setDisplayName(
        TARGET_NAME.split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < resolvedCount) return ch;
            return CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
          })
          .join("")
      );
      if (frame >= totalFrames) {
        setDisplayName(TARGET_NAME);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [state, shouldReduceMotion]);

  const entering = state === "hero-entering" || state === "complete";

  return (
    <section
      id="home"
      ref={containerRef}
      className={cn(
        "relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-4 sm:px-8 lg:px-16 overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        entering ? "scale-100" : "scale-[1.04]"
      )}
    >
      {/* 3D Perspective Cyber Floor Grid */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden z-[1] opacity-40"
        aria-hidden="true"
        style={{ perspective: "650px" }}
      >
        <div
          className="w-[160%] -ml-[30%] h-[200%] origin-top"
          style={{
            transform: "rotateX(72deg)",
            backgroundImage:
              "linear-gradient(to right, rgba(0, 255, 136, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 136, 0.16) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 45%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.9) 45%, transparent 100%)",
          }}
        />
      </div>

      {/* Subtle Orbital Ring Backdrop */}
      {!shouldReduceMotion && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-[1]"
          aria-hidden="true"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] lg:w-[700px] lg:h-[700px] rounded-full border border-dashed border-[#00FF88]/12"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className="absolute w-[260px] h-[260px] sm:w-[430px] sm:h-[430px] lg:w-[540px] lg:h-[540px] rounded-full border border-[#00FF88]/10"
          />
        </div>
      )}

      {/* Cursor-Reactive Spotlight Halo */}
      {!shouldReduceMotion && !isTouch && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{ background: haloBackground }}
          aria-hidden="true"
        />
      )}

      {/* Background Floating Tools Layer */}
      {!shouldReduceMotion && (
        <div
          className="absolute inset-0 z-[2] pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {bgLogos.map((logo, index) => (
            <FloatingToolLogo
              key={logo.name}
              logo={logo}
              index={index}
              smoothMouseX={smoothMouseX}
              smoothMouseY={smoothMouseY}
            />
          ))}
        </div>
      )}

      {/* Main Centered Hero Content */}
      <motion.div
        style={{ y: yParallax, opacity: opacityFade }}
        className="relative z-10 max-w-6xl mx-auto w-full flex flex-col items-center text-center space-y-7"
      >
        {/* Status Badge */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full cyber-glass text-[11px] font-mono uppercase tracking-[0.22em] text-[#00FF88] shadow-[0_0_24px_rgba(0,255,136,0.12)]"
        >
          <span className="w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88] animate-pulse" />
          <span>SYSTEM ONLINE // DIGITAL HEADQUARTERS</span>
        </motion.div>

        {/* Big Responsive 3D Extruded Name with Tactical Brackets */}
        <div className="relative w-full [perspective:1200px] py-4 px-2 sm:px-8">
          {/* Corner Targeting Brackets */}
          <span
            aria-hidden="true"
            className="hidden md:block absolute top-0 left-4 w-6 h-6 border-t-2 border-l-2 border-[#00FF88]/45 rounded-tl-sm"
          />
          <span
            aria-hidden="true"
            className="hidden md:block absolute top-0 right-4 w-6 h-6 border-t-2 border-r-2 border-[#00FF88]/45 rounded-tr-sm"
          />
          <span
            aria-hidden="true"
            className="hidden md:block absolute bottom-0 left-4 w-6 h-6 border-b-2 border-l-2 border-[#00FF88]/45 rounded-bl-sm"
          />
          <span
            aria-hidden="true"
            className="hidden md:block absolute bottom-0 right-4 w-6 h-6 border-b-2 border-r-2 border-[#00FF88]/45 rounded-br-sm"
          />

          <motion.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              rotateX: shouldReduceMotion || isTouch ? 0 : nameRotateX,
              rotateY: shouldReduceMotion || isTouch ? 0 : nameRotateY,
              x: shouldReduceMotion || isTouch ? 0 : nameShiftX,
              y: shouldReduceMotion || isTouch ? 0 : nameShiftY,
              transformStyle: "preserve-3d",
            }}
            className="relative inline-block select-none"
          >
            {/* Multi-Layer 3D Extrusion Stack */}
            {DEPTH_LAYERS.map((layer) => (
              <span
                key={layer.z}
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 font-display text-[11vw] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[8.4rem] font-bold tracking-tight leading-[0.95] uppercase pointer-events-none"
                style={{
                  color: layer.color,
                  transform: `translateZ(${layer.z}px) translate(${layer.x}px, ${layer.y}px)`,
                }}
              >
                {displayName}
              </span>
            ))}

            {/* Primary 3D Foreground Name */}
            <h1
              aria-label={TARGET_NAME}
              className="relative font-display text-[11.5vw] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[8.4rem] font-bold tracking-tight leading-[0.95] uppercase bg-clip-text text-transparent bg-gradient-to-b from-[#FFFFFF] via-[#A4FFCB] to-[#00FF88] drop-shadow-[0_12px_40px_rgba(0,255,136,0.28)]"
              style={{ transform: "translateZ(26px)" }}
            >
              {displayName}
            </h1>
          </motion.div>
        </div>

        {/* One-by-One Skills Showcase */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex flex-col items-center gap-3"
        >
          <WordMorph />
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#82918A]">
            CYBERSECURITY ENTHUSIAST | DEVELOPER | DIGITAL BUILDER
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#82918A] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed"
        >
          Exploring vulnerabilities, building digital experiences, and understanding the
          systems that power our connected world.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto pt-2"
        >
          <a
            href="#projects"
            data-cursor="button"
            className="magnetic group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#00FF88] text-[#050807] font-mono text-xs font-bold uppercase tracking-[0.18em] hover:bg-[#A4FFCB] hover:shadow-[0_0_32px_rgba(0,255,136,0.4)] active:scale-[0.98] transition-all"
          >
            <span>EXPLORE MY WORK</span>
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>

          <a
            href="#contact"
            data-cursor="button"
            className="magnetic group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl cyber-glass text-[#E6F4EC] font-mono text-xs font-semibold uppercase tracking-[0.18em] hover:border-[#00FF88]/65 hover:text-[#00FF88] hover:shadow-[0_0_24px_rgba(0,255,136,0.16)] active:scale-[0.98] transition-all"
          >
            <Terminal size={15} className="text-[#00FF88]" />
            <span>INITIALIZE CONNECTION</span>
          </a>
        </motion.div>

        {/* Decorative HUD Status Strip */}
        <motion.div
          initial={false}
          animate={{ opacity: 1 }}
          className="pt-4 flex flex-wrap items-center justify-center gap-2.5"
          aria-hidden="true"
        >
          {hudTags.map((hud) => (
            <div
              key={hud.label}
              className="cyber-glass px-3 py-1 rounded-lg font-mono text-[9px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5"
            >
              <Shield size={10} className="text-[#00FF88]" />
              <span className="text-[#82918A]">{hud.label}:</span>
              <span className="text-[#00FF88] font-semibold">{hud.value}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      {!shouldReduceMotion && (
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[#00FF88]/70 hover:text-[#00FF88] transition-colors z-10"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.25em]">
            SCROLL
          </span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      )}
    </section>
  );
}
