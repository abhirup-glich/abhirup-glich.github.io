import React, { useState, useMemo, useId } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Search,
  X,
  Sparkles,
  ExternalLink,
  Github,
  ArrowRight,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Laptop,
  Cpu,
  Globe,
  Layers,
  ShieldAlert,
  Terminal,
  Palette,
  Code2,
} from "lucide-react";
import type { ProjectRecord } from "../types/project";
import { projectsData } from "../data/projects";
import { useReducedMotion } from "../lib/useReducedMotion";

interface ProjectsProps {
  onProjectClick: (project: ProjectRecord) => void;
  initialCategory?: string;
}

const CATEGORIES: { label: string; value: string }[] = [
  { label: "All Projects", value: "All" },
  { label: "Featured", value: "Featured" },
  { label: "Applications & Software", value: "Applications & Software" },
  { label: "AI & Automation", value: "AI & Automation" },
  { label: "Web Development", value: "Web Development" },
  { label: "UI/UX & Product Design", value: "UI/UX & Product Design" },
  { label: "Cybersecurity & Networking", value: "Cybersecurity & Networking" },
  { label: "Startups & Business", value: "Startups & Business" },
  { label: "Experiments & Concepts", value: "Experiments & Concepts" },
  { label: "Creative & Publishing", value: "Creative & Publishing" },
];

const STATUSES: { label: string; value: string }[] = [
  { label: "All Statuses", value: "All" },
  { label: "Launched", value: "Launched" },
  { label: "Built / Worked On", value: "Built / Worked On" },
  { label: "In Development", value: "In Development" },
  { label: "Prototype", value: "Prototype" },
  { label: "Experimental", value: "Experimental" },
  { label: "Concept", value: "Concept" },
  { label: "Client Work", value: "Client Work" },
  { label: "Learning / Lab Work", value: "Learning / Lab Work" },
];

function CategoryIcon({ category, className }: { category: string; className?: string }) {
  switch (category) {
    case "Applications & Software":
      return <Laptop className={className} />;
    case "AI & Automation":
      return <Cpu className={className} />;
    case "Web Development":
      return <Globe className={className} />;
    case "UI/UX & Product Design":
      return <Layers className={className} />;
    case "Cybersecurity & Networking":
      return <ShieldAlert className={className} />;
    case "Startups & Business":
      return <Sparkles className={className} />;
    case "Experiments & Concepts":
      return <Terminal className={className} />;
    case "Creative & Publishing":
      return <Palette className={className} />;
    default:
      return <Code2 className={className} />;
  }
}

function getStatusBadgeStyle(status: string) {
  switch (status) {
    case "Launched":
      return {
        bg: "bg-[#00FF88]/10 border-[#00FF88]/35 text-[#00FF88]",
        dot: "bg-[#00FF88] shadow-[0_0_8px_#00FF88]",
      };
    case "Built / Worked On":
      return {
        bg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300",
        dot: "bg-emerald-400",
      };
    case "In Development":
      return {
        bg: "bg-amber-500/10 border-amber-500/30 text-amber-300",
        dot: "bg-amber-400",
      };
    case "Learning / Lab Work":
      return {
        bg: "bg-[#FF4655]/10 border-[#FF4655]/35 text-[#FF4655]",
        dot: "bg-[#FF4655]",
      };
    default:
      return {
        bg: "bg-[#0D1C16]/80 border-[#00FF88]/20 text-[#A4FFCB]",
        dot: "bg-[#A4FFCB]",
      };
  }
}

function ProjectCard({
  project,
  onClick,
}: {
  project: ProjectRecord;
  onClick: () => void;
}) {
  const statusBadge = getStatusBadgeStyle(project.status);
  const shouldReduceMotion = useReducedMotion();
  const isTouch =
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 32, stiffness: 300 });
  const sy = useSpring(y, { damping: 32, stiffness: 300 });
  const rotateX = useTransform(sy, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(sx, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isTouch) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      layout="position"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      data-cursor="card"
      style={{
        rotateX: shouldReduceMotion || isTouch ? 0 : rotateX,
        rotateY: shouldReduceMotion || isTouch ? 0 : rotateY,
        transformStyle: isTouch ? undefined : "preserve-3d",
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="group relative rounded-3xl cyber-glass p-6 md:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-[#00FF88]/50 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(0,255,136,0.12)] overflow-hidden"
    >
      {/* Scanning line sweep on hover */}
      <div
        className="cyber-scan-line pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#00FF88]/15 to-transparent opacity-0"
        aria-hidden="true"
      />

      {/* Top Header: Category Icon & Status Badge */}
      <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
        <div className="w-11 h-11 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/25 flex items-center justify-center text-[#00FF88] group-hover:scale-105 transition-transform">
          <CategoryIcon category={project.primaryCategory} className="w-5 h-5" />
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-md border font-mono text-[9px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5 ${statusBadge.bg}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`} />
            {project.status}
          </span>
          {project.featured && (
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#00FF88] inline-flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> FEATURED
            </span>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 space-y-2.5 flex-1 flex flex-col justify-start">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#82918A] block">
          {project.primaryCategory}
        </span>

        <h3 className="font-display text-xl font-bold tracking-tight text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors leading-snug">
          {project.title}
        </h3>

        <p className="text-[#82918A] text-xs md:text-sm leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-3 mt-auto">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-[#050807]/75 border border-[#00FF88]/15 font-mono text-[10px] text-[#A4FFCB]/85"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded bg-[#050807]/50 font-mono text-[10px] text-[#82918A]">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="relative z-10 pt-5 mt-5 border-t border-[#00FF88]/15 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6F4EC] group-hover:text-[#00FF88] transition-colors">
          <span>ACCESS PROJECT</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>

        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Visit live website"
              className="p-2 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/20 text-[#00FF88] hover:bg-[#00FF88] hover:text-[#050807] transition-all"
              aria-label={`Visit ${project.title} website`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View source repository"
              className="p-2 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/20 text-[#00FF88] hover:bg-[#00FF88] hover:text-[#050807] transition-all"
              aria-label={`View ${project.title} source code`}
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects({
  onProjectClick,
  initialCategory = "Featured",
}: ProjectsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedTech, setSelectedTech] = useState("All");
  const [sortBy, setSortBy] = useState<"featured" | "name" | "category" | "status">("featured");

  const statusFilterId = useId();
  const techFilterId = useId();
  const sortFilterId = useId();
  const shouldReduceMotion = useReducedMotion();

  const allTechnologies = useMemo(() => {
    const set = new Set<string>();
    projectsData.forEach((p) => {
      p.technologies.forEach((t) => set.add(t));
    });
    return Array.from(set).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = projectsData.filter((project) => {
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.detailedDescription.toLowerCase().includes(q) ||
        project.primaryCategory.toLowerCase().includes(q) ||
        project.categoryTags.some((tag) => tag.toLowerCase().includes(q)) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q));

      let matchesCategory = true;
      if (selectedCategory === "Featured") {
        matchesCategory = project.featured;
      } else if (selectedCategory !== "All") {
        matchesCategory =
          project.primaryCategory === selectedCategory ||
          project.categoryTags.includes(selectedCategory);
      }

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      const matchesTech =
        selectedTech === "All" || project.technologies.includes(selectedTech);

      return matchesSearch && matchesCategory && matchesStatus && matchesTech;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "name") return a.title.localeCompare(b.title);
      if (sortBy === "category") return a.primaryCategory.localeCompare(b.primaryCategory);
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedStatus, selectedTech, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedStatus !== "All" ||
    selectedTech !== "All" ||
    sortBy !== "featured";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedStatus("All");
    setSelectedTech("All");
    setSortBy("featured");
  };

  return (
    <section
      id="projects"
      className="py-20 md:py-28 px-4 sm:px-8 lg:px-16 relative overflow-hidden bg-[#0A100E]/75 border-y border-[#00FF88]/10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Heading & Live Repository Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FF88] block">
              DIGITAL OPERATIONS // ARCHIVE
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#E6F4EC]">
              03 // DEPLOYED PROJECTS
            </h2>
            <p className="text-[#82918A] text-sm md:text-base leading-relaxed">
              From intelligent desktop applications and computer vision to full-stack
              platforms, cybersecurity research and experimental interfaces — a collection
              of what I&apos;ve built, explored and designed.
            </p>
          </motion.div>

          <div className="cyber-glass px-5 py-3.5 rounded-2xl flex items-center gap-4 self-start md:self-auto shrink-0">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#82918A] block">
                INDEXED MODULES
              </span>
              <div className="font-mono text-xl md:text-2xl font-bold text-[#E6F4EC] flex items-center gap-1.5">
                <span className="text-[#00FF88]">{filteredProjects.length}</span>
                <span className="text-[#82918A] text-sm">/</span>
                <span className="text-[#A4FFCB]/70 text-base">{projectsData.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="cyber-glass-strong rounded-3xl p-5 md:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row items-center gap-3.5">
            <div className="relative flex-1 w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#82918A] group-focus-within:text-[#00FF88] transition-colors" />
              <input
                type="text"
                placeholder="Search by project name, technology, or topic (e.g. MediaPipe, Python, Supabase, TR-069)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#050807]/85 border border-[#00FF88]/20 rounded-xl py-3 pl-11 pr-10 text-[#E6F4EC] placeholder:text-[#82918A] font-mono text-xs sm:text-sm focus:outline-none focus:border-[#00FF88] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#82918A] hover:text-[#00FF88] p-1"
                  aria-label="Clear search query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
              <div className="flex items-center gap-2 bg-[#050807]/85 border border-[#00FF88]/20 rounded-xl px-3.5 py-2.5">
                <Filter className="w-3.5 h-3.5 text-[#00FF88]" />
                <label htmlFor={statusFilterId} className="sr-only">
                  Filter by development status
                </label>
                <select
                  id={statusFilterId}
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="bg-transparent font-mono text-xs text-[#E6F4EC] focus:outline-none"
                >
                  {STATUSES.map((st) => (
                    <option key={st.value} value={st.value} className="bg-[#050807] text-[#E6F4EC]">
                      {st.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-[#050807]/85 border border-[#00FF88]/20 rounded-xl px-3.5 py-2.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#00FF88]" />
                <label htmlFor={techFilterId} className="sr-only">
                  Filter by technology
                </label>
                <select
                  id={techFilterId}
                  value={selectedTech}
                  onChange={(e) => setSelectedTech(e.target.value)}
                  className="bg-transparent font-mono text-xs text-[#E6F4EC] focus:outline-none max-w-[140px] truncate"
                >
                  <option value="All" className="bg-[#050807] text-[#E6F4EC]">
                    All Tech
                  </option>
                  {allTechnologies.map((tech) => (
                    <option key={tech} value={tech} className="bg-[#050807] text-[#E6F4EC]">
                      {tech}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-[#050807]/85 border border-[#00FF88]/20 rounded-xl px-3.5 py-2.5">
                <label htmlFor={sortFilterId} className="font-mono text-[10px] uppercase tracking-wider text-[#82918A]">
                  Sort:
                </label>
                <select
                  id={sortFilterId}
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as "featured" | "name" | "category" | "status")
                  }
                  className="bg-transparent font-mono text-xs text-[#E6F4EC] focus:outline-none"
                >
                  <option value="featured" className="bg-[#050807] text-[#E6F4EC]">
                    Featured First
                  </option>
                  <option value="name" className="bg-[#050807] text-[#E6F4EC]">
                    Name (A-Z)
                  </option>
                  <option value="category" className="bg-[#050807] text-[#E6F4EC]">
                    Category
                  </option>
                  <option value="status" className="bg-[#050807] text-[#E6F4EC]">
                    Status
                  </option>
                </select>
              </div>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/35 text-[#00FF88] hover:bg-[#00FF88] hover:text-[#050807] transition-all font-mono text-xs uppercase"
                  title="Clear all active search and filter constraints"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 border-t border-[#00FF88]/15">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-3.5 py-1.5 rounded-lg font-mono text-xs whitespace-nowrap transition-all shrink-0 border ${
                    isSelected
                      ? "bg-[#00FF88] text-[#050807] border-[#00FF88] font-semibold"
                      : "bg-[#050807]/60 text-[#82918A] border-[#00FF88]/15 hover:text-[#A4FFCB] hover:border-[#00FF88]/35"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 auto-rows-fr [perspective:1600px]"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => onProjectClick(project)}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="cyber-glass-strong rounded-3xl p-12 text-center space-y-5 max-w-2xl mx-auto"
            >
              <div className="w-14 h-14 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/30 flex items-center justify-center mx-auto text-[#00FF88]">
                <Search className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl font-bold text-[#E6F4EC]">
                  No Matching Projects Found
                </h3>
                <p className="text-[#82918A] text-sm max-w-md mx-auto">
                  No projects match your current search and filter combination. Clear your
                  filters to explore the full archive.
                </p>
              </div>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2.5 rounded-xl bg-[#00FF88] text-[#050807] font-mono text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#A4FFCB] transition-colors"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
