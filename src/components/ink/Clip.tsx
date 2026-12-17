"use client";

import { useEffect, useRef, useState } from "react";
import { calm } from "./engine";

/**
 * A short silent loop on top of a still picture. The file is fetched only once the loop is wanted and on screen, and
 * the still stays visible until it plays. Recruiter view and reduced motion keep the still.
 */
export default function Clip({ src, on = true }: { src: string; on?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || !on) return;
    const watch = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting || calm()) return el.pause();
      if (!el.src) el.src = src;
      el.play().catch(() => {}); // the browser may refuse to play, for example in battery saver: the still stays
    });
    watch.observe(el);
    return () => {
      watch.disconnect();
      el.pause();
    };
  }, [on, src]);

  return <video ref={video} className="clip" data-on={(on && playing) || undefined} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} />;
}
