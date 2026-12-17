import { workflow as fromReference } from "./workflows/3d-from-reference.ts";
import { workflow as pixelArt } from "./workflows/pixel-art-to-engine.ts";
import { workflow as flow } from "./workflows/flow-with-playwright.ts";
import { workflow as planCheck } from "./workflows/plan-ticket-check.ts";
import { workflow as webBuild } from "./workflows/web-from-brief-to-deploy.ts";
import { workflow as n8n } from "./workflows/n8n-dispatch.ts";

/** AI workflows I designed and use. Each one lives in its own file in ./workflows/, so the facts are easy to check. */
export interface WorkflowPart {
  name: string;
  kind: "Skill" | "Script" | "MCP" | "Plugin" | "Hook" | "App" | "Agent";
  /** Written for this workflow, or an existing tool that I set up. */
  by: "own" | "existing";
  does: string;
}

export interface Workflow {
  id: string;
  title: string;
  /** What went wrong, or took too long, before this existed. */
  why: string;
  /** In order. Title of at most 4 words, then one short line. */
  steps: [title: string, text: string][];
  parts: WorkflowPart[];
  /** What I would tell somebody who builds the same thing. */
  learned: string[];
  /** Counted or measured results only. */
  facts: { value: string; label: string }[];
  shots: { src: string; alt: string; caption: string }[];
  /** Projects on this site that were made with it. */
  madeWith: string[];
  /** What does not work yet, or was not tested. */
  limits: string;
}

export const workflows: Workflow[] = [fromReference, pixelArt, flow, planCheck, webBuild, n8n];
