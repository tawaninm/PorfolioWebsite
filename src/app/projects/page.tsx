"use client";

import { useMemo, useState } from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { projects, categoryLabels, trackLabels } from "@/data/projects";
import type { Project, ProjectCategory, HiringTrack } from "@/data/projects";
import { useVibe } from "@/components/VibeProvider";

const filters: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All Categories" },
  { key: "uxui-product", label: "UX/UI & Product" },
  { key: "software-qa", label: "Software & QA" },
  { key: "ai-systems", label: "AI & Agents" },
  { key: "game-interactive", label: "Game & Interactive" },
];

const trackFilters: { key: "all" | HiringTrack; label: string }[] = [
  { key: "all", label: "All Roles" },
  { key: "fullstack", label: trackLabels.fullstack },
  { key: "qa", label: trackLabels.qa },
  { key: "ai", label: trackLabels.ai },
  { key: "uxui", label: trackLabels.uxui },
];

const categoryColor: Record<ProjectCategory, string> = {
  "uxui-product": "text-magenta-deep dark:text-sakura-pink",
  "software-qa": "text-cyan-deep dark:text-sky-cyan",
  "ai-systems": "text-mint-deep dark:text-mint",
  "game-interactive": "text-yellow-deep dark:text-retro-yellow",
};

const ease = [0.16, 1, 0.3, 1] as const;

function ProjectCard({
  project,
  index,
  reverse,
  isFirst,
  isRetro,
}: {
  project: Project;
  index: number;
  reverse: boolean;
  isFirst: boolean;
  isRetro: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  const rotation = isRetro
    ? index % 2 === 0
      ? "md:rotate-[-1deg]"
      : "md:rotate-[1deg]"
    : "";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease }}
      className={`relative ${rotation}`}
    >
      {isRetro && (
        <span
          className={`absolute -top-6 ${reverse ? "right-0 md:right-8" : "left-0 md:left-8"} font-display text-[120px] md:text-[160px] leading-none text-lavender/15 select-none pointer-events-none z-0`}
        >
          {number}
        </span>
      )}

      <div
        className={`relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border rounded-2xl p-6 md:p-7 transition-all duration-300 hover:-translate-y-1.5 group ${
          isRetro
            ? "border-2 border-vinyl-dark/40 dark:border-soft-white/10 bg-soft-white/40 dark:bg-dark-navy/40 backdrop-blur-sm hover:shadow-[0_12px_40px_rgba(255,45,120,0.25)]"
            : "border-dark-navy/10 dark:border-soft-white/12 bg-white/85 dark:bg-vinyl-dark/65 backdrop-blur-md shadow-sm hover:border-neon-magenta/40 hover:shadow-[0_14px_36px_rgba(26,26,46,0.08)]"
        }`}
        style={reverse ? { direction: "rtl" } : undefined}
      >
        {isFirst && (
          <div className="absolute -top-3 right-6 z-20">
            <span className="inline-block bg-retro-yellow text-deep-black font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-deep-black/80 shadow-sm">
              Flagship
            </span>
          </div>
        )}

        {/* Image side */}
        <div
          className="group/thumb relative rounded-xl overflow-hidden bg-deep-purple/10 dark:bg-deep-purple/30 aspect-[4/3] border border-dark-navy/10 dark:border-soft-white/10"
          style={reverse ? { direction: "ltr" } : undefined}
        >
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover/thumb:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-lavender/30 to-sakura-pink/20">
              <span className="font-display text-6xl text-dark-navy/20 dark:text-soft-white/30">
                {project.title[0]}
              </span>
            </div>
          )}
          <div className="absolute bottom-3 left-3 z-10">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-dark-navy/85 backdrop-blur-sm text-soft-white px-2.5 py-1 rounded-full">
              {categoryLabels[project.category]}
            </span>
          </div>
        </div>

        {/* Content side */}
        <div className="flex flex-col gap-3" style={reverse ? { direction: "ltr" } : undefined}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`font-mono text-xs font-bold uppercase tracking-widest ${categoryColor[project.category]}`}>
              {categoryLabels[project.category]}
            </span>
            <span className="font-mono text-xs text-muted-lilac">{project.date}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white leading-tight transition-colors duration-300">
            {project.title}
          </h3>

          <p className="font-mono text-xs text-dark-navy/75 dark:text-lilac-bright font-medium">
            {project.role} · {project.keyMetric}
          </p>

          <p className="font-body text-sm md:text-base text-dark-navy/80 dark:text-soft-white/80 leading-relaxed line-clamp-3">
            {project.summary}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.techStack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-dark-navy/5 dark:bg-soft-white/10 text-dark-navy/80 dark:text-soft-white/80 font-mono text-[11px] border border-dark-navy/10 dark:border-soft-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <Link
              href={`/projects/${project.slug}`}
              className="group/cta inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-hot-pink text-dark-navy font-body font-bold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,96,144,0.4)]"
            >
              View Case Study
              <span className="transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true">→</span>
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-dark-navy/15 dark:border-soft-white/20 text-dark-navy dark:text-soft-white font-mono text-xs font-medium hover:border-electric-blue transition-colors"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const [active, setActive] = useState<"all" | ProjectCategory>("all");
  const [track, setTrack] = useState<"all" | HiringTrack>("all");
  const [query, setQuery] = useState("");
  const { vibe } = useVibe();
  const isRetro = vibe === "retro";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== "all" && p.category !== active) return false;
      if (track !== "all" && !p.tracks.includes(track)) return false;
      if (q) {
        const hay = `${p.title} ${p.role} ${p.keyMetric} ${p.summary} ${p.techStack.join(" ")} ${p.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [active, track, query]);

  return (
    <main className="relative min-h-screen pt-28 pb-24 px-6 overflow-hidden bg-soft-white dark:bg-dark-navy transition-colors duration-300">
      <div className="mx-auto max-w-6xl relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-magenta-deep dark:text-neon-magenta mb-2">
            Portfolio Index · 4 Disciplines
          </p>
          <h1 className="font-display text-4xl md:text-6xl tracking-tight text-dark-navy dark:text-soft-white">
            ALL PROJECTS
          </h1>
          <p className="font-body text-sm md:text-base text-muted-lilac max-w-2xl mx-auto mt-2">
            Case studies across UX/UI Design Systems, Fullstack &amp; Cloud Architecture, Automated QA, and AI Agent Workflows.
          </p>
        </motion.div>

        {/* Search + Filter Bar */}
        <div className="rounded-2xl border border-dark-navy/10 dark:border-soft-white/12 bg-white/70 dark:bg-vinyl-dark/60 backdrop-blur-md p-4 md:p-5 mb-10 space-y-4">
          <div className="relative max-w-md mx-auto">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-lilac" size={16} aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by project, stack (React, Unity, Playwright, Figma)..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-soft-white/80 dark:bg-dark-navy/70 border border-dark-navy/15 dark:border-soft-white/15 font-body text-sm text-dark-navy dark:text-soft-white placeholder:text-muted-lilac focus:outline-none focus:border-neon-magenta"
            />
          </div>

          {/* Primary Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                className={`px-4 py-1.5 rounded-full font-body text-xs md:text-sm font-bold transition-colors border ${
                  active === f.key
                    ? "bg-neon-magenta text-white border-neon-magenta shadow-sm"
                    : "bg-transparent text-dark-navy/75 dark:text-soft-white/75 border-dark-navy/15 dark:border-soft-white/15 hover:border-neon-magenta/60"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Hiring Track Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 border-t border-dark-navy/10 dark:border-soft-white/10">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-lilac mr-1">
              Hiring Track:
            </span>
            {trackFilters.map((tf) => (
              <button
                key={tf.key}
                type="button"
                onClick={() => setTrack(tf.key)}
                className={`px-3 py-1 rounded-full font-mono text-xs transition-colors border ${
                  track === tf.key
                    ? "bg-electric-blue text-white border-electric-blue"
                    : "bg-transparent text-dark-navy/70 dark:text-soft-white/70 border-dark-navy/10 dark:border-soft-white/15 hover:border-electric-blue/60"
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project count */}
        <p className="text-center font-mono text-xs text-muted-lilac mb-12 tracking-widest">
          Showing {filtered.length} of {projects.length} projects
        </p>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-dark-navy/10 dark:border-soft-white/10">
            <p className="font-body text-base text-muted-lilac mb-4">
              No projects match the current filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive("all");
                setTrack("all");
                setQuery("");
              }}
              className="px-5 py-2 rounded-full bg-dark-navy text-soft-white dark:bg-neon-magenta dark:text-white font-body text-sm font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-16">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={idx}
                  reverse={idx % 2 !== 0}
                  isFirst={idx === 0 && active === "all" && track === "all" && !query}
                  isRetro={isRetro}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Back to home */}
        <div className="flex justify-center mt-20">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-lilac hover:text-hot-pink transition-colors duration-200"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
