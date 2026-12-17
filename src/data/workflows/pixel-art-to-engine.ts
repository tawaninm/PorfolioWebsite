import type { Workflow } from "../workflows.ts";

export const workflow: Workflow = {
  id: "pixel-art-to-engine",
  title: "AI sketch to real pixels to game engine",
  why: "AI image models do not produce true 1:1 pixel art: Google Flow outputs large JPEGs with soft, uneven blocks and compression noise. Flow's built-in video splitter shrinks clips to 600 px without exporting frames, and its mask tool redraws pixels outside the mask. I designed this staged pipeline, its 32 px per metre rule, and its automated checks while AI coding agents wrote most of the scripts and engine builders.",
  steps: [
    [
      "Verify local toolchain",
      "toolchain_doctor.py runs every required binary and prints verified paths before any agent starts.",
    ],
    [
      "Generate AI concept",
      "Google Flow with Nano Banana 3 (0 credits) creates turnarounds and sprite sheets from named project references.",
    ],
    [
      "Convert to real pixels",
      "unfake snaps uneven AI blocks onto a 1:1 pixel grid with 16 colors and a transparent background.",
    ],
    [
      "Split and align frames",
      "sheet_to_frames.py or video_to_frames.py slices sheets or Veo clips into equal cells aligned on one foot baseline.",
    ],
    [
      "Patch parts safely",
      "mask_patch.py sends one masked part to Nano Banana 3 and copies every unmasked pixel byte for byte.",
    ],
    [
      "Build light maps",
      "spritefusion-sprite-normals builds per-frame normal sheets, and an emissive mask keeps light sources bright.",
    ],
    [
      "Bundle and validate",
      "build_character.py packs an engine-neutral sprite bundle, and check_sprite_set.py verifies palette, alpha, cell size, and baseline.",
    ],
    [
      "Build the scene in both engines",
      "A Blender script makes the 32 px per metre diorama. Rerunnable scripts then assemble the scene in Unreal 5.8 and Unity 6, and captures check light and shadow.",
    ],
  ],
  parts: [
    {
      name: "pixel-game-pipeline",
      kind: "Skill",
      by: "own",
      does: "Defines the stage order, 32 px per metre density rule, human gates, and check scripts from brief to engine capture.",
    },
    {
      name: "aseprite-fx",
      kind: "Skill",
      by: "own",
      does: "Documents the Flow-to-Aseprite steps, masked patching, rigging, effects, Thai pixel UI, and known engine traps.",
    },
    {
      name: "toolchain_doctor.py",
      kind: "Script",
      by: "own",
      does: "Runs 21 tool checks (15 required, 6 optional) by executing binaries so agents never guess paths.",
    },
    {
      name: "unfake",
      kind: "App",
      by: "existing",
      does: "Detects AI pixel block size and reduces soft Flow output to crisp 1:1 pixel art.",
    },
    {
      name: "sheet_to_frames.py and video_to_frames.py",
      kind: "Script",
      by: "own",
      does: "Cut frames from sprite sheets or Veo clips, key flat backgrounds, and align every frame to one head center and foot baseline.",
    },
    {
      name: "mask_patch.py",
      kind: "Script",
      by: "own",
      does: "Pads a masked frame for Nano Banana 3 and applies edits only inside the mask using the frame's existing palette.",
    },
    {
      name: "build_character.py and check_sprite_set.py",
      kind: "Script",
      by: "own",
      does: "Pack multi-direction animations into one engine-neutral bundle and check palette, alpha, cell size, baseline, and tag counts.",
    },
    {
      name: "fx_sheet.py, nine_slice.py, and pixel_text.py",
      kind: "Script",
      by: "own",
      does: "Generate seeded pixel effect strips, 9-slice UI panels, and crisp integer-grid Thai pixel text.",
    },
    {
      name: "aseprite-ai-artist",
      kind: "Plugin",
      by: "existing",
      does: "Lets agents build Aseprite files, set palettes, edit pixels, set frame durations, and inspect filmstrips.",
    },
    {
      name: "spritefusion-sprite-normals",
      kind: "App",
      by: "existing",
      does: "Generates per-frame OpenGL and DirectX normal maps from aligned sprite sheets.",
    },
    {
      name: "Unreal Engine 5.8 and Unity 6 URP",
      kind: "App",
      by: "existing",
      does: "Build and render the same sprite bundle and Blender diorama through headless Python and Unity CLI editor scripts.",
    },
    {
      name: "Claude Code and Antigravity",
      kind: "Agent",
      by: "existing",
      does: "Split roles: Claude wrote the checks, 2D tools, and reviews while Antigravity wrote the Blender diorama and engine scripts.",
    },
  ],
  learned: [
    "Run unfake once on the whole sprite strip, never one frame at a time. Cleaning frames separately picks different pixel scales and palettes, which breaks frame alignment and palette checks.",
    "Hold one texel density everywhere (32 px per metre) and turn off filtering, mipmaps, and lossy compression. Blender 5.3 exports Closest glTF textures with mipmap filter 9984, so patch it to 9728 after export.",
    "Match normal-map green direction to each engine and flip X on mirrored sprites. Unreal uses DirectX normals, Unity uses OpenGL normals, and Unity sprites have no vertex normals or tangents until the Lit Shader Graph sets them.",
    "Write engine checks first, prove they fail on broken inputs, and always look at rendered captures. Offscreen Unreal captures rendered black 32x32 placeholders until async compilation was disabled, and UMG's default 0.666 DPI curve broke integer pixel UI at 720p.",
  ],
  facts: [
    {
      value: "21 tools",
      label: "Checked by toolchain_doctor.py (15 required, 6 optional) with exit 0 across Claude Code and Antigravity",
    },
    {
      value: "2 engines",
      label: "Same 56x64 explorer bundle (6 animations, 36 frames) and Blender diorama running in Unreal 5.8 and Unity 6 URP",
    },
    {
      value: "28 Unity tests",
      label: "26 EditMode and 3 PlayMode tests passing on import settings, animation timing, billboard, and 3x dialog UI",
    },
    {
      value: "0 stray pixels",
      label: "mask_patch.py updated 23 of 56 masked pixels on the explorer hand at 0 Flow credits with 0 changes outside the mask",
    },
  ],
  shots: [
    {
      src: "/projects/workflows/pixel-art-to-engine/flow-turnaround.webp",
      alt: "Google Flow turnaround sketch of an explorer character in front, side, and back views",
      caption:
        "Google Flow turnaround sketch of the original explorer character (front, side, and back) before pixel grid cleanup.",
    },
    {
      src: "/projects/workflows/pixel-art-to-engine/true-pixels-normals.webp",
      alt: "Four-frame true-pixel walk cycle on top and matching generated normal maps below",
      caption:
        "Four-frame 1:1 pixel walk cycle after unfake and sheet_to_frames.py (top) with per-frame normal maps from spritefusion-sprite-normals (bottom).",
    },
    {
      src: "/projects/workflows/pixel-art-to-engine/masked-fix.webp",
      alt: "Before and after comparison showing a brown glove added to the explorer's lantern hand",
      caption:
        "Masked repair with mask_patch.py and Nano Banana 3: a brown glove added to the lantern hand (right) with zero pixel changes outside the mask.",
    },
    {
      src: "/projects/workflows/pixel-art-to-engine/pixel-fx-sheets.webp",
      alt: "Four rows of eight-frame pixel art effects showing burst, ring, sparkle, and dust animations",
      caption:
        "Seeded 8-frame pixel effect strips (burst, ring, sparkle, and dust) generated by fx_sheet.py from palette ramps.",
    },
    {
      src: "/projects/workflows/pixel-art-to-engine/unreal-hd2d.webp",
      alt: "Explorer sprite standing in a 3D pixel-textured diorama inside Unreal Engine 5.8 with a dialog box",
      caption:
        "The explorer bundle and Blender diorama running in Unreal Engine 5.8 Paper 2D with dynamic lantern lighting, shadow, sparkles, and a 3x integer-scale dialog box (in Thai).",
    },
    {
      src: "/projects/workflows/pixel-art-to-engine/unity-hd2d.webp",
      alt: "Explorer sprite standing in the same 3D diorama inside Unity 6 URP with a dialog box",
      caption:
        "The same explorer bundle and diorama running in Unity 6 URP with a custom Lit Shader Graph, lantern glow, cast shadow, and crisp pixel dialog box (in Thai).",
    },
  ],
  madeWith: ["hd2d-explorer"],
  limits:
    "Google Flow ignores requested pixel dimensions (asking for 32x32 produced a ~57 px tall character), so sprites still need downscaling or redrawing when a strict tile size matters. Frames extracted from Veo video clips boil between frames (10 to 100 pixels shifted on rigid parts after unfake) and Veo dropped the lantern for 1.75 seconds of the test clip; the frame stabilizer script is still hard-coded for the explorer sprite. Batch 3D-to-sprite rendering worked for props, but its rendered look was rejected for characters. Audio, gameplay systems, Godot, and Unity's separate 2D Renderer plus Light2D path are out of scope.",
};
