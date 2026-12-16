"use client";

import Link from "next/link";
import { useState } from "react";
import type { resumeTracks } from "@/data/resume";

export interface ResumeProject {
  slug: string;
  short: string;
  role: string;
  date: string;
  summary: string;
}

/** Choose a track: its PDF and the projects that matter for it. All three PDF links stay in the page source. */
export default function ResumeTracks({ tracks, projects }: { tracks: typeof resumeTracks; projects: ResumeProject[] }) {
  const [at, setAt] = useState(0);
  return (
    <>
      <div className="seg" role="group" aria-label="Track">
        {tracks.map((t, i) => (
          <button key={t.pdf} type="button" aria-pressed={at === i} onClick={() => setAt(i)}>
            {t.label}
          </button>
        ))}
      </div>
      <p className="pdfs">
        {tracks.map((t, i) => (
          <a key={t.pdf} className="btn" hidden={at !== i} href={t.pdf} download>
            Download {t.label} PDF
          </a>
        ))}
      </p>
      {tracks.map((t, i) => (
        <section key={t.pdf} hidden={at !== i}>
          <h2>Projects</h2>
          {t.projects
            .map((slug) => projects.find((p) => p.slug === slug)!)
            .map((p) => (
              <article key={p.slug}>
                <h3>
                  <Link href={`/projects/${p.slug}`}>{p.short}</Link>
                </h3>
                <p className="when">
                  {p.role}
                  <br />
                  {p.date}
                </p>
                <p>{p.summary}</p>
              </article>
            ))}
        </section>
      ))}
    </>
  );
}
