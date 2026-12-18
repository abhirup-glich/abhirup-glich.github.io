import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../lib/utils";
import { useLoading } from "../lib/LoadingContext";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

const rotatingButtons = [
  { name: "Virtual Valley →", href: "https://virtual-valley.vercel.app" },
  { name: "TipFlow →", href: "https://tipflowapp.vercel.app" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [buttonIndex, setButtonIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { state } = useLoading();
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setButtonIndex((prev) => (prev + 1) % rotatingButtons.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafId.current) return;

      rafId.current = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 24);
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 100
        ) {
          setActiveSection("contact");
          rafId.current = null;
          return;
        }

        const sections = navLinks.map((link) => ({
          id: link.href.substring(1),
          element: document.getElementById(link.href.substring(1)),
        }));

        for (let i = sections.length - 1; i >= 0; i--) {
          const section = sections[i];
          if (section.element) {
            const rect = section.element.getBoundingClientRect();
            const offsetTop = rect.top + window.scrollY;
            if (scrollPosition >= offsetTop) {
              setActiveSection(section.id);
              break;
            }
          }
        }

        rafId.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (state !== "complete") return null;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-[100] flex justify-center transition-all duration-300 px-3 sm:px-6",
        isScrolled ? "pt-3" : "pt-5"
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className={cn(
          "w-full max-w-7xl flex items-center justify-between gap-4 rounded-2xl transition-all duration-500 cyber-glass",
          isScrolled
            ? "px-4 sm:px-6 py-2.5 bg-[#050807]/85 shadow-[0_8px_32px_rgba(0,255,136,0.08)]"
            : "px-4 sm:px-7 py-3.5 bg-[#0A100E]/65"
        )}
      >
        {/* Left: Identity + Status */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="ABHIRUP.SARKAR Home"
          >
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88] animate-pulse shrink-0" />
                <span className="font-display font-bold tracking-wider text-sm sm:text-base text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors">
                  ABHIRUP.SARKAR
                </span>
              </div>
              <span className="hidden xl:block font-mono text-[9px] tracking-[0.2em] text-[#00FF88]/70 uppercase">
                SYSTEM ONLINE // PORTFOLIO ACTIVE
              </span>
            </div>
          </a>
        </div>

        {/* Center/Right: Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors rounded-lg whitespace-nowrap group",
                  isActive
                    ? "text-[#00FF88]"
                    : "text-[#82918A] hover:text-[#A4FFCB]"
                )}
              >
                {link.name}
                <span
                  className={cn(
                    "absolute bottom-0.5 left-3 right-3 h-[1.5px] bg-[#00FF88] transition-transform duration-300 origin-left",
                    isActive
                      ? "scale-x-100 shadow-[0_0_8px_#00FF88]"
                      : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </a>
            );
          })}
        </div>

        {/* Right: Rotating Startup Link + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={rotatingButtons[buttonIndex].href}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center justify-center min-w-[162px] h-9 px-4 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/35 text-[#00FF88] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#00FF88] hover:text-[#050807] transition-all overflow-hidden relative"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={rotatingButtons[buttonIndex].name}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="whitespace-nowrap"
              >
                {rotatingButtons[buttonIndex].name}
              </motion.span>
            </AnimatePresence>
          </a>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] touch-manipulation"
            aria-label={isMenuOpen ? "Close Menu" : "Toggle Menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[105] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#050807]/80 backdrop-blur-md"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="absolute right-0 top-0 bottom-0 w-[84%] max-w-[360px] bg-[#0A100E]/95 backdrop-blur-xl border-l border-[#00FF88]/20 flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#00FF88]/15">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00FF88] shadow-[0_0_8px_#00FF88]" />
                    <span className="font-display font-bold tracking-wider text-sm text-[#E6F4EC]">
                      ABHIRUP.SARKAR
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/25 text-[#00FF88]"
                    aria-label="Close Menu"
                  >
                    <X size={18} />
                  </button>
                </div>

                <p className="font-mono text-[10px] tracking-[0.2em] text-[#00FF88]/70 uppercase mt-4 mb-3">
                  SYSTEM ONLINE // NAV
                </p>

                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href.substring(1);
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-4 py-3 rounded-xl font-mono text-xs uppercase tracking-[0.16em] transition-all border",
                          isActive
                            ? "bg-[#00FF88]/15 border-[#00FF88]/40 text-[#00FF88]"
                            : "bg-transparent border-transparent text-[#82918A] hover:text-[#A4FFCB] hover:bg-[#00FF88]/5"
                        )}
                      >
                        <span>{link.name}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88]" />
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-[#00FF88]/15 space-y-2.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#82918A]">
                  Ventures
                </p>
                {rotatingButtons.map((btn) => (
                  <a
                    key={btn.name}
                    href={btn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full py-3 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] font-mono text-xs font-semibold uppercase tracking-[0.14em]"
                  >
                    {btn.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
