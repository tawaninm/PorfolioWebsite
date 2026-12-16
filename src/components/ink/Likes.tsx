"use client";

import { useState } from "react";
import type { likes as Data } from "@/data/site";
import { Fill } from "./Picture";

export default function Likes({ likes }: { likes: typeof Data }) {
  const [kind, setKind] = useState<keyof typeof Data>("anime");
  return (
    <section className="likes">
      <div className="wrap">
        <h2>What I watch and play</h2>
        <div className="seg" role="group" aria-label="Kind">
          {(["anime", "games"] as const).map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k === "anime" ? "Anime" : "Games"}
            </button>
          ))}
        </div>
      </div>
      <div className="covers" tabIndex={0} role="region" aria-label="Covers">
        {likes[kind].map((c) => (
          <figure key={c.name}>
            <span className="cover">
              <Fill src={c.image} width="260px" />
            </span>
            <figcaption>{c.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
