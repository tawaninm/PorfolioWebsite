"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { calm } from "./engine";
import { Fill } from "./Picture";

export interface Panel {
  word: string;
  text: string;
  image: string;
  href: string;
}

/** Where each panel comes from, as it slams onto the page. */
const left = () => -innerWidth;
const right = () => innerWidth;
const from = [{ x: left }, { yPercent: -120 }, { x: right }, { yPercent: 130 }, { x: right, yPercent: 60 }];

/**
 * A manga page that builds itself panel by panel while the visitor scrolls. The page is held by CSS sticky, so nothing
 * takes over the scroll. Phones, Recruiter view and reduced motion get the finished page.
 */
export default function Manga({ panels }: { panels: Panel[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || calm()) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(el);
    media.add("(min-width: 1024px) and (min-height: 600px)", () => {
      el.dataset.live = "";
      const line = gsap.timeline({ defaults: { ease: "power3.out", duration: 1 }, scrollTrigger: { trigger: el, start: "top 85%", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } });
      gsap.utils.toArray<HTMLElement>(".panel", el).forEach((panel, i) => {
        line.from(panel, from[i], i * 0.8).from(panel.querySelector(".fact"), { scale: 0, duration: 0.45, ease: "back.out(2.4)" }, i * 0.8 + 0.7);
      });
      line.to({}, { duration: 0.5 });
      return () => delete el.dataset.live;
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="manga">
      <div className="held">
        {panels.map((p) => (
          <Link key={p.word} href={p.href} className="panel">
            <span className="art">
              <Fill src={p.image} width="(max-width: 1023px) 100vw, 55vw" />
            </span>
            <b>{p.word}</b>
            <span className="fact">{p.text}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
