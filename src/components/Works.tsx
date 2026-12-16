"use client";

import { useState } from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";
import { projects, categoryLabels } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/projects";
import { useVibe } from "./VibeProvider";
import { round2 } from "@/lib/round2";

const categoryColor: Record<ProjectCategory, string> = {
  "uxui-product": "text-magenta-deep dark:text-sakura-pink",
  "software-qa": "text-cyan-deep dark:text-sky-cyan",
  "ai-systems": "text-mint-deep dark:text-mint",
  "game-interactive": "text-yellow-deep dark:text-retro-yellow",
};

const filterTabs: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "Featured" },
  { key: "uxui-product", label: "UX/UI & Product" },
  { key: "software-qa", label: "Software & QA" },
  { key: "ai-systems", label: "AI & Agents" },
  { key: "game-interactive", label: "Game & Interactive" },
];

/* Retro starburst SVG behind heading (Retro mode only) */
function Starburst() {
  return (
    <svg
      viewBox="0 0 120 120"
      width={120}
      height={120}
      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-1/2 -z-10 pointer-events-none select-none"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        const rad = (angle * Math.PI) / 180;
        const x1 = round2(60 + 20 * Math.cos(rad));
        const y1 = round2(60 + 20 * Math.sin(rad));
        const x2 = round2(60 + 58 * Math.cos(rad));
        const y2 = round2(60 + 58 * Math.sin(rad));
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F5C842" strokeWidth="3" strokeOpacity="0.35" />;
      })}
      <circle cx="60" cy="60" r="18" fill="#F5C842" opacity="0.18" />
    </svg>
  );
}

const featuredSlugs = [
  "gumon-monstask",
  "lorcana-cloud-playlab",
  "tawan-os-agent-harness",
  "there-there-my-dear",
];

export default function Works() {
  const [activeTab, setActiveTab] = useState<"all" | ProjectCategory>("all");
  const { vibe } = useVibe();
  const isRetro = vibe === "retro";

  const visibleProjects =
    activeTab === "all"
      ? (featuredSlugs
          .map((slug) => projects.find((p) => p.slug === slug))
          .filter(Boolean) as Project[])
      : projects.filter((p) => p.category === activeTab).slice(0, 4);

  return (
    <section id="works" className="relative py-24 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl relative z-10">
        {/* Section heading */}
        <motion.div
          className="text-center mb-10 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-magenta-deep dark:text-neon-magenta mb-2">
            Selected Case Studies
          </p>
          <div className="relative inline-block">
            {isRetro && <Starburst />}
            <h2 className="font-display text-4xl md:text-5xl text-dark-navy dark:text-soft-white transition-colors duration-300 relative">
              <SplitText text="Projects & Engineering Proof" />
            </h2>
          </div>
          {isRetro && (
            <p className="font-zen text-base text-muted-lilac mt-1 tracking-widest">
              作品集
            </p>
          )}
        </motion.div>

        {/* 4-Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter featured projects by category"
          className="flex flex-wrap justify-center gap-2.5 mb-14"
        >
          {filterTabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-full font-body text-xs md:text-sm font-bold transition-all duration-200 border ${
                  active
                    ? "bg-dark-navy text-soft-white border-dark-navy dark:bg-neon-magenta dark:text-white dark:border-neon-magenta shadow-sm"
                    : "bg-transparent text-dark-navy/75 dark:text-soft-white/75 border-dark-navy/15 dark:border-soft-white/15 hover:border-neon-magenta/60"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project cards */}
        <div className="flex flex-col gap-16">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <TiltCard key={project.slug} className="[transform-style:preserve-3d]">
                <ProjectCard
                  project={project}
                  index={idx}
                  reverse={idx % 2 !== 0}
                  isFirst={idx === 0 && activeTab === "all"}
                  isRetro={isRetro}
                />
              </TiltCard>
            ))}
          </AnimatePresence>
        </div>

        {/* "See More Projects" CTA */}
        <motion.div
          className="flex flex-col items-center mt-20 gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-neon-magenta text-white font-display text-base md:text-lg font-bold tracking-wide shadow-[0_6px_20px_rgba(255,45,120,0.28)] transition-all duration-300 hover:shadow-[0_10px_32px_rgba(255,45,120,0.45)] hover:-translate-y-0.5"
          >
            Browse All {projects.length} Projects
            <span
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ---- Project Card ---- */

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
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
      className={`relative ${rotation}`}
    >
      {isRetro && (
        <span
          className={`absolute -top-6 ${
            reverse ? "right-0 md:right-8" : "left-0 md:left-8"
          } font-display text-[120px] md:text-[160px] leading-none text-lavender/15 select-none pointer-events-none z-0`}
        >
          {number}
        </span>
      )}

      {/* Card content grid */}
      <div
        className={`relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center border rounded-2xl p-6 md:p-7 transition-all duration-300 hover:-translate-y-1.5 group ${
          isRetro
            ? "border-2 border-vinyl-dark/40 dark:border-soft-white/10 bg-soft-white/40 dark:bg-dark-navy/40 backdrop-blur-sm hover:shadow-[0_12px_40px_rgba(255,45,120,0.25)]"
            : "border-dark-navy/10 dark:border-soft-white/12 bg-white/80 dark:bg-vinyl-dark/65 backdrop-blur-md shadow-sm hover:border-neon-magenta/40 hover:shadow-[0_14px_36px_rgba(26,26,46,0.08)] dark:hover:shadow-[0_14px_36px_rgba(255,45,120,0.16)]"
        }`}
        style={reverse ? { direction: "rtl" } : undefined}
      >
        {/* Flagship badge */}
        {isFirst && (
          <div className="absolute -top-3 right-6 z-20">
            <span className="inline-block bg-retro-yellow text-deep-black font-mono text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-deep-black/80 shadow-sm">
              Featured Case Study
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
        <div
          className="flex flex-col gap-3"
          style={reverse ? { direction: "ltr" } : undefined}
        >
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

          {/* Tech Stack (top 4) */}
          <div className="flex flex-wrap gap-1.5 mt-1">
            {project.techStack.slice(0, 4).map((tech) => (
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
              <span
                className="transition-transform duration-200 group-hover/cta:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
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
