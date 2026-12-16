"use client";

import { useEffect, useRef } from "react";
import { calm } from "./engine";

const CELL = 11;
const LIFE = 480;

/** Halftone dots follow the pointer and ink splashes where it clicks. The normal cursor stays. Touch screens get the splash only. */
export default function InkTrail() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const pen = el.getContext("2d");
    if (!pen) return;
    const trail: { x: number; y: number; t: number; r: number }[] = [];
    const drops: { x: number; y: number; t: number; r: number }[] = [];
    let frame = 0;

    const draw = () => {
      frame = 0;
      const now = performance.now();
      const density = Math.min(devicePixelRatio || 1, 1.5);
      if (el.width !== Math.round(innerWidth * density) || el.height !== Math.round(innerHeight * density)) {
        el.width = Math.round(innerWidth * density);
        el.height = Math.round(innerHeight * density);
      }
      pen.setTransform(density, 0, 0, density, 0, 0);
      pen.clearRect(0, 0, innerWidth, innerHeight);
      while (trail.length && now - trail[0].t > LIFE) trail.shift();
      while (drops.length && now - drops[0].t > 620) drops.shift();

      const style = getComputedStyle(document.documentElement);
      const dots = new Map<number, number>();
      for (const p of trail) {
        const reach = p.r * (1 - (now - p.t) / LIFE);
        for (let i = Math.ceil((p.x - reach) / CELL); i * CELL <= p.x + reach; i++)
          for (let j = Math.ceil((p.y - reach) / CELL); j * CELL <= p.y + reach; j++) {
            const size = (1 - Math.hypot(i * CELL - p.x, j * CELL - p.y) / reach) * CELL * 0.78;
            const at = i * 4096 + j;
            if (size > (dots.get(at) ?? 0.6)) dots.set(at, size);
          }
      }
      pen.fillStyle = style.getPropertyValue("--tdisc");
      pen.beginPath();
      for (const [at, size] of dots) {
        const x = Math.round(at / 4096) * CELL;
        const y = (at - Math.round(at / 4096) * 4096) * CELL;
        pen.moveTo(x + size, y);
        pen.arc(x, y, size, 0, 7);
      }
      pen.fill();
      pen.fillStyle = style.getPropertyValue("--tink");
      pen.beginPath();
      for (const d of drops) {
        const size = d.r * Math.min(1, (now - d.t) / 60) * (1 - Math.max(0, (now - d.t - 260) / 360));
        if (size <= 0) continue;
        pen.moveTo(d.x + size, d.y);
        pen.arc(d.x, d.y, size, 0, 7);
      }
      pen.fill();
      if (trail.length || drops.length) frame = requestAnimationFrame(draw);
    };
    const wake = () => (frame ||= requestAnimationFrame(draw));

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || calm()) return;
      const onControl = (e.target as Element).closest?.("a, button, input, summary");
      trail.push({ x: e.clientX, y: e.clientY, t: performance.now(), r: onControl ? 16 : 44 });
      if (trail.length > 40) trail.shift();
      wake();
    };
    const splash = (e: PointerEvent) => {
      if (calm() || (e.target as Element).closest?.("a, button, summary, input")) return; // a control has its own answer, and ink would hide its label
      const t = performance.now();
      drops.push({ x: e.clientX, y: e.clientY, t, r: 11 });
      for (let i = 0; i < 12; i++) {
        const angle = Math.random() * 6.28;
        const far = 16 + Math.random() * 46;
        drops.push({ x: e.clientX + Math.cos(angle) * far, y: e.clientY + Math.sin(angle) * far, t, r: 1.5 + Math.random() * 6 });
      }
      wake();
    };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", splash, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", splash);
    };
  }, []);

  return <canvas ref={canvas} className="trail" aria-hidden="true" />;
}
