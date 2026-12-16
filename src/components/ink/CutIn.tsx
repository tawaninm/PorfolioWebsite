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
  const [cut, setCut] = useState<(Cut & { id: number }) | null>(null);

  useEffect(() => {
    const play = (e: Event) => setCut((now) => (now?.move ? now : { ...(e as CustomEvent<Cut>).detail, id: performance.now() }));
    addEventListener("cut-in", play);
    return () => removeEventListener("cut-in", play);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!cut || !el) return;
    const done = () => {
      setCut(null);
      if (cut.move) scatter(location.pathname);
    };
    const context = gsap.context((self) => {
      const one = self.selector!;
      const t = (line.current = gsap.timeline({ onComplete: done }));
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
    const skip = () => line.current?.progress(1);
    if (cut.move) addEventListener("keydown", skip, { once: true });
    return () => {
      removeEventListener("keydown", skip);
      context.revert();
    };
  }, [cut]);

  if (!cut) return null;
  return (
    <div key={cut.id} ref={root} className={cut.move ? "cut move" : "cut"} data-pal={cut.palette} aria-hidden="true" onClick={() => line.current?.progress(1)}>
      {cut.move && (
        <div className="scene">
          <div className="rays" />
          <InkArt art="move" />
          <p className="shout">
            {[...cut.word].map((letter, i) => (
              <b key={i}>{letter}</b>
            ))}
          </p>
        </div>
      )}
      <div className="strip">
        <InkArt art="eyes" />
        {!cut.move && <p className="shout">{cut.word}</p>}
      </div>
    </div>
  );
}
