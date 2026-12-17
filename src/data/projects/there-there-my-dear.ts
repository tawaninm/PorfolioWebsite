import type { Project } from "../projects.ts";

export const thereThereMyDear: Project = {
  // Facts: Project_IntroGame game and systems reports (Oct 2026), git blame of the repository, checked 2026-12-17
  slug: "there-there-my-dear",
  title: "ขวัญเอ้ย ขวัญมา (There, There, My Dear)",
  category: "game-interactive",
  tracks: ["fullstack", "qa", "uxui"],
  role: "Project manager and developer · built with AI coding agents",
  team: "6 people",
  myPart: [
    "Planned, scheduled and tracked the work of the team",
    "Wrote the map generator, its curved paths and the player marker, starting from existing code that I adapted",
    "Kept cards and map settings in data files and built a live card preview, so teammates could change values without code",
    "Set up the audio manager, main menu, settings panel and Thai fonts, and fixed bugs found in playtests",
  ],
  keyMetric: "42 Cards · 8-Floor Map · First Playtest With 9 Players",
  architecture: "Unity 6 project in C#. One run state holds health, deck, incense and map position, and is saved as JSON. Combat, map, events and shop report back to a game flow manager through C# events.",
  decisions: [
    {
      decision: "Keep cards and map settings in data files",
      rationale: "Two kinds of people had to change them: the ones who write code and the ones who do not. With a live preview in the editor, a card can be checked without starting the game.",
    },
    {
      decision: "Show information better before changing the numbers",
      rationale: "In the first playtest the difficulty scored 3.78 out of 5, while understanding the two resources scored 3.22. Players were stuck on reading the game, so the team fixed that first.",
    },
    {
      decision: "Fall back to a fixed map",
      rationale: "The generator tries 50 times to draw a map that follows every rule. If it fails, the player gets a fixed map instead of a broken one.",
    },
  ],
  verification: [
    "A map test in the Unity editor checks 300 random seeds: every path to the boss passes a temple, shop or crematorium",
    "First playtest: 9 players, 16 to 19 October 2026, 26-question survey",
    "Second playtest: 1 player, 26 October 2026, so it only shows a direction",
  ],
  thumbnail: "/projects/there-there-my-dear/play_07_combat_board.jpg",
  heroImage: "/projects/there-there-my-dear/menu.webp",
  date: "Jul – Oct 2026",
  tags: ["Unity 6", "C#", "Card game", "Procedural map", "Playtesting"],
  techStack: ["Unity 6 (URP)", "C#", "ScriptableObjects", "JSON save files", "TextMesh Pro", "Git"],
  summary:
    "A Thai horror card game for Windows. A young folk healer plays cards against ghosts by candlelight, and chooses between white magic, which costs merit, and black magic, which hits harder but builds up a curse. Made for the game design course at KMITL.",
  problem:
    "Each run had to be short and different from the last one, and teammates who do not write code had to be able to change the cards and the map. The first playtest then showed that players liked the mood but had trouble reading the rules.",
  process: "Paper rules → map and card prototypes → full run → playtest with 9 players → fixes → second playtest.",
  result:
    "Delivered: a playable Windows build with an opening story, a tutorial, 42 cards, an 8-floor map and a boss with two forms. One run takes 20 to 30 minutes.\nMeasured: 9 players rated the mood 4.89 out of 5 and the game overall 4.33. The lowest score was 3.11, for whether the merit and curse costs felt fair.",
  highlights: [
    { label: "Mood", value: "4.89 / 5", detail: "Survey of 9 players, first playtest" },
    { label: "Overall", value: "4.33 / 5", detail: "Same survey, nobody scored below 3" },
    { label: "Cards", value: "42", detail: "Half white magic, half black magic" },
    { label: "Map test", value: "300 seeds", detail: "Checked by a test in the Unity editor" },
  ],
  sections: [
    {
      title: "What teammates and AI did",
      content: "• Teammates wrote most of the card engine, the enemy turns and the game flow, and made the art and story\n• AI coding agents helped me write code, most of all for the random map and the camera\n• I checked the agents' work in the game and tuned it",
      type: "text",
    },
    {
      title: "A different map every run",
      content: "The player walks from the edge of the graveyard to the boss. A floor has one to three places, and a link leads to the next floor or skips one. Links never cross, and the first, fourth and seventh floors are always fights.",
      image: "/projects/there-there-my-dear/map-links.webp",
      imageCaption: "One generated map from above: shop, temple, crematorium, fights and events, with the boss on the right",
      type: "text",
    },
    {
      title: "What the first playtest found",
      content: "Nine people played online and answered a survey: three play this kind of game often and six are new to it. “First run” asks if they understood the game in it, “Attacks” if they knew who a ghost attacks, and “Prices” if the merit and curse costs felt fair. With nine players the scores show a direction and prove nothing.",
      type: "text",
    },
    {
      title: "What we changed",
      type: "grid",
      items: [
        { title: "Cards in hand were hard to read", tag: "4 of 9 players", description: "Pointing at a card now enlarges all of it. Before, players had to right-click every turn." },
        { title: "Some hands had no minion to play", tag: "4 of 9 players", description: "The first hand always holds one, and the shared pile in the middle offers two each turn." },
        { title: "Nobody burned cards at the crematorium", tag: "8 of 8 chose to upgrade", description: "It now only upgrades, and shows the card before and after." },
        { title: "The curse price felt unfair", tag: "3.11 out of 5", description: "Drawing a card with a curse is gone. A free shared pile replaced it." },
        { title: "The tutorial was only text", tag: "4 of 9 still unsure after it", description: "It is now 15 steps, and each waits until the player has done it." },
        { title: "Unclear who a ghost attacks", tag: "3.33 out of 5", description: "Partly fixed: the ghost reaches for its card first. A line to the target is still missing." },
      ],
    },
    {
      title: "How the systems connect",
      content: "Scenes read one run state and report back when they finish, so a fight, a shop and an event can be built and tested separately.",
      image: "/projects/there-there-my-dear/systems.webp",
      imageCaption: "Class overview from the project report, in Thai: game flow, map scene and fight",
      type: "text",
    },
    {
      title: "Known limits",
      content: "• There are only two kinds of normal enemy and five event stories, so runs repeat.\n• The deck is not shuffled back in when it runs out, which can leave a player without cards against the boss.\n• Some cards are still too strong or too weak.\n• The changes after the first playtest were tried by one player only.",
      type: "callout",
    },
  ],
  gallery: [
    "/projects/there-there-my-dear/play_07_combat_board.jpg",
    "/projects/there-there-my-dear/boss.webp",
    "/projects/there-there-my-dear/reward.webp",
    "/projects/there-there-my-dear/upgrade.webp",
    "/projects/there-there-my-dear/shop.webp",
    "/projects/there-there-my-dear/event.webp",
    "/projects/there-there-my-dear/temple.webp",
    "/projects/there-there-my-dear/play_16_cardbook.jpg",
    "/projects/there-there-my-dear/map-editor.webp",
  ],
  videoUrl: "https://youtu.be/wH2QZ6Mb-eo",
  githubUrl: "https://github.com/Yu-mai-wai-Yu-mai-wai/Project_IntroGame",
};
