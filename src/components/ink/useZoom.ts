import { useCallback, useEffect, useRef, useState } from "react";

/** How wide the picture is when all of it fits in the box. */
function fitting(box: HTMLElement, img: HTMLElement) {
  const { width } = img.style;
  const was = box.hasAttribute("data-zoomed");
  const { scrollLeft, scrollTop } = box;
  img.style.width = "";
  box.removeAttribute("data-zoomed");
  const fit = img.offsetWidth;
  img.style.width = width;
  box.toggleAttribute("data-zoomed", was);
  box.scrollTo(scrollLeft, scrollTop);
  return fit;
}

/**
 * Zoom for the one picture inside a scrolling box: `toggle` for a tap or a button, two fingers on a touch screen. Moving
 * around is the box's own scrolling. The size is written to the element, so a pinch does not render the page on every move.
 */
export function useZoom(picture: string | undefined) {
  const stage = useRef<HTMLDivElement>(null);
  const [zoomed, setZoomed] = useState(false);

  /** Set the width in px and keep the point (x, y) of the screen where it is. No width: show all of it. */
  const size = useCallback((width: number, x?: number, y?: number) => {
    const box = stage.current;
    const img = box?.querySelector("img");
    if (!box || !img) return;
    const more = width > fitting(box, img);
    const frame = box.getBoundingClientRect();
    const was = img.getBoundingClientRect();
    const px = x ?? frame.left + frame.width / 2;
    const py = y ?? frame.top + frame.height / 2;
    box.toggleAttribute("data-zoomed", more);
    img.style.width = more ? `${width}px` : "";
    const now = img.getBoundingClientRect();
    box.scrollBy(now.left + ((px - was.left) / was.width) * now.width - px, now.top + ((py - was.top) / was.height) * now.height - py);
    setZoomed(more);
  }, []);

  useEffect(() => {
    const box = stage.current;
    const img = box?.querySelector("img");
    if (!box || !img) return;
    const off = new AbortController();
    const gap = ([a, b]: TouchList) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    let perPixel = 1; // picture width for each pixel between the fingers
    let most = 0;
    const down = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      perPixel = img.offsetWidth / Math.max(1, gap(e.touches));
      most = Math.max(6 * fitting(box, img), 2 * box.clientWidth);
    };
    const move = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      e.preventDefault(); // two fingers size the picture, not the page
      const [a, b] = e.touches;
      size(Math.min(most, gap(e.touches) * perPixel), (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    };
    box.addEventListener("touchstart", down, { passive: true, signal: off.signal });
    box.addEventListener("touchmove", move, { passive: false, signal: off.signal });
    return () => {
      off.abort();
      setZoomed(false);
    };
  }, [picture, size]);

  const toggle = (x?: number, y?: number) => {
    const box = stage.current;
    const img = box?.querySelector("img");
    if (box && img) size(zoomed ? 0 : Math.max(2.5 * img.offsetWidth, box.clientWidth), x, y);
  };
  return { stage, zoomed, toggle };
}
