import type { Project } from "../projects.ts";

export const lorcanaCloudPlaylab: Project = {
  // Facts: DISNEY_LORCANA_PLAYLAB_CLOUD docs/01_Reports/final/ch2_project.tex..ch6_summary.tex, STAGE3_EXPERIMENT_RESULTS.md, FINAL_PRESENTATION_CONTENT.md, TEAM_WORKFLOW.md
  slug: "lorcana-cloud-playlab",
  title: "Disney Lorcana PlayLab Cloud",
  category: "software-qa",
  tracks: ["fullstack", "qa"],
  role: "Team lead and cloud architect, team of 6 · built with AI coding agents",
  team: "6 people, with AI coding agents",
  myPart: [
    "Led the team and planned the AWS architecture",
    "Set the pull request rules and reviewed code",
    "Ran the load, failover and end-to-end tests on AWS",
    "Presented the code map and the live AWS failover demo",
  ],
  keyMetric: "2 to 4 Servers Under Load · 18,270 Logins, 0 Failed",
  architecture:
    "The React app and Node.js REST API run behind an Application Load Balancer on 2 to 4 EC2 t3.micro servers across two availability zones. Live matches bypass EC2 and use API Gateway WebSocket, a room Lambda function and DynamoDB. Deck analysis and finished matches flow through SQS and SNS fan-out to three background Lambda functions with dead letter queues, and ElastiCache for Valkey caches the leaderboard for 60 seconds.",
  decisions: [
    {
      decision: "Run live matches on API Gateway WebSocket, Lambda and DynamoDB",
      rationale:
        "Room state used to sit in EC2 memory, so players on different servers could not see each other's moves. Moving room state to DynamoDB lets EC2 scale up or down without dropping matches.",
    },
    {
      decision: "Run one Node.js worker per CPU core and keep the 60% scaling target",
      rationale:
        "A single Node.js process only used one of two vCPUs on t3.micro, so CPU stalled near 50% and Auto Scaling never triggered. Running two workers let CPU reach 99.8% and scale out.",
    },
    {
      decision: "Use public subnets with chained security groups instead of a NAT Gateway",
      rationale:
        "A NAT Gateway costs USD 0.045 an hour (about $32.40 a month projected), which would burn through the $50 lab budget. EC2 security groups accept port 80 traffic only from the load balancer and block SSH.",
    },
    {
      decision: "Use SNS fan-out to two SQS queues for finished matches",
      rationale:
        "Match history and player stats write to separate DynamoDB tables, so each queue retries on its own and uses a dead letter queue. Conditional writes stop duplicate events from double-counting wins.",
    },
  ],
  verification: [
    "135 of 135 Vitest unit and integration tests passed in 22 files on 21 October 2026",
    "55 Playwright end-to-end tests passed on the deployed AWS stack: 54 in the first run and 1 after re-enabling disabled queue triggers",
    "3 of 3 runs of the 4-turn two-player match test passed on AWS in 51.5 to 54.9 seconds each",
    "Load test on a fresh stack: 18,270 logins in 10 minutes, 0 failed, scaling 2 -> 3 -> 4 servers and back to 2",
    "Failover test: replacement server healthy in 166 and 231 seconds across two runs, with 4 of 4 end-to-end tests passing during the outage",
  ],
  thumbnail: "/images/Project/Lorcana/landing_full.webp",
  heroImage: "/images/Project/Lorcana/landing_full.webp",
  date: "Jul - Oct 2026",
  tags: ["AWS", "WebSocket", "Auto Scaling", "Event-Driven", "E2E Testing", "Cloud Computing"],
  techStack: [
    "EC2 Auto Scaling",
    "Application Load Balancer",
    "API Gateway (WebSocket)",
    "AWS Lambda",
    "DynamoDB",
    "SNS / SQS",
    "ElastiCache (Valkey)",
    "Nginx",
    "Node.js 20 / Express",
    "React 19",
    "TypeScript 5",
    "Playwright",
    "Vitest 4",
  ],
  summary:
    "A two-player web app for building Disney Lorcana decks and playing live matches online. Built for the Cloud Computing course at KMITL, the project focuses on AWS scaling, failover, event queues and cost.",
  problem:
    "Two players on different web servers must see the same board in real time, a match must survive a failed server, and the whole AWS stack must stay within a $50 AWS Academy Learner Lab budget.",
  process:
    "Game prototype -> Multi-AZ AWS stack -> serverless WebSocket rooms and event queues -> 10 AWS experiments -> fixes and final report.",
  result:
    "Delivered: a working two-player card game on AWS with accounts, a 3,242-card deck builder, matchmaking, live matches, match history and a cached leaderboard.\nMeasured: scaling from 2 to 4 servers across 18,270 logins with 0 failed, server failover in 166 to 231 seconds, and both players' history and stats updated within 5 seconds after a match (4.9 seconds for the full end-to-end test).",
  highlights: [
    { label: "Load test", value: "18,270", detail: "Logins in 10 minutes, 0 failed" },
    { label: "Scaling", value: "2 to 4", detail: "EC2 servers at 60% CPU target" },
    { label: "Failover", value: "166 to 231 s", detail: "Until replacement healthy, 2 runs" },
    { label: "Card data", value: "81.43% smaller", detail: "2.35 MB to 437 KB with gzip" },
  ],
  sections: [
    {
      title: "What I did",
      subtitle: "Team of 6 for the Cloud Computing course at KMITL IT",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Lead and cloud architecture",
          description:
            "• Planned the AWS architecture and the order of work\n• Set the pull request rules and reviewed code\n• Ran the load, failover and end-to-end tests on AWS\n• Presented the code map and the live AWS failover demo",
        },
        {
          tag: "Team and AI",
          title: "Features, flows and code",
          description:
            "• Teammates presented the opening, the live web demo, the architecture overview, the data flows, and the Well-Architected and limits review\n• AI coding agents wrote a large part of the code and documents\n• Commits made with Claude name the model as co-author",
        },
      ],
    },
    {
      title: "Three parts, scaled separately",
      subtitle: "EC2 for the web app, serverless for live matches, queues for background work",
      image: "/projects/lorcana/aws-architecture.webp",
      imageCaption: "Architecture diagram showing the EC2 web tier, serverless WebSocket match tier and queue-driven background workers.",
      type: "cards",
      items: [
        {
          title: "Web and REST API",
          description:
            "An Application Load Balancer sends HTTP traffic to 2 to 4 EC2 t3.micro servers across two availability zones. Nginx serves the React app with gzip and proxies /api requests to a 2-worker Node.js cluster.",
        },
        {
          title: "Live matches",
          description:
            "Browsers connect straight to API Gateway WebSocket. The room Lambda function handles matchmaking, stores room state in DynamoDB and forwards moves to the other player.",
        },
        {
          title: "Background work",
          description:
            "Saving a deck queues analysis on SQS, and finishing a match publishes to SNS to fan out to history and stats queues. Messages that fail 3 times move to a dead letter queue.",
        },
      ],
    },
    {
      title: "One match, start to end",
      subtitle: "3,242 cards across Sets 1 to 13, 60-card decks and live two-player turns",
      image: "/projects/lorcana/match-board-hand.webp",
      imageCaption: "Turn 1 on the live playmat with the hand drawer open and the Quick Glance panel showing card details.",
      type: "grid",
      items: [
        {
          tag: "Setup",
          title: "Lobby, dice duel and mulligan",
          description:
            "Players pick a 60-card deck, create a 6-digit private room or join matchmaking. Both call odd or even in a 15-second Dice Duel to pick turn order, then swap unwanted opening cards during Mulligan.",
        },
        {
          tag: "Turns",
          title: "Board sync and ink play",
          description:
            "Each turn follows Ready, Set, Draw, Main and End phases, with the first player skipping Draw on turn 1. Players add one ink per turn, play cards and exert characters to quest for Lore while both screens stay in sync.",
        },
        {
          tag: "Combat",
          title: "Challenges and card abilities",
          description:
            "Ready characters can challenge an opponent's exerted characters starting on turn 4, when ink has dried. Out of 3,768 abilities in the card database, 609 (16.16%) resolve automatically and players resolve the rest manually.",
        },
        {
          tag: "Recovery",
          title: "Undo, reconnect and finish",
          description:
            "An undo request asks the opponent to accept or decline before reverting a move. If a player disconnects, the room holds their seat for 60 seconds so they can rejoin, and the first player to 20 Lore wins.",
        },
      ],
    },
    {
      title: "What the tests on AWS showed",
      subtitle: "Measured on the deployed system in us-east-1",
      type: "grid",
      items: [
        {
          tag: "Scaling",
          title: "First load test stalled at 49.9% CPU",
          description:
            "One Node.js process used only one of two cores, so scaling never started. With one worker per core, CPU reached 99.8% and scaled 2 to 4 servers; a 10-minute repeat test on a fresh stack ran 18,270 logins with 0 failed and scaled back to 2.",
        },
        {
          tag: "Failover",
          title: "One backend stopped on purpose",
          description:
            "ALB marked the failed server unhealthy in about 30 seconds after two 15-second checks. Four end-to-end tests passed during the outage, and replacement servers became healthy in 166 and 231 seconds across two runs.",
        },
        {
          tag: "Queues",
          title: "DLQ and disabled queue triggers",
          description:
            "A malformed deck message retried 3 times and moved to the dead letter queue in 102 seconds with 0 stuck messages. One end-to-end test caught disabled Lambda triggers; after enabling them, match results updated both players within 5 seconds.",
        },
        {
          tag: "Cache",
          title: "Leaderboard from 41 ms to 1 ms",
          description:
            "Across 8 misses and 104 hits on Valkey, server median dropped from 41 ms to 1 ms (client median from 562.7 ms to 247.5 ms). If the cache is down, the API reads DynamoDB and still returns HTTP 200; gzip also cut card data from 2.35 MB to 437 KB and repeat loads from 602 ms to 86 ms.",
        },
      ],
    },
    {
      title: "Limits and cost",
      subtitle: "Findings from Chapter 5 of the final report",
      type: "grid",
      items: [
        {
          tag: "Limits",
          title: "Security gaps in the lab stack",
          description:
            "There is no HTTPS because Learner Lab has no domain for an ACM certificate. WebSocket connections do not verify the JWT, Lambda secrets sit in plaintext environment variables, and login rate limits live in per-process memory (5 tries per worker per server).",
        },
        {
          tag: "Limits",
          title: "Browser rules and lab constraints",
          description:
            "Game rules and match reports run in the browser rather than an authoritative server, so a changed client could cheat. Only 16.16% of abilities are fully automated, WebSocket delay was not measured, ElastiCache is a single node, and lab sessions stop after about 4 hours.",
        },
        {
          tag: "Cost",
          title: "Actual spend stayed inside $50",
          description:
            "September 2026 AWS usage was $13.49 before credits ($14.31 from August to 5 October). Running the full stack costs about USD 0.096 an hour, or about $70 a month projected if left on 24/7, so there is no permanent live demo.",
        },
        {
          tag: "Cost",
          title: "Hourly billing does not stop at 0 EC2",
          description:
            "The load balancer was 57.3% ($7.72) of September spend and public IPv4 addresses were 17.5% ($2.36). Scaling EC2 down to 0 still leaves ALB and IPv4 billing (about $23.70 a month projected), so the team ran a destroy script whenever testing paused for more than a day.",
        },
      ],
    },
    {
      title: "Educational project",
      content:
        "This is non-commercial coursework for Cloud Computing at KMITL. It is not affiliated with or endorsed by Disney or Ravensburger, who own the game, its card art and its names.",
      type: "text",
    },
  ],
  gallery: [
    "/images/Project/Lorcana/landing_full.webp",
    "/images/Project/Lorcana/04_deck_builder.webp",
    "/images/Project/Lorcana/Card_Inspector.png",
    "/images/Project/Lorcana/09_deck_analytics.png",
    "/images/Project/Lorcana/06_match_create_room_modal.webp",
    "/projects/lorcana/match-lobby.webp",
    "/projects/lorcana/match-dice-duel.webp",
    "/projects/lorcana/match-mulligan.webp",
    "/projects/lorcana/match-board-hand.webp",
    "/projects/lorcana/match-play-card.webp",
    "/projects/lorcana/ability.webp",
    "/projects/lorcana/match-quest-lore.webp",
    "/projects/lorcana/match-challenge.webp",
    "/projects/lorcana/match-point.webp",
    "/projects/lorcana/match-undo-request.webp",
    "/projects/lorcana/match-disconnect-grace.webp",
    "/projects/lorcana/rejoin.webp",
    "/projects/lorcana/match-victory.webp",
    "/projects/lorcana/aws-architecture.webp",
    "/projects/lorcana/cpu-alarm.webp",
    "/projects/lorcana/scaling-activity.webp",
  ],
  captions: {
    "/images/Project/Lorcana/landing_full.webp":
      "Landing page with featured Lorcana artwork and links to the deck builder, analytics and live arena (in Thai)",
    "/images/Project/Lorcana/04_deck_builder.webp":
      "Deck builder showing 3,242 cards with ink filters, search and a 60-card deck panel (in Thai)",
    "/images/Project/Lorcana/Card_Inspector.png":
      "Card inspector showing card stats, ability text, keywords and a 3D foil preview (in Thai)",
    "/images/Project/Lorcana/09_deck_analytics.png":
      "Deck analytics page showing ink efficiency score, average cost, inkable ratio and card type split (in Thai)",
    "/images/Project/Lorcana/06_match_create_room_modal.webp":
      "Private room panel displaying a generated 6-digit code while waiting for an opponent (in Thai)",
    "/projects/lorcana/match-lobby.webp":
      "Online match lobby after matchmaking pairs two players and assigns a room code.",
    "/projects/lorcana/match-dice-duel.webp":
      "Pre-match Dice Duel modal where the toss winner chooses to play first or second (in Thai)",
    "/projects/lorcana/match-mulligan.webp":
      "Mulligan screen where a player selects starting cards to replace or chooses Keep Hand.",
    "/projects/lorcana/match-board-hand.webp":
      "Turn 1 on the live playmat with the hand drawer open and the Quick Glance panel showing card details.",
    "/projects/lorcana/match-play-card.webp":
      "Turn 2 after the opponent plays a character that enters in the drying state and updates their ink count.",
    "/projects/lorcana/ability.webp":
      "Auto-resolved card ability notification shown on the board when Simba enters play (in Thai)",
    "/projects/lorcana/match-quest-lore.webp":
      "Turn 3 showing an exerted character rotated sideways after questing to raise Lore to 1 of 20.",
    "/projects/lorcana/match-challenge.webp":
      "Turn 8 challenge prompt highlighting an opponent's exerted character as a valid combat target.",
    "/projects/lorcana/match-point.webp":
      "Late match board on Turn 24 at 16 of 20 Lore with the match point indicator active.",
    "/projects/lorcana/match-undo-request.webp":
      "Undo request modal asking the opponent to accept or decline reverting the last action.",
    "/projects/lorcana/match-disconnect-grace.webp":
      "Disconnect notice showing the 60-second grace timer while waiting for the opponent to return.",
    "/projects/lorcana/rejoin.webp":
      "Match lobby banner offering a Rejoin Match button to return to an active room after disconnecting.",
    "/projects/lorcana/match-victory.webp":
      "Match result screen showing Victory at 20 Lore, final scores for both players and the turn count.",
    "/projects/lorcana/aws-architecture.webp":
      "Architecture diagram showing the EC2 web tier, serverless WebSocket match tier and queue-driven background workers.",
    "/projects/lorcana/cpu-alarm.webp":
      "CloudWatch alarm graph showing ASG CPU rising past the 60% target during the 12 October 2026 load test.",
    "/projects/lorcana/scaling-activity.webp":
      "Auto Scaling Group activity log showing instances scaling from 2 to 4 under load and back to 2 afterward.",
  },
  githubUrl: "https://github.com/Yu-mai-wai-Yu-mai-wai/Disney_Lorcana_PlayLab",
};
