"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import InkArt from "./InkArt";
import type { Cut } from "./fx";
import { scatter } from "./stickerStore";

/** Plays the cut-ins that fx.ts asks for: a band with the eyes, or the special move over the whole screen. */
export default function CutIn() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<gsap.core.Timeline | null>(null);
  /** Drawings that are not on the canvas yet. */
  const missing = useRef(0);
  const busy = useRef(false);
  const [cut, setCut] = useState<(Cut & { id: number }) | null>(null);

  useEffect(() => {
    const play = (e: Event) => {
      const next = (e as CustomEvent<Cut>).detail;
      if (busy.current) return;
      busy.current = !!next.move;
      missing.current = next.move ? 2 : 1;
      setCut({ ...next, id: performance.now() });
    };
    addEventListener("cut-in", play);
    return () => removeEventListener("cut-in", play);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!cut || !el) return;
    const done = () => {
      busy.current = false;
      setCut(null);
      if (cut.move) scatter(location.pathname);
    };
    const context = gsap.context((self) => {
      const one = self.selector!;
      const t = (line.current = gsap.timeline({ onComplete: done, paused: true }));
      t.fromTo(one(".strip"), { xPercent: 110 }, { xPercent: 0, duration: 0.2, ease: "power4.out" });
      if (!cut.move) {
        t.fromTo(one(".shout"), { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.16, ease: "power4.out" }, 0.1)
          .to(one(".shout"), { xPercent: 5, duration: 0.5, ease: "none" })
          .to(one(".strip"), { xPercent: -112, duration: 0.2, ease: "power4.in" });
        return;
      }
      t.fromTo(one(".strip canvas"), { scale: 1.16 }, { scale: 1, duration: 0.65, ease: "none" }, 0)
        .fromTo(one(".scene"), { clipPath: "inset(50% 0 50% 0)" }, { clipPath: "inset(0% 0 0% 0)", duration: 0.16, ease: "power4.in" }, 0.62)
        .set(one(".strip"), { autoAlpha: 0 }, 0.76)
        .fromTo(one(".scene canvas"), { scale: 1.5, transformOrigin: "72% 60%" }, { scale: 1, duration: 0.3, ease: "power4.out" }, 0.74)
        .fromTo(one(".shout b"), { scale: 3.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.14, stagger: 0.045, ease: "power3.in" }, 0.86)
        .fromTo(one(".rays"), { rotate: 0 }, { rotate: 7, duration: 1.7, ease: "none" }, 0.74)
        .to(one(".scene canvas"), { scale: 1.06, duration: 1, ease: "none" }, 1.1)
        .to(one(".scene"), { clipPath: "inset(0% 0 100% 0)", duration: 0.26, ease: "power4.in" }, 2.25);
    }, el);
    // On a busy machine the drawings take a while. Without them the scene is an empty field, so wait, but not for ever.
    const start = () => line.current?.play();
    const late = setTimeout(start, 2500);
    if (missing.current <= 0) start();
    const skip = () => line.current?.progress(1);
    if (cut.move) addEventListener("keydown", skip, { once: true });
    return () => {
      clearTimeout(late);
      removeEventListener("keydown", skip);
      context.revert();
    };
  }, [cut]);

  const drawn = () => {
    missing.current--;
    if (missing.current <= 0) line.current?.play();
  };

  if (!cut) return null;
  return (
    <div key={cut.id} ref={root} className={cut.move ? "cut move" : "cut"} data-pal={cut.palette} aria-hidden="true" onClick={() => line.current?.progress(1)}>
      {cut.move && (
        <div className="scene">
          <div className="rays" />
          <InkArt art="move" onShown={drawn} />
          <p className="shout">
            {[...cut.word].map((letter, i) => (
              <b key={i}>{letter}</b>
            ))}
          </p>
        </div>
      )}
      <div className="strip">
        <InkArt art="eyes" still onShown={drawn} />
        {!cut.move && <p className="shout">{cut.word}</p>}
      </div>
    </div>
  );
}
