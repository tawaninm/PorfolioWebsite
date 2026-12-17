"use client";

import Link from "next/link";
import { useState } from "react";
import type { Tile } from "@/data/site";
import Clip from "./Clip";
import { Fill } from "./Picture";

/** Six narrow strips; the one that is pointed at or focused opens. */
export default function Strips({ projects }: { projects: Tile[] }) {
  const [open, setOpen] = useState(projects[0].slug);
  return (
    <div className="strips">
      {projects.map((p) => (
        <Link key={p.slug} data-pal={p.palette} href={`/projects/${p.slug}`} className={open === p.slug ? "on" : ""} onPointerEnter={() => setOpen(p.slug)} onFocus={() => setOpen(p.slug)}>
          <span className="pic">
            <Fill src={p.banner} width="(max-width: 1023px) 100vw, 860px" />
            {p.clip && <Clip src={p.clip} on={open === p.slug} />}
          </span>
          <strong>{p.short}</strong>
          <span className="line">{p.role}</span>
        </Link>
      ))}
    </div>
  );
}
