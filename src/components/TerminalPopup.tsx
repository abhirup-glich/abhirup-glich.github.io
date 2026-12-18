import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, X } from "lucide-react";

interface TerminalLine {
  type: "input" | "output" | "error" | "link";
  content: string;
  href?: string;
}

export default function TerminalPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<TerminalLine[]>([
    { type: "output", content: "Welcome to ABHIRUP.OS Quick Shell" },
    { type: "output", content: 'Type "help" to see available commands.' },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDownShortcut = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDownShortcut);
    return () => window.removeEventListener("keydown", handleKeyDownShortcut);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [logs, isOpen]);

  const commands: Record<
    string,
    string | (() => string) | { name: string; href: string }[]
  > = {
    help: "Commands: whoami, about, skills, projects, socials, contact, date, clear, exit",
    whoami: "Abhirup Sarkar — Cybersecurity Enthusiast | Developer | Digital Builder",
    about:
      "Exploring vulnerabilities, building digital experiences, and understanding the systems that power our connected world.",
    skills:
      "Cybersecurity (Burp Suite, TryHackMe, Wireshark, Kali), Python, TypeScript, React, Next.js, OpenCV, MediaPipe, Supabase, Docker.",
    projects:
      "47 indexed projects across Cybersecurity, AI & Computer Vision, Web Dev, and Startups. Scroll to 03 // DEPLOYED PROJECTS or type 'visit projects'.",
    socials: [
      { name: "GitHub", href: "https://github.com/abhirup-glich" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/abhirup-sarkar-2b746939b" },
      { name: "WhatsApp", href: "https://wa.me/918017007352" },
      { name: "Instagram", href: "https://www.instagram.com/itz_abhirupsarkar" },
    ],
    contact: "Email: abhirupsarkar8017@gmail.com | WhatsApp: +91 8017007352",
    date: () => new Date().toString(),
  };

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const fullCmd = input.toLowerCase().trim();
    const parts = fullCmd.split(" ");
    const cmd = parts[0];
    const args = parts.slice(1);

    setHistory((prev) => [...prev, fullCmd]);
    setHistoryIndex(-1);

    setLogs((prev) => [...prev, { type: "input", content: input }]);
    setInput("");
    setIsTyping(true);

    await new Promise((resolve) => setTimeout(resolve, 180));

    if (cmd === "clear") {
      setLogs([]);
    } else if (cmd === "exit") {
      setIsOpen(false);
    } else if (cmd === "socials") {
      const socialsList = commands.socials as { name: string; href: string }[];
      setLogs((prev) => [
        ...prev,
        { type: "output", content: "Verified Channels:" },
        ...socialsList.map((s) => ({
          type: "link" as const,
          content: `> ${s.name}`,
          href: s.href,
        })),
      ]);
    } else if (cmd === "visit" && args[0] === "projects") {
      window.location.hash = "projects";
      setLogs((prev) => [...prev, { type: "output", content: "Navigating to Projects..." }]);
    } else if (commands[cmd]) {
      const cmdVal = commands[cmd];
      const output =
        typeof cmdVal === "function"
          ? cmdVal()
          : typeof cmdVal === "string"
          ? cmdVal
          : "";
      setLogs((prev) => [...prev, { type: "output", content: output }]);
    } else {
      setLogs((prev) => [
        ...prev,
        {
          type: "error",
          content: `Command not found: ${cmd}. Type 'help' for available commands.`,
        },
      ]);
    }

    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0 && historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <>
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-[140] w-12 h-12 md:w-14 md:h-14 rounded-2xl cyber-glass-strong border border-[#00FF88]/40 flex items-center justify-center text-[#00FF88] shadow-[0_0_25px_rgba(0,255,136,0.18)] interactive touch-manipulation"
          title="Open Quick Terminal (Ctrl+`)"
          aria-label="Open Quick Terminal"
        >
          <Terminal size={20} />
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              height: "min(460px, 78vh)",
              width: "min(560px, 92vw)",
            }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            className="fixed bottom-6 right-6 z-[200] cyber-glass-strong bg-[#050807]/95 rounded-2xl border border-[#00FF88]/30 shadow-[0_0_50px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          >
            <div className="px-5 py-3.5 border-b border-[#00FF88]/15 bg-[#0A100E] flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#00FF88] font-mono text-[11px] uppercase tracking-[0.18em]">
                <Terminal size={14} />
                <span>QUICK_SHELL // ABHIRUP</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(false);
                }}
                aria-label="Close Quick Terminal"
                className="p-1 hover:bg-[#FF4655]/20 rounded-md transition-colors text-[#82918A] hover:text-[#FF4655]"
              >
                <X size={17} />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 p-5 overflow-y-auto space-y-2.5 font-mono text-xs no-scrollbar"
            >
              {logs.map((log, i) => (
                <div key={i} className="flex flex-col gap-1">
                  {log.type === "input" && (
                    <div className="flex items-center gap-2 text-[#00FF88]">
                      <span>❯</span>
                      <span className="text-[#E6F4EC]">{log.content}</span>
                    </div>
                  )}
                  {log.type === "output" && (
                    <div className="pl-4 border-l border-[#00FF88]/25 text-[#A4FFCB]/85 leading-relaxed">
                      {log.content}
                    </div>
                  )}
                  {log.type === "link" && (
                    <a
                      href={log.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pl-4 border-l border-[#00FF88]/40 text-[#00FF88] hover:underline"
                    >
                      {log.content}
                    </a>
                  )}
                  {log.type === "error" && (
                    <div className="pl-4 border-l border-[#FF4655]/40 text-[#FF4655]">
                      {log.content}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleCommand}
              className="p-4 bg-[#0A100E] border-t border-[#00FF88]/15"
            >
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span className="text-[#00FF88] font-bold">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type 'help'..."
                  className="bg-transparent border-none outline-none text-[#E6F4EC] w-full placeholder:text-[#82918A]/50"
                  autoFocus
                />
                <div className="w-2 h-4 bg-[#00FF88] animate-pulse" />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
