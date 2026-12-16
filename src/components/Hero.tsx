"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { useVibe } from "./VibeProvider";

const Sparkles = dynamic(() => import("./Sparkles"), { ssr: false });
const CardFlipGallery = dynamic(() => import("./CardFlipGallery"), { ssr: false });

/* ---- Comic decorative components ---- */

function StarBurst({ size, top, left, right, bottom, rotate, delay }: {
  size: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  rotate: number;
  delay: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className="absolute z-0 pointer-events-none select-none"
      style={{ top, left, right, bottom }}
      animate={{ rotate: [rotate, rotate + 20, rotate], scale: [1, 1.12, 1] }}
      transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <polygon
        points="50,5 61,35 95,35 68,57 79,91 50,68 21,91 32,57 5,35 39,35"
        fill="#F0D040"
        opacity={0.85}
      />
    </motion.svg>
  );
}

function SpeedLines() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute bottom-16 left-0 w-48 h-48 z-0 pointer-events-none select-none"
      style={{ opacity: 0.15 }}
      aria-hidden="true"
    >
      {[0, 12, 24, 36, 48, 60, 72, 84].map((_angle, i) => (
        <line
          key={i}
          x1="0"
          y1="200"
          x2={200 + i * 10}
          y2={200 - 150 - i * 15}
          stroke="#F4ECE4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  const { vibe } = useVibe();
  const isRetro = vibe === "retro";
  const titleText = "Engineering Products & Designing Experiences";
  const titleWords = titleText.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero"
    >
      {/* Halftone dot overlay — CSS scroll-driven parallax */}
      <div className="parallax-halftone absolute -inset-y-[6%] inset-x-0 halftone-bg opacity-[0.05] pointer-events-none z-0" />

      {/* Background Particles & Comic decorative elements — Retro mode only */}
      {isRetro && (
        <>
          <Sparkles />
          <StarBurst size={28} top="18%" left="5%" rotate={15} delay={0} />
          <StarBurst size={20} top="35%" right="3%" rotate={-10} delay={0.6} />
          <StarBurst size={16} bottom="28%" left="18%" rotate={30} delay={1} />
          <StarBurst size={24} top="65%" right="12%" rotate={-25} delay={0.3} />
          <SpeedLines />
        </>
      )}

      <div className="mx-auto max-w-7xl w-full px-6 py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">

        {/* Left Column */}
        <motion.div
          className="col-span-1 lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Greeting */}
          <motion.span
            variants={wordVariants}
            className="font-mono text-sm md:text-base font-medium tracking-wider uppercase text-deep-purple/80 dark:text-sakura-white/80 mb-3"
          >
            Thanatpat Promthong · Bangkok, TH
          </motion.span>

          {/* Kinetic Typography Title */}
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.1] mb-6 tracking-tight drop-shadow-sm"
          >
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                className="inline-block mr-3 md:mr-4"
                variants={wordVariants}
              >
                {["Products", "Experiences"].includes(word) ? (
                  <span
                    className="drop-shadow-none"
                    style={{
                      background: "linear-gradient(90deg, #FF2D78, #5080F0)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {word}
                  </span>
                ) : (
                  <span className="text-dark-navy dark:text-soft-white">{word}</span>
                )}
              </motion.span>
            ))}
          </motion.h1>

          {/* Role Badge */}
          <motion.div
            variants={wordVariants}
            className="flex flex-col items-center lg:items-start gap-2 mb-6"
          >
            <div className="inline-block px-5 py-2 rounded-full bg-soft-white/75 border border-dark-navy/15 backdrop-blur-md shadow-sm dark:bg-white/10 dark:border-white/20">
              <span className="font-body text-xs sm:text-sm font-bold tracking-wider text-deep-purple dark:text-sakura-white uppercase">
                Experience / UX-UI Designer · Fullstack, AI &amp; QA · Year 3 IT, KMITL
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="px-3 py-1 rounded-full bg-neon-teal/15 border border-neon-teal/40 font-mono text-xs text-dark-navy dark:text-mint">
                Summer 2027 Intern · {profile.internshipWindow}
              </span>
              {isRetro && (
                <span className="font-zen text-xs text-deep-purple dark:text-muted-lilac tracking-widest">
                  シティポップ ✦ ポートフォリオ
                </span>
              )}
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={wordVariants}
            className="font-body text-base md:text-lg text-dark-navy/85 dark:text-soft-white/85 max-w-xl mb-8 leading-relaxed"
          >
            Third-year IT student at KMITL combining user research, 121-token design systems, full-stack TypeScript/Cloud engineering, and automated Playwright/OWASP QA. Ready to ship reliable products from Figma specs to tested production code.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={wordVariants}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <MagneticButton>
            <a
              href="#works"
              className="inline-block px-8 py-3.5 bg-hot-pink text-soft-white font-body font-bold rounded-full text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,96,144,0.5)] hover:[animation:comic-shake_0.3s_ease_3]"
            >
              View My Work
            </a>
            </MagneticButton>
            <MagneticButton>
            <a
              href="/resume"
              className="inline-block px-8 py-3.5 bg-transparent text-electric-blue font-body font-bold rounded-full text-base transition-all duration-300 border-2 border-electric-blue hover:bg-electric-blue/10 hover:shadow-[0_0_20px_rgba(80,128,240,0.3)]"
            >
              Download Resume
            </a>
            </MagneticButton>
            <MagneticButton>
            <a
              href="#contact"
              className="inline-block px-8 py-3.5 bg-soft-white/40 text-deep-purple font-body font-bold rounded-full text-base transition-all duration-300 border border-soft-white/60 hover:bg-soft-white/60 shadow-sm dark:bg-white/10 dark:text-sakura-white dark:border-white/20 dark:hover:bg-white/20"
            >
              Let&apos;s Talk
            </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          className="col-span-1 lg:col-span-5 h-full w-full flex items-center justify-center relative mt-12 lg:mt-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <CardFlipGallery />
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="font-body text-xs font-bold tracking-widest text-deep-purple dark:text-soft-white uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-deep-purple/60 dark:border-soft-white/60 rounded-full flex justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-deep-purple/80 dark:bg-soft-white/80 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
