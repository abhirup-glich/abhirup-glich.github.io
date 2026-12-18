import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";
import { projectsData } from "../data/projects";
import { useReducedMotion } from "../lib/useReducedMotion";

interface TermLine {
  id: number;
  kind: "input" | "output" | "accent" | "error" | "warn";
  text: string;
}

const INITIAL_LINES: TermLine[] = [
  {
    id: 1,
    kind: "accent",
    text: "ABHIRUP.OS // INTERACTIVE COMMAND TERMINAL v2.0",
  },
  {
    id: 2,
    kind: "output",
    text: 'Type "help" to list available commands, or click a quick command below.',
  },
];

const QUICK_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "about",
  "contact",
  "date",
  "scan",
  "clear",
];

export default function CommandTerminal() {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isScanning, setIsScanning] = useState(false);

  const nextId = useRef(10);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<TermLine, "id">[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l) => ({ ...l, id: nextId.current++ })),
    ]);
  };

  const runCommand = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || isScanning) return;

    const cmd = trimmed.toLowerCase();
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    appendLines([{ kind: "input", text: trimmed }]);

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd === "help") {
      appendLines([
        { kind: "accent", text: "AVAILABLE COMMANDS:" },
        { kind: "output", text: "  help      — Show this command reference" },
        { kind: "output", text: "  whoami    — Display portfolio identity" },
        { kind: "output", text: "  about     — Summary of background & focus" },
        { kind: "output", text: "  skills    — List core technical domains & tools" },
        { kind: "output", text: "  projects  — List featured deployed projects" },
        { kind: "output", text: "  contact   — Display verified contact channels" },
        { kind: "output", text: "  date      — Print current local date & time" },
        { kind: "output", text: "  scan      — Run simulated UI diagnostic animation" },
        { kind: "output", text: "  clear     — Clear terminal output" },
      ]);
      return;
    }

    if (cmd === "whoami") {
      appendLines([
        { kind: "accent", text: "Abhirup Sarkar" },
        {
          kind: "output",
          text: "Cybersecurity Enthusiast | Developer | Digital Builder — Kolkata, India",
        },
      ]);
      return;
    }

    if (cmd === "about") {
      appendLines([
        {
          kind: "output",
          text: "Exploring vulnerabilities, building digital experiences, and understanding the systems that power our connected world.",
        },
        {
          kind: "output",
          text: "Focus areas: Ethical Hacking, Web Application Security (Burp Suite, TryHackMe), Full-Stack Web Dev (React/Next.js), and Computer Vision (TipFlow).",
        },
      ]);
      return;
    }

    if (cmd === "skills") {
      appendLines([
        {
          kind: "accent",
          text: "TECHNICAL ARSENAL:",
        },
        {
          kind: "output",
          text: "[Cybersecurity] Ethical Hacking, Web App Security, Burp Suite, TryHackMe, Wireshark, Kali Linux, Nmap, TR-069/GenieACS",
        },
        {
          kind: "output",
          text: "[Programming]   Python, Java, HTML, JavaScript, TypeScript, C/C++, SQL, Bash",
        },
        {
          kind: "output",
          text: "[Web & Cloud]   React.js, Next.js, Tailwind CSS, Vite, PostgreSQL, Supabase, Docker, Vercel",
        },
        {
          kind: "output",
          text: "[AI & Design]   MediaPipe, OpenCV, FaceNet, Figma, UI/UX Design, AI Prompting",
        },
      ]);
      return;
    }

    if (cmd === "projects") {
      const featured = projectsData.filter((p) => p.featured).slice(0, 6);
      appendLines([
        {
          kind: "accent",
          text: `FEATURED PROJECTS (${projectsData.length} total in archive):`,
        },
        ...featured.map((p) => ({
          kind: "output" as const,
          text: `• ${p.title} [${p.primaryCategory}] — ${p.shortDescription}`,
        })),
      ]);
      return;
    }

    if (cmd === "contact") {
      appendLines([
        { kind: "accent", text: "ESTABLISH CONNECTION:" },
        { kind: "output", text: "Email:    abhirupsarkar8017@gmail.com" },
        { kind: "output", text: "GitHub:   https://github.com/abhirup-glich" },
        {
          kind: "output",
          text: "LinkedIn: https://www.linkedin.com/in/abhirup-sarkar-2b746939b",
        },
        { kind: "output", text: "WhatsApp: https://wa.me/918017007352" },
      ]);
      return;
    }

    if (cmd === "date") {
      appendLines([{ kind: "accent", text: new Date().toString() }]);
      return;
    }

    if (cmd === "scan") {
      setIsScanning(true);
      appendLines([
        {
          kind: "warn",
          text: "[SIMULATION] Starting visual UI diagnostic sequence (no real network scan performed)...",
        },
      ]);
      const steps = [
        "[SIMULATION] 25% — Verifying portfolio UI modules... OK",
        "[SIMULATION] 55% — Checking Matrix canvas & WebGL core... OK",
        "[SIMULATION] 85% — Validating local project archive integrity... OK",
        "[SIMULATION] 100% — Visual diagnostic complete. All interface layers nominal.",
      ];
      for (const s of steps) {
        await new Promise((r) => setTimeout(r, shouldReduceMotion ? 40 : 350));
        appendLines([{ kind: "accent", text: s }]);
      }
      setIsScanning(false);
      return;
    }

    appendLines([
      {
        kind: "error",
        text: `Command not found: "${trimmed}". Type "help" for available commands.`,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input;
    setInput("");
    void runCommand(val);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0 && historyIdx < history.length - 1) {
        const next = historyIdx + 1;
        setHistoryIdx(next);
        setInput(history[history.length - 1 - next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[history.length - 1 - next]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInput("");
      }
    }
  };

  return (
    <section
      id="terminal"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block mb-2">
            INTERACTIVE SHELL // CLI
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
            04 // COMMAND TERMINAL
          </h2>
        </motion.div>

        <div
          className="rounded-3xl cyber-glass-strong border border-[#00FF88]/25 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Window Chrome */}
          <div className="px-5 py-3.5 bg-[#050807]/90 border-b border-[#00FF88]/15 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF4655]/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-[#00FF88]" />
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#82918A]">
              <TerminalIcon size={13} className="text-[#00FF88]" />
              <span>visitor@abhirup-glich.github.io:~</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#00FF88]/75">
              BASH
            </span>
          </div>

          {/* Quick Command Chips */}
          <div className="px-5 py-2.5 bg-[#0A100E]/80 border-b border-[#00FF88]/10 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#82918A] shrink-0">
              Quick:
            </span>
            {QUICK_COMMANDS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  void runCommand(q);
                }}
                disabled={isScanning}
                className="px-2.5 py-1 rounded-md bg-[#00FF88]/10 border border-[#00FF88]/20 font-mono text-[11px] text-[#A4FFCB] hover:bg-[#00FF88] hover:text-[#050807] transition-colors shrink-0 disabled:opacity-40"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Output Area */}
          <div
            ref={outputRef}
            className="h-80 sm:h-96 overflow-y-auto p-5 sm:p-6 font-mono text-xs sm:text-sm space-y-2 bg-[#050807]/85"
          >
            {lines.map((line) => (
              <div key={line.id} className="leading-relaxed break-words">
                {line.kind === "input" && (
                  <div className="flex items-center gap-2 text-[#E6F4EC]">
                    <span className="text-[#00FF88] font-bold">❯</span>
                    <span>{line.text}</span>
                  </div>
                )}
                {line.kind === "output" && (
                  <div className="pl-4 text-[#82918A] whitespace-pre-wrap">
                    {line.text}
                  </div>
                )}
                {line.kind === "accent" && (
                  <div className="pl-4 text-[#00FF88] whitespace-pre-wrap">
                    {line.text}
                  </div>
                )}
                {line.kind === "warn" && (
                  <div className="pl-4 text-[#A4FFCB] whitespace-pre-wrap">
                    {line.text}
                  </div>
                )}
                {line.kind === "error" && (
                  <div className="pl-4 text-[#FF4655] whitespace-pre-wrap">
                    {line.text}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={handleSubmit}
            className="px-5 py-4 bg-[#0A100E]/95 border-t border-[#00FF88]/15 flex items-center gap-3 font-mono text-xs sm:text-sm"
          >
            <span className="text-[#00FF88] font-bold">visitor@abhirup:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isScanning}
              aria-label="Terminal command input"
              placeholder="Type a command (e.g. help, whoami, scan)..."
              className="flex-1 bg-transparent text-[#E6F4EC] placeholder:text-[#82918A]/60 focus:outline-none"
            />
            <span className="w-2 h-4 bg-[#00FF88] animate-pulse shrink-0" />
          </form>
        </div>
      </div>
    </section>
  );
}
