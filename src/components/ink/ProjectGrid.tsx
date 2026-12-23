"use client";

import Link from "next/link";
import { useState } from "react";
import type { ProjectCategory } from "@/data/projects";
import type { Tile } from "@/data/site";
import { th } from "@/lib/text";
import Clip from "./Clip";
import { Fill } from "./Picture";
import { paints } from "./paint";

/** Double-width tiles that make each filter end on a full row of four, by number of projects. */
const wide: Record<number, number[]> = { 1: [0], 2: [0, 1], 3: [0], 6: [0, 5], 7: [0], 14: [0, 5], 17: [0, 5, 8] };

export default function ProjectGrid({ projects, labels }: { projects: Tile[]; labels: Record<ProjectCategory, string> }) {
  const [category, setCategory] = useState<ProjectCategory | "all">("all");
  const [over, setOver] = useState<string | null>(null);
  const list = projects.filter((p) => category === "all" || p.category === category);
  return (
    <section className="wrap list">
      <div className="seg" role="group" aria-label="Filter">
        {(["all", ...Object.keys(labels)] as (ProjectCategory | "all")[]).map((key) => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>
            {key === "all" ? "All" : labels[key]}
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">
        {list.length} projects
      </p>
      <div className="tiles">
        {list.map((p, i) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className={wide[list.length]?.includes(i) ? "big" : ""} {...paints(p.palette, (on) => setOver(on ? p.slug : null))}>
            <span className="pic">
              <Fill src={p.banner} width="(max-width: 767px) 100vw, 50vw" eager={i < 2} />
              {p.clip && <Clip src={p.clip} on={over === p.slug} />}
            </span>
            <strong {...th(p.short)}>{p.short}</strong>
            <span className="line">{p.role}</span>
            <time>{p.date}</time>
          </Link>
        ))}
      </div>
    </section>
  );
}
