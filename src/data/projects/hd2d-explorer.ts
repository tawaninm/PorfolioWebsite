import type { Project } from "../projects.ts";

export const hd2dExplorer: Project = {
  // Facts: E:/Work/HD2D-Explorer/README.md, E:/Work/HD2D-Explorer-Unity/README.md, C:/Dev/TAWAN-OS/TAWAN-OS-AGENT/docs/specs/hd2d_explorer.md (newest)
  slug: "hd2d-explorer",
  title: "HD2D Explorer",
  category: "game-interactive",
  tracks: ["ai"],
  role: "Direction, art approval, play testing · built with AI agents",
  team: "Solo, with AI agents (Claude Code and Antigravity CLI)",
  myPart: [
    "Directed the project scope and HD-2D look across Unreal 5.8 and Unity 6",
    "Approved the pixel-art explorer, Blender diorama, lighting, and UI scale",
    "Play-tested WASD movement, camera, lighting, and UI in both editors",
  ],
  keyMetric: "2 Engines · 3.8x & 4.2x Lit Ratio · 25 EditMode, 3 PlayMode Tests",
  architecture:
    "One shared asset bundle feeds two private engine repositories: a 224x576 sprite atlas (56x64 cells), DirectX and OpenGL normal sheets, an emissive lantern mask, a Blender diorama (glTF for Unreal, FBX for Unity) at 32 px per metre, and pixel FX/UI sheets. Headless Python scripts in Unreal 5.8 and C# editor scripts run through the unity CLI in Unity 6 rebuild every texture, material, shader, Blueprint, prefab, and scene from scratch so automated checks verify each build.",
  decisions: [
    {
      decision: "Keep true pixel art instead of rendering a 3D model to pixels",
      rationale:
        "The first try rendered a 3D model into pixels and looked like a 3D render instead of pixel art, so it was dropped. The character stayed real pixel art (Flow concept cleaned with unfake) while 3D handles lighting and the diorama.",
    },
    {
      decision: "Use 3D URP with a custom Lit Shader Graph in Unity",
      rationale:
        "HD-2D needs 3D lights and real shadows on a 3D set, which Unity's 2D Renderer does not provide. Built-in lit sprite materials also do not read a per-sprite normal sheet with mirroring.",
    },
    {
      decision: "Import the diorama as glTF in Unreal and FBX in Unity",
      rationale:
        "Unreal's FBX import filtered the pixel textures, while glTF through Interchange kept Nearest sampling and metre scale. Unity imports FBX natively without an extra glTF package.",
    },
    {
      decision: "Build every engine asset with rerunnable headless scripts and write checks first",
      rationale:
        "Claude Code wrote independent Python checks before Antigravity CLI wrote the engine scripts, and every ticket reran its scripts twice to verify repeatable builds.",
    },
  ],
  verification: [
    "Engine-neutral capture checks (check_captures.py) verify normal-map lighting from all four sides in both facings (3.8x left/right ratio in Unreal, about 4.2x in Unity; threshold >1.1), real cast shadows, and emissive lantern glow",
    "FX and UI checks (check_fx.py) confirm the dialog box renders at integer scale 3 with every 3x3 pixel block one colour, and unlit dust and lantern sparkle stay visible in the dark",
    "Asset checks (check_diorama.py, check_unreal.py, check_unity.py) verify Nearest/Point filtering, no mips, no lossy compression, and 32 px per metre density across sprite and diorama",
    "Unity Test Framework passes 25 EditMode tests and 3 PlayMode tests; Tawan play-tested both editors on 11 December 2026",
  ],
  thumbnail: "/projects/hd2d-explorer/unreal-diorama-walk.webp",
  heroImage: "/projects/hd2d-explorer/unreal-diorama-walk.webp",
  date: "10 - 11 Dec 2026",
  tags: ["HD-2D", "Unreal Engine 5.8", "Unity 6", "Paper 2D", "URP", "AI Agents"],
  techStack: [
    "Unreal Engine 5.8 (Paper 2D)",
    "Unity 6000.7 (URP)",
    "Shader Graph",
    "Python Editor Scripts",
    "C#",
    "Blender (glTF / FBX)",
    "Unity Test Framework",
    "Pillow",
  ],
  summary:
    "One pixel-art explorer, made from an AI sketch and cleaned to true pixels, walks through the same 3D Blender diorama in both Unreal Engine 5.8 (Paper 2D) and Unity 6 (URP). Scene lights shade the 2D sprite through a normal map, the sprite casts a real shadow, and rerunnable headless scripts build and check every asset.",
  problem:
    "A first attempt rendered a 3D character into pixels, which looked like a 3D render instead of pixel art. Placing true pixel art in a lit 3D world brings strict rules: texture filtering blurs pixels, mismatched scale breaks texel density between sprite and floor, normal maps invert if mirrored or using the wrong axis, and post-processing smears pixel UI.",
  process:
    "Shared pixel-art bundle and Blender diorama -> independent check scripts written first -> headless Unreal 5.8 build and play test -> CLI Unity 6 URP rebuild, automated tests, and play test.",
  result:
    "Delivered: two private repositories running the same HD-2D explorer and 8 x 8 x 3.2 m diorama in Unreal 5.8 and Unity 6, with matched camera framing (3.66 to 3.67 screen px per sprite px at 1280x720), WASD movement, shadows, unlit FX, and a 3x Thai dialog box.\nMeasured: normal-map left/right lighting ratio reached 3.8x in Unreal and about 4.2x in Unity (threshold >1.1), Unity passed 25 EditMode and 3 PlayMode tests, and I accepted both versions after play testing on 11 December 2026.",
  highlights: [
    { label: "Engines", value: "2", detail: "Unreal 5.8 (Paper 2D) and Unity 6 (URP)" },
    { label: "Lit ratio (Unreal)", value: "3.8x", detail: "Left vs right light, needs >1.1" },
    { label: "Lit ratio (Unity)", value: "~4.2x", detail: "Left vs right light, needs >1.1" },
    { label: "Unity tests", value: "25 + 3", detail: "EditMode and PlayMode, all passing" },
  ],
  sections: [
    {
      title: "Roles across human and AI",
      type: "grid",
      items: [
        {
          tag: "Tawan",
          title: "Direction, art approval, play testing",
          description:
            "• Directed the project and approved the pixel art, lighting, and 3D diorama\n• Play-tested WASD movement, camera, lighting, and UI inside both editors\n• Accepted the Unreal and Unity versions on 11 December 2026",
        },
        {
          tag: "Claude Code",
          title: "Plan, checks, 2D assets, review",
          description:
            "• Wrote the plan and independent Python checks before engine scripts were built\n• Prepared the shared 2D sprite, normal, FX, and dialog assets\n• Reviewed captures and reran checks across both repositories",
        },
        {
          tag: "Antigravity CLI (agy)",
          title: "Engine scripts and Unity tests",
          description:
            "• Wrote the headless Python editor scripts for Unreal 5.8\n• Wrote the C# editor scripts, Shader Graph API builder, and runtime scripts for Unity 6\n• Wrote the EditMode and PlayMode tests in Unity",
        },
      ],
    },
    {
      title: "Same scene in two engines",
      content:
        "Both repositories load the same 224x576 character atlas (56x64 cells), 8 x 8 x 3.2 m Blender diorama, and 32 px per metre density. Camera framing matches across engines: Unreal uses horizontal FOV 40 at 1500 uu (-20 deg pitch), while Unity uses vertical FOV 23.1 at 15 m (20 deg pitch) for the same 3.66 to 3.67 screen px per sprite px at 1280x720.",
      image: "/projects/hd2d-explorer/unity-diorama-walk.webp",
      imageCaption: "Unity 6 URP capture from play.gif showing the explorer walking left on the diorama with mirrored lantern light and shadow",
      type: "grid",
      items: [
        {
          tag: "Unreal 5.8",
          title: "Paper 2D with Python commandlets",
          description:
            "• Builds sprites, 6 flipbooks, M_ExplorerLit, BP_Explorer, and the glTF diorama via UnrealEditor-Cmd\n• Mirrors left facing with RelativeScale3D.X = -1; UE 5.8 carries the tangent basis through negative scale\n• Uses a DirectX normal sheet (green down), FXAA, bloom 1.6, and DoF focused at 1500 uu",
        },
        {
          tag: "Unity 6000.7",
          title: "3D URP with C# editor scripts",
          description:
            "• Builds SG_ExplorerLit through Shader Graph's GraphData API, the Explorer prefab, and the FBX diorama via the unity CLI\n• Mirrors with SpriteRenderer.flipX while ExplorerController mirrors the child lantern light's local X and rotation\n• Uses an OpenGL normal sheet (green up), Bokeh DoF at 15 m, bloom 0.65, vignette 0.22, and ACES",
        },
      ],
    },
    {
      title: "Normal maps and real shadows",
      content:
        "Scene lights shade the 2D explorer from every angle through a per-sprite normal sheet, and the sprite casts a real shadow onto the 3D floor. The lantern uses an emissive mask so the normal map never darkens the light source. Capture scripts test light from left, right, top, and bottom in both facings, plus Cast Shadow on versus off.",
      image: "/projects/hd2d-explorer/unreal-shadow-on.webp",
      imageCaption: "Unreal 5.8 shadow check with Cast Shadow on, casting the sprite's shadow onto the dirt path",
      type: "text",
    },
    {
      title: "Pixel effects and crisp dialog",
      content:
        "Footstep dust and lantern sparkles run on unlit sprite materials so dark lighting never dims them, and dust plays only while the explorer moves. A 240x40 nine-slice box draws Thai pixel text (TA GBA monothai) at exact integer scale 3 with transparent corners so every 3x3 pixel block stays one colour.",
      image: "/projects/hd2d-explorer/unreal-fx-closeup.webp",
      imageCaption: "Close-up capture from Unreal 5.8 fx.gif at 450 uu showing unlit footstep dust and lantern sparkles",
      type: "text",
    },
    {
      title: "Problems solved along the way",
      type: "grid",
      items: [
        {
          tag: "Unreal 5.8",
          title: "Grey placeholders and swapped colours",
          description:
            "New textures rendered as 32x32 grey placeholders in offscreen captures until async texture compilation, async mesh compilation, and texture streaming were turned off. Using keyword arguments in unreal.Color fixed swapped red and blue channels (positional order is b, g, r, a).",
        },
        {
          tag: "Unreal 5.8",
          title: "Blurry UI scale and BP resets",
          description:
            "The default DPI curve drew 720p UI at 0.666 scale and blurred pixel art, so UIScaleCurve was pinned to 1.0. Setting a Blueprint component property in a commandlet reran the construction script and undid earlier changes.",
        },
        {
          tag: "Unity 6",
          title: "Missing sprite normals and flipX",
          description:
            "Unity sprites carry no normal or tangent vertex data, which broke Lit shading. SG_ExplorerLit sets both in the vertex stage and flips normal X when flipX is active, while ExplorerController mirrors the lantern light's local X and rotation.",
        },
        {
          tag: "Unity 6",
          title: "Vertical FOV and overlay UI camera",
          description:
            "Unity measures FOV vertically, so vertical FOV 23.1 matched Unreal's horizontal 40 at 16:9. Rendering the dialog canvas on its own overlay camera with post-processing off keeps bloom and colour grading from softening the pixel box.",
        },
      ],
    },
    {
      title: "Measured results and open limit",
      content:
        "• Normal-map shading ratio (left light vs right light): 3.8x in Unreal 5.8 and about 4.2x in Unity 6, both above the 1.1 check threshold.\n• Real cast shadow: the floor under the explorer's feet is darker with Cast Shadow on than off in both engines.\n• Pixel UI check: check_fx.py confirmed the dialog box at integer scale 3 with every 3x3 block one colour.\n• Unity tests: 25 EditMode and 3 PlayMode tests pass.\n• Open limit in Unreal: pinning UIScaleCurve to 1.0 keeps 720p crisp, so the dialog box looks small on a 4K screen.",
      type: "callout",
    },
  ],
  gallery: [
    "/projects/hd2d-explorer/unreal-diorama-walk.webp",
    "/projects/hd2d-explorer/unity-diorama-walk.webp",
    "/projects/hd2d-explorer/unreal-dialog.webp",
    "/projects/hd2d-explorer/unity-dialog.webp",
    "/projects/hd2d-explorer/unreal-fx-closeup.webp",
    "/projects/hd2d-explorer/unity-fx-closeup.webp",
    "/projects/hd2d-explorer/light-left.webp",
    "/projects/hd2d-explorer/light-right.webp",
    "/projects/hd2d-explorer/light-top.webp",
    "/projects/hd2d-explorer/light-bottom.webp",
    "/projects/hd2d-explorer/unreal-shadow-on.webp",
    "/projects/hd2d-explorer/unreal-shadow-off.webp",
  ],
  captions: {
    "/projects/hd2d-explorer/unreal-diorama-walk.webp":
      "Unreal 5.8 capture from play.gif showing the pixel-art explorer walking right along the 3D diorama path with lantern light and shadow",
    "/projects/hd2d-explorer/unity-diorama-walk.webp":
      "Unity 6 URP capture from play.gif showing the explorer walking left on the diorama with mirrored lantern light and shadow",
    "/projects/hd2d-explorer/unreal-dialog.webp":
      "Unreal 5.8 scene showing the 9-slice pixel dialog box drawn at exact 3x scale with transparent corners (in Thai)",
    "/projects/hd2d-explorer/unity-dialog.webp":
      "Unity 6 URP scene showing the same 3x pixel dialog box rendered on an overlay camera with post-processing off (in Thai)",
    "/projects/hd2d-explorer/unreal-fx-closeup.webp":
      "Close-up capture from Unreal 5.8 fx.gif at 450 uu showing unlit footstep dust behind the feet and unlit lantern sparkles",
    "/projects/hd2d-explorer/unity-fx-closeup.webp":
      "Close-up capture from Unity 6 fx.gif showing the mirrored explorer walking left with unlit footstep dust and lantern sparkles",
    "/projects/hd2d-explorer/light-left.webp":
      "Unity 6 normal-map test with light from the left illuminating the explorer's backpack and left hat brim",
    "/projects/hd2d-explorer/light-right.webp":
      "Unity 6 normal-map test with light from the right illuminating the explorer's face, scarf, and front",
    "/projects/hd2d-explorer/light-top.webp":
      "Unity 6 normal-map test with light from above illuminating the crown of the hat and shoulders",
    "/projects/hd2d-explorer/light-bottom.webp":
      "Unity 6 normal-map test with light from below illuminating the underside of the hat brim, chin, and backpack",
    "/projects/hd2d-explorer/unreal-shadow-on.webp":
      "Unreal 5.8 shadow check with Cast Shadow on, casting the sprite's shadow onto the dirt path",
    "/projects/hd2d-explorer/unreal-shadow-off.webp":
      "Unreal 5.8 shadow check with Cast Shadow off, showing the same frame without the sprite shadow on the floor",
  },
  noSource: "Private repositories. The method is on the Workflows page.",
};
