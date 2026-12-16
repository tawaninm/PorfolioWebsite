"use client";

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent } from "react";
import { change, kinds, newId, noStickers, placedOn, subscribe, turn, type Kind, type Placed } from "./stickerStore";

const names: Record<Kind, string> = { peace: "Peace sign", code: "Coding", sleep: "Asleep on the keyboard", jump: "Jump", sun: "Sun", coffee: "Iced coffee", bug: "Squashed bug", burst: "Burst" };
const file = (kind: Kind) => `/ink/s-${kind}.webp`;
const inside = (x: number) => Math.min(98, Math.max(2, x));

const add = (path: string, kind: Kind, x: number, y: number) => {
  const sticker: Placed = { id: newId(), kind, x: inside((x / document.documentElement.clientWidth) * 100), y: y + scrollY, turn: turn() };
  change(path, (list) => [...list, sticker]);
  return sticker;
};
const update = (path: string, id: string, next: Partial<Placed>) => change(path, (list) => list.map((s) => (s.id === id ? { ...s, ...next } : s)));
const usePlaced = (path: string) => useSyncExternalStore(subscribe, () => placedOn(path), noStickers);

/** Follow the pointer until it is released. The element moves directly; the store is written once at the end. */
function drag(path: string, sticker: Placed, e: PointerEvent, isNew = false) {
  if (e.button) return;
  const start = { x: e.clientX, y: e.clientY };
  const at = { x: sticker.x, y: sticker.y };
  let moved = false;
  const move = (m: globalThis.PointerEvent) => {
    moved ||= Math.hypot(m.clientX - start.x, m.clientY - start.y) > 5;
    at.x = inside(sticker.x + ((m.clientX - start.x) / document.documentElement.clientWidth) * 100);
    at.y = Math.max(40, sticker.y + m.clientY - start.y);
    const el = document.getElementById(`s-${sticker.id}`);
    if (!el) return;
    el.dataset.up = "";
    el.style.left = `${at.x}%`;
    el.style.top = `${at.y}px`;
  };
  const end = () => {
    removeEventListener("pointermove", move);
    removeEventListener("pointerup", end);
    removeEventListener("pointercancel", end);
    const el = document.getElementById(`s-${sticker.id}`);
    if (el) delete el.dataset.up;
    if (moved) update(path, sticker.id, { ...at, turn: turn() });
    else if (isNew) update(path, sticker.id, { x: 40 + Math.random() * 20, y: scrollY + innerHeight * (0.35 + Math.random() * 0.2) });
  };
  addEventListener("pointermove", move);
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
}

/** The stickers on this page: drag to move, arrow keys work too, Delete peels one off. */
export default function Stickers() {
  const path = usePathname();
  const placed = usePlaced(path);

  const keys = (sticker: Placed, e: KeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1;
    const by = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, [number, number]>)[e.code];
    if (by) update(path, sticker.id, { x: inside(sticker.x + by[0]), y: Math.max(40, sticker.y + by[1] * 10) });
    else if (e.code === "Delete" || e.code === "Backspace") change(path, (list) => list.filter((s) => s.id !== sticker.id));
    else return;
    e.preventDefault();
  };

  return (
    <div className="stickers">
      {placed.map((s) => (
        <button
          key={s.id}
          id={`s-${s.id}`}
          type="button"
          className="sticker"
          style={{ left: `${s.x}%`, top: s.y, "--turn": `${s.turn}deg` } as React.CSSProperties}
          aria-label={`Sticker: ${names[s.kind]}. Arrow keys move it, Delete removes it.`}
          onPointerDown={(e) => drag(path, s, e)}
          onKeyDown={(e) => keys(s, e)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- 20 KB files that are already at their display size */}
          <img src={file(s.kind)} alt="" draggable={false} />
        </button>
      ))}
    </div>
  );
}

/** Sticker sheet in the bar: drag a sticker onto the page, or press it. */
export function StickerTray() {
  const path = usePathname();
  const any = usePlaced(path).length > 0;
  const [open, setOpen] = useState(false);
  return (
    <div className="tray">
      <button type="button" className="sheet-btn" aria-expanded={open} aria-controls="sticker-sheet" onClick={() => setOpen(!open)}>
        {open ? "Close stickers" : "Stickers"}
      </button>
      <div id="sticker-sheet" className="sheet-of" role="group" aria-label="Sticker sheet" hidden={!open}>
        {kinds.map((kind) => (
          <button
            key={kind}
            type="button"
            aria-label={`Add sticker: ${names[kind]}`}
            onPointerDown={(e) => !e.button && drag(path, add(path, kind, e.clientX, e.clientY), e, true)}
            onClick={(e) => e.detail === 0 && add(path, kind, innerWidth / 2, innerHeight / 2)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- same files as above */}
            <img src={file(kind)} alt="" draggable={false} loading="lazy" />
          </button>
        ))}
        {any && (
          <button type="button" className="btn line" onClick={() => change(path, () => [])}>
            Peel all off
          </button>
        )}
      </div>
    </div>
  );
}
