"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Tile } from "@/data/site";
import Charge from "./Charge";
import InkArt, { type InkHandle } from "./InkArt";
import { Fill } from "./Picture";
import { calm } from "./engine";
import { paints } from "./paint";

const Word = ({ text }: { text: string }) => (
  <span className="word" aria-hidden="true">
    {[...text].map((letter, i) => (
      <b key={i}>{letter}</b>
    ))}
  </span>
);

export default function HomeHero({ name, projects }: { name: string; projects: Tile[] }) {
  const title = useRef<HTMLHeadingElement>(null);
  const art = useRef<InkHandle>(null);
  const frame = useRef(0);
  const [shown, setShown] = useState<string | null>(null);
  const [first, last] = name.toUpperCase().split(" ");

  useEffect(() => {
    if (shown) art.current?.hit(0.6);
  }, [shown]);

  // Letters near the pointer get wider. Read every box first, then write, so the browser lays out once.
  const widen = (x: number, y: number) => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const letters = [...(title.current?.querySelectorAll("b") ?? [])];
      const boxes = letters.map((l) => l.getBoundingClientRect());
      letters.forEach((l, i) => {
        const dx = (boxes[i].left + boxes[i].width / 2 - x) / 150;
        const dy = (boxes[i].top + boxes[i].height / 2 - y) / 170;
        l.style.fontStretch = `${Math.round(50 + 62 * Math.exp(-dx * dx - dy * dy))}%`;
      });
    });
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "touch" && !calm()) widen(e.clientX, e.clientY);
  };

  return (
    <section className="hero home" onPointerMove={move} onPointerLeave={() => widen(-1e4, -1e4)}>
      <div className="bar" />
      <div className="frame">
        <div className="disc">
          {projects.map((p) => (
            <span key={p.slug} className={shown === p.slug ? "on" : ""}>
              <Fill src={p.thumbnail} width="50vw" />
            </span>
          ))}
        </div>
      </div>
      <h1 ref={title}>
        <span className="sr">{name}</span>
        <Word text={first} />
        <Word text={last} />
      </h1>
      <InkArt art="key" ref={art} />
      <div className="copy">
        <p className="say">Third-year IT student at KMITL. I design interfaces, build web apps and test them.</p>
        <p className="act">
          <Link className="btn" href="/projects">
            See projects
          </Link>
          <Link className="btn line" href="/resume">
            Resume
          </Link>
        </p>
      </div>
      <Charge />
      <nav className="bar pick" aria-label="Selected projects">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            {...paints(p.palette, (on) => setShown(on ? p.slug : null))}
          >
            {p.short}
          </Link>
        ))}
      </nav>
    </section>
  );
}
