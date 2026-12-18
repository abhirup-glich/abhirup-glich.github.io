import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "../lib/useReducedMotion";

type CursorMode = "normal" | "button" | "card" | "link";

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [mode, setMode] = useState<CursorMode>("normal");
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Snappy pointer tracking for the arrow tip
  const arrowX = useSpring(rawX, { damping: 38, stiffness: 800, mass: 0.15 });
  const arrowY = useSpring(rawY, { damping: 38, stiffness: 800, mass: 0.15 });

  // Slight lag for the outer ring / HUD
  const trailX = useSpring(rawX, { damping: 26, stiffness: 300, mass: 0.35 });
  const trailY = useSpring(rawY, { damping: 26, stiffness: 300, mass: 0.35 });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;

    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    let rafCoords = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);

      let targetX = e.clientX;
      let targetY = e.clientY;

      const el = e.target as HTMLElement | null;
      const btn = el?.closest(
        "button, .magnetic, [data-cursor='button']"
      ) as HTMLElement | null;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(targetX - cx, targetY - cy);
        if (dist < 110) {
          targetX = targetX + (cx - targetX) * 0.16;
          targetY = targetY + (cy - targetY) * 0.16;
        }
      }

      rawX.set(targetX);
      rawY.set(targetY);

      if (!rafCoords) {
        rafCoords = requestAnimationFrame(() => {
          setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
          rafCoords = 0;
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='card']")) {
        setMode("card");
      } else if (target.closest("button, .magnetic, [data-cursor='button']")) {
        setMode("button");
      } else if (target.closest("a, [role='button'], input, textarea, select")) {
        setMode("link");
      } else {
        setMode("normal");
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafCoords) cancelAnimationFrame(rafCoords);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  if (shouldReduceMotion || !isVisible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] hidden lg:block"
      aria-hidden="true"
    >
      {/* Trailing Halo / Card Scan Ring */}
      <motion.div
        className="absolute rounded-full border flex items-center justify-center"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: mode === "card" ? 44 : mode === "button" ? 38 : 26,
          height: mode === "card" ? 44 : mode === "button" ? 38 : 26,
          opacity: mode === "normal" ? 0.35 : 0.75,
          borderColor:
            mode === "card"
              ? "rgba(0, 255, 136, 0.65)"
              : "rgba(0, 255, 136, 0.35)",
          backgroundColor:
            mode === "button"
              ? "rgba(0, 255, 136, 0.08)"
              : "rgba(0, 255, 136, 0.01)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        {mode === "card" && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-full rounded-full border border-dashed border-[#00FF88]/70"
          />
        )}
      </motion.div>

      {/* Click Ripple */}
      {isClicking && (
        <motion.div
          key="ripple"
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
          className="absolute w-7 h-7 rounded-full border border-[#00FF88]"
          style={{
            x: arrowX,
            y: arrowY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      )}

      {/* Green Arrow Pointer (Hotspot at top-left tip 0,0) */}
      <motion.div
        className="absolute top-0 left-0"
        style={{
          x: arrowX,
          y: arrowY,
        }}
        animate={{
          scale: isClicking ? 0.86 : mode !== "normal" ? 1.14 : 1,
        }}
        transition={{ type: "spring", stiffness: 450, damping: 24 }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: "drop-shadow(0 0 8px rgba(0, 255, 136, 0.65))",
          }}
        >
          <path
            d="M3 2L20 11.5L11.5 13.5L8.5 21.5L3 2Z"
            fill={mode === "link" || mode === "button" ? "#A4FFCB" : "#00FF88"}
            stroke="#050807"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Subtle Coordinate HUD */}
      <motion.div
        className="absolute font-mono text-[9px] tracking-wider text-[#00FF88]/70 bg-[#050807]/80 border border-[#00FF88]/20 px-1.5 py-0.5 rounded select-none whitespace-nowrap"
        style={{
          x: trailX,
          y: trailY,
          translateX: "20px",
          translateY: "20px",
        }}
      >
        X:{String(coords.x).padStart(4, "0")} Y:{String(coords.y).padStart(4, "0")}
      </motion.div>
    </div>
  );
}
