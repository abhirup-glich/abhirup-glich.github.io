import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "../../lib/useReducedMotion";

interface ChroniclesGatewayProps {
  onEnter: () => void;
}

/**
 * Full-width, ultra-minimal horizontal gateway strip integrated seamlessly
 * into the existing Matrix portfolio — intentionally NOT a card or banner.
 */
export default function ChroniclesGateway({ onEnter }: ChroniclesGatewayProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="chronicles"
      aria-label="The Digital Chronicles Gateway"
      className="relative w-full overflow-hidden border-y border-[#00FF88]/15 bg-[#040806]/80 backdrop-blur-sm py-9 sm:py-11 px-6 sm:px-10 lg:px-16"
    >
      {/* Subtle atmospheric green horizon glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#00FF88]/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,0.06),transparent_68%)]"
        aria-hidden="true"
      />

      {/* Faint ambient Matrix whispers */}
      {!shouldReduceMotion && (
        <motion.div
          animate={{ x: ["-4%", "4%", "-4%"], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-8 font-mono text-[9px] tracking-[0.42em] text-[#00FF88]/30 whitespace-nowrap overflow-hidden"
        >
          <span>01 // ORIGIN · 02 // ARCHITECT · 03 // MACHINE</span>
          <span className="hidden lg:inline">
            04 // SHADOW · 05 // INTERFACE · 06 // INTELLIGENCE · 07 // NETWORK · 08 // CONVERGENCE
          </span>
        </motion.div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 md:gap-8 text-center md:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
          <div className="inline-flex items-center justify-center md:justify-start gap-2.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#00FF88] shadow-[0_0_10px_#00FF88] animate-pulse shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#00FF88]">
              BEYOND THE CODE — A DIGITAL CHRONICLE
            </span>
          </div>

          <span
            className="hidden sm:inline-block w-[1px] h-3.5 bg-[#00FF88]/25"
            aria-hidden="true"
          />

          <p className="text-sm sm:text-[15px] text-[#A4FFCB]/80 font-normal tracking-wide">
            Every skill has a story. Discover mine.
          </p>
        </div>

        <button
          type="button"
          onClick={onEnter}
          data-cursor="button"
          className="group inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E6F4EC] hover:text-[#00FF88] pb-1 border-b border-[#00FF88]/40 hover:border-[#00FF88] transition-all shrink-0"
        >
          <span>ENTER THE CHRONICLES</span>
          <ArrowRight
            size={14}
            className="text-[#00FF88] group-hover:translate-x-1.5 transition-transform"
          />
        </button>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#00FF88]/35 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
