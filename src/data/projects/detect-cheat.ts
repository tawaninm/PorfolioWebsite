import type { Project } from "../projects.ts";

export const detectCheat: Project = {
  // Facts: existing detect-cheat.ts, src/data/resume.ts, SWE/UXUI resume PDFs, 9 app screenshots, Tawan confirmation 2026-12-17
  slug: "detect-cheat",
  title: "DETEC-CHEAT",
  category: "game-interactive",
  tracks: ["fullstack", "uxui"],
  role: "Developer · Unity 2D mobile game (NSC 24 Finalist)",
  team: "3 people",
  myPart: [
    "Wrote all the game systems in Unity and C#: branching chat dialogue manager, evidence collection and inventory, and stage save state",
    "Built the case pinboard, in-app fraud guide screens, audio settings, and Android APK export",
    "Designed the chat-based investigation gameplay with the team",
  ],
  keyMetric: "NSC 24 National Finalist · Android Unity 2D Chat Game",
  architecture:
    "Unity 2D mobile game in C# built around a branching chat dialogue manager, an evidence inventory of four proof types per case, and stage save state.",
  decisions: [
    {
      decision: "Teach fraud law through chat scenarios instead of static quizzes",
      rationale: "Chat messages match how online scams reach students, so players practice spotting warning signs before sending money.",
    },
  ],
  verification: [
    "Selected as a National Finalist at the 24th National Software Contest (NSC 24, 2022, code 24p21e0061)",
    "Tested with junior high school students using pre-test and post-test checks",
  ],
  thumbnail: "/projects/detect-cheat/overview-banner.webp",
  heroImage: "/projects/detect-cheat/overview-banner.webp",
  date: "2022",
  tags: ["Unity", "C#", "NSC 24", "Visual Novel", "Cyber Law"],
  techStack: ["Unity", "C#", "Adobe Illustrator", "Adobe Photoshop", "Procreate"],
  summary:
    "An Android 2D chat visual novel built in Unity that teaches Thailand's Computer Crime Act B.E. 2560 and how to spot online scams. Built for the 24th National Software Contest (NSC 24), where it reached the final round.",
  problem:
    "Law textbooks and lectures on cybercrime often feel dry to young people, so many teens skip them and remain targets for online scammers.",
  process:
    "Research cyber-fraud law -> design 2D chat cases -> build Unity C# dialogue, evidence, and save systems -> test with junior high students.",
  highlights: [
    { label: "Competition", value: "NSC 24", detail: "24th National Software Contest (2022), final round" },
    { label: "Legal base", value: "Computer Crime Act", detail: "Thailand B.E. 2560 and fraud statutes" },
    { label: "Platform", value: "Android (Unity 2D)", detail: "Mobile chat visual novel in C#" },
    { label: "Evidence per case", value: "4 proof types", detail: "Chat log, shop info, product photo, transfer slip" },
  ],
  sections: [
    {
      title: "Online fraud law as chat cases",
      content:
        "For the 24th National Software Contest (NSC 24, code 24p21e0061), the team turned Thailand's Computer Crime Act B.E. 2560 and criminal fraud rules into playable chat cases. Each case walks players through common scams they may meet online, including fake online shops, dating scams, fake activity prizes, and phishing links.",
      image: "/projects/detect-cheat/shopping-scam-guide.webp",
      imageCaption: "In-app guide explaining online shopping scam patterns, with a tab for legal actions (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Law",
          title: "Computer Crime Act Section 14",
          description: "Explains the offense of entering false data into a computer system and deceiving the public online.",
        },
        {
          tag: "Cases",
          title: "Online shopping and dating scams",
          description: "Shows fake shops that take transfers and block buyers, plus fake dating profiles that ask for money.",
        },
        {
          tag: "Cases",
          title: "Fake prizes and phishing links",
          description: "Trains players to spot fake event prize claims, suspicious links, and requests for ID numbers or OTP codes.",
        },
        {
          tag: "Habit",
          title: "Check before transferring",
          description: "Reinforces checking seller details and keeping records before sending money to anyone online.",
        },
      ],
    },
    {
      title: "Branching chat and reply choices",
      content:
        "Instead of reading long legal passages, players talk with characters inside a 2D messaging interface. Each reply choice branches the conversation: trusting a scammer leads into a trap, while questioning suspicious claims lets the player gather proof.",
      image: "/projects/detect-cheat/opening-chat.webp",
      imageCaption: "Opening chat screen where the commander shares monthly fraud figures and offers two reply choices (in Thai)",
      type: "grid",
      items: [
        {
          tag: "System",
          title: "Branching dialogue manager",
          description: "Tracks each dialogue choice in C# so every answer changes the conversation path and case outcome.",
        },
        {
          tag: "Clues",
          title: "Red flag triggers",
          description: "Highlights rushed deadlines, too-good-to-be-true prices, and sellers who refuse to verify their identity.",
        },
        {
          tag: "Learning",
          title: "Immediate legal feedback",
          description: "Shows why a choice worked or failed and links each scam tactic to the relevant legal rule.",
        },
        {
          tag: "Controls",
          title: "Save and replay flow",
          description: "Includes menu, save, and previous controls at the bottom of the chat so players can pause or retry.",
        },
      ],
    },
    {
      title: "Saving digital evidence",
      content:
        "Spotting a scam is only half the task. Players save key messages, store profiles, product photos, and transfer slips into an evidence folder so they have what is needed to report the case.",
      image: "/projects/detect-cheat/evidence-inventory.webp",
      imageCaption: "Evidence inventory screen storing four proof types: chat messages, shop info, product photo, and transfer slip (in Thai)",
      type: "grid",
      items: [
        {
          tag: "System",
          title: "Evidence inventory",
          description: "Stores four collected proof types per case: chat logs, seller info, product photos, and payment slips.",
        },
        {
          tag: "Gameplay",
          title: "Pinning suspicious messages",
          description: "Lets players capture misleading claims and payment requests during the chat before the scammer blocks them.",
        },
        {
          tag: "Outcome",
          title: "Case completion check",
          description: "Checks whether the player collected all four pieces of evidence to catch the scammer and close the case.",
        },
      ],
    },
    {
      title: "Unity mobile build and testing",
      content:
        "I wrote all the game systems in Unity with C# and exported the app as an Android APK for phones and tablets. The team created the 2D cartoon characters and UI graphics in Adobe Illustrator, Photoshop, and Procreate.\nThe team tested the game with junior high school students using pre-test and post-test checks to see how well they understood online fraud patterns after playing.",
      image: "/projects/detect-cheat/case-complete.webp",
      imageCaption: "Case completion screen over a shoe-shop scam chat showing 4/4 evidence collected and the scammer caught (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Code",
          title: "Unity 2D C# systems",
          description: "Built the dialogue manager, evidence inventory, case pinboard navigation, audio settings, and stage save state.",
        },
        {
          tag: "Visuals",
          title: "Team 2D vector art",
          description: "The team drew cartoon characters and chat screens so legal topics felt approachable for teenage players.",
        },
        {
          tag: "Testing",
          title: "School pre-test and post-test",
          description: "Ran before-and-after quizzes with junior high students to check learning outcomes after playing the scenarios.",
        },
      ],
    },
  ],
  result:
    "Delivered: an Android Unity 2D learning game entered in the 24th National Software Contest (NSC 24, code 24p21e0061), where it reached the national final round.\nEvaluation: the team tested the game with junior high school students using pre-test and post-test checks on online fraud awareness.",
  gallery: [
    "/projects/detect-cheat/overview-banner.webp",
    "/projects/detect-cheat/start-screen.webp",
    "/projects/detect-cheat/opening-chat.webp",
    "/projects/detect-cheat/case-pinboard.webp",
    "/projects/detect-cheat/settings-screen.webp",
    "/projects/detect-cheat/fraud-guide-menu.webp",
    "/projects/detect-cheat/shopping-scam-guide.webp",
    "/projects/detect-cheat/evidence-inventory.webp",
    "/projects/detect-cheat/case-complete.webp",
  ],
  captions: {
    "/projects/detect-cheat/overview-banner.webp":
      "Overview banner showing three mobile screens of DETEC-CHEAT: lock screen, case pinboard, and opening chat (in Thai)",
    "/projects/detect-cheat/start-screen.webp":
      "Start screen showing a smartphone wrapped in caution tape with a fingerprint unlock icon",
    "/projects/detect-cheat/opening-chat.webp":
      "Opening chat screen where the commander shares monthly fraud figures and offers two reply choices (in Thai)",
    "/projects/detect-cheat/case-pinboard.webp":
      "Case selection pinboard linking illustrated scam categories and locked question-mark cards with red string",
    "/projects/detect-cheat/settings-screen.webp":
      "Settings screen with sound and music volume sliders and a credits button (in Thai)",
    "/projects/detect-cheat/fraud-guide-menu.webp":
      "Fraud guide menu listing three categories: online shopping scams, dating site scams, and fake activity prizes (in Thai)",
    "/projects/detect-cheat/shopping-scam-guide.webp":
      "In-app guide explaining online shopping scam patterns, with a tab for legal actions (in Thai)",
    "/projects/detect-cheat/evidence-inventory.webp":
      "Evidence inventory screen storing four proof types: chat messages, shop info, product photo, and transfer slip (in Thai)",
    "/projects/detect-cheat/case-complete.webp":
      "Case completion screen over a shoe-shop scam chat showing 4/4 evidence collected and the scammer caught (in Thai)",
  },
  noSource: "A school project from 2022 with no public repository.",
};
