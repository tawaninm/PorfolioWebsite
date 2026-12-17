"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import InkArt from "./InkArt";

const SEEN = "portfolio-opened";
const root = () => document.documentElement;
const never = () => () => {};

const picture = (src: string) =>
  new Promise<void>((done) => {
    const image = new Image();
    image.onload = image.onerror = () => done();
    image.src = src;
  });

/**
 * Opening screen of the home page, once per visit: a slit shows the eyes and widens as fonts and drawings arrive,
 * then a cut splits the cover. The script in layout.tsx decides before the first paint whether it shows.
 * globals.css takes the cover away after 6 seconds even if no script runs.
 */
export default function Opening() {
  const cover = useRef<HTMLDivElement>(null);
  const skip = useRef(() => {});
  const on = useSyncExternalStore(never, () => root().classList.contains("opening"), () => false);

  useEffect(() => {
    const el = cover.current;
    if (!on || !el) return;
    const slit = el.querySelector(".slit");
    let left = false;
    const gone = () => {
      root().classList.remove("opening");
      try {
        sessionStorage.setItem(SEEN, "1");
      } catch {
        // storage is blocked: the screen shows again next time
      }
    };
    const leave = () => {
      if (left) return;
      left = true;
      gsap
        .timeline({ onComplete: gone })
        .to(slit, { "--slit": 0, duration: 0.1, ease: "power4.in" })
        .fromTo(el.querySelector(".slash"), { scaleX: 0 }, { scaleX: 1, duration: 0.14, ease: "power4.in" })
        .to(el.querySelector(".half.top"), { yPercent: -110, duration: 0.42, ease: "power4.in" }, ">0.03")
        .to(el.querySelector(".half.low"), { yPercent: 110, duration: 0.42, ease: "power4.in" }, "<")
        .to(el.querySelector(".slash"), { opacity: 0, duration: 0.12 }, "<");
    };

    const eyes = picture("/ink/m-eyes.webp");
    const parts = [eyes, ...[document.fonts.ready, picture("/ink/m-key.webp"), new Promise((r) => setTimeout(r, 700))].map((p) => eyes.then(() => p))];
    let ready = 0;
    parts.forEach((p) =>
      p.then(() => {
        ready++;
        if (!left) gsap.to(slit, { "--slit": 0.12 + (0.88 * ready) / parts.length, duration: 0.3, ease: "power3.out" });
      }),
    );
    const enough = setTimeout(leave, 2500);
    Promise.all(parts).then(() => setTimeout(leave, 450));
    addEventListener("keydown", leave);
    skip.current = leave;
    return () => {
      clearTimeout(enough);
      removeEventListener("keydown", leave);
    };
  }, [on]);

  return (
    <div ref={cover} className="cover-up" onClick={() => skip.current()}>
      <div className="half top" />
      <div className="half low" />
      <div className="slit" aria-hidden="true">
        {on && <InkArt art="eyes" still />}
      </div>
      <div className="slash" />
      <button type="button" className="btn line">
        Skip intro
      </button>
    </div>
  );
}
