"use client";

import { useState } from "react";
import type { Shot as Data } from "@/data/pictures";
import Shot from "./Shot";

const FIRST = 8;

/** More pictures of a project. Long sets show the first eight and open on request. */
export default function Album({ shots }: { shots: Data[] }) {
  const [all, setAll] = useState(false);
  return (
    <>
      <div className="album">
        {(all ? shots : shots.slice(0, FIRST)).map((s) => (
          <Shot key={s.src} src={s.src} alt={s.alt} caption={s.caption} width="(max-width: 767px) 100vw, 46vw" />
        ))}
      </div>
      {shots.length > FIRST && !all && (
        <button type="button" className="btn more" onClick={() => setAll(true)}>
          Show all {shots.length} pictures
        </button>
      )}
    </>
  );
}
