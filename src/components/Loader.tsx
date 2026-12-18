import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { useLoading } from "../lib/LoadingContext";
import { useReducedMotion } from "../lib/useReducedMotion";

export type LoaderVariant = "spinner" | "skeleton" | "progress" | "full-page";

export interface LoaderProps {
  variant?: LoaderVariant;
  className?: string;
  size?: string;
  color?: string;
  label?: string;
  progress?: number;
  height?: string;
  width?: string;
  fullscreen?: boolean;
}

const Spinner = ({
  size = "w-10 h-10",
  color = "border-[#00FF88]",
  label = "Loading...",
}: Partial<LoaderProps>) => (
  <div className={cn("relative", size)} role="status" aria-label={label}>
    <div
      className={cn(
        "absolute inset-0 rounded-full border-2 border-t-transparent animate-spin",
        color
      )}
    />
    <div className="absolute inset-0 rounded-full border-2 border-[#00FF88]/15" />
    <span className="sr-only">{label}</span>
  </div>
);

const Skeleton = ({
  width = "w-full",
  height = "h-4",
  className,
}: Partial<LoaderProps>) => (
  <div
    className={cn(
      "bg-[#0D1C16]/60 rounded-md relative overflow-hidden border border-[#00FF88]/10",
      width,
      height,
      className
    )}
    role="status"
    aria-label="Loading content placeholder"
  >
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: "100%" }}
      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
      className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00FF88]/15 to-transparent w-1/2 h-full"
    />
  </div>
);

const Progress = ({
  progress = 0,
  color = "bg-[#00FF88]",
  label = "Loading progress",
}: Partial<LoaderProps>) => (
  <div
    className="w-full space-y-2"
    role="progressbar"
    aria-valuenow={progress}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-label={label}
  >
    <div className="h-1 w-full bg-[#0D1C16] rounded-full overflow-hidden border border-[#00FF88]/15">
      <motion.div
        className={cn("h-full", color)}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        transition={{ duration: 0.3 }}
      />
    </div>
  </div>
);

const BOOT_LINES = [
  "INITIALIZING DIGITAL ENVIRONMENT...",
  "LOADING INTERFACE MODULES...",
  "ESTABLISHING CONNECTION...",
  "ACCESS GRANTED",
];

const FullPageLoader = () => {
  const { setState } = useLoading();
  const shouldReduceMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(1);
  const [cardDismissed, setCardDismissed] = useState(false);
  const [isSplitting, setIsSplitting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setState("complete");
      return;
    }

    const t1 = setTimeout(() => setVisibleLines(2), 200);
    const t2 = setTimeout(() => setVisibleLines(3), 430);
    const t3 = setTimeout(() => setVisibleLines(4), 680);

    // First cleanly retract the terminal card, then part the shutters
    const dismissTimer = setTimeout(() => {
      setCardDismissed(true);
    }, 960);

    const splitTimer = setTimeout(() => {
      setIsSplitting(true);
      setState("hero-entering");
    }, 1120);

    const done = setTimeout(() => setState("complete"), 1700);
    const fallback = setTimeout(() => setState("complete"), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(dismissTimer);
      clearTimeout(splitTimer);
      clearTimeout(done);
      clearTimeout(fallback);
    };
  }, [setState, shouldReduceMotion]);

  const progressPct = (visibleLines / BOOT_LINES.length) * 100;

  return (
    <div
      className="fixed inset-0 z-[1000] pointer-events-none overflow-hidden"
      aria-live="polite"
    >
      {/* Top Shutter Panel */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "-104%" : "0%" }}
        transition={{ duration: 0.56, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#050807] border-b-2 border-[#00FF88]/70 shadow-[0_4px_24px_rgba(0,255,136,0.28)] overflow-hidden will-change-transform"
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,255,136,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,136,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FF88]/75">
          <span>ABHIRUP.OS // KERNEL_BOOT</span>
          <span>SEC_PROTOCOL: TLS_1.3</span>
        </div>
      </motion.div>

      {/* Bottom Shutter Panel */}
      <motion.div
        initial={{ y: "0%" }}
        animate={{ y: isSplitting ? "104%" : "0%" }}
        transition={{ duration: 0.56, ease: [0.77, 0, 0.175, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#050807] border-t-2 border-[#00FF88]/70 shadow-[0_-4px_24px_rgba(0,255,136,0.28)] overflow-hidden will-change-transform"
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0,255,136,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,136,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#82918A]">
          <span>NODE: KOLKATA_IN</span>
          <span className="text-[#00FF88]">
            {isSplitting ? "PORTAL OPEN" : `SYNC ${Math.round(progressPct)}%`}
          </span>
        </div>
      </motion.div>

      {/* Centered Terminal Card (cleanly retracts before shutters part) */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={
            cardDismissed
              ? { scale: 0.94, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="w-full max-w-lg rounded-2xl bg-[#0A100E]/95 border border-[#00FF88]/35 p-6 md:p-8 shadow-[0_0_60px_rgba(0,255,136,0.16)]"
        >
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#00FF88]/15">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4655]/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#00FF88]" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00FF88]">
              ABHIRUP.SARKAR // SYS
            </span>
          </div>

          <div className="space-y-2.5 font-mono text-xs md:text-sm">
            {BOOT_LINES.slice(0, visibleLines).map((line, idx) => {
              const isGranted = idx === BOOT_LINES.length - 1;
              return (
                <motion.div
                  key={line}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.15 }}
                  className={cn(
                    "flex items-center gap-2.5",
                    isGranted
                      ? "text-[#00FF88] font-bold tracking-wider pt-1"
                      : "text-[#A4FFCB]/85"
                  )}
                >
                  <span className="text-[#00FF88]">&gt;</span>
                  <span>{line}</span>
                  {idx === visibleLines - 1 && !isGranted && (
                    <span className="inline-block w-2 h-4 bg-[#00FF88] animate-pulse" />
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 h-1.5 w-full bg-[#050807] rounded-full overflow-hidden border border-[#00FF88]/20">
            <motion.div
              initial={{ width: "8%" }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-[#00C853] via-[#00FF88] to-[#A4FFCB] shadow-[0_0_16px_#00FF88]"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Loader = ({
  variant = "full-page",
  className,
  size,
  color,
  label,
  progress,
  height,
  width,
  fullscreen = false,
}: LoaderProps) => {
  const containerClasses = cn(
    "flex items-center justify-center",
    fullscreen && "fixed inset-0 z-50 bg-[#050807]/80 backdrop-blur-sm",
    className
  );

  switch (variant) {
    case "spinner":
      return (
        <div className={containerClasses}>
          <Spinner size={size} color={color} label={label} />
        </div>
      );
    case "skeleton":
      return <Skeleton width={width} height={height} className={className} />;
    case "progress":
      return (
        <div className={cn("w-full", className)}>
          <Progress progress={progress} color={color} label={label} />
        </div>
      );
    case "full-page":
      return <FullPageLoader key="full-page-loader" />;
    default:
      return null;
  }
};

Loader.Spinner = Spinner;
Loader.Skeleton = Skeleton;
Loader.Progress = Progress;

export default Loader;
