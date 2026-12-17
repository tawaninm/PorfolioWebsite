import type { Project } from "../projects.ts";

export const cameraBackrExit: Project = {
  // Facts: ProjectAnimation README.md, Tawan/README.md, Final_Document_CameraBackRExit.md, scripts/pipeline/*, git log, and course slides (checked 2026-12-17)
  slug: "camera-backr-exit",
  title: "CameraBackRExit",
  category: "game-interactive",
  tracks: ["uxui"],
  role: "3D modeler, lighting, Backrooms animator, and Maya pipeline scripts (with AI coding agents)",
  team: "3 people",
  myPart: [
    "Built the monster (Buff Blobbell): cleaned and reduced a Meshy AI base mesh in Maya, painted textures in Blender, and rigged it in Mixamo",
    "Modeled the Backrooms corridor kit, wooden desk, armchair, exit door, vents, power sockets, and camcorder prop in Maya",
    "Set up Arnold aiStandardSurface materials and 54 ceiling area lights with a master exposure controller and a MEL flicker expression",
    "Animated and rendered all 17 Backrooms shots (storyboard Frames 5 to 14, 1,152 frames / 48 seconds at 24 fps), including the chase and floor-hole escape",
    "Wrote Python (mayapy) scripts with AI coding agents to build shot scenes, bake Mixamo clips, run 59 shot checks, and batch render in Arnold",
  ],
  videoUrl: "https://www.youtube.com/watch?v=aSyn0wdezWo",
  keyMetric: "1m 25s Short (2,063 Frames) · 17 Backrooms Shots · 59/59 Pipeline Checks",
  architecture:
    "Three separate Autodesk Maya environments (Bedroom, Backrooms, Train Station) built in centimeter scale and rendered at 1920x1080, 24 fps. In the Backrooms segment, Python scripts run under mayapy to open backup scenes, load relative references for Charlie (41-joint Mixamo rig), the monster, and the corridor set, bake Mixamo clips, apply lighting presets, and render through Arnold.",
  decisions: [
    {
      decision: "Expand the Backrooms act from 10 shots to 17 shots",
      rationale:
        "Instructor feedback asked for stronger pacing and exploration. Adding 7 shots (05b, 06b, 09b, 09c, 13b, 13c, 14a) and extending Shots 09, 10, and 12 grew the Backrooms sequence from 24 seconds to 48 seconds.",
    },
    {
      decision: "Drive all 54 ceiling lights from one master node and a MEL flicker script",
      rationale:
        "Shots 05 to 09 needed steady light while Shots 10 to 14 needed flickering panels during the monster encounter. Linking lights to LIGHT_MASTER let each shot switch presets without editing 54 lamps by hand.",
    },
    {
      decision: "Use Maya Hardware 2.0 for timing checks and Arnold for final frames",
      rationale:
        "Arnold renders took minutes per frame on CPU, while Hardware 2.0 rendered about one frame per second. Splitting previews from final beauty renders let us fix camera framing and pacing first.",
    },
    {
      decision: "Keep every shot rebuildable from backups with automated Python checks",
      rationale:
        "When the team swapped Charlie to a new 41-joint Mixamo rig, scripts updated all 17 shot files and ran 59 checks for cameras, frame ranges, mesh counts, and foot-sliding speed.",
    },
  ],
  verification: [
    "Automated test_story_shots.py passed 59/59 checks across all 17 Backrooms shots (relative Charlie v2 rig, cameras, frame counts, 18 meshes, walk speed within 10% of clip root speed, shared chase path)",
    "Submitted cut checked with ffprobe: 1920x1080, 24 fps, 2,063 frames (86 seconds). The cut on YouTube runs 87 seconds",
    "Backrooms sequence Backrooms_Full_Render.mp4 verified with ffprobe: 1920x1080, 24 fps, 1,152 frames (48.0 seconds)",
    "Fixed Monster T-pose bug in Shots 12 and 13 by detaching referenced animation curves before baking",
  ],
  thumbnail: "/projects/camera-backr-exit/chase-corridor.webp",
  heroImage: "/projects/camera-backr-exit/chase-corridor.webp",
  date: "Sep - Oct 2026",
  tags: ["3D Animation", "Autodesk Maya", "Arnold", "Lighting", "Python Pipeline"],
  techStack: ["Autodesk Maya", "Arnold (MtoA)", "Blender", "Mixamo", "Python (mayapy)", "MEL", "FFmpeg"],
  summary:
    "A 1 minute 25 second 3D animated horror short made by three students for the Computer Graphics and Animation course at KMITL. A character falls through a bedroom wall into the Backrooms, flees a monster down yellow corridors, and drops into a looping subway station.",
  problem:
    "Three students had to combine three different environments and three characters into one short film in centimeter scale, keep lighting and shaders consistent across parts, and still deliver 17 rendered Backrooms shots after a late rig swap and pacing expansion.",
  process:
    "20-frame storyboard -> Gemini character references -> 3D modeling and Mixamo rigging -> Backrooms Arnold lighting -> Python shot assembly and 59 checks -> 1080p Arnold renders and final sound edit.",
  result:
    "Delivered: a 1 minute 25 second Full HD (1920x1080, 24 fps, 2,063 frames) animated short with sound effects and end credits for the course Computer Graphics and Animation.\nMy segment: 17 Backrooms shots totaling 48.0 seconds (1,152 frames), passing all 59 checks in test_story_shots.py.",
  highlights: [
    { label: "Final runtime", value: "1m 25s", detail: "2,063 frames at 1920x1080, 24 fps" },
    { label: "My shots", value: "17 shots", detail: "48.0 s (1,152 frames) in the Backrooms" },
    { label: "Ceiling lights", value: "54 lights", detail: "Arnold area lights on one master node" },
    { label: "Shot checks", value: "59 / 59", detail: "Automated mayapy validation script" },
  ],
  sections: [
    {
      title: "Team split and AI tools",
      subtitle: "Three-person course team with clear ownership and open AI disclosure",
      type: "grid",
      items: [
        {
          tag: "My part",
          title: "Monster, Backrooms, and chase",
          description:
            "Built the monster model and rig, the modular Backrooms corridor and props, the 54-light Arnold setup, all 17 Backrooms shots (Frames 5 to 14), and the Python shot pipeline.",
        },
        {
          tag: "Teammates",
          title: "Bedroom and subway acts",
          description:
            "One teammate modeled Charlie, built the bedroom and furniture, and animated Frames 1 to 4. The other modeled the old man, built the subway station, and animated Frames 15 to 20.",
        },
        {
          tag: "AI tools",
          title: "References, base mesh, and scripts",
          description:
            "Gemini generated character turnaround references for the monster and the other characters. Meshy AI generated the initial monster base mesh before cleanup in Maya and painting in Blender. Claude helped write the mayapy shot, lighting, and test scripts.",
        },
      ],
    },
    {
      title: "Storyboard to final Backrooms shots",
      subtitle: "Frames 5 to 14 expanded into 17 rendered shots",
      content:
        "The team planned 20 storyboard frames across three acts. After instructor feedback on pacing, I expanded the Backrooms act from 10 shots (24 seconds) to 17 shots (48 seconds), covering the fall through the wall, picking up the video camera, exploring the yellow hallway, seeing the DON'T RUN warning, the chase, and jumping down the floor hole.",
      image: "/projects/camera-backr-exit/storyboard-vs-final.webp",
      imageCaption: "Storyboard sketches for Frames 7 to 12 placed next to their rendered Backrooms shots (in Thai).",
      type: "text",
    },
    {
      title: "Building and rigging the monster",
      subtitle: "From Gemini reference sheet to animated chase rig",
      image: "/projects/camera-backr-exit/monster-rig.webp",
      imageCaption: "Maya Outliner and viewport showing the monster wireframe bound to a Mixamo skeleton.",
      type: "grid",
      items: [
        {
          title: "Turnaround reference",
          description:
            "Generated front, back, and side reference views of Buff Blobbell with Gemini to lock proportions before 3D work.",
        },
        {
          title: "Mesh cleanup and paint",
          description:
            "Started from a Meshy AI base mesh, reduced and cleaned the geometry in Maya to 175 to 180 cm tall, and painted surface textures in Blender.",
        },
        {
          title: "Mixamo rig and clips",
          description:
            "Bound the mesh to a full-body Mixamo skeleton and baked stalking, roaring, and chase run clips into Shots 10, 12, and 13.",
        },
      ],
    },
    {
      title: "Modular Backrooms set and lighting",
      subtitle: "Yellow monochromatic palette with 54 Arnold area lights",
      image: "/projects/camera-backr-exit/backrooms-lighting.webp",
      imageCaption: "Maya workspace showing the Outliner list of fluorescent Arnold Area Lights, viewport render, and exposure settings.",
      type: "grid",
      items: [
        {
          title: "Modular corridor kit",
          description:
            "Built snapping 200x300 cm wall panels, 60x60 cm pillars, baseboards, and a 60x60 cm acoustic ceiling tile grid in centimeter scale.",
        },
        {
          title: "Furniture and props",
          description:
            "Modeled the three-drawer wooden desk, 90s armchair, fluorescent fixtures, exit door with red EXIT sign, wall vents, power sockets, and the handheld camcorder.",
        },
        {
          title: "Arnold PBR shaders",
          description:
            "Used aiStandardSurface across all props: rough water-stained wallpaper (0.70), damp carpet with sheen (0.90 roughness, 0.3 sheen), walnut desk wood, rusted metal camcorder, and emissive lamps.",
        },
        {
          title: "Fluorescent light rig",
          description:
            "Connected 54 ceiling aiAreaLight panels to LIGHT_MASTER at 4000K to 4200K fluorescent warmth, with a MEL noise expression flickering Panels 04 and 05 during the chase.",
        },
      ],
    },
    {
      title: "Automated Maya shot pipeline",
      subtitle: "Repeatable scene builds and 59 automated checks",
      content:
        "Because 17 shots shared the same corridor and rigs, hand-editing each Maya file broke easily whenever a character changed. With AI coding agents, I wrote Python scripts for mayapy to rebuild shots from backups, swap Charlie to the 41-joint Mixamo v2 rig using relative paths, hide 93 desk faces that blocked the Shot 08 pickup camera, fix a referenced-curve T-pose bug on the monster, and check every shot automatically before batch rendering.",
      image: "/projects/camera-backr-exit/backrooms-set.webp",
      imageCaption: "Final Arnold frame from Shot 09 showing the modular Backrooms corridor, ceiling grid, air vents, and wallpaper.",
      type: "text",
    },
    {
      title: "Known limits",
      content:
        "• Stylized cartoon characters (Charlie and Old Man) sit next to realistic Backrooms textures, so the visual styles only partly match even after tuning shader roughness.\n• Most character body motion comes from baked Mixamo clips rather than hand-keyed animation cycles.\n• Final Arnold renders took minutes per frame on CPU, which limited how many full lighting iterations we could re-render before the deadline.\n• The Maya binary scenes, 4K textures, and render frames are course files too large to host in a public code repository.",
      type: "callout",
    },
  ],
  gallery: [
    "/projects/camera-backr-exit/chase-corridor.webp",
    "/projects/camera-backr-exit/storyboard-vs-final.webp",
    "/projects/camera-backr-exit/monster-reference.webp",
    "/projects/camera-backr-exit/monster-model.webp",
    "/projects/camera-backr-exit/monster-rig.webp",
    "/projects/camera-backr-exit/backrooms-set.webp",
    "/projects/camera-backr-exit/backrooms-lighting.webp",
    "/projects/camera-backr-exit/final-fall-entry.webp",
    "/projects/camera-backr-exit/final-dont-run.webp",
    "/projects/camera-backr-exit/final-monster-turn.webp",
    "/projects/camera-backr-exit/final-monster-charge.webp",
    "/projects/camera-backr-exit/final-floor-hole.webp",
  ],
  captions: {
    "/projects/camera-backr-exit/chase-corridor.webp":
      "Final Arnold frame from Shot 13c showing Charlie running down the Backrooms hallway with the monster behind.",
    "/projects/camera-backr-exit/storyboard-vs-final.webp":
      "Storyboard sketches for Frames 7 to 12 placed next to their rendered Backrooms shots (in Thai).",
    "/projects/camera-backr-exit/monster-reference.webp":
      "Front, back, and side turnaround reference views of the monster generated with Gemini before 3D modeling.",
    "/projects/camera-backr-exit/monster-model.webp":
      "Textured 3D monster model in T-pose after mesh cleanup in Maya and painting in Blender.",
    "/projects/camera-backr-exit/monster-rig.webp":
      "Maya Outliner and viewport showing the monster wireframe bound to a Mixamo skeleton.",
    "/projects/camera-backr-exit/backrooms-set.webp":
      "Final Arnold frame from Shot 09 showing the modular Backrooms corridor, ceiling grid, air vents, and wallpaper.",
    "/projects/camera-backr-exit/backrooms-lighting.webp":
      "Maya workspace showing the Outliner list of fluorescent Arnold Area Lights, viewport render, and exposure settings.",
    "/projects/camera-backr-exit/final-fall-entry.webp":
      "Final Arnold frame from Shot 05 as Charlie lands on the yellow carpet after falling through the bedroom wall.",
    "/projects/camera-backr-exit/final-dont-run.webp":
      "Final Arnold frame from Shot 11 showing Charlie pausing next to the red DON'T RUN warning on the wall.",
    "/projects/camera-backr-exit/final-monster-turn.webp":
      "Final Arnold frame from Shot 12 using a tilted Dutch-angle camera as Charlie turns to face the monster.",
    "/projects/camera-backr-exit/final-monster-charge.webp":
      "Final Arnold frame from Shot 13 showing the monster charging down the corridor during the chase.",
    "/projects/camera-backr-exit/final-floor-hole.webp":
      "Final Arnold frame from Shot 14 as Charlie crouches at the dark floor hole before jumping down.",
  },
  noSource: "Course Maya scenes, 4K texture maps, and rendered image sequences are too large to publish in a public repository.",
};
