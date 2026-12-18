import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { fetchStartups, type StartupItem, DEFAULT_STARTUPS } from "../lib/api";
import virtualValleyLogo from "../assets/virtualvalley-logo.png";
import tipflowLogo from "../assets/tipflow-logo.png";
import { useReducedMotion } from "../lib/useReducedMotion";

function Counter({ value, duration = 1.5 }: { value: string; duration?: number }) {
  const shouldReduceMotion = useReducedMotion();
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  const [displayValue, setDisplayValue] = useState(() =>
    shouldReduceMotion ? numericValue : 0
  );
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (isInView) {
      let startTime: number | null = null;
      const endValue = numericValue;
      const totalDuration = duration * 1000;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / totalDuration, 1);
        const easedProgress = 1 - (1 - progress) * (1 - progress);
        setDisplayValue(Math.floor(easedProgress * endValue));
        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, numericValue, duration, shouldReduceMotion]);

  if (numericValue === 0 && !suffix) {
    return (
      <span ref={ref} className="tabular-nums">
        {value}
      </span>
    );
  }

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StartupsSection() {
  const [startups, setStartups] = useState<StartupItem[]>(DEFAULT_STARTUPS);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const data = await fetchStartups();
        if (isMounted && data && data.length > 0) {
          setStartups(data);
        }
      } catch (err) {
        console.error("Startups fetch error:", err);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const getStartupLogo = (id: string, name: string) => {
    const key = (id || name || "").toLowerCase();
    if (key.includes("virtual") || key.includes("valley")) {
      return virtualValleyLogo;
    }
    return tipflowLogo;
  };

  return (
    <section
      id="startups"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block mb-2">
            VENTURES &amp; INITIATIVES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
            ACTIVE VENTURES
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {startups.map((startup) => {
              const logoSrc = getStartupLogo(startup.id, startup.name);
              const isEstablished =
                startup.status.toLowerCase() === "established";

              return (
                <motion.div
                  key={startup.id || startup.name}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  data-cursor="card"
                  className="group rounded-3xl cyber-glass p-7 md:p-9 hover:border-[#00FF88]/50 transition-all flex flex-col justify-between relative overflow-hidden"
                >
                  <div
                    className="cyber-scan-line pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#00FF88]/15 to-transparent opacity-0"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#050807] border border-[#00FF88]/25 p-2 flex items-center justify-center shrink-0">
                        <img
                          src={logoSrc}
                          alt={`${startup.name} Logo`}
                          className="w-full h-full object-contain"
                          width={48}
                          height={48}
                          loading="lazy"
                        />
                      </div>

                      <div
                        className={`px-3 py-1 rounded-md border font-mono text-[10px] uppercase tracking-[0.18em] inline-flex items-center gap-2 ${
                          isEstablished
                            ? "bg-[#00FF88]/10 border-[#00FF88]/35 text-[#00FF88]"
                            : "bg-amber-500/10 border-amber-500/30 text-amber-300"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                            isEstablished ? "bg-[#00FF88]" : "bg-amber-400"
                          }`}
                        />
                        <span>{startup.status}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors mb-2.5">
                        {startup.name}
                      </h3>
                      <p className="text-[#82918A] text-sm md:text-base leading-relaxed">
                        {startup.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[#00FF88]/15">
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#82918A]">
                          {startup.view1_name}
                        </div>
                        <div className="font-display text-2xl md:text-3xl font-bold text-[#E6F4EC] mt-1">
                          <Counter value={startup.view1_value} />
                        </div>
                      </div>
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#82918A]">
                          {startup.view2_name}
                        </div>
                        <div className="font-display text-2xl md:text-3xl font-bold text-[#E6F4EC] mt-1">
                          <Counter value={startup.view2_value} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href={startup.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="button"
                    className="relative z-10 mt-7 w-full py-3.5 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/35 text-[#00FF88] font-mono text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#00FF88] hover:text-[#050807] transition-all flex items-center justify-center gap-2.5 group/btn"
                  >
                    <span>{startup.button_text || `Visit ${startup.name}`}</span>
                    <ArrowRight
                      size={16}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </a>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
