import type { Project } from "../projects.ts";

export const synchro: Project = {
  // Facts: GANKSTERPHY/Synchro repo (README.md, SynchroCurrent.ino, dashboard.js, Creation.js, result.js, documentation.html) and inspected app and hardware photos
  slug: "synchro",
  title: "Synchro",
  category: "software-qa",
  tracks: ["fullstack", "uxui"],
  role: "Web backend and Arduino developer",
  team: "4 people",
  myPart: [
    "Wrote C++ firmware on the ESP32 for the four buttons, TFT display rendering, and JSON beatmaps on the microSD card",
    "Built the HTTP handshake, song upload, and score-fetch link between the ESP32 and the web app with a teammate",
  ],
  keyMetric: "ESP32 Controller · 4-Lane Rhythm Game · Web Song Editor",
  architecture:
    "An ESP32 controller drives a 3.2-inch 240x320 TFT LCD, four push buttons, and a microSD reader on a separate HSPI bus. It runs a local WiFiServer on port 80 with mDNS (synchro.local) so the static web app can upload songs, trigger playback, and fetch scores.",
  decisions: [
    {
      decision: "Switch from Arduino UNO R4 to ESP32",
      rationale: "The UNO R4 made combining the TFT screen and web server difficult, while ESP32 had broader libraries and examples for TFT_eSPI, SD, and Wi-Fi.",
    },
    {
      decision: "Keep song picking, beatmap editing, and score history in the web app",
      rationale: "Managing songs and charts in a browser is much easier than on a 240x320 screen, while physical button hits stay fast on the ESP32.",
    },
    {
      decision: "Run the microSD reader on a separate HSPI bus at 5V",
      rationale: "The SD adapter failed to mount on 3V at first. Moving it to 5V and putting it on HSPI pins kept chart reads away from the display pins.",
    },
  ],
  verification: [
    "Tested physical button timing, microSD JSON chart loading, and Wi-Fi web sync on the built ESP32 arcade cabinet",
    "Verified end-to-end song start, browser audio sync after the 3-second countdown, and result display on the web app",
  ],
  thumbnail: "/images/Project/Synchro/preview-gallery.webp",
  heroImage: "/images/Project/Synchro/preview-gallery.webp",
  date: "Sep - Nov 2025",
  tags: ["ESP32", "Arduino", "JavaScript", "Physical Computing", "Rhythm Game", "Web Integration"],
  techStack: ["C++ (Arduino)", "ESP32", "TFT_eSPI", "microSD (SD.h)", "JavaScript", "HTML / CSS", "Figma"],
  summary:
    "A physical rhythm game controller built on an ESP32 with a 3.2-inch TFT screen and four colored buttons, paired with a web app for picking songs and viewing scores. Made for the Physical Computing course at IT KMITL to help students train focused attention away from social media.",
  problem:
    "Short-form social media often breaks students' focus during study and deep work, while standard focus tools are rarely engaging enough to use every day.",
  process:
    "Planned hardware parts -> designed the web UI and brand in Figma -> built the frontend -> wired the ESP32, TFT LCD, SD adapter, and buttons -> wrote the C++ game and JSON song editor -> linked the board to the web app over Wi-Fi.",
  highlights: [
    { label: "Microcontroller", value: "ESP32", detail: "Replaced Arduino UNO R4 for TFT_eSPI, SD, and Wi-Fi support" },
    { label: "Hit Grading", value: "50 / 150 / 400 ms", detail: "Perfect under 50 ms, Great under 150 ms, OK up to 400 ms" },
    { label: "Hardware Setup", value: "3.2-inch TFT + 4 Keys", detail: "240x320 color screen, 4 push buttons, and microSD reader" },
    { label: "Web Sync", value: "HTTP + mDNS", detail: "Browser connects to synchro.local for upload, play, and scores" },
  ],
  sections: [
    {
      title: "Hardware build and wiring fixes",
      subtitle: "From Arduino UNO R4 to a working ESP32 cabinet",
      content:
        "The team started with an Arduino UNO R4, then switched to an ESP32 because combining the display library and web server was much easier on ESP32. The final build sits inside a custom mini arcade box made by teammates, holding an ESP32, a 3.2-inch TFT LCD, a microSD adapter, and four colored push buttons.\n\nWiring took several hardware fixes. The push buttons did not work at first because the breadboard power rail only fed half the board, and the SD card reader only mounted after switching its power from 3V to 5V.",
      image: "/images/Project/Synchro/88.png",
      imageCaption:
        "Documentation page listing the abstract and four hardware parts: ESP32, SD card adapter, four push buttons, and 3.2-inch TFT LCD (in Thai).",
      type: "cards",
      items: [
        {
          tag: "BOARD",
          title: "Move to ESP32",
          description: "Replaced the Arduino UNO R4 so TFT_eSPI, SD.h, WiFi.h, and ESPmDNS could run together.",
        },
        {
          tag: "STORAGE",
          title: "Separate HSPI SD bus",
          description: "Connected the microSD adapter on HSPI (pins 32, 19, 13, 4) with 5V power so card reads stay stable.",
        },
        {
          tag: "POWER",
          title: "Breadboard rail fix",
          description: "Bridged power across both halves of the breadboard so all four INPUT_PULLUP buttons (pins 25, 26, 27, 14) respond.",
        },
        {
          tag: "CONTROLS",
          title: "Four colored buttons",
          description: "Edge detection in C++ checks each press once per lane so holding a button does not trigger extra hits.",
        },
      ],
    },
    {
      title: "Embedded C++ rhythm engine",
      subtitle: "Four falling lanes drawn on a 240x320 TFT screen",
      content:
        "The ESP32 firmware runs a four-state loop: menu, 3-second countdown, gameplay, and results. Every 10 ms during play, it draws all active notes into an 8-bit TFT_eSprite buffer and pushes the full frame to the screen to avoid flicker.\n\nTiming uses millis() against each note's target time from the JSON chart, up to 200 tiles per song. Hits count as Perfect under 50 ms, Great under 150 ms, and OK up to 400 ms; pressing with no note in range or letting a note pass counts as a Miss.",
      image: "/images/Project/Synchro/91.png",
      imageCaption: "Live run showing the laptop web app beside the physical cabinet displaying four falling note lanes on the TFT screen.",
      type: "grid",
      items: [
        {
          tag: "TIMING",
          title: "Four-tier hit window",
          description: "Compares millis() press time to each note: Perfect (<50 ms), Great (<150 ms), OK (<=400 ms), or Miss.",
        },
        {
          tag: "DISPLAY",
          title: "8-bit sprite rendering",
          description: "Draws the four lanes, falling bars, and hit line into a 240x320 TFT_eSprite before pushing each frame.",
        },
        {
          tag: "STATES",
          title: "Four-state game loop",
          description: "Moves cleanly from Waiting to Start, through a 3-second countdown and live play, to the on-device summary.",
        },
        {
          tag: "AUDIO",
          title: "Synced browser audio",
          description: "After /play starts the 3-second countdown on the ESP32, the web app waits 3 seconds and plays the MP3 track.",
        },
      ],
    },
    {
      title: "Web song editor and uploads",
      subtitle: "Creating JSON beatmaps and sending them to microSD",
      content:
        "To avoid hardcoding songs in firmware, the team built a browser Song Creator. A player loads an audio file, places tap or hold notes across a 4-column grid stepped at 200 ms per row, and exports a JSON beatmap.\n\nSong packages (MP3, JSON, and cover image) can be bundled as a ZIP in the dashboard. When a song is not yet on the controller, the browser uploads each file to POST /upload, and the ESP32 writes it to the microSD card in 512-byte buffers.",
      image: "/images/Project/Synchro/86.png",
      imageCaption: "Song Creator web editor with audio upload, four-lane note grid, tap and hold modes, and JSON export.",
      type: "cards",
      items: [
        {
          tag: "EDITOR",
          title: "Four-lane beatmap grid",
          description: "Scrolls with audio playback so creators can click to place tap notes or drag for hold notes.",
        },
        {
          tag: "FORMAT",
          title: "Simple JSON chart",
          description: "Stores song metadata and a sorted array of notes with press time in milliseconds and lane slot (1 to 4).",
        },
        {
          tag: "UPLOAD",
          title: "HTTP to microSD",
          description: "POST /upload sanitizes filenames, creates a song folder, and writes incoming bytes in 512-byte chunks.",
        },
        {
          tag: "LIBRARY",
          title: "Built-in and custom songs",
          description: "Ships with three built-in charts and supports uploading new ZIP song packs from the dashboard.",
        },
      ],
    },
    {
      title: "Local Wi-Fi portal and scores",
      subtitle: "Connecting the web app directly to synchro.local",
      content:
        "The ESP32 joins Wi-Fi, runs a WiFiServer on port 80, and advertises synchro.local through ESPmDNS. The web app checks GET /handshake to verify the connection and list songs on the SD card, storing the device address in a cookie.\n\nWhen a song finishes, the web app redirects to the Game Result page, calls GET /getresult, and computes a weighted accuracy score (OK 0.5, Great 0.8, Perfect 1.0) saved to cookie-based score history.",
      image: "/images/Project/Synchro/92.png",
      imageCaption: "Photo of the Game Result page after a run, showing 38% accuracy and counts for Miss, Okay, Great, and Perfect.",
      type: "grid",
      items: [
        {
          tag: "HANDSHAKE",
          title: "Local mDNS discovery",
          description: "GET /handshake confirms the ESP32 is online, reports SD card status, and returns the song folder list.",
        },
        {
          tag: "PLAYBACK",
          title: "Remote song start",
          description: "GET /play?song=<name> loads the JSON chart from microSD and starts the 3-second countdown on both sides.",
        },
        {
          tag: "SCORING",
          title: "Result and history view",
          description: "GET /getresult returns Miss, OK, Great, and Perfect counts, which the browser grades and stores in cookies.",
        },
        {
          tag: "TEAM SPLIT",
          title: "Four-person team build",
          description: "Two members handled ESP32 firmware and the web backend link, while two built the web frontend, poster, and cabinet.",
        },
      ],
    },
    {
      title: "Known limits",
      subtitle: "Trade-offs noted in the project repository",
      content:
        "• Audio plays from the browser instead of the ESP32 hardware because audio module limits blocked direct on-board playback.\n• The firmware parses up to 200 notes per JSON chart (MAX_TILES = 200) and treats hold notes as tap presses on the device.\n• Score updates are fetched after a song ends rather than streamed live, and score history is stored in browser cookies.",
      image: "/images/Project/Synchro/84.webp",
      imageCaption: "Connect to ESP32 dialog shown on the web app before the browser completes the handshake.",
      type: "callout",
    },
  ],
  result:
    "Built and demonstrated a working ESP32 rhythm controller with a 3.2-inch TFT screen, four push buttons, microSD beatmap storage, and a Wi-Fi web app for song editing and score tracking for Physical Computing 2025 at IT KMITL.",
  gallery: [
    "/images/Project/Synchro/preview-gallery.webp",
    "/images/Project/Synchro/84.webp",
    "/images/Project/Synchro/86.png",
    "/images/Project/Synchro/87.webp",
    "/images/Project/Synchro/88.png",
    "/images/Project/Synchro/91.png",
    "/images/Project/Synchro/92.png",
  ],
  captions: {
    "/images/Project/Synchro/preview-gallery.webp":
      "Synchro web home page showing the physical mini arcade cabinet next to the project introduction (in Thai).",
    "/images/Project/Synchro/84.webp":
      "Connect to ESP32 dialog shown on the web app before the browser completes the handshake.",
    "/images/Project/Synchro/86.png":
      "Song Creator web editor with audio upload, four-lane note grid, tap and hold modes, and JSON export.",
    "/images/Project/Synchro/87.webp":
      "Game Result page before a run, showing score percentage, four judgement counters, and score history.",
    "/images/Project/Synchro/88.png":
      "Documentation page listing the abstract and four hardware parts: ESP32, SD card adapter, four push buttons, and 3.2-inch TFT LCD (in Thai).",
    "/images/Project/Synchro/91.png":
      "Live run showing the laptop web app beside the physical cabinet displaying four falling note lanes on the TFT screen.",
    "/images/Project/Synchro/92.png":
      "Photo of the Game Result page after a run, showing 38% accuracy and counts for Miss, Okay, Great, and Perfect.",
  },
  liveUrl: "https://ganksterphy.github.io/Synchro/",
  videoUrl: "https://www.youtube.com/watch?v=TF4fjew09xc",
  githubUrl: "https://github.com/GANKSTERPHY/Synchro",
};
