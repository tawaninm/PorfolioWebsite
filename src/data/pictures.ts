import type { Project } from "./projects.ts";
import { lookOf } from "./site.ts";

export interface Shot {
  src: string;
  alt: string;
  caption?: string;
}

const dorm = "/images/Project/Chaodom";
const lorcana = "/images/Project/Lorcana";

/** What each picture shows. Projects not listed here show their gallery without captions. */
const captions: Record<string, string> = {
  "/projects/gumon-monstask/monstask-landing-hero-mobile.webp": "The proof of concept at 390 px. It was built for desktop first, so mobile scope was a decision for the BA",

  "/projects/chao-dom/persona.webp": "Persona drawn from the interviews: a student who needs a dorm near campus (in Thai)",
  [`${dorm}/App Screens Overview/3.png`]: "Home: search, categories and dorms nearby",
  [`${dorm}/App Screens Overview/4.webp`]: "Search: recent places, then results as a list",
  "/projects/chao-dom/dorm-detail.webp": "Dorm details: photos, price, costs, rules and reviews",
  [`${dorm}/App Screens Overview/6.webp`]: "Map: the dorm, the route to campus and public transport",
  [`${dorm}/App Screens Overview/7.webp`]: "Wishlist: saved dorms",
  "/projects/chao-dom/compare.webp": "Comparison: two dorms side by side",
  [`${dorm}/App Screens Overview/9.webp`]: "Contact: the channels listed by the dorm owner",
  [`${dorm}/App Screens Overview/10.webp`]: "Report a problem: choose a type, describe it, follow the answer",
  [`${dorm}/App Screens Overview/11.webp`]: "Reviews: empty state, list, writing a review",
  [`${dorm}/UI Component Map/1.png`]: "Home with its iOS components labelled",
  [`${dorm}/UI Component Map/2.webp`]: "Wishlist with its iOS components labelled",
  "/projects/chao-dom/dorm-detail-components.webp": "Dorm details with their iOS components labelled",

  [`${lorcana}/04_deck_builder.webp`]: "Deck builder: filter the card set, then add cards to a deck",
  [`${lorcana}/09_deck_analytics.png`]: "Deck statistics: cost curve and card types",
  [`${lorcana}/05_match_lobby.png`]: "Match lobby: choose a deck, then a private room or matchmaking",
  [`${lorcana}/06_match_create_room_modal.webp`]: "A private room gets a 6-digit code to share",
  [`${lorcana}/Match_found.png`]: "Matchmaking has found an opponent",
  [`${lorcana}/Mulligan.png`]: "Mulligan: replace cards before the first turn",
  [`${lorcana}/attacke_opponent.webp`]: "Choosing an opponent's card to challenge",
  [`${lorcana}/Card_Inspector.png`]: "Card inspector: full text and statistics of one card",
  [`${lorcana}/11_user_dashboard.webp`]: "Saved decks of a signed-in player",

  "/projects/contextforge/server-page.webp": "Page of one server: its highest risk, its source and the risk of each tool (live site, 16 December 2026)",
  "/projects/contextforge/landing.webp": "Landing page: pick servers and see the most they can do before taking the config file",
  "/projects/contextforge/skills.webp": "The skill list with client filters and the config cart",
  "/projects/contextforge/server-mobile.webp": "The same server page on a phone",
  "/projects/contextforge/hero.webp": "Frame of the film behind the landing page, generated with Google Flow",

  "/projects/pilot-shortlink/login-desktop.webp": "Login page of backend A (live site, 16 December 2026, in Thai)",
  "/projects/pilot-shortlink/login-mobile.webp": "Login page on a phone",
  "/projects/pilot-shortlink/stats-mobile.webp": "Link list with click statistics on a phone, using test data",

  "/projects/contextforge/scan-result.webp": "A trial skill with a hidden instruction: the scan finds three problems (1) and lists them (2)",
  "/projects/contextforge/review.webp": "The same skill in the review queue (1). The admin has to write a note to reject it (3)",
  "/projects/contextforge/admin.webp": "Admin page: what waits for review, what is live and how many configs were made (November 2026)",
  "/projects/contextforge/cart.webp": "Two items in the cart (1), the client to set up (2) and the button that makes the file (3)",
  "/projects/contextforge/config.webp": "The finished config for Cursor (1), ready to download (2)",
  "/projects/lorcana/cpu-alarm.webp": "CPU passes the 60% line during the load test on 12 October 2026, and the alarm asks for more servers",
  "/projects/lorcana/scaling-activity.webp": "The same test in the scaling log: from 3 to 4 servers, then back down when the load stops",
  "/projects/lorcana/rejoin.webp": "After a lost connection the lobby offers the way back into the match",
  "/projects/lorcana/ability.webp": "A card ability is resolved when the card is played (message in Thai)",
  "/projects/lorcana/match-point.webp": "Late in a match: 16 of the 20 points needed to win",
  "/projects/tawan-os/discord-run.webp": "A real run from Discord, in Thai: an agent runs tests and a queue check, times out after 600 seconds, and goes on when told to",
  "/projects/there-there-my-dear/boss.webp": "The boss in his second form",
  "/projects/there-there-my-dear/reward.webp": "After a win: ten sticks of incense and one new card",
  "/projects/there-there-my-dear/upgrade.webp": "The crematorium upgrades one card",
  "/projects/there-there-my-dear/shop.webp": "The spirit house sells cards and blessings for incense",
  "/projects/there-there-my-dear/event.webp": "An event at an abandoned well with two choices",
  "/projects/there-there-my-dear/temple.webp": "The temple gives health back",
  "/projects/there-there-my-dear/map-editor.webp": "The map scene in Unity with the generator settings on the right",
  "/projects/there-there-my-dear/play_07_combat_board.jpg": "A fight: own cards in front, the ghost on the other side of the table",
  "/projects/there-there-my-dear/play_16_cardbook.jpg": "The card book keeps every card found so far, 40 of 42 here",
};

/** Pictures of a project that its sections do not already show. */
export function album(project: Project): Shot[] {
  const used = new Set([project.heroImage || project.thumbnail, ...(project.sections ?? []).flatMap((s) => [s.image, ...(s.items ?? []).map((i) => i.image)])]);
  const { short } = lookOf(project.slug);
  return [...new Set(project.gallery)]
    .filter((src) => !used.has(src))
    .map((src, i) => {
      const caption = project.captions?.[src] ?? captions[src];
      return { src, caption, alt: caption ?? `${short}, picture ${i + 1}` };
    });
}
