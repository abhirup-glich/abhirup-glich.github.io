import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Cpu,
  Fingerprint,
  Globe,
  MapPin,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useReducedMotion } from "../lib/useReducedMotion";
import { cn } from "../lib/utils";

type DossierTab = "profile" | "focus" | "telemetry";

const dossierData: Record<
  DossierTab,
  { label: string; rows: { key: string; val: string }[] }
> = {
  profile: {
    label: "PROFILE",
    rows: [
      { key: "SUBJECT", val: "Abhirup Sarkar" },
      { key: "LOCATION", val: "Kolkata, West Bengal, India" },
      { key: "CLASSIFICATION", val: "Cybersecurity Enthusiast & Developer" },
      { key: "STATUS", val: "Active Builder" },
    ],
  },
  focus: {
    label: "FOCUS",
    rows: [
      { key: "SECURITY", val: "Ethical Hacking & Web App Security" },
      { key: "LABS", val: "Burp Suite, TryHackMe, Wireshark" },
      { key: "SYSTEMS", val: "Python, Computer Vision & Local AI" },
      { key: "FRONTEND", val: "React.js, Next.js & UI/UX Engineering" },
    ],
  },
  telemetry: {
    label: "ARCHIVE",
    rows: [
      { key: "PROJECTS", val: "47 Indexed Builds & Experiments" },
      { key: "VENTURES", val: "Virtual Valley & TipFlow" },
      { key: "FLAGSHIP", val: "TipFlow (100% Offline Gesture Control)" },
      { key: "NETWORKING", val: "TR-069 / GenieACS & Packet Analysis" },
    ],
  },
};

const terminalEntries = [
  { cmd: "whoami", out: "Abhirup Sarkar" },
  { cmd: "role", out: "Cybersecurity Enthusiast & Developer" },
  {
    cmd: "interests",
    out: "Ethical Hacking | Web Security | Development | Technology",
  },
  {
    cmd: "mission",
    out: "Understanding systems deeply and engineering secure, intuitive digital experiences.",
  },
];

function InteractiveIdentityTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();
  const [step, setStep] = useState(
    shouldReduceMotion ? terminalEntries.length * 2 : 0
  );
  const [activeCmd, setActiveCmd] = useState<string | null>(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      setStep(terminalEntries.length * 2);
      return;
    }
    if (!isInView) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 1; i <= terminalEntries.length * 2; i++) {
      timers.push(setTimeout(() => setStep(i), i * 280));
    }
    return () => timers.forEach(clearTimeout);
  }, [isInView, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="rounded-2xl cyber-glass-strong p-5 border border-[#00FF88]/25 font-mono text-xs sm:text-sm shadow-[0_0_30px_rgba(0,255,136,0.08)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#00FF88]/15">
        <div className="flex items-center gap-2 text-[#00FF88]">
          <Terminal size={14} />
          <span className="text-[10px] uppercase tracking-[0.2em]">
            identity_probe.sh
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {terminalEntries.map((entry) => (
            <button
              key={entry.cmd}
              type="button"
              onClick={() =>
                setActiveCmd((prev) => (prev === entry.cmd ? null : entry.cmd))
              }
              className={cn(
                "px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border transition-colors",
                activeCmd === entry.cmd
                  ? "bg-[#00FF88] text-[#050807] border-[#00FF88] font-bold"
                  : "bg-[#050807]/70 text-[#82918A] border-[#00FF88]/20 hover:text-[#A4FFCB]"
              )}
            >
              ${entry.cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        {terminalEntries
          .filter((e) => !activeCmd || e.cmd === activeCmd)
          .map((entry, idx) => {
            const cmdVisible = activeCmd ? true : step >= idx * 2 + 1;
            const outVisible = activeCmd ? true : step >= idx * 2 + 2;
            if (!cmdVisible) return null;

            return (
              <div key={entry.cmd} className="space-y-1">
                <div className="flex items-center gap-2 text-[#00FF88]">
                  <span>$</span>
                  <span className="text-[#E6F4EC]">{entry.cmd}</span>
                </div>
                {outVisible && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22 }}
                    className="pl-4 text-[#A4FFCB] border-l border-[#00FF88]/30"
                  >
                    {entry.out}
                  </motion.div>
                )}
              </div>
            );
          })}
        <div className="flex items-center gap-2 pt-1 text-[#00FF88]">
          <span>$</span>
          <span className="w-2 h-4 bg-[#00FF88] animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function AboutMe() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DossierTab>("profile");
  const isTouch =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 30, stiffness: 260 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 260 });
  const rotateX = useTransform(springY, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="about"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-[#0A100E]/75 border-y border-[#00FF88]/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block mb-2">
            DIGITAL IDENTITY // INTERACTIVE DOSSIER
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
            01 // WHO AM I?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: 3D Holographic Digital Dossier (No Photo) */}
          <div className="lg:col-span-5 [perspective:1200px] flex">
            <motion.div
              data-cursor="card"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                rotateX: shouldReduceMotion || isTouch ? 0 : rotateX,
                rotateY: shouldReduceMotion || isTouch ? 0 : rotateY,
                transformStyle: "preserve-3d",
              }}
              className="group relative w-full rounded-3xl cyber-glass p-6 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.65)] hover:border-[#00FF88]/45 transition-colors flex flex-col justify-between overflow-hidden"
            >
              {/* Scanline sweep */}
              <div
                className="cyber-scan-line pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#00FF88]/18 to-transparent opacity-0"
                aria-hidden="true"
              />

              {/* Top Header */}
              <div className="flex items-center justify-between pb-4 border-b border-[#00FF88]/15 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="inline-flex items-center gap-1.5 text-[#00FF88]">
                  <Fingerprint size={14} />
                  ID // ABHIRUP-01
                </span>
                <span className="px-2 py-0.5 rounded bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#A4FFCB]">
                  CLEARANCE: PUBLIC
                </span>
              </div>

              {/* Holographic Biometric / Identity Radar */}
              <div className="relative my-6 flex items-center justify-center py-6">
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                  {/* Outer rotating ring */}
                  <motion.div
                    animate={shouldReduceMotion ? {} : { rotate: 360 }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border border-dashed border-[#00FF88]/40"
                  />
                  {/* Middle counter-rotating ring */}
                  <motion.div
                    animate={shouldReduceMotion ? {} : { rotate: -360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-[#00FF88]/25"
                  />
                  {/* Inner pulse ring */}
                  <div className="absolute inset-8 rounded-full bg-[#00FF88]/[0.06] border border-[#00FF88]/35 flex items-center justify-center shadow-[0_0_35px_rgba(0,255,136,0.18)]">
                    <Fingerprint
                      size={54}
                      className="text-[#00FF88] drop-shadow-[0_0_14px_rgba(0,255,136,0.5)]"
                    />
                  </div>

                  {/* Orbiting coordinate tags */}
                  <span className="absolute -top-2 px-2 py-0.5 rounded bg-[#050807] border border-[#00FF88]/25 font-mono text-[9px] text-[#00FF88]">
                    22.57° N
                  </span>
                  <span className="absolute -bottom-2 px-2 py-0.5 rounded bg-[#050807] border border-[#00FF88]/25 font-mono text-[9px] text-[#00FF88]">
                    88.36° E
                  </span>
                </div>
              </div>

              {/* Interactive Dossier Mode Switcher */}
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(dossierData) as DossierTab[]).map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                          "py-2 rounded-lg font-mono text-[10px] uppercase tracking-[0.16em] border transition-all",
                          isActive
                            ? "bg-[#00FF88] text-[#050807] border-[#00FF88] font-bold"
                            : "bg-[#050807]/70 text-[#82918A] border-[#00FF88]/20 hover:text-[#A4FFCB]"
                        )}
                      >
                        {dossierData[tab].label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Dossier Readout */}
                <div className="rounded-2xl bg-[#050807]/80 border border-[#00FF88]/18 p-4 min-h-[146px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2.5 font-mono text-[11px]"
                    >
                      {dossierData[activeTab].rows.map((row) => (
                        <div
                          key={row.key}
                          className="flex items-start justify-between gap-3 border-b border-[#00FF88]/10 pb-1.5 last:border-b-0 last:pb-0"
                        >
                          <span className="text-[#82918A] shrink-0">
                            {row.key}
                          </span>
                          <span className="text-[#A4FFCB] text-right">
                            {row.val}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Footer Metadata */}
              <div className="mt-4 pt-3 border-t border-[#00FF88]/15 flex items-center justify-between font-mono text-[10px] text-[#82918A]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="text-[#00FF88]" />
                  Kolkata, IN
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#00FF88]">
                  <ShieldCheck size={12} />
                  VERIFIED IDENTITY
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right: Narrative + Interactive Terminal */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-3xl cyber-glass p-6 sm:p-8 space-y-5 text-[#82918A] text-base sm:text-lg leading-relaxed">
              <p>
                Hi, I&apos;m{" "}
                <span className="text-[#E6F4EC] font-semibold">
                  Abhirup Sarkar
                </span>
                , a cybersecurity enthusiast and digital builder based in Kolkata,
                India. My journey began with a curiosity for how systems work under
                the hood, which led me into{" "}
                <span className="text-[#00FF88]">ethical hacking</span>, network
                analysis, and web application security.
              </p>

              <p>
                Alongside security research with tools like Burp Suite, Wireshark,
                and TryHackMe labs, I build{" "}
                <span className="text-[#A4FFCB]">full-stack web platforms</span>,
                computer-vision desktop applications, and AI-assisted workflows. I
                believe every digital product should be both{" "}
                <span className="text-[#E6F4EC]">secure by design</span> and{" "}
                <span className="text-[#E6F4EC]">thoughtfully engineered</span>.
              </p>

              {/* Pillar highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="rounded-xl bg-[#050807]/75 border border-[#00FF88]/20 p-3.5">
                  <ShieldCheck size={18} className="text-[#00FF88] mb-1.5" />
                  <p className="font-mono text-xs font-semibold text-[#E6F4EC]">
                    Security First
                  </p>
                  <p className="text-xs text-[#82918A] mt-0.5">
                    Web security, Burp Suite &amp; network diagnostics
                  </p>
                </div>
                <div className="rounded-xl bg-[#050807]/75 border border-[#00FF88]/20 p-3.5">
                  <Cpu size={18} className="text-[#00FF88] mb-1.5" />
                  <p className="font-mono text-xs font-semibold text-[#E6F4EC]">
                    Systems &amp; AI
                  </p>
                  <p className="text-xs text-[#82918A] mt-0.5">
                    Offline computer vision &amp; desktop automation
                  </p>
                </div>
                <div className="rounded-xl bg-[#050807]/75 border border-[#00FF88]/20 p-3.5">
                  <Globe size={18} className="text-[#00FF88] mb-1.5" />
                  <p className="font-mono text-xs font-semibold text-[#E6F4EC]">
                    Web Craft
                  </p>
                  <p className="text-xs text-[#82918A] mt-0.5">
                    Interactive React, Next.js &amp; UI/UX systems
                  </p>
                </div>
              </div>
            </div>

            <InteractiveIdentityTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
