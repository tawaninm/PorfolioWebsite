"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { HiringTrack } from "@/data/projects";
import { calm } from "./engine";
import { Fill } from "./Picture";
import type { Toy } from "./toy";

/**
 * The toy figure of Tawan. It takes a pose for the chosen role, looks at the pointer and turns when dragged; the two
 * buttons do the same without dragging. The 3D part loads only near the screen; until then, when it fails, and with
 * reduced motion, a still picture stands there. Recruiter view has no figure.
 */
export default function Figure({ role }: { role: HiringTrack }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const grab = useRef<number | null>(null);
  const [near, setNear] = useState(false);
  const [toy, setToy] = useState<Toy | null>(null);

  useEffect(() => {
    const watch = new IntersectionObserver(([seen]) => seen.isIntersecting && !calm() && setNear(true), { rootMargin: "400px" });
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const el = canvas.current;
    if (!near || !el) return;
    let gone = false;
    let mine: Toy | undefined;
    import("./toy")
      .then(({ Toy }) => Toy.load(el))
      .then((loaded) => {
        mine = loaded;
        if (gone) loaded.end();
        else setToy(loaded);
      })
      .catch((error) => console.error("The 3D figure did not load", error)); // the still picture stays
    return () => {
      gone = true;
      mine?.end();
    };
  }, [near]);

  useEffect(() => toy?.act(role), [toy, role]);

  useEffect(() => {
    if (!toy) return;
    const look = (e: globalThis.PointerEvent) => {
      const r = box.current!.getBoundingClientRect();
      if (e.pointerType === "touch" || r.bottom < 0 || r.top > innerHeight) return;
      toy.watchPoint(((e.clientX - r.left) / r.width - 0.5) * 1.6, ((e.clientY - r.top) / r.height - 0.35) * 1.6);
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, [toy]);

  const drag = (e: PointerEvent) => {
    if (grab.current === null) return;
    toy?.turn((e.clientX - grab.current) * 0.011);
    grab.current = e.clientX;
  };
  const drop = () => {
    grab.current = null;
  };

  return (
    <div className="figure" ref={box} data-ready={!!toy || undefined}>
      <div
        className="toy"
        aria-hidden="true"
        onPointerDown={(e) => {
          grab.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
      >
        <Fill src="/ink/figure.webp" width="(max-width: 767px) 90vw, 560px" />
        {near && <canvas ref={canvas} />}
      </div>
      {toy && (
        <p className="toy-do">
          <button type="button" className="btn line" onClick={() => toy.turn(Math.PI / 2)}>
            Turn
          </button>
          <button type="button" className="btn line" onClick={() => toy.change()}>
            Change face
          </button>
        </p>
      )}
    </div>
  );
}
