import type { Project } from "../projects.ts";

export const criminalMind: Project = {
  // Facts: existing criminal-mind.ts, src/data/resume.ts, SWE/UXUI resume PDFs, 11 game screenshots, Tawan confirmation 2026-12-17
  slug: "criminal-mind",
  title: "Criminal Minds",
  category: "game-interactive",
  tracks: ["fullstack", "uxui"],
  role: "Developer · Unity detective game and mini-games (NSC 25)",
  team: "3 people",
  myPart: [
    "Wrote all the game systems in Unity and C#: crime scene item search, forensic lab mini-games, dialogue branching, and evidence deduction logic",
    "Built the case summary whiteboard, ending checks, case selector, and PC display settings",
    "Helped write the NSC 25 project proposal with the team",
  ],
  keyMetric: "NSC 25 Second Round · 3 Forensic Mini-Games",
  architecture:
    "Unity 2D PC investigation game in C# combining crime scene item search, forensic lab mini-games, branching suspect interviews, and an evidence deduction board.",
  decisions: [
    {
      decision: "Base case outcomes strictly on the player's deduction board and collected evidence",
      rationale: "Requiring players to prove the timeline, culprit, weapon, and motive reinforces due process and discourages guessing.",
    },
  ],
  verification: [
    "Qualified for the Second Round at the 25th National Software Contest (NSC 25, 2023, code 25p21e0082)",
  ],
  thumbnail: "/projects/criminal-mind/main-menu.webp",
  heroImage: "/projects/criminal-mind/main-menu.webp",
  date: "2023",
  tags: ["Unity", "C#", "NSC 25", "Forensics", "Detective Game"],
  techStack: ["Unity", "C#", "Procreate"],
  summary:
    "A 2D detective and forensic investigation game for PC built in Unity, focused on due process and the presumption of innocence. Built by a 3-person team for the 25th National Software Contest (NSC 25), where it reached the second round.",
  problem:
    "Real investigations can suffer from bias or rushed accusations against suspects, while many people do not understand how forensic science supports a fair legal process.",
  process:
    "Write business murder case -> draw 2D characters and scenes in Procreate -> build Unity C# search, lab mini-games, and deduction board -> verify case endings.",
  highlights: [
    { label: "Competition", value: "NSC 25", detail: "25th National Software Contest (2023), second round" },
    { label: "Platform", value: "PC (Unity 2D)", detail: "Built in Unity C# at 1920x1080" },
    { label: "Forensic play", value: "3 mini-games", detail: "Lab tests, crime scene search, and questioning" },
    { label: "Case verdict", value: "Evidence-based", detail: "Checks timeline, culprit, weapon, and motive" },
  ],
  sections: [
    {
      title: "Fair investigation and case files",
      content:
        "Built for the 25th National Software Contest (NSC 25, code 25p21e0082), Criminal Minds puts the player in the role of a forensic investigator handling a corporate murder case. The game centers on the presumption of innocence: suspects cannot be accused without physical evidence gathered in order.",
      image: "/projects/criminal-mind/case-dossier.webp",
      imageCaption: "Case 01 dossier notebook listing victim Kanokporn, age 25, poisoned in her office, and initial clues (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Ethics",
          title: "Presumption of innocence",
          description: "Pushes players to verify claims with lab evidence instead of jumping to conclusions about any suspect.",
        },
        {
          tag: "Procedure",
          title: "Chain of custody",
          description: "Models recording evidence locations and collecting items properly so proof holds up during review.",
        },
        {
          tag: "Story",
          title: "Corporate murder case",
          description: "Sets Case 01 inside a company where the victim spoke with the president and secretary before being poisoned.",
        },
        {
          tag: "Interview",
          title: "Respectful questioning",
          description: "Uses dialogue choices to interview suspects and spot contradictions without relying on force.",
        },
      ],
    },
    {
      title: "Crime scene item search",
      content:
        "Before running lab tests, players inspect the taped-off office to locate physical clues listed on the top bar. In Case 01, the player searches the scene for the case folder, an air freshener spray can, and a pen.",
      image: "/projects/criminal-mind/crime-scene-search.webp",
      imageCaption: "Crime scene search in a taped-off office with numbered markers and three items to find at the top (in Thai)",
      type: "grid",
      items: [
        {
          tag: "System",
          title: "Hidden object inspection",
          description: "Tracks found clues against the target list at the top of the screen as players examine the room.",
        },
        {
          tag: "Scene",
          title: "Evidence markers",
          description: "Uses numbered police markers and tape around the office to frame the investigation flow.",
        },
        {
          tag: "UI",
          title: "Case notebook and notes",
          description: "Lets players open the dossier and notes at any time during questioning to review collected facts.",
        },
      ],
    },
    {
      title: "Forensic lab mini-games",
      content:
        "I wrote all the interactive forensic mini-games in Unity and C# to turn lab work into playable steps. The project covers lab centrifuge sample matching, latent fingerprint checks, ABO blood typing, and suspect questioning.",
      image: "/projects/criminal-mind/forensic-centrifuge.webp",
      imageCaption: "Forensic lab centrifuge mini-game with red tap targets matching two sample vials to the victim",
      type: "grid",
      items: [
        {
          tag: "Mini-game",
          title: "Lab sample analysis",
          description: "Uses a centrifuge and timed button prompts to test vials and match forensic samples to characters.",
        },
        {
          tag: "Mini-game",
          title: "Fingerprint matching",
          description: "Dusts for latent prints and compares ridge patterns to check who touched objects in the room.",
        },
        {
          tag: "Mini-game",
          title: "Blood typing",
          description: "Tests blood stains using ABO grouping steps to narrow down suspects from physical evidence.",
        },
        {
          tag: "Interview",
          title: "Suspect questioning",
          description: "Presents branching dialogue choices in the office to uncover motives and check statements against clues.",
        },
      ],
    },
    {
      title: "Deduction board and endings",
      content:
        "At the end of the investigation, there is no automatic answer key. Players assemble the timeline on a deduction whiteboard by ordering four event cards and choosing the culprit, murder weapon, and motive.\nIf any part of the summary is wrong, the case fails and prompts the player to review the evidence. The team hand-drew all 2D character portraits and backgrounds in Procreate.",
      image: "/projects/criminal-mind/deduction-whiteboard.webp",
      imageCaption: "Deduction whiteboard where the player orders four events and selects the culprit, murder weapon, and motive (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Endings",
          title: "Evidence-driven outcomes",
          description: "Calculates whether the player solved the case or made a wrong accusation across three ending paths.",
        },
        {
          tag: "System",
          title: "Review and retry loop",
          description: "Flags errors in the culprit, event order, or motive on the fail screen so players can review their clues.",
        },
        {
          tag: "My role",
          title: "All systems in Unity C#",
          description: "I wrote all game systems and mini-games in Unity C#, while teammates drew the 2D art in Procreate and helped write the story.",
        },
      ],
    },
  ],
  result:
    "Delivered: a playable PC detective game entered in the 25th National Software Contest (NSC 25, code 25p21e0082), where it qualified for the second round.\nGameplay: combines crime scene search, forensic lab mini-games, suspect questioning, and an evidence-driven deduction board with three ending paths.",
  gallery: [
    "/projects/criminal-mind/main-menu.webp",
    "/projects/criminal-mind/title-screen.webp",
    "/projects/criminal-mind/settings-panel.webp",
    "/projects/criminal-mind/case-select.webp",
    "/projects/criminal-mind/case-dossier.webp",
    "/projects/criminal-mind/crime-scene-search.webp",
    "/projects/criminal-mind/forensic-centrifuge.webp",
    "/projects/criminal-mind/office-dialogue.webp",
    "/projects/criminal-mind/suspect-interview.webp",
    "/projects/criminal-mind/deduction-whiteboard.webp",
    "/projects/criminal-mind/case-fail-screen.webp",
  ],
  captions: {
    "/projects/criminal-mind/main-menu.webp":
      "Main menu set in a dark interrogation observation room with Setting, Gallery, START, and Continue labels",
    "/projects/criminal-mind/title-screen.webp":
      "Title screen showing the observation room scene with a Tap To Start prompt",
    "/projects/criminal-mind/settings-panel.webp":
      "Settings panel with music and sound effect sliders, fullscreen toggle, and 1920x1080 resolution selector",
    "/projects/criminal-mind/case-select.webp":
      "Case selection screen displaying three case folders, with Case 01 unlocked and Cases 02 and 03 locked",
    "/projects/criminal-mind/case-dossier.webp":
      "Case 01 dossier notebook listing victim Kanokporn, age 25, poisoned in her office, and initial clues (in Thai)",
    "/projects/criminal-mind/crime-scene-search.webp":
      "Crime scene search in a taped-off office with numbered markers and three items to find at the top (in Thai)",
    "/projects/criminal-mind/forensic-centrifuge.webp":
      "Forensic lab centrifuge mini-game with red tap targets matching two sample vials to the victim",
    "/projects/criminal-mind/office-dialogue.webp":
      "Dialogue scene in an office conference room introducing three characters and their workplace link (in Thai)",
    "/projects/criminal-mind/suspect-interview.webp":
      "Suspect interview in a detective office offering two dialogue options to question the witness (in Thai)",
    "/projects/criminal-mind/deduction-whiteboard.webp":
      "Deduction whiteboard where the player orders four events and selects the culprit, murder weapon, and motive (in Thai)",
    "/projects/criminal-mind/case-fail-screen.webp":
      "Case 01 failure screen explaining that the culprit, event order, or motive was wrong, with retry buttons (in Thai)",
  },
  noSource: "A school project from 2023 with no public repository.",
};
