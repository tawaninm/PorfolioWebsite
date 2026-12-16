import type { Palette } from "@/data/site";
import { repaint } from "./engine";

/** Repaint the whole page in the colours of one project; null gives the page its own colours back. */
export function paint(palette: Palette | null) {
  if (palette) document.documentElement.dataset.pal = palette;
  else delete document.documentElement.dataset.pal;
  repaint();
}

/** Handlers for a link that repaints the page while it is pointed at or focused. */
export const paints = (palette: Palette, also?: (on: boolean) => void) => {
  const on = () => (paint(palette), also?.(true));
  const off = () => (paint(null), also?.(false));
  return { onPointerEnter: on, onPointerLeave: off, onFocus: on, onBlur: off };
};
