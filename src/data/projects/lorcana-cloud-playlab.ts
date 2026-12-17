import type { Project } from "../projects.ts";

export const lorcanaCloudPlaylab: Project = {
  // Facts: DISNEY_LORCANA_PLAYLAB_CLOUD docs/01_Reports/STAGE3_EXPERIMENT_RESULTS.md, stage3_evidence/, docs/02_Slides/FINAL_PRESENTATION_CONTENT.md
  slug: "lorcana-cloud-playlab",
  title: "Disney Lorcana PlayLab: A Two-Player Card Game on AWS",
  category: "software-qa",
  tracks: ["fullstack", "qa"],
  role: "Team lead and cloud architect, team of 6 · built with AI coding agents",
  team: "6 people, with AI coding agents",
  myPart: ["Led the team and planned the AWS architecture", "Set the pull request rules and reviewed code", "Ran the load and failover tests on AWS", "Presented the code map and the live demo"],
  keyMetric: "2 → 4 Servers Under Load · 18,270 Logins, 0 Failed",
  architecture:
    "The web app and REST API run on EC2 behind a load balancer, in two availability zones. Live matches use API Gateway WebSocket, Lambda and DynamoDB. Deck analysis and match results go through SNS and SQS to three more Lambda functions.",
  decisions: [
    {
      decision: "Run live matches on API Gateway, Lambda and DynamoDB",
      rationale: "Room state lives outside the web servers, so two players can meet on different servers and a match does not depend on one machine.",
    },
    {
      decision: "Run one Node.js process per CPU core and keep the 60% scaling target",
      rationale: "A single process could only use half of a two-core server. CPU stopped near 50% and scaling never started.",
    },
    {
      decision: "Use public subnets with strict security groups and no NAT Gateway",
      rationale: "A NAT Gateway costs about $32 a month and the lab budget was $50. The servers accept traffic only from the load balancer.",
    },
  ],
  verification: [
    "55 Playwright tests passed on the deployed system: 54 in the full run, 1 after a disabled queue trigger was switched back on",
    "Load test: 18,270 logins in 10 minutes, 0 failed, 2 → 3 → 4 servers and back to 2",
    "Failover test: a replacement server was healthy 166 and 231 seconds after the backend was stopped",
  ],
  thumbnail: "/images/Project/Lorcana/landing_full.webp",
  heroImage: "/images/Project/Lorcana/landing_full.webp",
  date: "Jul – Oct 2026",
  tags: ["AWS", "WebSocket", "Auto Scaling", "Event-Driven", "E2E Testing", "Cloud Computing"],
  techStack: ["EC2 Auto Scaling", "Application Load Balancer", "API Gateway (WebSocket)", "AWS Lambda", "DynamoDB", "SNS / SQS", "ElastiCache", "Node.js / Express", "React 19", "TypeScript", "Playwright", "Vitest"],
  summary:
    "A web app where two people build decks and play a card game against each other online. It was the team project for Cloud Computing at KMITL, so the work centred on scaling, failover and cost on AWS.",
  problem:
    "Two players on different servers have to see the same board, the match has to survive a server failure, and the system has to fit a $50 AWS Academy budget.",
  process:
    "Game prototype → AWS deployment → load, failover and queue experiments → fixes → final presentation.",
  result:
    "Delivered: a working game on AWS with accounts, deck builder, matchmaking, live matches, match history and a leaderboard.\nMeasured: scaling from 2 to 4 servers under load, replacement of a failed server in under 4 minutes, and both players' results saved 4.9 seconds after a match.",
  highlights: [
    { label: "Load test", value: "18,270", detail: "Logins in 10 minutes, 0 failed" },
    { label: "Scaling", value: "2 → 4", detail: "Servers, triggered by CPU above 60%" },
    { label: "Failover", value: "166–231 s", detail: "Until the new server was healthy, 2 runs" },
    { label: "Card data", value: "81% smaller", detail: "2.35 MB → 437 KB with gzip" },
  ],
  sections: [
    {
      badge: "00 ROLES",
      title: "What I did",
      subtitle: "Team of 6 for the Cloud Computing course, KMITL IT",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Lead and cloud architecture",
          description:
            "• Planned the AWS architecture and the order of work\n• Set the pull request rules and reviewed code\n• Ran the load and end-to-end tests on the deployed system\n• Presented the code map and the live AWS demo",
        },
        {
          tag: "Team and AI",
          title: "Features, slides and code",
          description:
            "• Teammates presented the game, the live match flow, the event flow and the cost and reliability review\n• AI coding agents wrote a large part of the code and documents\n• Many commits made with Claude name the model used",
        },
      ],
    },
    {
      badge: "01 ARCHITECTURE",
      title: "Three parts, scaled separately",
      subtitle: "Servers for the web app, serverless for matches, queues for work that can wait",
      image: "/projects/lorcana/aws-architecture.webp",
      imageCaption: "Architecture of the deployed system, October 2026",
      type: "cards",
      items: [
        { title: "Web and API", description: "A load balancer sends requests to 2–4 small EC2 servers in two zones. Each one serves the React app and the Node.js API." },
        { title: "Live matches", description: "The browser connects straight to API Gateway. A Lambda function finds an opponent, keeps the room in DynamoDB and passes each move to the other player." },
        { title: "Background work", description: "Saving a deck or finishing a match sends a message to a queue. Messages that fail three times move to a dead letter queue." },
      ],
    },
    {
      badge: "02 EXPERIMENTS",
      title: "What the tests on AWS showed",
      subtitle: "Run on the deployed system in us-east-1",
      type: "grid",
      items: [
        { tag: "Scaling", title: "The first load test did not scale", description: "CPU stopped at 49.9% because Node.js used one of two cores. With one process per core, the same test passed 99% and started new servers." },
        { tag: "Failover", title: "One backend stopped on purpose", description: "The load balancer marked it unhealthy after about 30 seconds. The end-to-end tests run during the failure passed 4 out of 4." },
        { tag: "Queues", title: "One test found disabled queue triggers", description: "Match results never arrived because three triggers had been switched off. After they were enabled, the backlog was processed and the test passed." },
        { tag: "Cache", title: "Leaderboard from 41 ms to 1 ms", description: "Measured once. If the cache is down, the API reads DynamoDB and still answers." },
      ],
    },
    {
      badge: "03 GAME",
      title: "The game itself",
      subtitle: "3,242 cards, a deck builder and live matches",
      content:
        "Players search the card set, build a deck and see its cost curve. They can open a room with a 6-digit code or join the matchmaking queue, and return to a match after losing the connection.",
      image: "/images/Project/Lorcana/07_realtime_room_play.png",
      imageCaption: "A live match between two players",
      type: "text",
    },
    {
      badge: "04 LIMITS",
      title: "Known limits",
      subtitle: "What I would fix before real users",
      content:
        "• Game rules run in the browser and the server only passes moves along, so a changed client could cheat.\n• The WebSocket connection does not check the login token.\n• The lab deployment has no HTTPS.\n• Only 16% of card abilities are fully automated. Players resolve most of the others by hand.\n• WebSocket delay during a match was not measured.\n• Running all day would cost about $70 a month, so there is no permanent live demo.",
      type: "callout",
    },
    {
      badge: "05 NOTICE",
      title: "Educational project",
      content:
        "This is non-commercial coursework. It is not affiliated with or endorsed by Disney or Ravensburger, who own the game, its card art and its names.",
      type: "text",
    },
  ],
  gallery: [
    "/images/Project/Lorcana/landing_full.webp",
    "/images/Project/Lorcana/04_deck_builder.webp",
    "/images/Project/Lorcana/09_deck_analytics.png",
    "/images/Project/Lorcana/05_match_lobby.png",
    "/images/Project/Lorcana/06_match_create_room_modal.webp",
    "/images/Project/Lorcana/Match_found.png",
    "/images/Project/Lorcana/Mulligan.png",
    "/images/Project/Lorcana/07_realtime_room_play.png",
    "/images/Project/Lorcana/attacke_opponent.webp",
    "/images/Project/Lorcana/Card_Inspector.png",
    "/images/Project/Lorcana/11_user_dashboard.webp",
    "/projects/lorcana/cpu-alarm.webp",
    "/projects/lorcana/scaling-activity.webp",
    "/projects/lorcana/rejoin.webp",
    "/projects/lorcana/ability.webp",
    "/projects/lorcana/match-point.webp",
  ],
  githubUrl: "https://github.com/Yu-mai-wai-Yu-mai-wai/Disney_Lorcana_PlayLab",
};
