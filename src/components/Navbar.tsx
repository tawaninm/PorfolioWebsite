"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { FiSun, FiMoon, FiSearch, FiSliders } from "react-icons/fi";
import MusicPlayer from "./MusicPlayer";
import { useVibe } from "./VibeProvider";

const navLinks = [
  { label: "Home",       href: "/" },
  { label: "About",      href: "/about" },
  { label: "Project",    href: "/projects" },
  { label: "Mini Work",  href: "/mini-work" },
  { label: "Activities", href: "/activities" },
  { label: "Resume",     href: "/resume" },
];

/** Maps a pathname to the matching navLink href so active underline works on every page */
function resolveActiveFromPath(pathname: string): string | null {
  if (pathname === "/about")                return "/about";
  if (pathname.startsWith("/projects"))     return "/projects";
  if (pathname.startsWith("/mini-work"))    return "/mini-work";
  if (pathname === "/activities")           return "/activities";
  if (pathname === "/resume")               return "/resume";
  if (pathname === "/")                     return "/";
  return null;
}

/* Small sakura petal SVG for mobile menu decoration */
function SakuraPetal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"
      className={className} aria-hidden="true">
      <path d="M10 0 C12 4, 18 6, 18 12 C18 18, 12 22, 10 24 C8 22, 2 18, 2 12 C2 6, 8 4, 10 0Z" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const { theme, setTheme } = useTheme();
  const { vibe, toggleVibe } = useVibe();
  const pathname = usePathname();
  const activeSection = resolveActiveFromPath(pathname) ?? "/";

  /* Hide on scroll-down, reveal on scroll-up */
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 150);
  });

  const isDark = theme === "dark";

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg bg-vinyl-dark/60 border-b border-neon-magenta/20"
      >
        {/* Halftone overlay */}
        <div className="absolute inset-0 halftone-bg opacity-[0.03] pointer-events-none" />

        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4 relative z-10">

          {/* Logo */}
          <Link href="/" className="flex flex-col items-start group shrink-0">
            <span className="font-display text-2xl text-soft-white tracking-widest leading-none">
              TW<span className="text-hot-pink transition-colors duration-300 group-hover:text-sky-cyan">.</span>
            </span>
            <span className="font-zen text-[10px] text-lilac-bright tracking-wider leading-none mt-0.5">
              ポートフォリオ
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative font-body text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-hot-pink"
                        : "text-soft-white/70 hover:text-soft-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabIndicator"
                        className="absolute -bottom-1.5 left-0 right-0 h-[3px] bg-neon-magenta rounded-sm"
                        style={{ transform: "skewX(-12deg)" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-2.5">

            {/* Quick Command Palette button */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              aria-label="Open quick navigation (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-lilac-bright/40 bg-soft-white/5 text-soft-white/80 hover:text-soft-white hover:border-neon-magenta/60 font-mono text-xs transition-colors"
            >
              <FiSearch size={13} aria-hidden="true" />
              <span>Quick Find</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 rounded bg-soft-white/10 text-[10px] text-lilac-bright">
                Ctrl K
              </kbd>
            </button>

            {/* Studio / Retro vibe toggle */}
            {mounted && (
              <button
                type="button"
                onClick={toggleVibe}
                aria-label={`Switch visual mode (currently ${vibe})`}
                title={vibe === "studio" ? "Studio mode (clean). Click for City Pop Retro effects." : "City Pop Retro mode. Click for clean Studio mode."}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[11px] font-medium transition-colors ${
                  vibe === "retro"
                    ? "border-neon-magenta/70 bg-neon-magenta/20 text-sakura-white"
                    : "border-lilac-bright/40 bg-soft-white/5 text-soft-white/80 hover:border-electric-blue/60"
                }`}
              >
                <FiSliders size={12} aria-hidden="true" />
                <span>{vibe === "retro" ? "Retro" : "Studio"}</span>
              </button>
            )}

            {/* Music Player — shown in Retro mode */}
            {vibe === "retro" && <MusicPlayer />}

            {/* Theme Toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? "light" : "dark")}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="relative w-16 h-8 rounded-full border border-lilac-bright/50 bg-vinyl-dark/80 flex items-center px-1 transition-all duration-300 hover:border-neon-magenta/60 hover:shadow-[0_0_12px_rgba(255,45,120,0.3)] group overflow-hidden"
              >
                {/* Track fill */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ backgroundColor: isDark ? "rgba(255,45,120,0.15)" : "rgba(240,208,64,0.15)" }}
                  transition={{ duration: 0.3 }}
                />
                {/* Sliding knob */}
                <motion.div
                  className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center shadow-md"
                  animate={{
                    x: isDark ? 32 : 0,
                    backgroundColor: isDark ? "#FF2D78" : "#F0D040",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                >
                  {isDark
                    ? <FiMoon size={13} className="text-soft-white" />
                    : <FiSun  size={13} className="text-deep-black" />
                  }
                </motion.div>
              </button>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5 focus:outline-none"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 rounded-full bg-soft-white"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-6 h-0.5 rounded-full bg-soft-white"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 rounded-full bg-soft-white"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile sidebar — rendered outside nav to avoid overflow clipping */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] md:hidden"
          >
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close menu"
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Side drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 h-full w-72 max-w-[80vw] bg-vinyl-dark border-l border-neon-magenta/30 flex flex-col justify-center items-stretch overflow-hidden px-8"
            >
              {/* Scattered sakura petals */}
              <SakuraPetal className="absolute top-[8%]  left-[12%]  w-5 h-6 text-sakura-pink/20 rotate-[20deg]"  />
              <SakuraPetal className="absolute top-[15%] right-[18%] w-4 h-5 text-lavender/25  rotate-[-35deg]" />
              <SakuraPetal className="absolute top-[40%] left-[6%]   w-3 h-4 text-hot-pink/15  rotate-[55deg]"  />
              <SakuraPetal className="absolute bottom-[30%] right-[10%] w-5 h-6 text-sakura-pink/20 rotate-[-15deg]" />
              <SakuraPetal className="absolute bottom-[12%] left-[22%] w-4 h-5 text-lavender/20  rotate-[40deg]"  />
              <SakuraPetal className="absolute top-[60%]  right-[25%] w-3 h-4 text-hot-pink/20  rotate-[-60deg]" />
              <SakuraPetal className="absolute top-[25%]  left-[35%]  w-2 h-3 text-sakura-pink/15 rotate-[10deg]" />
              <SakuraPetal className="absolute bottom-[20%] right-[40%] w-4 h-5 text-muted-lilac/20 rotate-[70deg]" />

              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute top-6 left-6 w-10 h-10 rounded-full border border-lilac-bright/50 bg-soft-white/5 flex items-center justify-center text-soft-white hover:border-neon-magenta/60 transition-all duration-300 z-20"
              >
                <span className="text-xl leading-none">×</span>
              </button>

              {/* Mobile theme toggle inside menu */}
              {mounted && (
                <button
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  aria-label="Toggle theme"
                  className="absolute top-6 right-6 w-10 h-10 rounded-full border border-lilac-bright/50 bg-soft-white/5 flex items-center justify-center text-soft-white hover:border-neon-magenta/60 transition-all duration-300 z-20"
                >
                  {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
                </button>
              )}

              <ul className="flex flex-col gap-6 text-left relative z-10 mt-10">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`font-display tracking-wide text-2xl transition-colors duration-300 ${
                        activeSection === link.href
                          ? "text-hot-pink"
                          : "text-soft-white/80 hover:text-soft-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
