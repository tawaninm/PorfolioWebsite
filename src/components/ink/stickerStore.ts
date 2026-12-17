/** Stickers a visitor has put on each page. They live in this browser only. */
export const kinds = ["peace", "code", "sleep", "jump", "sun", "coffee", "bug", "burst"] as const;
export type Kind = (typeof kinds)[number];

export interface Placed {
  id: string;
  kind: Kind;
  /** Centre: x in percent of the page width, y in pixels from the top. */
  x: number;
  y: number;
  turn: number;
}

const KEY = "portfolio-stickers";
const MOST = 24;
const none: Placed[] = [];
let all: Record<string, Placed[]> | null = null;
const listeners = new Set<() => void>();

const isPlaced = (s: Placed) => kinds.includes(s?.kind) && [s.x, s.y, s.turn].every(Number.isFinite) && typeof s.id === "string";

function read() {
  if (all) return all;
  all = {};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    for (const [path, list] of Object.entries(saved)) if (Array.isArray(list)) all[path] = list.filter(isPlaced).slice(-MOST);
  } catch {
    // storage is blocked or damaged: start with an empty page
  }
  return all;
}

export const placedOn = (path: string) => read()[path] ?? none;
export const noStickers = () => none;
export const subscribe = (changed: () => void) => {
  listeners.add(changed);
  return () => void listeners.delete(changed);
};

export function change(path: string, next: (list: Placed[]) => Placed[]) {
  all = { ...read(), [path]: next(placedOn(path)).slice(-MOST) };
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    // storage is blocked: the stickers stay until the page is closed
  }
  listeners.forEach((l) => l());
}

export const turn = () => Math.round(Math.random() * 36 - 18);
export const newId = () => Math.random().toString(36).slice(2);

/** After the special move: one of each lands on the right side of the screen, above any button that is in the way. */
export function scatter(path: string) {
  const spots = [[58, 24], [93, 20], [50, 47], [95, 52], [55, 72], [90, 78]];
  const half = Math.min(Math.max(84, innerWidth * 0.09), 132) * 0.95; // the tallest sticker, turned
  const buttons = [...document.querySelectorAll(".copy a, .charge")].map((b) => b.getBoundingClientRect());
  const top = (document.querySelector(".nav")?.getBoundingClientRect().bottom ?? 0) + half;
  const free = (x: number, y: number) =>
    buttons.reduce((now, b) => (Math.abs(x - (b.left + b.right) / 2) < half + b.width / 2 && now + half > b.top && now - half < b.bottom ? b.top - half : now), Math.max(y, top));
  change(path, (list) => [
    ...list,
    ...spots.map(([at, y], i) => {
      const x = at + Math.random() * 4 - 2;
      return { id: newId(), kind: kinds[(i * 3 + list.length) % kinds.length], x, y: scrollY + free((innerWidth * x) / 100, (innerHeight * y) / 100), turn: turn() };
    }),
  ]);
}
