import type { Project } from "../projects.ts";

export const driveKmitl: Project = {
  // Facts: DriveChat@kmitl PSCP report PDF (Term 1, 2024), ProJect3K/DriveChat-kmitl repo (main.py, drch/app/components/JoinChat.js, ChatRoom.js, page.js, README.md), and inspected app screenshots
  slug: "drive-kmitl",
  title: "Drive@KMITL",
  category: "software-qa",
  tracks: ["fullstack"],
  role: "Backend developer",
  team: "5 people",
  myPart: [
    "Wrote about half of the FastAPI backend (50% in the project report), covering rooms and chat over WebSocket",
    "Wrote 40% of the project report and documentation, and helped with minor frontend tasks (5%)",
  ],
  keyMetric: "4 Vehicle Sizes · FastAPI WebSocket · 3-Minute Room Timer",
  architecture:
    "Next.js 14 and Tailwind CSS frontend connected over REST and WebSockets to a Python FastAPI server. An in-memory ConnectionManager tracks active sockets, usernames, room capacities, and per-room asyncio timers.",
  decisions: [
    {
      decision: "Track room capacity and countdowns on the FastAPI server",
      rationale: "Checking seat limits and running the 3-minute transition timer in ConnectionManager keeps room counts and stop moves consistent for everyone connected.",
    },
    {
      decision: "Delete empty user rooms immediately on disconnect",
      rationale: "When the last person leaves a normal room, the server cancels its timer and removes it from memory, while keeping the two built-in stop rooms open.",
    },
  ],
  verification: [
    "Tested multi-client WebSocket chat, Driver room creation, Passenger random join, and timed moves to Ped Pong in the browser",
    "Verified capacity checks when a room is full and room removal when the last user leaves",
  ],
  thumbnail: "/images/Project/Drive@KMITL/preview-gallery.png",
  heroImage: "/images/Project/Drive@KMITL/preview-gallery.png",
  date: "Sep - Nov 2024",
  tags: ["Next.js", "FastAPI", "WebSocket", "Tailwind CSS", "Full-Stack", "Real-Time"],
  techStack: ["FastAPI (Python)", "WebSocket", "Pydantic", "Next.js 14", "Tailwind CSS", "Figma"],
  summary:
    "An anonymous campus chat web app built for the PSCP course at KMITL, themed as riding vehicles through campus stops. Users pick a Driver or Passenger role, choose one of four vehicle sizes, and move together to the Ped Pong stop when the room timer ends.",
  problem:
    "Students who want to vent or talk openly with strangers often worry about being judged by people they know, while plain random chat rooms feel repetitive without shared context.",
  process:
    "Planned chat features -> designed screens in Figma -> built the FastAPI REST and WebSocket backend -> connected the Next.js frontend and vehicle videos -> added timed room moves and room cleanup.",
  highlights: [
    { label: "Vehicle Tiers", value: "4 Sizes", detail: "Bicycle (2), Taxi (4), Songthaew (10), EV / Minibus (15)" },
    { label: "Backend Protocol", value: "FastAPI + WebSocket", detail: "REST for room setup and WebSocket for live chat" },
    { label: "User Roles", value: "Driver & Passenger", detail: "Drivers create rooms; Passengers join an open room at random" },
    { label: "Timed Stops", value: "3-Minute Cycle", detail: "Server warns at 20 seconds left, then moves users to Ped Pong" },
  ],
  sections: [
    {
      title: "Campus ride chat concept",
      subtitle: "Turning anonymous student chat into a shared ride",
      content:
        "The team built DriveChat@kmitl as a Year 1 project for Problem Solving and Computer Programming at IT KMITL. Instead of a plain chat box, each room acts like a campus vehicle with its own seat limit and looping 2D animation.\n\nUsers pick a temporary username with no login or profile history. Drivers open new rooms, and Passengers join a matching room at random.",
      image: "/images/Project/Drive@KMITL/gallery2.png",
      imageCaption: "Passenger view showing random room join for a Songthaew and the notice shown when no Taxi room is open.",
      type: "cards",
      items: [
        {
          tag: "ANONYMOUS",
          title: "Temporary usernames",
          description: "Users type any nickname to join a room without creating an account or saving chat history.",
        },
        {
          tag: "ROLES",
          title: "Driver and Passenger split",
          description: "Only Drivers can call POST /rooms to open a room. Passengers call GET /rooms/random to enter an open vehicle.",
        },
        {
          tag: "ANIMATIONS",
          title: "Vehicle and stop videos",
          description: "Each room plays a looping 2D animation for its vehicle (bike, taxi, songthaew, EV bus) or the Ped Pong duck pond.",
        },
        {
          tag: "TRANSITIONS",
          title: "Timed move to Ped Pong",
          description: "After 3 minutes, the server moves everyone in the room to the Ped Pong stop. Typing /return moves a user back.",
        },
      ],
    },
    {
      title: "FastAPI and WebSocket backend",
      subtitle: "In-memory room router built with FastAPI and asyncio",
      content:
        "The backend lives in main.py and uses FastAPI, Pydantic, and asyncio. A ConnectionManager class stores active WebSocket connections, usernames, room settings, and background transition timers in Python dictionaries.\n\nClients create or find a room over HTTP, then connect to /ws/{room_id}/{username}. The server sends plain text messages for chat, join or leave notices, active user counts, and ROOM_CHANGE commands.",
      image: "/images/Project/Drive@KMITL/gallery3.png",
      imageCaption: "Driver view for creating a new room by entering a room name and picking a vehicle capacity.",
      type: "grid",
      items: [
        {
          tag: "ROUTER",
          title: "ConnectionManager hub",
          description: "Tracks active sockets and usernames per room and broadcasts each message to everyone in that room.",
        },
        {
          tag: "ENDPOINTS",
          title: "REST plus WebSocket",
          description: "POST /rooms creates a vehicle room, GET /rooms/random picks an open room, and /ws/{room_id}/{username} handles live chat.",
        },
        {
          tag: "CORS",
          title: "Cross-origin setup",
          description: "CORSMiddleware lets the Next.js frontend talk to the FastAPI server and blocks wildcard origins in production.",
        },
        {
          tag: "CLEANUP",
          title: "Empty room removal",
          description: "When the last user disconnects from a normal room, the server cancels its timer and deletes the room from memory.",
        },
      ],
    },
    {
      title: "Vehicle limits and room flow",
      subtitle: "Four seat capacities and automatic stop transitions",
      content:
        "The team set four room capacities based on familiar campus rides: Bicycle (2), Taxi (4), Songthaew (10), and EV / Minibus (15). Before accepting a socket, ConnectionManager checks that the room exists and still has an open seat.\n\nTwo built-in rooms, ped_pong and duck_pond, stay open with a 15-person limit. Normal rooms start a 3-minute asyncio timer on creation, warn users 20 seconds before arrival, and move the group to ped_pong.",
      image: "/images/Project/Drive@KMITL/gallery4.png",
      imageCaption: "Live driving chat room with the songthaew animation, countdown timer to Ped Pong, user count, and chat messages (in Thai).",
      type: "cards",
      items: [
        {
          tag: "SMALL",
          title: "Bicycle (2) and Taxi (4)",
          description: "Made for one-on-one or small-group chats. Extra users are blocked once the seat limit is reached.",
        },
        {
          tag: "GROUP",
          title: "Songthaew (10) and EV Bus (15)",
          description: "Larger shared rooms for open group talk, paired with looping vehicle animations on the left panel.",
        },
        {
          tag: "STOPS",
          title: "Built-in stop rooms",
          description: "ped_pong acts as the timed transit stop, and users can type /return to go back to their previous room.",
        },
        {
          tag: "TEAM SPLIT",
          title: "Five-person team delivery",
          description: "The team split frontend, backend, and documentation. I wrote 50% of the backend, 40% of the report, and 5% of the frontend.",
        },
      ],
    },
    {
      title: "Known limits",
      subtitle: "What stayed unfinished in the course build",
      content:
        "• Room state lives in Python memory only, so restarting the server clears all active rooms and chat messages.\n• Planned room mini-games were not finished, and only the Ped Pong transit stop is wired into the automatic move flow.\n• The client timer in ChatRoom.js counts down from 120 seconds while the server transition timer runs for 180 seconds, so the two can drift.",
      image: "/images/Project/Drive@KMITL/gallery5.png",
      imageCaption: "The Ped Pong transit stop room with the duck pond animation and a countdown to return to the route.",
      type: "callout",
    },
  ],
  result:
    "Delivered a working real-time campus chat web app with four vehicle sizes, Driver and Passenger flows, timed moves to the Ped Pong stop, and empty-room cleanup for the PSCP course at IT KMITL.",
  gallery: [
    "/images/Project/Drive@KMITL/preview-gallery.png",
    "/images/Project/Drive@KMITL/gallery2.png",
    "/images/Project/Drive@KMITL/gallery3.png",
    "/images/Project/Drive@KMITL/gallery4.png",
    "/images/Project/Drive@KMITL/gallery5.png",
    "/projects/drive-kmitl/logo.webp",
  ],
  captions: {
    "/images/Project/Drive@KMITL/preview-gallery.png":
      "Home screen where a user sets a username, picks Passenger or Driver, and chooses one of four vehicle sizes.",
    "/images/Project/Drive@KMITL/gallery2.png":
      "Passenger view showing random room join for a Songthaew and the notice shown when no Taxi room is open.",
    "/images/Project/Drive@KMITL/gallery3.png":
      "Driver view for creating a new room by entering a room name and picking a vehicle capacity.",
    "/images/Project/Drive@KMITL/gallery4.png":
      "Live driving chat room with the songthaew animation, countdown timer to Ped Pong, user count, and chat messages (in Thai).",
    "/images/Project/Drive@KMITL/gallery5.png":
      "The Ped Pong transit stop room with the duck pond animation and a countdown to return to the route.",
    "/projects/drive-kmitl/logo.webp": "Mascot icon drawn for the DriveChat@kmitl web app.",
  },
  videoUrl: "https://youtu.be/XpPGb5M36IY",
  githubUrl: "https://github.com/ProJect3K/DriveChat-kmitl",
};
