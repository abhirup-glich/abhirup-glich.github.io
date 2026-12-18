import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Globe, Network, Shield } from "lucide-react";
import { useReducedMotion } from "../lib/useReducedMotion";

const timelineEntries = [
  {
    id: "cyber-labs",
    tag: "SECURITY RESEARCH",
    title: "Cybersecurity Learning, TryHackMe & Burp Suite Labs",
    description:
      "Practicing web application security testing, vulnerability assessment, request interception with Burp Suite, and hands-on offensive/defensive security fundamentals on TryHackMe.",
    skills: ["TryHackMe", "Burp Suite", "Ethical Hacking", "Kali Linux", "Web Security"],
    icon: Shield,
  },
  {
    id: "network-poc",
    tag: "NETWORKING LABS",
    title: "TR-069 Device Management & Local Network Analysis",
    description:
      "Deployed multi-container GenieACS and MongoDB labs in Docker on Linux/WSL to inspect CWMP/TR-069 provisioning, alongside controlled Wireshark and Nmap traffic analysis.",
    skills: ["GenieACS", "TR-069", "Wireshark", "Nmap", "Docker", "Linux"],
    icon: Network,
  },
  {
    id: "ai-cv-tipflow",
    tag: "PRODUCT ENGINEERING",
    title: "TipFlow & Computer Vision Systems",
    description:
      "Engineered TipFlow, an offline-first webcam hand-gesture desktop controller using Python, OpenCV, MediaPipe, and PySide6, alongside facial recognition and local AI prototypes.",
    skills: ["Python", "MediaPipe", "OpenCV", "PySide6", "FaceNet"],
    icon: Cpu,
  },
  {
    id: "web-virtual-valley",
    tag: "WEB & VENTURES",
    title: "Virtual Valley & Full-Stack Web Development",
    description:
      "Founded Virtual Valley to deliver bespoke web development, UI/UX architecture, and automation workflows for clients, building with React, Next.js, TypeScript, and Supabase.",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Figma"],
    icon: Globe,
  },
];

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-[#0A100E]/75 border-y border-[#00FF88]/10 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block mb-2">
            LEARNING JOURNEY &amp; VENTURES
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
            05 // OPERATIONAL TIMELINE
          </h2>
        </motion.div>

        <div className="relative pl-8 sm:pl-12 space-y-10">
          {/* Static Track */}
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-[#00FF88]/15"
            aria-hidden="true"
          />

          {/* Scroll-linked Glowing Line */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ height: lineHeight }}
              className="absolute left-3 sm:left-5 top-2 w-[2px] bg-[#00FF88] shadow-[0_0_14px_#00FF88] origin-top"
              aria-hidden="true"
            />
          )}

          {timelineEntries.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Node Dot */}
              <div
                className="absolute -left-[27px] sm:-left-[35px] top-6 w-4 h-4 rounded-full bg-[#050807] border-2 border-[#00FF88] shadow-[0_0_12px_rgba(0,255,136,0.6)]"
                aria-hidden="true"
              />

              <div
                data-cursor="card"
                className="group rounded-3xl cyber-glass p-6 sm:p-8 hover:border-[#00FF88]/45 transition-colors relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/25 px-3 py-1 rounded-md">
                    <item.icon size={13} />
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors mb-2.5">
                  {item.title}
                </h3>

                <p className="text-[#82918A] text-sm sm:text-base leading-relaxed mb-5">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md bg-[#050807]/75 border border-[#00FF88]/18 font-mono text-[11px] text-[#A4FFCB]/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
