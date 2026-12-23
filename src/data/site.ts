import type { HiringTrack, Project } from "./projects.ts";
import { projects } from "./projects.ts";

export type Palette = "red" | "blue" | "lime" | "orange" | "teal" | "pink" | "yellow" | "paper";

/** Short name and colours of each project on tiles, strips and the case page. */
const look: Record<string, { short: string; palette: Palette }> = {
  "gumon-monstask": { short: "Gumon MonsTask", palette: "blue" },
  "chao-dom": { short: "EasyDom", palette: "lime" },
  "lorcana-cloud-playlab": { short: "Lorcana PlayLab", palette: "pink" },
  contextforge: { short: "ContextForge", palette: "teal" },
  testdesk: { short: "testdesk", palette: "lime" },
  "pilot-shortlink": { short: "Pilot Shortlink", palette: "yellow" },
  "tawan-os-agent-harness": { short: "TAWAN-OS", palette: "red" },
  "nose-tea-case-competition": { short: "NOSE TEA", palette: "orange" },
  "vps-tycoon": { short: "VPS-Tycoon", palette: "blue" },
  "drive-kmitl": { short: "Drive@KMITL", palette: "pink" },
  synchro: { short: "Synchro", palette: "teal" },
  "redbull-f1-verstappen": { short: "Red Bull F1", palette: "red" },
  "detect-cheat": { short: "DETEC-CHEAT", palette: "yellow" },
  "criminal-mind": { short: "Criminal Minds", palette: "lime" },
  "camera-backr-exit": { short: "CameraBackRExit", palette: "yellow" },
  "hd2d-explorer": { short: "HD2D Explorer", palette: "teal" },
  "there-there-my-dear": { short: "There, There, My Dear", palette: "orange" },
};

/** The six projects to open first, in this order. */
export const leadSlugs = ["gumon-monstask", "chao-dom", "lorcana-cloud-playlab", "contextforge", "pilot-shortlink", "tawan-os-agent-harness"];

export interface Tile {
  slug: string;
  short: string;
  palette: Palette;
  role: string;
  date: string;
  category: Project["category"];
  /** Ink drawing of the project's screen. The real screens are on the project page. */
  banner: string;
  /** The same drawing as a short loop. */
  clip?: string;
}

/** Banners that have a loop, made by clips.py. */
const moving: string[] = ["lorcana-cloud-playlab", "pilot-shortlink"];

export const lookOf = (slug: string) => look[slug] ?? { short: slug, palette: "red" as Palette };
const rank = (slug: string) => (leadSlugs.indexOf(slug) + 1 || 99);

/** Every project as a tile, lead projects first. */
export const tiles: Tile[] = [...projects]
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map((p) => ({ slug: p.slug, ...lookOf(p.slug), role: p.role.split(" · ")[0], date: p.date, category: p.category, banner: `/ink/b-${p.slug}.webp`, clip: moving.includes(p.slug) ? `/ink/c-${p.slug}.mp4` : undefined }));

export const leads = tiles.slice(0, leadSlugs.length);

/** Page colours by address, also used for the colour of the page change. */
export const paletteOf = (path: string): Palette => {
  const slug = path.match(/^\/projects\/([^/?#]+)/)?.[1];
  if (slug) return lookOf(slug).palette;
  const page = path.split(/[?#]/)[0];
  return ({ "/about": "blue", "/projects": "lime", "/mini-work": "orange", "/workflows": "yellow", "/activities": "teal", "/resume": "paper" } as Record<string, Palette>)[page] ?? "red";
};

const highlight = (slug: string, label: string) => {
  const value = projects.find((p) => p.slug === slug)?.highlights?.find((h) => h.label === label)?.value;
  if (!value) throw new Error(`No highlight "${label}" in ${slug}`);
  return value;
};

/** Which measured result stands for each role. The numbers come from the project data. */
const proofOf: Record<HiringTrack, [slug: string, label: string][]> = {
  uxui: [["gumon-monstask", "Design tokens"], ["chao-dom", "Issues logged"], ["gumon-monstask", "Requirements for BA"]],
  fullstack: [["lorcana-cloud-playlab", "Load test"], ["contextforge", "REST endpoints"], ["pilot-shortlink", "Redirect p95"]],
  qa: [["contextforge", "Integration tests"], ["testdesk", "Browser tests"], ["pilot-shortlink", "Contract tests"]],
  ai: [["tawan-os-agent-harness", "Automated tests"], ["contextforge", "AI skills"], ["tawan-os-agent-harness", "Second reply"]],
};

/** The manga page on the home page: one project, or one class, for each step of the work. */
export const panels = [
  { word: "Ask", text: `${highlight("chao-dom", "Issues logged")} issues logged in usability tests of EasyDom`, image: "/ink/p-ask.webp", href: "/projects/chao-dom" },
  { word: "Draw", text: `${highlight("gumon-monstask", "Design tokens")} design tokens for Gumon`, image: "/ink/p-draw.webp", href: "/projects/gumon-monstask" },
  { word: "Build", text: `${highlight("contextforge", "REST endpoints")} REST endpoints in ContextForge`, image: "/ink/p-build.webp", href: "/projects/contextforge" },
  { word: "Test", text: `${highlight("pilot-shortlink", "Contract tests")} contract tests pass on two backends`, image: "/ink/p-test.webp", href: "/projects/pilot-shortlink" },
  { word: "Teach", text: "TA for 3 courses, from Java OOP to visual design", image: "/ink/p-teach.webp", href: "/about" },
];

export interface Proof {
  slug: string;
  short: string;
  value: string;
  label: string;
}

export const proof = Object.fromEntries(
  Object.entries(proofOf).map(([track, rows]) => [
    track,
    rows.map(([slug, label]) => ({ slug, label, value: highlight(slug, label), short: lookOf(slug).short })),
  ]),
) as Record<HiringTrack, Proof[]>;

const gallery = (file: string) => `/images/gallery/${file}`;

export const photos = [
  { name: "IT KMITL Open House", image: gallery("ITKMITL-OpenHouse.webp") },
  { name: "ITCAMP 21 staff", image: gallery("ITCamp21_Day02_staff.webp") },
];

export const likes = {
  anime: [
    { name: "Fullmetal Alchemist", image: gallery("fullmetal.jpg") },
    { name: "Frieren", image: gallery("Frieren Beyond Journeys End.webp") },
    { name: "Demon Slayer", image: gallery("Demon SlayerKimetsu no Yaiba.jpg") },
    { name: "Delicious in Dungeon", image: gallery("Delicious in Dungeon.webp") },
    { name: "86 Eighty-Six", image: gallery("86 EIGHTY-SIX.jpg") },
    { name: "The Apothecary Diaries", image: gallery("The Apothecary Diaries.jpg") },
  ],
  games: [
    { name: "Nikke", image: gallery("nikke.jpg") },
    { name: "Wild Rift", image: gallery("league of legends wild rift.jpg") },
    { name: "Wuthering Waves", image: gallery("wuthering waves.webp") },
    { name: "Stardew Valley", image: gallery("Stardew Valley.jpg") },
    { name: "Golden Spatula", image: gallery("Goden spatula.jpg") },
    { name: "Zenless Zone Zero", image: gallery("Zenless zone zero.jpg") },
  ],
};

/** Small pieces that are not a project page. `alt` and `action` are set when a piece is not a Figma file. */
export const miniWorks: { name: string; image: string; href: string; alt?: string; action?: string }[] = [
  { name: "Sign up", image: "/images/miniwork/Challenge1 SignUp.png", href: "https://www.figma.com/design/ygyd83HIavVHj9Id7i0tIz/Design-challenge01?node-id=0-1" },
  { name: "Onboarding spotlight", image: "/images/miniwork/Challenge2 Onboarding spotlight.webp", href: "https://www.figma.com/design/EhXJEMz5R40cT9YnEGa5Ki/Design-challenge02-Onboarding--spotlight-?node-id=0-1" },
  { name: "Entering data", image: "/images/miniwork/Design challenge03 Entering data.webp", href: "https://www.figma.com/design/12kUTYNxw1FN7LTPdjKrnB/Design-challenge03-Entering-data?node-id=0-1" },
  { name: "Duolingo clone", image: "/images/miniwork/Clone Duolingo.png", href: "https://www.figma.com/design/nQOAaMnfTuXVm8NKG19N0T/Duolingo-%E0%B8%95%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%99?node-id=1-3" },
  {
    name: "3D showreel",
    image: "/images/miniwork/showreel-3d.webp",
    href: "https://www.youtube.com/watch?v=geVy831BZz8",
    alt: "The monster from my animation project, textured and as a wireframe",
    action: "Watch on YouTube (1:37): modeling, textures and light",
  },
];
