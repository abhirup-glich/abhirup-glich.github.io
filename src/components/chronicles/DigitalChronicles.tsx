import { useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import {
  CHRONICLES_CHAPTERS,
  CONVERGENCE_SPECTRUM,
} from "./chroniclesData";
import ChapterSceneVisual from "./ChapterSceneVisual";
import ChronicleChapter from "./ChronicleChapter";
import { useReducedMotion } from "../../lib/useReducedMotion";

interface DigitalChroniclesProps {
  chapterIndex: number;
  onSelectChapter: (index: number) => void;
  onExit: (hash?: string) => void;
}

export default function DigitalChronicles({
  chapterIndex,
  onSelectChapter,
  onExit,
}: DigitalChroniclesProps) {
  const safeIndex = Math.max(
    0,
    Math.min(CHRONICLES_CHAPTERS.length - 1, chapterIndex)
  );
  const chapter = CHRONICLES_CHAPTERS[safeIndex];
  const shouldReduceMotion = useReducedMotion();
  const scrollLockRef = useRef(false);

  const goNext = useCallback(() => {
    if (safeIndex < CHRONICLES_CHAPTERS.length - 1) {
      onSelectChapter(safeIndex + 1);
    }
  }, [safeIndex, onSelectChapter]);

  const goPrev = useCallback(() => {
    if (safeIndex > 0) {
      onSelectChapter(safeIndex - 1);
    }
  }, [safeIndex, onSelectChapter]);

  // Update page title while inside chronicles
  useEffect(() => {
    const prevTitle = document.title;
    document.title = `${chapter.number} // ${chapter.title} — The Digital Chronicles`;
    return () => {
      document.title = prevTitle;
    };
  }, [chapter.number, chapter.title]);

  // Lock background page scroll
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onExit();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, onExit]);

  // Thoughtful wheel gesture to step chapters (debounced)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (scrollLockRef.current) return;
    if (Math.abs(e.deltaY) < 42) return;

    scrollLockRef.current = true;
    if (e.deltaY > 0) {
      goNext();
    } else {
      goPrev();
    }
    setTimeout(() => {
      scrollLockRef.current = false;
    }, 900);
  };

  const progressPct =
    ((safeIndex + 1) / CHRONICLES_CHAPTERS.length) * 100;

  return (
    <section
      aria-label="The Digital Chronicles"
      onWheel={handleWheel}
      className="fixed inset-0 z-[180] overflow-y-auto overflow-x-hidden no-scrollbar"
      style={{ backgroundColor: chapter.palette.bg }}
    >
      {/* Top Hairline Progress Indicator */}
      <div className="fixed top-0 inset-x-0 h-[2px] z-[200] bg-white/10">
        <motion.div
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="h-full"
          style={{
            background: chapter.isConvergence
              ? `linear-gradient(90deg, ${CONVERGENCE_SPECTRUM.join(", ")})`
              : chapter.palette.accent,
            boxShadow: `0 0 14px ${chapter.palette.accent}`,
          }}
        />
      </div>

      {/* Minimal Top Navigation HUD */}
      <header className="fixed top-0 inset-x-0 z-[195] px-5 sm:px-10 py-5 flex items-center justify-between gap-4 pointer-events-none">
        <button
          type="button"
          onClick={() => onExit()}
          data-cursor="button"
          className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-white/80 hover:text-white transition-colors px-3 py-1.5 rounded-full bg-black/35 border border-white/15 backdrop-blur-md"
        >
          <X size={13} style={{ color: chapter.palette.accent }} />
          <span>Return to Portfolio</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-3 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-white/75 px-3.5 py-1.5 rounded-full bg-black/35 border border-white/15 backdrop-blur-md">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: chapter.palette.accent,
              boxShadow: `0 0 8px ${chapter.palette.accent}`,
            }}
          />
          <span>
            {chapter.number} / 0{CHRONICLES_CHAPTERS.length}
          </span>
          <span className="hidden sm:inline opacity-40">·</span>
          <span
            className="hidden sm:inline"
            style={{ color: chapter.palette.accentSoft }}
          >
            {chapter.title}
          </span>
        </div>
      </header>

      {/* Full-Screen Animated Scene Backdrop & Foreground */}
      <AnimatePresence mode="wait">
        <motion.div
          key={chapter.slug}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 1.035 }
          }
          animate={{ opacity: 1, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.985 }
          }
          transition={{
            duration: shouldReduceMotion ? 0.15 : 0.72,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative min-h-[100dvh] w-full"
        >
          <ChapterSceneVisual chapter={chapter} />
          <ChronicleChapter
            chapter={chapter}
            isLast={safeIndex === CHRONICLES_CHAPTERS.length - 1}
            onNext={goNext}
            onNavigatePortfolio={onExit}
          />
        </motion.div>
      </AnimatePresence>

      {/* Minimal Floating Bottom Chapter Controls */}
      <footer className="fixed bottom-0 inset-x-0 z-[195] px-5 sm:px-10 py-5 flex items-center justify-between gap-4 pointer-events-none">
        {/* Previous Button */}
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIndex === 0}
          data-cursor="button"
          className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] px-3.5 py-2 rounded-full bg-black/40 border border-white/15 backdrop-blur-md text-white/80 hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-all"
        >
          <ArrowLeft size={13} style={{ color: chapter.palette.accent }} />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {/* Chapter Timeline Dots */}
        <nav
          aria-label="Chapter Navigation"
          className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 px-3.5 py-2 rounded-full bg-black/40 border border-white/12 backdrop-blur-md"
        >
          {CHRONICLES_CHAPTERS.map((ch, idx) => {
            const isActive = idx === safeIndex;
            const isPast = idx < safeIndex;
            return (
              <button
                key={ch.slug}
                type="button"
                onClick={() => onSelectChapter(idx)}
                aria-label={`Chapter ${ch.number}: ${ch.title}`}
                aria-current={isActive ? "step" : undefined}
                title={`${ch.number} — ${ch.title}`}
                className="group relative flex items-center justify-center p-1"
              >
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? "22px" : "7px",
                    height: "7px",
                    backgroundColor: isActive
                      ? ch.palette.accent
                      : isPast
                        ? ch.palette.accent
                        : "rgba(255,255,255,0.28)",
                    opacity: isActive ? 1 : isPast ? 0.55 : 0.65,
                    boxShadow: isActive
                      ? `0 0 12px ${ch.palette.accent}`
                      : undefined,
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Continue Button (mirrors scene trigger; hidden on final chapter) */}
        <button
          type="button"
          onClick={goNext}
          disabled={safeIndex === CHRONICLES_CHAPTERS.length - 1}
          data-cursor="button"
          className="pointer-events-auto inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] px-3.5 py-2 rounded-full bg-black/40 border backdrop-blur-md text-white/90 hover:text-white disabled:opacity-0 disabled:pointer-events-none transition-all"
          style={{ borderColor: `rgba(${chapter.palette.particle}, 0.45)` }}
        >
          <span className="hidden sm:inline">Continue</span>
          <ArrowRight size={13} style={{ color: chapter.palette.accent }} />
        </button>
      </footer>
    </section>
  );
}

