"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Picture, sizeOf } from "./Picture";
import { useZoom } from "./useZoom";

interface Shot {
  src: string;
  alt: string;
}

/** Every `button[data-zoom]` inside opens its picture here; the arrows walk through them in page order. */
export default function Viewer({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [at, setAt] = useState(0);
  const shot: Shot | undefined = shots[at];
  const { stage, zoomed, toggle } = useZoom(shot?.src);

  const open = (e: MouseEvent) => {
    const button = (e.target as Element).closest<HTMLElement>("button[data-zoom]");
    if (!button || !box.current) return;
    const all = [...box.current.querySelectorAll<HTMLElement>("button[data-zoom]")];
    const unique = new Map(all.map((b) => [b.dataset.zoom!, { src: b.dataset.zoom!, alt: b.dataset.alt ?? "" }]));
    const list = [...unique.values()];
    setShots(list);
    setAt(list.findIndex((s) => s.src === button.dataset.zoom));
    dialog.current?.showModal();
  };
  const step = (by: number) => setAt((i) => (i + by + shots.length) % shots.length);
  const arrows = (e: KeyboardEvent) => {
    if (zoomed && e.target === stage.current) return; // there the arrows move the picture
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      <div ref={box} onClick={open}>
        {children}
      </div>
      <dialog ref={dialog} className="viewer" aria-label="Picture" onClose={() => setShots([])} onKeyDown={arrows} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {shot && (
          <figure>
            <div key={shot.src} ref={stage} className="stage" style={{ "--w": sizeOf(shot.src)[0], "--h": sizeOf(shot.src)[1] } as CSSProperties} tabIndex={zoomed ? 0 : undefined} role={zoomed ? "region" : undefined} aria-label={zoomed ? "Larger picture, arrow keys move it" : undefined} onClick={(e) => toggle(e.clientX, e.clientY)}>
              <Picture src={shot.src} alt={shot.alt} width={zoomed ? "300vw" : "100vw"} />
            </div>
            <figcaption aria-live="polite">{shot.alt}</figcaption>
          </figure>
        )}
        <div className="keys">
          {shots.length > 1 && (
            <>
              <button type="button" className="btn" onClick={() => step(-1)}>
                Previous
              </button>
              <button type="button" className="btn" onClick={() => step(1)}>
                Next
              </button>
            </>
          )}
          <button type="button" className="btn" onClick={() => toggle()}>
            {zoomed ? "Fit" : "Zoom"}
          </button>
          <button type="button" className="btn" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
