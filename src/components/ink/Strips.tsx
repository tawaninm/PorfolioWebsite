"use client";

import Link from "next/link";
import { useState } from "react";
import type { Tile } from "@/data/site";
import { Fill } from "./Picture";

/** Six narrow strips; the one that is pointed at or focused opens. */
export default function Strips({ projects }: { projects: Tile[] }) {
  const [open, setOpen] = useState(projects[0].slug);
  return (
    <div className="strips">
      {projects.map((p) => (
        <Link key={p.slug} href={`/projects/${p.slug}`} className={open === p.slug ? "on" : ""} onPointerEnter={() => setOpen(p.slug)} onFocus={() => setOpen(p.slug)}>
          <span className="pic">
            <Fill src={p.thumbnail} width="(max-width: 1023px) 100vw, 760px" />
          </span>
          <strong>{p.short}</strong>
          <span className="line">{p.role}</span>
        </Link>
      ))}
    </div>
  );
}
