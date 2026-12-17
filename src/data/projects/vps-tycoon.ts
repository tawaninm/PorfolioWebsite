import type { Project } from "../projects.ts";

export const vpsTycoon: Project = {
  // Facts: team presentation slides 1-43 (VPSTycoonData) and game screenshots, checked 2026-12-17
  slug: "vps-tycoon",
  title: "VPS-Tycoon",
  category: "software-qa",
  tracks: ["fullstack"],
  role: "Game design and backend",
  team: "8 people",
  myPart: [
    "Game design and backend, as listed in the team report",
    "Skill point panel and limits in the shop",
    "Screen resolution and scaling of the in-game desktop",
  ],
  keyMetric: "39,169 Lines of Java · 11 Mini-Games · 6 Skills",
  architecture:
    "Desktop game built in Java and JavaFX for a first-year OOP course at KMITL. The codebase has 135 normal classes, 4 abstract classes, and 31 interfaces across 39,169 lines. Background threads drive the game clock and random client requests, while GameEventBus routes state changes with the Observer pattern.",
  decisions: [
    {
      decision: "Run the game clock and client requests on background threads",
      rationale:
        "GameTimeController advances the clock at 30 real seconds per in-game day, and RequestGenerator extends Thread to send client requests every 30 to 120 seconds using volatile flags so the UI stays responsive.",
    },
    {
      decision: "Share one abstract base class across all mini-games",
      rationale:
        "AbstractGameTask holds the task name, time limit, and an abstract createTaskUI method, so the team could build 11 different problem mini-games behind one shared interface.",
    },
    {
      decision: "Route money, contract, and settings updates through GameEventBus",
      rationale:
        "Using the Observer pattern lets screens react to payments, expired contracts, and settings changes without tight links between UI panels and game state.",
    },
    {
      decision: "Enforce screen resolution inside the base GameScreen class",
      rationale:
        "GameScreen reads width and height from GameConfig in enforceResolution, so every screen keeps the same layout size when display settings change.",
    },
  ],
  thumbnail: "/projects/vps-tycoon/main-menu.webp",
  heroImage: "/projects/vps-tycoon/main-menu.webp",
  date: "2025",
  tags: ["Java", "JavaFX", "OOP", "Simulation", "Pixel Art"],
  techStack: ["Java", "JavaFX", "Aseprite", "IntelliJ IDEA", "GitHub"],
  summary:
    "A desktop simulation game built in Java and JavaFX where the player runs a VPS hosting company starting in the year 2000. You buy servers, fit them into racks, deploy virtual machines for clients over messenger, clear timed mini-games, and upgrade six skills.",
  problem:
    "Virtual private servers, rack units, VM specs, and server upkeep are technical topics that feel dry on paper. For a first-year OOP course at KMITL, the team turned those systems into a playable tycoon game while practicing classes, interfaces, threads, and event handling in Java.",
  process:
    "Core loop and game design diagram -> OOP class structure -> time, request, and event systems -> pixel art in Aseprite and JavaFX screens -> 11 problem mini-games and save system.",
  result:
    "Delivered: a playable JavaFX desktop game with 135 normal classes, 4 abstract classes, 31 interfaces, and 39,169 lines of code. It includes a server market, rack and VM deployment, client messenger, 6 skill tracks, 11 timed mini-games, and save/load support.\nBuilt for the first-year Object-Oriented Programming course at the Faculty of Information Technology, KMITL.",
  highlights: [
    { label: "Codebase", value: "39,169 lines", detail: "135 classes, 4 abstract, 31 interfaces" },
    { label: "Game clock", value: "30s = 1 day", detail: "15 real minutes per in-game month" },
    { label: "Mini-games", value: "11 tasks", detail: "Timed problems during VM rental" },
    { label: "Skills", value: "6 tracks", detail: "Rack Slots, Network, Deploy, Marketing, Security, Management" },
  ],
  sections: [
    {
      title: "Core hosting game loop",
      content:
        "The player starts in the year 2000 with money and a company rating. GameTimeManager advances time at 30 real seconds per in-game day, or 15 real minutes per month.\n\nEach cycle, the player buys hardware, installs servers in racks, deploys virtual machines for client requests, collects contract fees, and pays monthly upkeep.",
      image: "/projects/vps-tycoon/room.webp",
      imageCaption: "Main game room showing the player desk, server rack, six skill levels, date timer, and an expense notice (in Thai)",
      type: "cards",
      items: [
        {
          title: "Time and monthly upkeep",
          description: "The clock ticks on a background thread. Players collect fees per contract cycle and pay server maintenance every month.",
        },
        {
          title: "Money and company rating",
          description: "Two main resources track company health. Clearing tasks earns money, while missing deadlines lowers company rating.",
        },
        {
          title: "Six skill areas",
          description: "Fulfilling client requests awards skill points for Rack Slots, Network, Deploy, Marketing, Security, and Management.",
        },
        {
          title: "Unlocks and faster deploys",
          description: "Leveling skills cuts VM deploy time, helps handle problem events, and unlocks new customer tiers, servers, and racks.",
        },
      ],
    },
    {
      title: "Hardware market, racks, and VMs",
      content:
        "To serve more clients, the player buys servers from the market and mounts them into rack slots. When a client asks for a VM, the player picks a server with free CPU, RAM, and SSD space and deploys a new instance.",
      image: "/projects/vps-tycoon/rack.webp",
      imageCaption: "Rack management screen with a 3U server installed, slot count, 10 Gbps network, and upgrade buttons",
      type: "grid",
      items: [
        {
          title: "Server market tiers",
          description: "The shop lists servers from a 1U Basic Server at $50 up to multi-unit clusters and an 8U AI Training Rig.",
        },
        {
          title: "Rack slot management",
          description: "Each rack holds up to 10 slots and tracks installed servers, free slots, network speed, and active users.",
        },
        {
          title: "VM instance deployment",
          description: "Players pick an OS image, vCPUs, memory, and disk space within each server's remaining hardware limits.",
        },
      ],
    },
    {
      title: "Client requests over in-game messenger",
      content:
        "RequestGenerator runs on a separate thread and sends new client messages every 30 to 120 seconds. Each client asks for specific vCPU, RAM, and disk specs, along with a workload type and contract length.",
      image: "/projects/vps-tycoon/messenger.webp",
      imageCaption: "Client messenger showing four active VPS requests, a completed VM assignment, and skill points earned",
      type: "grid",
      items: [
        {
          title: "Random client queue",
          description: "Incoming requests cover workloads such as web hosting, databases, app servers, speed-focused, and security-focused jobs.",
        },
        {
          title: "Assign and earn points",
          description: "Matching a deployed VM to a client request finishes provisioning and awards skill points.",
        },
        {
          title: "Live system dashboard",
          description: "The messenger header shows current company rating, open requests, free VMs, and total installed servers.",
        },
      ],
    },
    {
      title: "Eleven timed problem mini-games",
      content:
        "While client VMs are running, random issues pop up as timed mini-games built on AbstractGameTask. Beating a mini-game before the timer runs out pays bonus money, while failing costs company rating.",
      image: "/projects/vps-tycoon/minigame-firewall.webp",
      imageCaption: "Firewall Defense mini-game where players click incoming threats to protect firewall integrity before time runs out",
      type: "cards",
      items: [
        {
          title: "Security and defense",
          description: "Firewall Defense, Password Override, Neural Grid Hack, and Data Decryption Protocol test threat blocking and code breaking.",
        },
        {
          title: "Hardware and cooling",
          description: "Server Cooling balances cooling sliders across four servers, and Resource Allocation tunes CPU, memory, network, and storage.",
        },
        {
          title: "Routing and calibration",
          description: "Network Optimization connects nodes into a route, while System Calibration and Neural Network Calibration match sequences and wires.",
        },
        {
          title: "Data recovery and sorting",
          description: "File Recovery puts broken code fragments back in order, and Data Sorting ranks priority items from 1 to 10.",
        },
      ],
    },
    {
      title: "Java OOP structure and persistence",
      content:
        "The presentation class diagram reports 135 normal classes, 4 abstract classes, 31 interfaces, and 39,169 lines of code. The team used inheritance, interfaces, encapsulation, threads, and the Observer pattern across the game.\n• Abstract classes: AbstractGameTask for mini-games, GameScreen for screens and resolution sizing, and GameObject for shared entities\n• Interfaces: IResourceManager, ScreenManager, and GameConfig decouple state saving, screen switching, and settings\n• Persistence: Java Serializable saves company state, requests, VMs, and racks; ConfigSerializer stores display and audio settings in game_config.properties",
      image: "/projects/vps-tycoon/settings.webp",
      imageCaption: "Settings panel with music and sound effect sliders, screen resolution dropdown, fullscreen toggle, and V-Sync",
      type: "text",
    },
  ],
  gallery: [
    "/projects/vps-tycoon/main-menu.webp",
    "/projects/vps-tycoon/room.webp",
    "/projects/vps-tycoon/market.webp",
    "/projects/vps-tycoon/rack.webp",
    "/projects/vps-tycoon/messenger.webp",
    "/projects/vps-tycoon/deploy-vm.webp",
    "/projects/vps-tycoon/settings.webp",
    "/projects/vps-tycoon/minigame-firewall.webp",
    "/projects/vps-tycoon/minigame-resources.webp",
    "/projects/vps-tycoon/minigame-cooling.webp",
    "/projects/vps-tycoon/minigame-network.webp",
    "/projects/vps-tycoon/minigame-file-recovery.webp",
    "/projects/vps-tycoon/minigame-decryption.webp",
  ],
  captions: {
    "/projects/vps-tycoon/main-menu.webp": "Main menu showing the pixel-art server room, title logo, and buttons to continue, start, or configure a game",
    "/projects/vps-tycoon/room.webp": "Main game room showing the player desk, server rack, six skill levels, date timer, and an expense notice (in Thai)",
    "/projects/vps-tycoon/market.webp": "Hardware market listing server tiers from a 1U Basic Server to high-capacity clusters and AI training rigs",
    "/projects/vps-tycoon/rack.webp": "Rack management screen with a 3U server installed, slot count, 10 Gbps network, and upgrade buttons",
    "/projects/vps-tycoon/messenger.webp": "Client messenger showing four active VPS requests, a completed VM assignment, and skill points earned",
    "/projects/vps-tycoon/deploy-vm.webp": "VM deployment screen where the player picks an OS image, vCPUs, memory, and disk from available server resources",
    "/projects/vps-tycoon/settings.webp": "Settings panel with music and sound effect sliders, screen resolution dropdown, fullscreen toggle, and V-Sync",
    "/projects/vps-tycoon/minigame-firewall.webp": "Firewall Defense mini-game where players click incoming threats to protect firewall integrity before time runs out",
    "/projects/vps-tycoon/minigame-resources.webp": "Resource Allocation mini-game where players tune CPU, memory, network, and storage sliders to target levels",
    "/projects/vps-tycoon/minigame-cooling.webp": "Server Cooling mini-game where players balance cooling sliders across four servers to control temperatures",
    "/projects/vps-tycoon/minigame-network.webp": "Network Optimization mini-game where players connect graph nodes to form a route between critical servers",
    "/projects/vps-tycoon/minigame-file-recovery.webp": "File Recovery mini-game where players arrange corrupted code fragments back into the right sequence",
    "/projects/vps-tycoon/minigame-decryption.webp": "Data Decryption Protocol mini-game where players crack a five-digit code using color hints on each guess",
  },
  githubUrl: "https://github.com/pscp-lovechotipat/VpsTycoon",
};
