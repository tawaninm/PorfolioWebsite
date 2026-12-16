"use client";

import Link from "next/link";
import { useState } from "react";
import type { HiringTrack } from "@/data/projects";
import type { Proof } from "@/data/site";

const roles: [HiringTrack, string][] = [
  ["uxui", "UX/UI"],
  ["fullstack", "Full-stack"],
  ["qa", "QA"],
  ["ai", "AI"],
];

/** Pick a role, get the three strongest measured results for it. */
export default function Roles({ proof }: { proof: Record<HiringTrack, Proof[]> }) {
  const [role, setRole] = useState<HiringTrack>("uxui");
  return (
    <>
      <div className="words" role="group" aria-label="Role">
        {roles.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={role === key} onClick={() => setRole(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="proof" aria-live="polite">
        {proof[role].map((p) => (
          <Link key={p.slug + p.label} href={`/projects/${p.slug}`}>
            <b>{p.value}</b>
            <span>{p.label}</span>
            <strong>{p.short}</strong>
          </Link>
        ))}
      </div>
    </>
  );
}
