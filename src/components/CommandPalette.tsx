"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiCommand, FiCopy, FiFileText, FiFolder, FiSearch, FiSliders, FiX } from "react-icons/fi";
import { profile } from "@/data/profile";
import { projects, categoryLabels } from "@/data/projects";
import { useVibe } from "./VibeProvider";

interface ActionItem {
  id: string;
  group: "Navigation" | "Resumes (ATS PDF)" | "Projects" | "Utilities";
  title: string;
  subtitle: string;
  onSelect: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const { vibe, toggleVibe } = useVibe();

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (previousFocusRef.current) {
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      requestAnimationFrame(() => prev.focus?.());
    }
  }, [open]);

  const closePalette = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            setQuery("");
            setActiveIndex(0);
          }
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => {
      setQuery("");
      setActiveIndex(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  const actions = useMemo<ActionItem[]>(() => {
    const navigate = (href: string) => {
      closePalette();
      router.push(href);
    };

    const items: ActionItem[] = [
      { id: "nav-home", group: "Navigation", title: "Home", subtitle: "Overview, Featured Projects & Tracks", onSelect: () => navigate("/") },
      { id: "nav-projects", group: "Navigation", title: `All Projects (${projects.length})`, subtitle: "Filter by Software & QA, AI & Agents, UX/UI, Game", onSelect: () => navigate("/projects") },
      { id: "nav-resume", group: "Navigation", title: "Resume & 3-Track CV", subtitle: "Interactive CV & ATS PDF Downloads", onSelect: () => navigate("/resume") },
      { id: "nav-about", group: "Navigation", title: "About & Experience", subtitle: "KMITL Year 3, Gumon Technology, Teaching", onSelect: () => navigate("/about") },
      { id: "nav-activities", group: "Navigation", title: "Activities & Leadership", subtitle: "IT Openhouse, ITCAMP 22, Workshops", onSelect: () => navigate("/activities") },
      { id: "nav-mini", group: "Navigation", title: "Mini Work", subtitle: "Figma Challenges & Experiments", onSelect: () => navigate("/mini-work") },
      {
        id: "res-swe",
        group: "Resumes (ATS PDF)",
        title: "Download Resume: Software Engineer & QA",
        subtitle: "1-page ATS PDF · Fullstack, Cloud, Playwright, OWASP",
        onSelect: () => {
          closePalette();
          window.open("/resumes/Resume_Thanatpat_Promthong_SWE_QA_2027.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "res-ai",
        group: "Resumes (ATS PDF)",
        title: "Download Resume: AI Engineer & AI Solution",
        subtitle: "1-page ATS PDF · Agents, MCP, Evaluation, Guardrails",
        onSelect: () => {
          closePalette();
          window.open("/resumes/Resume_Thanatpat_Promthong_AI_Solution_2027.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "res-uxui",
        group: "Resumes (ATS PDF)",
        title: "Download Resume: UX/UI & Product Design",
        subtitle: "1-page ATS PDF · Design Systems, Tokens, User Research",
        onSelect: () => {
          closePalette();
          window.open("/resumes/Resume_Thanatpat_Promthong_UXUI_Product_2027.pdf", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "util-email",
        group: "Utilities",
        title: copied ? `Email Copied: ${profile.email}` : `Copy Email (${profile.email})`,
        subtitle: `Available ${profile.internshipWindow}`,
        onSelect: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            // ignore clipboard permission fallback
          }
        },
      },
      {
        id: "util-vibe",
        group: "Utilities",
        title: `Switch Vibe: ${vibe === "studio" ? "Enable City Pop Retro Mode" : "Switch to Editorial Studio Mode"}`,
        subtitle: vibe === "studio" ? "Turns on 3D grid, mascot & comic flourishes" : "Clean formal presentation mode",
        onSelect: () => {
          toggleVibe();
          closePalette();
        },
      },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        group: "Projects" as const,
        title: p.title,
        subtitle: `${categoryLabels[p.category]} · ${p.keyMetric}`,
        onSelect: () => navigate(`/projects/${p.slug}`),
      })),
    ];

    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [query, router, copied, vibe, toggleVibe, closePalette]);

  const handleKeyNavigation = (e: React.KeyboardEvent) => {
    if (actions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % actions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + actions.length) % actions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      actions[activeIndex]?.onSelect();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-space-navy/70 backdrop-blur-sm"
          onClick={closePalette}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyNavigation}
            className="w-full max-w-2xl rounded-2xl bg-soft-white dark:bg-vinyl-dark border border-dark-navy/15 dark:border-soft-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-dark-navy/10 dark:border-soft-white/10">
              <FiSearch className="text-muted-lilac shrink-0" size={18} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search projects, tracks, or download ATS resume..."
                aria-label="Search portfolio"
                className="w-full bg-transparent font-body text-sm md:text-base text-dark-navy dark:text-soft-white placeholder:text-muted-lilac focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="p-1.5 rounded-lg text-muted-lilac hover:text-dark-navy dark:hover:text-soft-white hover:bg-dark-navy/5 dark:hover:bg-soft-white/10 transition-colors"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2">
              {actions.length === 0 ? (
                <p className="py-10 text-center font-body text-sm text-muted-lilac">
                  No matching projects or actions for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {actions.map((item, idx) => {
                    const active = idx === activeIndex;
                    const Icon =
                      item.group === "Projects"
                        ? FiFolder
                        : item.group === "Resumes (ATS PDF)"
                          ? FiFileText
                          : item.id === "util-email"
                            ? copied
                              ? FiCheck
                              : FiCopy
                            : item.id === "util-vibe"
                              ? FiSliders
                              : FiCommand;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors ${
                            active
                              ? "bg-electric-blue/12 dark:bg-neon-magenta/15 text-dark-navy dark:text-soft-white"
                              : "text-dark-navy/80 dark:text-soft-white/80 hover:bg-dark-navy/5 dark:hover:bg-soft-white/5"
                          }`}
                        >
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              active
                                ? "bg-electric-blue text-white dark:bg-neon-magenta dark:text-white"
                                : "bg-dark-navy/5 dark:bg-soft-white/10 text-muted-lilac"
                            }`}
                          >
                            <Icon size={15} aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-body text-sm font-semibold truncate">
                                {item.title}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-lilac shrink-0">
                                {item.group}
                              </span>
                            </div>
                            <p className="font-body text-xs text-muted-lilac truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2.5 border-t border-dark-navy/10 dark:border-soft-white/10 flex items-center justify-between text-[11px] font-mono text-muted-lilac bg-dark-navy/[0.02] dark:bg-soft-white/[0.02]">
              <span>↑↓ Navigate · Enter Open · Esc Close</span>
              <span>{profile.internshipWindow}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
