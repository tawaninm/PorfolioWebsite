import type { Project } from "../projects.ts";

export const redbullF1Verstappen: Project = {
  // Facts: RedBull-F1-Web DESIGN.md, index.html, main.js, three-exploded.js, style.css, package.json, extract_frames.py, generate_veo.py, IG_Post_RedBull_F1.md, and live site capture on 2026-12-17
  slug: "redbull-f1-verstappen",
  title: "Red Bull F1 3D Web Experience",
  category: "game-interactive",
  tracks: ["fullstack", "uxui"],
  role: "Front-end design and direction, built with AI coding agents",
  team: "Solo, with AI coding agents",
  myPart: [
    "Chose the dark visual style, scroll pacing and lighting for the page",
    "Directed Antigravity agents to write the HTML, CSS, JavaScript and Three.js code",
    "Generated the track video clips with Google Flow and Veo 3.1",
    "Debugged phone layout collapse, text overflow and scroll pinning bugs",
  ],
  keyMetric: "3D RB19 Model · 192 Video Frames · 5 Spec Cards",
  architecture:
    "Single-page Vite app in vanilla HTML, CSS and JavaScript with no CSS framework. Lenis smooth scrolling drives GSAP ScrollTrigger timelines for a 192-frame 2D canvas, a pinned horizontal timeline and a Three.js WebGL scene holding the RB19 model, paired with Web Audio API sound effects.",
  decisions: [
    {
      decision: "Extract 192 JPEG frames instead of scrubbing a raw MP4 video",
      rationale: "Seeking an MP4 directly on scroll can stutter in browsers. A Python OpenCV script exports 1280x720 frames at 80% JPEG quality so GSAP draws each frame onto a 2D canvas.",
    },
    {
      decision: "Render the Three.js scene only when the 3D canvas is visible",
      rationale: "The animation loop skips renderer.render while the user reads the 2D sections above. Combined with disabled antialiasing, a 1.2 desktop pixel ratio cap and two simple lights, this cuts GPU load.",
    },
    {
      decision: "Compute outward explosion vectors from each mesh position",
      rationale: "On load, the script saves every mesh position in the GLB file and computes a vector away from the car center. GSAP then moves all meshes outward on scroll without hand-animating each part.",
    },
    {
      decision: "Replace CSS sticky pinning with GSAP Pinning on mobile",
      rationale: "Narrow phone screens hit Flexbox collapse, text overflow and broken CSS sticky behavior. Switching to GSAP Pinning and responsive media queries at 900 px fixed layout stability and hid dense card copy on phones.",
    },
  ],
  verification: [
    "Tested the live site on 17 December 2026 in headless Chromium at 1440x900 and 390x844",
    "Verified start screen, intro skip, RB19 GLB preloader, 2D canvas scrub, film roll, 3D HUD cards, exploded view and footer",
    "Frame rate has not been benchmarked across different devices",
  ],
  thumbnail: "/projects/redbull/hero.webp",
  heroImage: "/projects/redbull/hero.webp",
  date: "2026",
  tags: ["Three.js", "WebGL", "GSAP ScrollTrigger", "Lenis", "Google Veo 3.1", "Responsive Design"],
  techStack: [
    "Three.js",
    "WebGL",
    "GSAP (ScrollTrigger)",
    "Lenis",
    "Vanilla JavaScript",
    "HTML / CSS",
    "Vite",
    "Web Audio API",
    "Python (OpenCV)",
    "Google Flow (Veo 3.1)",
    "Antigravity",
  ],
  summary:
    "A scroll-driven 3D fan website for Oracle Red Bull Racing and Max Verstappen, built with Three.js, GSAP ScrollTrigger and Google Veo 3.1. Readers move from a start screen through scrubbed track footage, career milestones and a 3D RB19 car that splits apart into floating parts as they scroll.",
  problem:
    "Most motorsport fan pages use static 2D layouts that do not let readers inspect the car in 3D. Putting a 54.5 MB 3D model, video frame scrubbing and oversized display type onto one page also broke mobile layouts with Flexbox collapse, overflowing text and failing sticky pins.",
  process:
    "Visual tokens and dark palette -> Veo 3.1 clip and 192-frame export -> standalone exploded-view prototype -> full GSAP and Lenis page -> GPU cuts and mobile responsive fixes.",
  result:
    "Delivered: a live interactive site deployed on Vercel with an intro sequence, a 192-frame 2D scrub section, a pinned film-roll timeline, a 3D RB19 exploded view with 5 spec cards, Web Audio sound design and a 390 px phone layout.\nUnmeasured: frame rate on different laptops and phones has not been benchmarked.",
  highlights: [
    { label: "3D car model", value: "RB19 GLB", detail: "Auto-scaled and split by mesh on scroll" },
    { label: "Scrubbed video", value: "192 frames", detail: "1280x720 JPEGs exported from Veo 3.1" },
    { label: "3D HUD cards", value: "5 parts", detail: "Front wing, suspension, engine, floor, DRS" },
    { label: "Scene lights", value: "2 lights", detail: "Cut from 4 in the prototype to lower GPU load" },
  ],
  sections: [
    {
      title: "My part and AI tools",
      subtitle: "Solo creative front-end project built with Antigravity and Google Flow",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Direction and fixes",
          description:
            "• Set the dark navy, red and gold visual system\n• Chose the scroll pace, camera stops and lighting balance\n• Generated the track footage with Google Flow and Veo 3.1\n• Debugged phone layout collapse, overflow and scroll pins",
        },
        {
          tag: "AI agents",
          title: "Code and scaffolding",
          description:
            "• Antigravity wrote the HTML, CSS, JavaScript and Three.js files\n• Built a standalone exploded-view prototype before merging into the main page\n• Updated CSS media queries and GSAP timelines during mobile debugging",
        },
      ],
    },
    {
      title: "How the 3D car splits apart",
      subtitle: "Three.js scene and GSAP ScrollTrigger camera choreography",
      content:
        "The page loads the RB19 GLB model with GLTFLoader, centers it with a bounding box and scales it to 6 units. On load, main.js saves each mesh position and calculates an outward vector 3 to 5 units from the center with a slight upward offset. As the reader scrolls, GSAP zooms into the front wing and power unit, shows all 5 spec cards, pulls the camera back, pushes every mesh outward and spins the car 360 degrees in front of a giant RB19 title.",
      image: "/projects/redbull/rb19-hud-cards.webp",
      imageCaption: "Assembled 3D RB19 model surrounded by all five engineering HUD cards before the exploded view begins.",
      type: "grid",
      items: [
        {
          tag: "Explosion math",
          title: "Per-mesh outward vectors",
          description: "Every mesh moves along its normalized vector from the local origin, avoiding manual animation for individual parts.",
        },
        {
          tag: "GPU guard",
          title: "Render only when visible",
          description: "The animation loop checks canvas opacity and skips Three.js rendering while the user reads the 2D sections above.",
        },
        {
          tag: "Prototype to live",
          title: "Simpler scene lighting",
          description: "Cut lighting from four lights in three-exploded.js down to one ambient light and one directional light in main.js.",
        },
        {
          tag: "Pixel cap",
          title: "Lower render cost",
          description: "Disables antialiasing, caps pixel ratio at 1.2 on desktop and 1 on phones, and turns shadows off below 768 px.",
        },
      ],
    },
    {
      title: "Scroll video and page audio",
      subtitle: "Frame sequence scrubbing and Web Audio synthesis",
      content:
        "After the start screen and intro video, the page pins a 1280x720 2D canvas driven by GSAP ScrollTrigger. A Python OpenCV script extracted 192 JPEG frames from the Veo 3.1 clip so scrolling scrubs frames smoothly. Audio starts on the first click, crossfading intro music into a quiet background track while a Web Audio API 45 Hz sawtooth rumble scales with scroll depth.",
      image: "/projects/redbull/veo-scroll.webp",
      imageCaption: "Pinned 2D canvas scrubbing through 192 Veo 3.1 frames behind the Relentless Pursuit glass overlay.",
      type: "cards",
      items: [
        {
          tag: "OpenCV",
          title: "192 extracted frames",
          description: "extract_frames.py resizes the Veo 3.1 video to 1280x720 at 80% JPEG quality and writes the frame count to config.json.",
        },
        {
          tag: "Web Audio API",
          title: "Scroll-linked bass rumble",
          description: "A 45 Hz sawtooth wave passes through a 200 Hz low-pass filter and rises up to 0.15 volume as the page scrolls down.",
        },
        {
          tag: "UI feedback",
          title: "Hover tone and mute",
          description: "Buttons and nav links trigger a 0.05-second sine sweep from 1200 Hz to 300 Hz, with a mute toggle fixed at bottom right.",
        },
      ],
    },
    {
      title: "Fixing mobile layout and pins",
      subtitle: "Vanilla CSS tokens, horizontal film roll and phone layout rules",
      content:
        "Opening the desktop design on a phone caused Flexbox containers to collapse, oversized headings to overflow and CSS sticky sections to fail. The fix moved pinning to GSAP ScrollTrigger and added a 900 px responsive stylesheet that hides the custom cursor, stacks spec cards in one column and trims HUD cards to titles only.",
      image: "/projects/redbull/rb19-explode-full.webp",
      imageCaption: "Fully exploded 3D RB19 car floating in side profile in front of the giant RB19 background watermark.",
      type: "grid",
      items: [
        {
          tag: "Visual system",
          title: "Dark pitwall palette",
          description: "Vanilla CSS variables define deep navy (#0a1024), carbon black (#050814), red (#e01020) and gold (#f1c40f) with Righteous and Montserrat fonts.",
        },
        {
          tag: "Film roll",
          title: "Pinned horizontal timeline",
          description: "GSAP pins the career strip and moves six frames from 2003 to 2024 horizontally as the user scrolls down.",
        },
        {
          tag: "Phone layout",
          title: "Compact mobile controls",
          description: "Below 900 px, nav links hide, spec cards stack vertically and the five 3D HUD cards drop body copy so the car stays visible.",
        },
      ],
    },
    {
      title: "Known limits",
      content:
        "• The RB19 GLB file is 54.5 MB without Draco compression, so the first visit takes time to load on slower connections.\n• Frame rate and memory use have not been benchmarked across different phones or laptops.\n• Header and hero buttons such as Discover More, Explore The Car, Watch Highlights and Join The Team are decorative and do not navigate.",
      type: "callout",
    },
  ],
  gallery: [
    "/projects/redbull/start-screen.webp",
    "/projects/redbull/hero.webp",
    "/projects/redbull/veo-scroll.webp",
    "/projects/redbull/rb19-specs.webp",
    "/projects/redbull/career-timeline.webp",
    "/projects/redbull/rb19-hud-cards.webp",
    "/projects/redbull/rb19-explode-early.webp",
    "/projects/redbull/rb19-explode-mid.webp",
    "/projects/redbull/rb19-explode-full.webp",
    "/projects/redbull/footer.webp",
    "/projects/redbull/mobile-hero.webp",
    "/projects/redbull/mobile-driver-profile.webp",
  ],
  captions: {
    "/projects/redbull/start-screen.webp": "Opening start screen with the System Ready heading, Start Engine button and headphone notice.",
    "/projects/redbull/hero.webp": "Desktop hero screen showing the navigation bar, Max Verstappen title and Red Bull racing car artwork.",
    "/projects/redbull/veo-scroll.webp": "Pinned 2D canvas scrubbing through 192 Veo 3.1 frames behind the Relentless Pursuit glass overlay.",
    "/projects/redbull/rb19-specs.webp": "RB19 specification section listing the Honda RBPTH001 power unit, 798 kg minimum weight and 21-of-22 season win rate.",
    "/projects/redbull/career-timeline.webp": "Pinned horizontal film-roll career timeline showing frames from 2003 to 2016.",
    "/projects/redbull/rb19-hud-cards.webp": "Assembled 3D RB19 model surrounded by all five engineering HUD cards before the exploded view begins.",
    "/projects/redbull/rb19-explode-early.webp": "Early stage of the scroll-driven explosion as the tires, front wing and bodywork begin to separate.",
    "/projects/redbull/rb19-explode-mid.webp": "Mid-spin three-quarter view showing the separated RB19 meshes floating apart in the WebGL scene.",
    "/projects/redbull/rb19-explode-full.webp": "Fully exploded 3D RB19 car floating in side profile in front of the giant RB19 background watermark.",
    "/projects/redbull/footer.webp": "Page footer with the Ready To Race call to action, TowoUX credit and unofficial portfolio disclaimer.",
    "/projects/redbull/mobile-hero.webp": "Opening hero view rendered on a 390x844 phone screen with simplified navigation.",
    "/projects/redbull/mobile-driver-profile.webp": "Driver quote and portrait section with signature overlay stacked vertically on a 390x844 phone screen.",
  },
  liveUrl: "https://redbull-f1-verstappen.vercel.app/",
  noSource: "No public repository.",
};
