import { useState, useEffect, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLoading } from "./lib/LoadingContext";
import { cn } from "./lib/utils";
import { IS_GITHUB_PAGES } from "./lib/api";
import { projectsData } from "./data/projects";
import type { ProjectRecord } from "./types/project";

import MatrixRainBackground from "./components/MatrixRainBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CommandTerminal from "./components/CommandTerminal";
import ExperienceTimeline from "./components/ExperienceTimeline";
import StartupsSection from "./components/StartupsSection";
import ContactMe from "./components/ContactMe";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import TerminalPopup from "./components/TerminalPopup";
import Loader from "./components/Loader";
import ChroniclesGateway from "./components/chronicles/ChroniclesGateway";
import { CHRONICLES_CHAPTERS } from "./components/chronicles/chroniclesData";

import useSmoothScroll from "./lib/useSmoothScroll";

const ProjectDetail = lazy(() => import("./components/ProjectDetail"));
const AdminPage = lazy(() => import("./components/admin/AdminPage"));
const DigitalChronicles = lazy(
  () => import("./components/chronicles/DigitalChronicles")
);

function App() {
  const { state, setState } = useLoading();

  const isAdminRoute =
    typeof window !== "undefined" &&
    (window.location.pathname.toLowerCase() === "/admin" ||
      window.location.pathname.toLowerCase().startsWith("/admin/"));

  const getInitialChronicleIndex = (): number | null => {
    if (typeof window === "undefined" || isAdminRoute) return null;
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, "");
    if (path === "/chronicles") return 0;
    if (path.startsWith("/chronicles/")) {
      const slug = path.replace(/^\/chronicles\//, "").split("/")[0].trim();
      const idx = CHRONICLES_CHAPTERS.findIndex(
        (ch) => ch.slug === slug || `chapter-${ch.number}` === slug || ch.number === slug
      );
      return idx >= 0 ? idx : 0;
    }
    return null;
  };

  const getInitialProject = (): ProjectRecord | null => {
    if (typeof window === "undefined" || isAdminRoute) return null;
    const path = window.location.pathname;
    if (path.startsWith("/projects/")) {
      const slug = path
        .replace(/^\/projects\/?/, "")
        .split("/")[0]
        .trim()
        .toLowerCase();
      if (slug) {
        return (
          projectsData.find(
            (p) => p.slug.toLowerCase() === slug || p.id.toLowerCase() === slug
          ) || null
        );
      }
    }
    const querySlug = new URLSearchParams(window.location.search).get("project");
    if (querySlug) {
      const clean = querySlug.trim().toLowerCase();
      return (
        projectsData.find(
          (p) => p.slug.toLowerCase() === clean || p.id.toLowerCase() === clean
        ) || null
      );
    }
    return null;
  };

  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(
    getInitialProject
  );
  const [chronicleIndex, setChronicleIndex] = useState<number | null>(
    getInitialChronicleIndex
  );

  // Skip the portfolio boot intro when entering directly into a chronicle URL
  useEffect(() => {
    if (chronicleIndex !== null && state !== "complete") {
      setState("complete");
    }
  }, [chronicleIndex, state, setState]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const lower = path.toLowerCase().replace(/\/+$/, "");
      if (lower === "/chronicles") {
        setSelectedProject(null);
        setChronicleIndex(0);
        return;
      }
      if (lower.startsWith("/chronicles/")) {
        const slug = lower.replace(/^\/chronicles\//, "").split("/")[0].trim();
        const idx = CHRONICLES_CHAPTERS.findIndex(
          (ch) => ch.slug === slug || `chapter-${ch.number}` === slug || ch.number === slug
        );
        setSelectedProject(null);
        setChronicleIndex(idx >= 0 ? idx : 0);
        return;
      }
      setChronicleIndex(null);

      if (path.startsWith("/projects/")) {
        const slug = path
          .replace(/^\/projects\/?/, "")
          .split("/")[0]
          .trim()
          .toLowerCase();
        if (slug) {
          const match = projectsData.find(
            (p) => p.slug.toLowerCase() === slug || p.id.toLowerCase() === slug
          );
          if (match) {
            setSelectedProject(match);
            return;
          }
        }
      }
      const querySlug = new URLSearchParams(window.location.search).get("project");
      if (querySlug) {
        const clean = querySlug.trim().toLowerCase();
        const match = projectsData.find(
          (p) => p.slug.toLowerCase() === clean || p.id.toLowerCase() === clean
        );
        if (match) {
          setSelectedProject(match);
          return;
        }
      }
      setSelectedProject(null);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleSelectProject = (project: ProjectRecord) => {
    setSelectedProject(project);
    window.history.pushState({ slug: project.slug }, "", `/projects/${project.slug}`);
  };

  const handleCloseProjectDetail = () => {
    setSelectedProject(null);
    window.history.pushState({}, "", "/#projects");
  };

  const handleOpenChronicle = (index: number) => {
    const safe = Math.max(0, Math.min(CHRONICLES_CHAPTERS.length - 1, index));
    setSelectedProject(null);
    setChronicleIndex(safe);
    const ch = CHRONICLES_CHAPTERS[safe];
    window.history.pushState({ chronicle: ch.slug }, "", `/chronicles/${ch.slug}`);
  };

  const handleExitChronicles = (hash?: string) => {
    setChronicleIndex(null);
    const target = hash ? `/${hash}` : "/#chronicles";
    window.history.pushState({}, "", target);
    if (hash) {
      requestAnimationFrame(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      });
    }
  };

  useSmoothScroll();

  if (isAdminRoute) {
    if (IS_GITHUB_PAGES) {
      return (
        <main className="admin-mode min-h-screen bg-[#050807] text-[#E6F4EC] flex flex-col items-center justify-center gap-6 p-8 text-center">
          <h1 className="text-3xl font-bold">Portfolio administration</h1>
          <p>Content updates for this site are managed through the GitHub repository.</p>
          <a
            className="underline text-[#00FF88]"
            href="https://github.com/abhirup-glich/abhirup-glich.github.io/edit/main/data/portfolio-store.json"
          >
            Edit portfolio content on GitHub
          </a>
          <a className="underline" href="/">
            Back to portfolio
          </a>
        </main>
      );
    }
    return (
      <div className="admin-mode min-h-screen">
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#050807] flex items-center justify-center text-[#00FF88]/60 font-mono text-xs uppercase tracking-widest">
              Loading Admin Portal...
            </div>
          }
        >
          <AdminPage />
        </Suspense>
      </div>
    );
  }

  const isChroniclesOpen = chronicleIndex !== null;

  return (
    <>
      {!isChroniclesOpen && state !== "complete" && <Loader key="loader" />}

      <main
        className={cn(
          "min-h-screen bg-[#050807] text-[#E6F4EC] selection:bg-[#00FF88]/30 selection:text-[#A4FFCB] overflow-x-hidden font-sans relative",
          (state !== "complete" || isChroniclesOpen) && "h-screen overflow-hidden"
        )}
      >
        <MatrixRainBackground />
        <CustomCursor />
        {!isChroniclesOpen && <TerminalPopup />}

        <AnimatePresence>
          {!selectedProject && !isChroniclesOpen && <Navbar />}
        </AnimatePresence>

        <motion.div
          animate={{
            opacity: selectedProject || isChroniclesOpen ? 0 : 1,
            scale: selectedProject ? 0.985 : 1,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "w-full origin-center relative z-10",
            (selectedProject || isChroniclesOpen) &&
              "pointer-events-none select-none h-screen overflow-hidden"
          )}
        >
          <Hero />
          <AboutMe />
          <ChroniclesGateway onEnter={() => handleOpenChronicle(0)} />
          <Skills />
          <Projects onProjectClick={handleSelectProject} />
          <CommandTerminal />
          <ExperienceTimeline />
          <StartupsSection />
          <ContactMe />
          <Footer />
        </motion.div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              key="project-detail"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[150] bg-[#050807]/95 backdrop-blur-xl overflow-y-auto no-scrollbar"
            >
              <Suspense
                fallback={
                  <div className="min-h-screen bg-[#050807] flex items-center justify-center text-[#00FF88]/60 font-mono text-xs uppercase tracking-widest">
                    Loading Project Details...
                  </div>
                }
              >
                <ProjectDetail
                  project={selectedProject}
                  onBack={handleCloseProjectDetail}
                  onSelectProject={handleSelectProject}
                />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {isChroniclesOpen && (
            <motion.div
              key="digital-chronicles"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-[180] bg-[#040914]"
            >
              <Suspense
                fallback={
                  <div className="min-h-screen bg-[#040914] flex items-center justify-center text-[#7CC4FF]/80 font-mono text-xs uppercase tracking-[0.25em]">
                    Opening The Digital Chronicles...
                  </div>
                }
              >
                <DigitalChronicles
                  chapterIndex={chronicleIndex}
                  onSelectChapter={handleOpenChronicle}
                  onExit={handleExitChronicles}
                />
              </Suspense>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

export default App;
