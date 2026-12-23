// Types and order of the projects. The text of each project is in ./projects/<slug>.ts
import { gumonMonstask } from "./projects/gumon-monstask.ts";
import { pilotShortlink } from "./projects/pilot-shortlink.ts";
import { testdesk } from "./projects/testdesk.ts";
import { contextforge } from "./projects/contextforge.ts";
import { lorcanaCloudPlaylab } from "./projects/lorcana-cloud-playlab.ts";
import { tawanOsAgentHarness } from "./projects/tawan-os-agent-harness.ts";
import { redbullF1Verstappen } from "./projects/redbull-f1-verstappen.ts";
import { noseTeaCaseCompetition } from "./projects/nose-tea-case-competition.ts";
import { chaoDom } from "./projects/chao-dom.ts";
import { vpsTycoon } from "./projects/vps-tycoon.ts";
import { driveKmitl } from "./projects/drive-kmitl.ts";
import { synchro } from "./projects/synchro.ts";
import { detectCheat } from "./projects/detect-cheat.ts";
import { criminalMind } from "./projects/criminal-mind.ts";
import { cameraBackrExit } from "./projects/camera-backr-exit.ts";
import { hd2dExplorer } from "./projects/hd2d-explorer.ts";
import { thereThereMyDear } from "./projects/there-there-my-dear.ts";

export interface ProjectPhase {
  title: string;
  description: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectSectionItem {
  title: string;
  subtitle?: string;
  description: string;
  tag?: string;
  image?: string;
  metrics?: string;
}

export interface ProjectSection {
  badge?: string;
  title: string;
  subtitle?: string;
  content?: string;
  type?: "text" | "callout" | "grid" | "cards" | "key-values" | "image-banner" | "quote";
  quoteAuthor?: string;
  items?: ProjectSectionItem[];
  image?: string;
  imageCaption?: string;
  /** Interactive block shown after the items. */
  widget?: "gumon-tokens";
}

export type ProjectCategory = "software-qa" | "ai-systems" | "uxui-product" | "game-interactive";
export type HiringTrack = "fullstack" | "qa" | "ai" | "uxui";

export interface ProjectDecision {
  decision: string;
  rationale: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tracks: HiringTrack[];
  role: string;
  /** People on the project, for example "6 people" or "Solo". */
  team: string;
  /** What I did myself, one line each. */
  myPart: string[];
  keyMetric: string;
  thumbnail: string;
  heroImage: string;
  date: string;
  tags: string[];
  techStack: string[];
  summary: string;
  problem: string;
  process: string;
  architecture?: string;
  decisions?: ProjectDecision[];
  verification?: string[];
  phases?: ProjectPhase[];
  result?: string;
  gallery: string[];
  /** What a picture shows, by its path. Every picture of the gallery needs one. */
  captions?: Record<string, string>;
  liveUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
  /** Why there is no public code. Required when githubUrl is missing. */
  noSource?: string;
  highlights?: ProjectHighlight[];
  sections?: ProjectSection[];
}

export const categoryLabels: Record<ProjectCategory, string> = {
  "software-qa": "Software & QA",
  "ai-systems": "AI & Agents",
  "uxui-product": "UX/UI & Product",
  "game-interactive": "Game & Interactive",
};

export const trackLabels: Record<HiringTrack, string> = {
  fullstack: "Fullstack / SWE",
  qa: "QA & Testing",
  ai: "AI Solution",
  uxui: "UX/UI & Product",
};

const projectEntries: Project[] = [
  gumonMonstask,
  testdesk,
  pilotShortlink,
  contextforge,
  lorcanaCloudPlaylab,
  tawanOsAgentHarness,
  redbullF1Verstappen,
  noseTeaCaseCompetition,
  chaoDom,
  vpsTycoon,
  driveKmitl,
  synchro,
  detectCheat,
  criminalMind,
  thereThereMyDear,
  hd2dExplorer,
  cameraBackrExit,
];

/* Display order: UX/UI & Product -> Software & QA -> AI & Agents -> Game & Interactive */
const categoryOrder: ProjectCategory[] = ["uxui-product", "software-qa", "ai-systems", "game-interactive"];

export const projects: Project[] = [...projectEntries].sort(
  (a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
);
