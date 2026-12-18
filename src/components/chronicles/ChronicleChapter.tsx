import { motion } from "framer-motion";
import { ArrowRight, Github, Mail, Compass, Home } from "lucide-react";
import type { ChronicleChapterData } from "./chroniclesData";
import { CONVERGENCE_SPECTRUM } from "./chroniclesData";
import { useReducedMotion } from "../../lib/useReducedMotion";

interface ChronicleChapterProps {
  chapter: ChronicleChapterData;
  isLast: boolean;
  onNext: () => void;
  onNavigatePortfolio: (hash?: string) => void;
}

export default function ChronicleChapter({
  chapter,
  isLast,
  onNext,
  onNavigatePortfolio,
}: ChronicleChapterProps) {
  const shouldReduceMotion = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <article
      className={`relative z-10 min-h-[100dvh] w-full flex flex-col justify-center px-6 sm:px-12 lg:px-20 ${
        chapter.isConvergence ? "pt-20 pb-24" : "pt-28 pb-32"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full">
        <div
          className={
            chapter.isConvergence
              ? "max-w-4xl space-y-4 sm:space-y-5"
              : "max-w-2xl space-y-6 sm:space-y-8"
          }
        >
          {/* Eyebrow / Sector Metadata */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease }}
            className="flex flex-wrap items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em]"
            style={{ color: chapter.palette.accent }}
          >
            <span
              className="w-8 h-[1px]"
              style={{ backgroundColor: chapter.palette.accent }}
            />
            <span>CHAPTER {chapter.number}</span>
            <span className="opacity-40">//</span>
            <span style={{ color: chapter.palette.accentSoft }} className="opacity-75">
              {chapter.locationCode}
            </span>
          </motion.div>

          {/* Editorial Movie Title */}
          <div className="space-y-2.5">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease }}
              className={`font-display font-bold tracking-tight leading-[0.96] ${
                chapter.isConvergence
                  ? "text-4xl sm:text-5xl md:text-6xl lg:text-[4.6rem]"
                  : "text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem]"
              }`}
              style={{
                color: chapter.palette.accentSoft,
                textShadow: `0 0 48px ${chapter.palette.fogA}`,
              }}
            >
              {chapter.title}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease }}
              className={`font-display font-medium tracking-tight opacity-85 ${
                chapter.isConvergence
                  ? "text-base sm:text-lg md:text-xl"
                  : "text-lg sm:text-xl md:text-2xl"
              }`}
              style={{ color: chapter.palette.accent }}
            >
              {chapter.subtitle}
            </motion.p>
          </div>

          {/* Unfolding Story Narrative */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease }}
            className={`max-w-xl ${
              chapter.isConvergence
                ? "space-y-2.5 text-sm sm:text-[0.98rem] leading-[1.65]"
                : "space-y-4 text-sm sm:text-base md:text-[1.08rem] leading-[1.78]"
            }`}
            style={{ color: "rgba(235, 242, 245, 0.82)" }}
          >
            {chapter.narrative.map((para, idx) => (
              <p key={idx}>
                {para.text}
                {para.highlight && (
                  <span
                    className="font-semibold"
                    style={{
                      color: chapter.palette.accent,
                      textShadow: `0 0 18px ${chapter.palette.fogA}`,
                    }}
                  >
                    {para.highlight}
                  </span>
                )}
                {para.after}
              </p>
            ))}
          </motion.div>

          {/* Natural Discovered Skills Inscription (No Cards / No Grid) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.72, ease }}
            className="pt-4 border-t max-w-xl"
            style={{ borderColor: `rgba(${chapter.palette.particle}, 0.25)` }}
          >
            <p
              className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.26em] mb-2.5 opacity-70"
              style={{ color: chapter.palette.accentSoft }}
            >
              {chapter.isConvergence ? "UNIFIED SIGNAL" : "SKILLS REVEALED"}
            </p>
            <p
              className="font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase leading-relaxed"
              style={{ color: chapter.palette.accentSoft }}
            >
              {chapter.skills.map((skill, idx) => (
                <span key={skill}>
                  <span>{skill}</span>
                  {idx < chapter.skills.length - 1 && (
                    <span
                      className="mx-2.5 opacity-55"
                      style={{ color: chapter.palette.accent }}
                    >
                      ·
                    </span>
                  )}
                </span>
              ))}
            </p>
          </motion.div>

          {/* Chapter 08 Special Finale OR Minimal Continue Trigger */}
          {chapter.isConvergence ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.9, ease }}
              className="pt-2 space-y-5 max-w-3xl"
            >
              {/* Color Convergence Line */}
              <div
                className="h-[2px] w-48 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${CONVERGENCE_SPECTRUM.join(", ")})`,
                  boxShadow: "0 0 18px rgba(0, 255, 136, 0.45)",
                }}
              />

              <blockquote
                className="font-display text-xl sm:text-2xl md:text-[1.85rem] font-semibold tracking-tight leading-snug text-[#E6F4EC]"
                style={{
                  textShadow: "0 0 28px rgba(0, 255, 136, 0.25)",
                }}
              >
                &ldquo;I don&apos;t just build technology. I explore it, create it,
                and secure it.&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  data-cursor="button"
                  onClick={() => onNavigatePortfolio("#projects")}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00FF88] text-[#050807] font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#A4FFCB] hover:shadow-[0_0_28px_rgba(0,255,136,0.4)] transition-all"
                >
                  <Compass size={15} />
                  <span>Explore My Projects</span>
                </button>

                <a
                  href="https://github.com/abhirup-glich"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="button"
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#0D1C16]/75 border border-[#00FF88]/35 text-[#E6F4EC] font-mono text-xs uppercase tracking-[0.16em] hover:border-[#00FF88] hover:text-[#00FF88] transition-all backdrop-blur-md"
                >
                  <Github size={15} />
                  <span>View My GitHub</span>
                </a>

                <button
                  type="button"
                  data-cursor="button"
                  onClick={() => onNavigatePortfolio("#contact")}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#0D1C16]/75 border border-[#00FF88]/35 text-[#E6F4EC] font-mono text-xs uppercase tracking-[0.16em] hover:border-[#00FF88] hover:text-[#00FF88] transition-all backdrop-blur-md"
                >
                  <Mail size={15} />
                  <span>Contact Me</span>
                </button>

                <button
                  type="button"
                  data-cursor="button"
                  onClick={() => onNavigatePortfolio()}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 text-[#A4FFCB]/85 font-mono text-xs uppercase tracking-[0.16em] hover:border-[#00FF88]/60 hover:text-[#00FF88] transition-all"
                >
                  <Home size={14} />
                  <span>Return to Portfolio</span>
                </button>
              </div>
            </motion.div>
          ) : (
            !isLast && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.88, ease }}
                className="pt-2"
              >
                <button
                  type="button"
                  onClick={onNext}
                  data-cursor="button"
                  className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] pb-1.5 border-b transition-all"
                  style={{
                    color: chapter.palette.accentSoft,
                    borderColor: `rgba(${chapter.palette.particle}, 0.5)`,
                  }}
                >
                  <span>Continue the Story</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1.5 transition-transform"
                    style={{ color: chapter.palette.accent }}
                  />
                </button>
              </motion.div>
            )
          )}
        </div>
      </div>
    </article>
  );
}
