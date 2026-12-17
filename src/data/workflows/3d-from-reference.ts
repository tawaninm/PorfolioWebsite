import type { Workflow } from "../workflows.ts";

export const workflow: Workflow = {
  id: "3d-from-reference",
  title: "From a picture to a game-ready 3D model",
  why: "AI agents modeling through Blender MCP missed the reference shape for three reasons: they worked from one view, guessed dimensions by eye, and checked results by feel. I designed this pipeline, its limits, and its pass/fail gates so a model is built from measured profiles and checked by code before entering Unreal Engine. AI coding agents wrote most of the scripts while I designed the steps, tolerances, and review gates.",
  steps: [
    [
      "Generate concept art",
      "Google Flow with Nano Banana 3 (0 credits) creates four 3/4 views, and I pick one design.",
    ],
    [
      "Draw three-view sheet",
      "Google Flow generates a 21:9 orthographic sheet with side, top, and front views from the chosen concept.",
    ],
    [
      "Measure reference profiles",
      "ref_views.py splits the sheet into masks, checks beam width across views within 3%, and writes profiles.json.",
    ],
    [
      "Build Blender mesh",
      "An AI agent writes one Python script from profiles.json and runs it in background Blender, with at most 3 rounds.",
    ],
    [
      "Check silhouette IoU",
      "render_ortho.py renders orthographic and 8 orbit masks, and ref_match_check.py gates shape at IoU 0.85 or higher.",
    ],
    [
      "Prepare game asset",
      "game_ready.py bakes a 2K base-color and AO atlas, generates LOD0 to LOD2, and creates UCX collision.",
    ],
    [
      "Verify engine exports",
      "check_asset.py inspects UE FBX, Unity FBX, and web GLB exports for triangles, normals, UVs, pivots, and collision.",
    ],
    [
      "Test in Unreal",
      "pontoons.py places waterline buoys, setup_ship.py builds the Unreal 5.8 scene, and scripts verify float and roll recovery.",
    ],
  ],
  parts: [
    {
      name: "blender-ref-match",
      kind: "Skill",
      by: "own",
      does: "Defines the shared axes, prompt templates, three-round retry limit, and review gates from concept art to Unreal.",
    },
    {
      name: "flow_manage.py",
      kind: "Script",
      by: "own",
      does: "Drives Google Flow to create the 3/4 concepts and 21:9 turnaround sheets with credit caps.",
    },
    {
      name: "ref_views.py",
      kind: "Script",
      by: "own",
      does: "Splits the turnaround sheet into three views, scales each view on its own, and extracts 64-station profiles.",
    },
    {
      name: "render_ortho.py",
      kind: "Script",
      by: "own",
      does: "Renders flat black side, top, front, and 8 orbit silhouette masks from background Blender.",
    },
    {
      name: "ref_match_check.py",
      kind: "Script",
      by: "own",
      does: "Crops and normalizes reference and render silhouettes, then gates them on IoU, aspect ratio, and multi-angle checks.",
    },
    {
      name: "img2threejs review tools",
      kind: "Skill",
      by: "existing",
      does: "Provides diagnose_render silhouette scoring, multi-angle collapse detection, and side-by-side comparison sheets.",
    },
    {
      name: "game_ready.py",
      kind: "Script",
      by: "own",
      does: "Unwraps UV0, bakes a 2K atlas, creates LOD0 to LOD2 and UCX collision, and exports UE, Unity, and web files.",
    },
    {
      name: "check_asset.py",
      kind: "Script",
      by: "own",
      does: "Extracts mesh data in background Blender and checks naming, triangle budgets, normals, UVs, pivots, and collision.",
    },
    {
      name: "pontoons.py",
      kind: "Script",
      by: "own",
      does: "Reads the red lower-hull waterline from the side reference image and outputs six buoyancy pontoon positions and radii.",
    },
    {
      name: "Blender 5.3",
      kind: "App",
      by: "existing",
      does: "Runs the headless modeling, texture baking, orthographic renders, and export checks.",
    },
    {
      name: "Unreal Engine 5.8",
      kind: "App",
      by: "existing",
      does: "Imports the checked FBX asset and runs the ocean water buoyancy and roll-righting tests.",
    },
    {
      name: "Claude Code and Antigravity",
      kind: "Agent",
      by: "existing",
      does: "Split author and verifier roles: Claude wrote the gate checks and tests while Antigravity wrote the build and export scripts.",
    },
  ],
  learned: [
    "Give each turnaround view its own scale. Google Flow drew the front view 1.64 times larger than the side view, so one shared scale failed valid sheets; scale each view on its own and compare beam width across views.",
    "Always put --python-exit-code 1 before --python in background Blender commands. Without it, Blender exits 0 even after a Python exception and makes automated checks pass by mistake.",
    "Keep visual review and gate scripts separate from the model author. Silhouette IoU above 0.85 can still miss a deleted turret, and building an Unreal water scene with -nullrhi made the ship float on invisible water.",
    "Test collision and buoyancy inside Unreal, not only in Blender. Nested UCX collision under rotating turrets shifted 21 to 92 metres away in Unreal until caught by line traces, and stacked angular damping over-damped roll recovery.",
  ],
  facts: [
    {
      value: "0.92 / 0.99 / 0.89",
      label: "First-round silhouette IoU (side, top, front) on a 110 m WWII destroyer",
    },
    {
      value: "19,560 / 8,926 / 4,282",
      label: "Triangle counts for LOD0, LOD1, and LOD2 within the 20,000-tri budget",
    },
    {
      value: "3 targets",
      label: "UE FBX, Unity FBX, and web GLB exports passed check_asset.py",
    },
    {
      value: "~3 s",
      label: "Time in Unreal 5.8 for a 10-degree roll to settle within 2 degrees (waterline -521.57 cm)",
    },
  ],
  shots: [
    {
      src: "/projects/workflows/3d-from-reference/concept.webp",
      alt: "Concept art of a WWII-style grey and red destroyer resting on stands",
      caption:
        "3/4 concept picture of a WWII-style destroyer generated in Google Flow with Nano Banana 3.",
    },
    {
      src: "/projects/workflows/3d-from-reference/three-view-sheet.webp",
      alt: "Three-view orthographic turnaround sheet showing side, top, and front views of the destroyer",
      caption:
        "21:9 orthographic sheet from Google Flow, where the front view on the right was drawn 1.64 times larger than the side view so ref_views.py scales each view on its own.",
    },
    {
      src: "/projects/workflows/3d-from-reference/silhouette-compare.webp",
      alt: "Side-by-side black silhouettes comparing the reference side mask and the Blender render",
      caption:
        "Side-view silhouette check comparing the reference mask (left) against the round-1 Blender render (right), which passed at 0.9238 IoU.",
    },
    {
      src: "/projects/workflows/3d-from-reference/blender-preview.webp",
      alt: "Shaded 3/4 Blender render of the destroyer built by a single Python script",
      caption:
        "Shaded 3/4 render of the round-1 Blender destroyer mesh built from profiles.json by one headless Python script.",
    },
    {
      src: "/projects/workflows/3d-from-reference/unreal-buoyancy.webp",
      alt: "The exported 3D destroyer floating in calm blue water inside Unreal Engine 5.8",
      caption:
        "The game-ready destroyer floating at its -521.57 cm waterline in Unreal Engine 5.8 after buoyancy and water-mesh checks passed.",
    },
  ],
  madeWith: [],
  limits:
    "This workflow covers hard-surface assets only; rigged or animated characters are out of scope. Unity FBX and web GLB exports were checked only by importing them back into Blender and have not been tested inside Unity or a browser engine yet. The Unreal setup script hard-codes paths, turret names, and waterline depth for the first destroyer, so a second ship needs a copied and edited script. Buoyancy was tested only in calm water, not with waves, turning, or weapon recoil, and the four-box hull collision currently wraps three turrets and blocks visibility line traces.",
};
