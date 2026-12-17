"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Stage, type Art } from "./engine";

export interface InkHandle {
  hit: (amount?: number) => void;
}

/** One ink drawing. The parent element feels the pointer, so the drawing smears when it passes. `still`: shown too briefly to fetch its loop. */
export default function InkArt({ art, ref, className, still, onShown }: { art: Art; ref?: Ref<InkHandle>; className?: string; still?: boolean; onShown?: () => void }) {
  const shown = useRef(onShown);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const [failed, setFailed] = useState(false);
  useImperativeHandle(ref, () => ({ hit: (amount) => stage.current?.hit(amount) }), []);

  useEffect(() => {
    const el = canvas.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const drawing = (stage.current = new Stage(el, art, (failed) => {
      setFailed(failed);
      if (!failed) shown.current?.();
    }, still));
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      drawing.push((e.movementX / 60) * 0.22, (e.clientY - r.top) / r.height);
    };
    box.addEventListener("pointermove", move);
    return () => {
      box.removeEventListener("pointermove", move);
      drawing.end();
      stage.current = null;
    };
  }, [art, still]);

  return <canvas ref={canvas} hidden={failed} className={className} aria-hidden="true" />;
}
