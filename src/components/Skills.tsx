import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Palette,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion } from "../lib/useReducedMotion";

const technicalSkillGroups = [
  {
    code: "SEC-01",
    title: "Cybersecurity",
    icon: ShieldCheck,
    desc: "Hands-on web application security auditing, lab practice, protocol exploration, and network traffic analysis.",
    skills: [
      "Ethical Hacking",
      "Web Application Security",
      "Burp Suite",
      "TryHackMe",
      "Vulnerability Assessment",
      "Basic Penetration Testing",
      "Wireshark",
      "Kali Linux",
      "Nmap",
      "TR-069 / GenieACS",
    ],
  },
  {
    code: "PRG-02",
    title: "Programming",
    icon: Code2,
    desc: "System scripting, strongly-typed application logic, and cross-platform software development.",
    skills: [
      "Python",
      "Java",
      "HTML",
      "JavaScript",
      "TypeScript",
      "C/C++",
      "SQL",
      "Bash",
    ],
  },
  {
    code: "WEB-03",
    title: "Web Development",
    icon: Layout,
    desc: "High-performance reactive interfaces, motion physics, and responsive frontend engineering.",
    skills: [
      "React.js",
      "Next.js",
      "Frontend Development",
      "Website Development",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
    ],
  },
  {
    code: "AIC-04",
    title: "AI & Computer Vision",
    icon: Cpu,
    desc: "Real-time edge landmark tracking, facial embeddings, and offline voice recognition pipelines.",
    skills: [
      "MediaPipe",
      "OpenCV",
      "FaceNet",
      "Vosk Offline",
      "Local AI Models",
      "AI Prompting",
    ],
  },
  {
    code: "SYS-05",
    title: "Backend & Cloud",
    icon: Database,
    desc: "Relational data persistence, containerized lab environments, APIs, and edge deployment.",
    skills: [
      "PostgreSQL",
      "Supabase",
      "FastAPI",
      "Node.js",
      "Docker",
      "MongoDB",
      "Vercel",
    ],
  },
  {
    code: "UXD-06",
    title: "Creative & Other Skills",
    icon: Palette,
    desc: "Interface prototyping, design systems, visual media editing, and digital presence strategy.",
    skills: [
      "Figma",
      "UI/UX Design",
      "Design Systems",
      "Video Editing",
      "Digital Marketing",
      "Wireframing",
    ],
  },
];

function SkillGroupCard({
  group,
  index,
}: {
  group: (typeof technicalSkillGroups)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isTouchDevice =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { damping: 35, stiffness: 320 });
  const mouseYSpring = useSpring(y, { damping: 35, stiffness: 320 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const spotlight = useTransform(
    [mouseXSpring, mouseYSpring],
    ([currX, currY]) =>
      `radial-gradient(280px circle at ${((currX as number) + 0.5) * 100}% ${
        ((currY as number) + 0.5) * 100
      }%, rgba(0, 255, 136, 0.14), transparent 70%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isTouchDevice) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      data-cursor="card"
      style={{
        rotateX: shouldReduceMotion || isTouchDevice ? 0 : rotateX,
        rotateY: shouldReduceMotion || isTouchDevice ? 0 : rotateY,
        transformStyle: isTouchDevice ? undefined : "preserve-3d",
      }}
      className="group relative h-full"
    >
      <motion.div
        className="relative h-full rounded-3xl cyber-glass p-6 md:p-7 flex flex-col justify-between overflow-hidden transition-colors duration-300 group-hover:border-[#00FF88]/50 group-hover:shadow-[0_18px_45px_rgba(0,255,136,0.1)]"
        style={{
          backgroundImage: isHovered && !shouldReduceMotion ? spotlight : undefined,
        }}
      >
        {/* Scanning light sweep */}
        <div
          className="cyber-scan-line pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#00FF88]/15 to-transparent opacity-0"
          aria-hidden="true"
        />

        <div
          style={{
            transform: isTouchDevice ? undefined : "translateZ(24px)",
            transformStyle: isTouchDevice ? undefined : "preserve-3d",
          }}
          className="relative z-10"
        >
          <div className="flex items-center justify-between mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#00FF88]/10 border border-[#00FF88]/25 flex items-center justify-center text-[#00FF88] group-hover:scale-110 group-hover:bg-[#00FF88]/15 transition-all">
              <group.icon size={24} />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00FF88]/80 border border-[#00FF88]/25 bg-[#00FF88]/5 px-2.5 py-1 rounded-md">
              {group.code}
            </span>
          </div>

          <h3 className="font-display text-xl md:text-2xl font-bold text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors mb-2.5">
            {group.title}
          </h3>

          <p className="text-xs md:text-sm text-[#82918A] group-hover:text-[#A4FFCB]/85 leading-relaxed mb-5 transition-colors">
            {group.desc}
          </p>

          <div className="flex flex-wrap gap-2">
            {group.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 rounded-lg bg-[#050807]/70 border border-[#00FF88]/18 font-mono text-[11px] text-[#A4FFCB]/90 group-hover:border-[#00FF88]/35 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block mb-2">
              CAPABILITY MATRIX // STACK
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
              02 // TECHNICAL ARSENAL
            </h2>
          </div>
          <p className="font-mono text-xs text-[#82918A] uppercase tracking-[0.18em]">
            VERIFIED TOOLS &amp; DOMAINS
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 [perspective:1600px]">
          {technicalSkillGroups.map((group, index) => (
            <SkillGroupCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
