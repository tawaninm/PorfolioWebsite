"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { HiringTrack } from "@/data/projects";
import type { Palette, Proof } from "@/data/site";
import Figure from "./Figure";
import { cutIn } from "./fx";

const roles: [HiringTrack, string, Palette][] = [
  ["uxui", "UX/UI", "blue"],
  ["fullstack", "Full-stack", "teal"],
  ["qa", "QA", "yellow"],
  ["ai", "AI", "pink"],
];

/** Pick a role, get the three strongest measured results for it. Each role shouts once. */
export default function Roles({ proof }: { proof: Record<HiringTrack, Proof[]> }) {
  const [role, setRole] = useState<HiringTrack>("uxui");
  const shouted = useRef(new Set<HiringTrack>(["uxui"]));
  const pick = (key: HiringTrack, word: string, palette: Palette) => {
    setRole(key);
    if (shouted.current.has(key)) return;
    shouted.current.add(key);
    cutIn({ word, palette });
  };
  return (
    <div className="pickrole">
      <div className="words" role="group" aria-label="Role">
        {roles.map(([key, label, palette]) => (
          <button key={key} type="button" aria-pressed={role === key} onClick={() => pick(key, label, palette)}>
            {label}
          </button>
        ))}
      </div>
      <Figure role={role} />
      <div className="proof" aria-live="polite">
        {proof[role].map((p) => (
          <Link key={p.slug + p.label} href={`/projects/${p.slug}`}>
            <b>{p.value}</b>
            <span>{p.label}</span>
            <strong>{p.short}</strong>
          </Link>
        ))}
      </div>
    </div>
  );
}
