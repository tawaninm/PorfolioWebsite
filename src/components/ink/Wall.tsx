"use client";

import { useRef, useState } from "react";
import type { Activity, ActivityType } from "@/data/activities";
import { plain, th } from "@/lib/text";
import { Picture } from "./Picture";

export default function Wall({ activities, labels }: { activities: Activity[]; labels: Record<ActivityType, string> }) {
  const [type, setType] = useState<ActivityType | "all">("all");
  const [picked, setPicked] = useState<Activity | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const kinds = (Object.keys(labels) as ActivityType[]).filter((k) => activities.some((a) => a.type === k));

  return (
    <section className="wrap acts">
      <div className="seg" role="group" aria-label="Filter">
        {(["all", ...kinds] as const).map((k) => (
          <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)}>
            {k === "all" ? "All" : labels[k]}
          </button>
        ))}
      </div>
      <div className="wall">
        {activities
          .filter((a) => type === "all" || a.type === type)
          .map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setPicked(a);
                dialog.current?.showModal();
              }}
            >
              {a.image && <Picture src={a.image} alt="" width="(max-width: 767px) 100vw, 360px" />}
              <strong {...th(a.name)}>{plain(a.name)}</strong>
              <time {...th(a.date)}>{plain(a.date)}</time>
            </button>
          ))}
      </div>
      <dialog ref={dialog} className="card" aria-labelledby="picked" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {picked && (
          <>
            {picked.image && (
              <button type="button" data-zoom={picked.image} data-alt={plain(picked.name)} aria-label={`Enlarge: ${plain(picked.name)}`}>
                <Picture src={picked.image} alt={plain(picked.name)} width="(max-width: 767px) 100vw, 470px" />
              </button>
            )}
            <div>
              <h2 id="picked" {...th(picked.name)}>
                {plain(picked.name)}
              </h2>
              <p {...th(picked.date)}>
                {plain(picked.date)}
                <br />
                {picked.organizer}
              </p>
              <p {...th(picked.description)}>{plain(picked.description)}</p>
              <button type="button" className="btn" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
