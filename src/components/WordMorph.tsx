import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../lib/useReducedMotion";
import { cn } from "../lib/utils";
import { useLoading } from "../lib/LoadingContext";

const skills = [
  "Cybersecurity",
  "Ethical Hacking",
  "Web Application Security",
  "Burp Suite",
  "TryHackMe Labs",
  "Python & Automation",
  "React.js & Next.js",
  "Computer Vision",
  "UI/UX Engineering",
  "Network Analysis",
];

interface WordMorphProps {
  className?: string;
}

export default function WordMorph({ className }: WordMorphProps) {
  const { state } = useLoading();
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion || state !== "complete") return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % skills.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion, state]);

  return (
    <div
      className={cn(
        "relative flex items-center justify-center min-h-[48px] px-4",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-xl cyber-glass border border-[#00FF88]/30 shadow-[0_0_24px_rgba(0,255,136,0.12)]">
        <span className="font-mono text-xs sm:text-sm text-[#00FF88] select-none">
          &gt;_
        </span>
        {shouldReduceMotion ? (
          <span className="font-mono text-base sm:text-xl md:text-2xl font-semibold tracking-wider text-[#A4FFCB] uppercase">
            {skills[0]}
          </span>
        ) : (
          <div className="overflow-hidden min-w-[210px] sm:min-w-[300px] text-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={skills[index]}
                initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="block font-mono text-base sm:text-xl md:text-2xl font-semibold tracking-wider text-[#A4FFCB] uppercase drop-shadow-[0_0_12px_rgba(0,255,136,0.35)]"
              >
                {skills[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        )}
        <span className="w-2 h-5 bg-[#00FF88] animate-pulse shrink-0" />
      </div>
    </div>
  );
}
