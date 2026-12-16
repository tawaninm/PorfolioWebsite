"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project, ProjectCategory } from "@/data/projects";
import { projects, categoryLabels, trackLabels } from "@/data/projects";
import ParallaxShapes from "./ParallaxShapes";
import ImageLightbox from "./ImageLightbox";
import ProjectNav from "./ProjectNav";
import { useVibe } from "../VibeProvider";

// Loaded only on the page that has the block
const TokenExplorer = dynamic(() => import("./TokenExplorer"));

/* ---- Category tag color map ---- */
const categoryBg: Record<ProjectCategory, string> = {
  "uxui-product": "bg-sakura-pink/20 text-magenta-deep dark:text-sakura-pink border-sakura-pink/30",
  "software-qa": "bg-sky-cyan/20 text-cyan-deep dark:text-sky-cyan border-sky-cyan/30",
  "ai-systems": "bg-mint/20 text-mint-deep dark:text-mint border-mint/30",
  "game-interactive": "bg-retro-yellow/20 text-yellow-deep dark:text-retro-yellow border-retro-yellow/30",
};

function SlideInSection({
  children,
  delay = 0,
  className = "",
  id,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  id?: string;
}) {
  return (
    <motion.div
      id={id}
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`scroll-mt-24 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function SectionNumber({ n, extra }: { n: string; extra?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span
        className="font-display text-5xl md:text-6xl leading-none select-none"
        style={{
          background: "linear-gradient(135deg, #FF2D78 0%, #5080F0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          opacity: 0.3,
        }}
      >
        {n}
      </span>
      {extra}
    </div>
  );
}

function GalleryGrid({
  images,
  title,
  onOpen,
}: {
  images: string[];
  title: string;
  onOpen: (i: number) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {images.map((img, idx) => (
        <motion.button
          key={idx}
          type="button"
          className="group relative aspect-video rounded-2xl overflow-hidden bg-deep-purple/20 border border-vinyl-dark/15 dark:border-soft-white/10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hot-pink"
          onClick={() => onOpen(idx)}
          aria-label={`View ${title} image ${idx + 1} of ${images.length} full size`}
          whileHover={{ scale: 1.015 }}
          transition={{ duration: 0.25 }}
        >
          <Image
            src={img}
            alt={`${title}, image ${idx + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-dark-navy/0 group-hover:bg-dark-navy/25 transition-colors duration-300 flex items-center justify-center">
            <span className="font-mono text-xs text-soft-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-dark-navy/85 px-4 py-2 rounded-full backdrop-blur-sm">
              Inspect Full Size
            </span>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

export default function ProjectDetailClient({ project }: { project: Project }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const { vibe } = useVibe();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const galleryImages = project.gallery ?? [];
  const sectionImages = (project.sections || []).map((s) => s.image).filter(Boolean) as string[];
  const allLightboxImages = Array.from(new Set([...galleryImages, ...sectionImages]));

  function openLightbox(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  const resultLines = (project.result || "").split("\n").filter(Boolean);

  const tocItems = [
    { id: "summary-strip", label: "Executive Summary" },
    ...(project.architecture ? [{ id: "architecture-block", label: "System Architecture" }] : []),
    ...(project.decisions?.length ? [{ id: "decisions-block", label: "Key Trade-offs" }] : []),
    ...(project.verification?.length ? [{ id: "verification-block", label: "Verification & QA" }] : []),
    ...(project.sections && project.sections.length > 0
      ? project.sections.map((s, idx) => ({ id: `section-${idx}`, label: s.title }))
      : [
          { id: "overview", label: "Overview" },
          { id: "problem", label: "Problem" },
          { id: "process", label: "Process" },
          { id: "solution", label: "Solution & Results" },
        ]),
    ...(galleryImages.length > 0 ? [{ id: "gallery", label: "Visual Gallery" }] : []),
  ];

  return (
    <main className="relative min-h-screen bg-soft-white dark:bg-dark-navy overflow-x-clip">
      {vibe === "retro" && <ParallaxShapes />}

      {/* Back navigation */}
      <div className="relative z-20 mx-auto max-w-6xl px-6 pt-24 flex items-center gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sakura-pink/15 border border-sakura-pink/35 font-body text-sm font-medium text-magenta-deep dark:text-sakura-pink hover:bg-sakura-pink/25 transition-colors"
        >
          <span>←</span>
          <span>All Projects</span>
        </Link>
        <Link
          href="/#works"
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-vinyl-dark/5 dark:bg-soft-white/5 border border-vinyl-dark/15 dark:border-soft-white/15 font-body text-sm text-dark-navy/80 dark:text-soft-white/80 hover:bg-vinyl-dark/10 dark:hover:bg-soft-white/10 transition-colors"
        >
          <span>Home</span>
        </Link>
      </div>

      {/* Hero Banner */}
      <section className="relative w-full mt-6 overflow-hidden md:rounded-3xl md:mx-auto md:max-w-6xl border border-dark-navy/10 dark:border-soft-white/10">
        <div className="aspect-[4/3] sm:aspect-[21/9] md:aspect-[21/7] relative">
          {project.heroImage ? (
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-lavender/35 via-sakura-pink/20 to-sky-cyan/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-8xl md:text-9xl text-dark-navy/10 dark:text-soft-white/10 select-none">
                  {project.title[0]}
                </span>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-vinyl-dark/80 via-vinyl-dark/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-navy/90 via-dark-navy/30 to-transparent" />
          <motion.div
            className="absolute bottom-0 left-0 right-0 p-6 md:p-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs text-sakura-pink tracking-[0.22em] mb-2 uppercase">
              Case Study · {categoryLabels[project.category]}
            </p>
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl text-soft-white leading-tight drop-shadow-lg">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Executive Summary Strip + Action Links */}
      <SlideInSection id="summary-strip" delay={0.05} className="relative z-10 mx-auto max-w-6xl px-6 mt-8">
        <div className="rounded-2xl border border-dark-navy/10 dark:border-soft-white/12 bg-white/85 dark:bg-vinyl-dark/70 backdrop-blur-md p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-dark-navy/10 dark:border-soft-white/10">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`inline-block px-4 py-1 rounded-full font-body text-xs font-bold uppercase tracking-widest border ${categoryBg[project.category]}`}>
                {categoryLabels[project.category]}
              </span>
              {project.tracks.map((tr) => (
                <span
                  key={tr}
                  className="px-3 py-1 rounded-full bg-dark-navy/5 dark:bg-soft-white/10 font-mono text-[11px] text-dark-navy/80 dark:text-soft-white/80"
                >
                  {trackLabels[tr]}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-neon-magenta to-electric-blue text-white font-body text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm"
                >
                  <span>Live Demo</span>
                  <span>↗</span>
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-retro-yellow text-dark-navy font-body text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  <span>Video Demo</span>
                  <span>▶</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-vinyl-dark text-soft-white border border-soft-white/20 font-body text-xs font-bold uppercase tracking-wider hover:border-neon-teal transition-colors"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-lilac block mb-1">
                My Role
              </span>
              <p className="font-body text-sm font-semibold text-dark-navy dark:text-soft-white">
                {project.role}
              </p>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-lilac block mb-1">
                Timeline
              </span>
              <p className="font-body text-sm font-semibold text-dark-navy dark:text-soft-white">
                {project.date}
              </p>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted-lilac block mb-1">
                Key Outcome
              </span>
              <p className="font-body text-sm font-semibold text-magenta-deep dark:text-sakura-pink">
                {project.keyMetric}
              </p>
            </div>
          </div>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-dark-navy/10 dark:border-soft-white/10">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1 rounded-full bg-dark-navy/5 dark:bg-soft-white/10 text-dark-navy/85 dark:text-soft-white/85 border border-dark-navy/10 dark:border-soft-white/10 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Highlights Metrics Bar */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
              {project.highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-dark-navy/[0.03] dark:bg-soft-white/5 border border-dark-navy/10 dark:border-soft-white/10"
                >
                  <span className="font-mono text-[10px] md:text-xs uppercase tracking-wider text-muted-lilac block mb-1">
                    {item.label}
                  </span>
                  <span className="font-display text-lg md:text-2xl text-magenta-deep dark:text-neon-magenta font-bold block leading-tight">
                    {item.value}
                  </span>
                  {item.detail && (
                    <span className="font-body text-xs text-dark-navy/70 dark:text-soft-white/70 block mt-1">
                      {item.detail}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </SlideInSection>

      {/* Main Content Layout with Desktop Sticky ToC */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 mt-10 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 items-start">
        <aside className="hidden lg:block sticky top-24 rounded-2xl border border-dark-navy/10 dark:border-soft-white/10 bg-white/70 dark:bg-vinyl-dark/50 backdrop-blur-md p-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted-lilac mb-3">
            Case Study Index
          </p>
          <nav aria-label="Case study sections">
            <ul className="space-y-1.5">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block font-body text-xs text-dark-navy/75 dark:text-soft-white/75 hover:text-magenta-deep dark:hover:text-sakura-pink py-1 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          {/* Structured Engineering & Design Evidence Blocks */}
          {project.architecture && (
            <SlideInSection id="architecture-block" className="pb-10">
              <div className="p-6 rounded-2xl border border-electric-blue/25 bg-electric-blue/[0.04] dark:bg-electric-blue/10">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-electric-blue dark:text-sky-cyan block mb-2">
                  Architecture &amp; System Flow
                </span>
                <p className="font-body text-sm md:text-base text-dark-navy/85 dark:text-soft-white/85 leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            </SlideInSection>
          )}

          {project.decisions && project.decisions.length > 0 && (
            <SlideInSection id="decisions-block" className="pb-10">
              <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-4">
                Key Architectural &amp; Design Trade-offs
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.decisions.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-dark-navy/10 dark:border-soft-white/12 bg-white/75 dark:bg-vinyl-dark/55"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-wider text-magenta-deep dark:text-sakura-pink block mb-1.5">
                      Decision {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-base md:text-lg text-dark-navy dark:text-soft-white mb-2">
                      {d.decision}
                    </h3>
                    <p className="font-body text-sm text-dark-navy/75 dark:text-soft-white/75 leading-relaxed">
                      {d.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </SlideInSection>
          )}

          {project.verification && project.verification.length > 0 && (
            <SlideInSection id="verification-block" className="pb-10">
              <div className="p-6 rounded-2xl border border-neon-teal/30 bg-neon-teal/[0.06] dark:bg-neon-teal/10">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-mint-deep dark:text-mint block mb-3">
                  Verification, Testing &amp; Evidence
                </span>
                <ul className="space-y-2">
                  {project.verification.map((item, idx) => (
                    <li
                      key={idx}
                      className="font-body text-sm text-dark-navy/85 dark:text-soft-white/85 flex items-start gap-2.5"
                    >
                      <span className="font-mono text-xs text-mint-deep dark:text-mint mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideInSection>
          )}

          <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />

          {/* Dynamic Custom Sections OR Standard Case Study Sections */}
          {project.sections && project.sections.length > 0 ? (
            project.sections.map((section, sIdx) => {
              const badgeText = section.badge || String(sIdx + 1).padStart(2, "0");
              const numPart = badgeText.split(" ")[0];
              const restBadge = badgeText.includes(" ") ? badgeText.slice(badgeText.indexOf(" ") + 1) : null;
              return (
                <div key={sIdx}>
                  <SlideInSection id={`section-${sIdx}`} delay={0.04} className="py-12">
                    <SectionNumber
                      n={numPart}
                      extra={
                        restBadge ? (
                          <span className="font-mono text-xs font-bold uppercase tracking-widest text-magenta-deep dark:text-neon-magenta px-3 py-1 rounded-full bg-neon-magenta/10 border border-neon-magenta/30">
                            {restBadge}
                          </span>
                        ) : undefined
                      }
                    />
                    <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-2 -mt-2">
                      {section.title}
                    </h2>
                    {section.subtitle && (
                      <p className="font-body text-sm md:text-base text-magenta-deep dark:text-lilac-bright font-medium mb-6">
                        {section.subtitle}
                      </p>
                    )}

                    {section.content && (
                      <div className="prose dark:prose-invert max-w-none mb-6 font-body text-base text-dark-navy/85 dark:text-soft-white/85 leading-relaxed whitespace-pre-line">
                        {section.content}
                      </div>
                    )}

                    {section.image && (
                      <div className="my-8 overflow-hidden rounded-2xl border border-vinyl-dark/15 dark:border-soft-white/10 bg-deep-purple/20 group">
                        <button
                          type="button"
                          aria-label={`View full size: ${section.imageCaption || section.title}`}
                          className="relative block aspect-video w-full cursor-pointer overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hot-pink"
                          onClick={() => {
                            const idx = allLightboxImages.indexOf(section.image!);
                            if (idx !== -1) openLightbox(idx);
                          }}
                        >
                          <Image
                            src={section.image}
                            alt={section.imageCaption || section.title}
                            fill
                            className="object-cover object-top hover:scale-[1.01] transition-transform duration-500"
                            sizes="(max-width: 1200px) 100vw, 1000px"
                          />
                        </button>
                        {section.imageCaption && (
                          <div className="p-3 md:p-4 bg-vinyl-dark/5 dark:bg-soft-white/5 border-t border-vinyl-dark/10 dark:border-soft-white/10 flex items-center justify-between text-xs text-dark-navy/75 dark:text-soft-white/75">
                            <span>{section.imageCaption}</span>
                            <span className="font-mono text-[10px] uppercase text-magenta-deep dark:text-neon-magenta">Screenshot</span>
                          </div>
                        )}
                      </div>
                    )}

                    {section.items && section.items.length > 0 && (
                      <div
                        className={`grid gap-4 mt-6 ${
                          section.type === "cards"
                            ? "grid-cols-1 md:grid-cols-3"
                            : "grid-cols-1 md:grid-cols-2"
                        }`}
                      >
                        {section.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-6 rounded-2xl bg-white/75 dark:bg-soft-white/5 border border-vinyl-dark/10 dark:border-soft-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-hot-pink/35 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                {item.tag && (
                                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-magenta-deep dark:text-neon-magenta px-2.5 py-0.5 rounded-full bg-neon-magenta/10 border border-neon-magenta/20">
                                    {item.tag}
                                  </span>
                                )}
                                {item.metrics && (
                                  <span className="font-mono text-xs font-bold text-electric-blue dark:text-sky-cyan">
                                    {item.metrics}
                                  </span>
                                )}
                              </div>
                              <h3 className="font-display text-lg text-dark-navy dark:text-soft-white mb-1">
                                {item.title}
                              </h3>
                              {item.subtitle && (
                                <p className="font-body text-xs text-magenta-deep/80 dark:text-lilac-bright/80 font-medium mb-2">
                                  {item.subtitle}
                                </p>
                              )}
                              <p className="font-body text-sm text-dark-navy/75 dark:text-soft-white/75 leading-relaxed whitespace-pre-line">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.widget === "gumon-tokens" && <TokenExplorer />}
                  </SlideInSection>
                  <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />
                </div>
              );
            })
          ) : (
            <>
              <SlideInSection id="overview" delay={0} className="py-12">
                <SectionNumber n="01" />
                <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-5 -mt-2">
                  Project Overview
                </h2>
                <p className="font-body text-base md:text-lg text-dark-navy/85 dark:text-soft-white/85 leading-relaxed">
                  {project.summary}
                </p>
              </SlideInSection>

              <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />

              <SlideInSection id="problem" delay={0.04} className="py-12">
                <SectionNumber n="02" />
                <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-5 -mt-2">
                  The Problem &amp; Challenge
                </h2>
                <div className="p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-deep-purple/30 border border-sakura-pink/25 dark:border-soft-white/10 shadow-sm">
                  <p className="font-body text-base md:text-lg text-dark-navy/85 dark:text-soft-white/85 leading-relaxed">
                    {project.problem}
                  </p>
                </div>
              </SlideInSection>

              <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />

              <SlideInSection id="process" delay={0.04} className="py-12">
                <SectionNumber n="03" />
                <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-5 -mt-2">
                  Process &amp; Execution
                </h2>
                <p className="font-body text-base md:text-lg text-dark-navy/85 dark:text-soft-white/85 leading-relaxed mb-8">
                  {project.process}
                </p>

                {project.phases && project.phases.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {project.phases.map((phase, idx) => (
                      <div
                        key={idx}
                        className="p-6 rounded-2xl bg-white/75 dark:bg-soft-white/5 border border-vinyl-dark/10 dark:border-soft-white/10"
                      >
                        <span className="font-mono text-xs font-bold text-magenta-deep dark:text-neon-magenta tracking-widest block mb-2">
                          PHASE {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-display text-lg text-dark-navy dark:text-soft-white mb-2">
                          {phase.title}
                        </h3>
                        <p className="font-body text-sm text-dark-navy/75 dark:text-soft-white/75 leading-relaxed">
                          {phase.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </SlideInSection>

              <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />

              <SlideInSection id="solution" delay={0.04} className="py-12">
                <SectionNumber n="04" />
                <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-5 -mt-2">
                  The Solution &amp; Results
                </h2>
                <div className="space-y-4">
                  {resultLines.map((line, idx) => {
                    const colonIndex = line.indexOf(":");
                    const hasColon = colonIndex !== -1;
                    const prefix = hasColon ? line.slice(0, colonIndex).trim() : "";
                    const rest = hasColon ? line.slice(colonIndex + 1).trim() : line.trim();
                    return (
                      <div
                        key={idx}
                        className="p-5 md:p-6 rounded-xl bg-white/75 dark:bg-soft-white/5 border border-vinyl-dark/10 dark:border-soft-white/10 border-l-4 border-l-neon-magenta"
                      >
                        {hasColon ? (
                          <>
                            <span className="font-display text-base text-magenta-deep dark:text-neon-magenta block mb-1">
                              {prefix}
                            </span>
                            <p className="font-body text-base text-dark-navy/85 dark:text-soft-white/85 leading-relaxed">
                              {rest}
                            </p>
                          </>
                        ) : (
                          <p className="font-body text-base text-dark-navy/85 dark:text-soft-white/85 leading-relaxed">
                            {line}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </SlideInSection>

              <div className="h-px bg-gradient-to-r from-transparent via-vinyl-dark/15 dark:via-soft-white/10 to-transparent" />
            </>
          )}

          {/* Full Gallery */}
          {galleryImages.length > 0 && (
            <SlideInSection id="gallery" delay={0.04} className="py-12">
              <SectionNumber n={project.sections?.length ? String(project.sections.length).padStart(2, "0") : "05"} />
              <h2 className="font-display text-2xl md:text-3xl text-dark-navy dark:text-soft-white mb-6 -mt-2">
                Visual Showcase &amp; Gallery
              </h2>
              <GalleryGrid images={galleryImages} title={project.title} onOpen={openLightbox} />
            </SlideInSection>
          )}

          <ProjectNav projects={projects} currentIndex={currentIndex >= 0 ? currentIndex : 0} />
        </div>
      </div>

      <ImageLightbox
        images={allLightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={setLightboxIndex}
      />
    </main>
  );
}
