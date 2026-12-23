/** Diagrams for the lead case studies. Every fact here is already in the case text in projects.ts. */
export type Diagram =
  | { kind: "flow"; caption: string; steps: [title: string, text?: string][] }
  | { kind: "split"; caption: string; from: [string, string?]; to: [string, string?][]; end: [string, string?] }
  | { kind: "bars"; caption: string; unit: string; bars: [label: string, value: number][] };

/** Project slug, then the title of the section that shows them. */
export const diagrams: Record<string, Record<string, Diagram[]>> = {
  "gumon-monstask": {
    "User flow & journey": [
      { kind: "flow", caption: "Customise the dashboard", steps: [["Widget Library"], ["Preview"], ["Add now", "or customise first"], ["Save setup"], ["Remove", "asks first, never deletes real data"]] },
      { kind: "flow", caption: "Worklog to timesheet", steps: [["Log work", "private"], ["Preview", "pick the fields to share"], ["Export or submit", "only when the user chooses"]] },
    ],
    "Design system & tokens": [
      { kind: "flow", caption: "One colour through the tiers: a screen never uses the raw value", steps: [["Brand", "blue.600"], ["Alias", "primary.default"], ["Mapped", "surface.action.default"], ["Component", "primary button"]] },
      { kind: "bars", caption: "121 tokens by tier", unit: "", bars: [["Brand", 68], ["Alias", 12], ["Mapped", 33], ["Responsive", 8]] },
    ],
  },
  "lorcana-cloud-playlab": {
    "Three parts, scaled separately": [
      { kind: "flow", caption: "One move in a live match", steps: [["Player A", "plays a card"], ["API Gateway", "open connection"], ["Lambda", "finds the room"], ["DynamoDB", "keeps the room"], ["Player B", "sees the move"]] },
    ],
    "What the tests on AWS showed": [{ kind: "bars", caption: "Card data sent to the browser, before and after gzip", unit: " KB", bars: [["Before", 2350], ["After", 437]] }],
  },
  contextforge: {
    "From submission to config file": [
      { kind: "flow", caption: "Nothing is listed until an admin approves it", steps: [["Submit", "or import from GitHub"], ["Scan", "patterns and risk level"], ["Review", "admin decides"], ["Generate", "config for one client"]] },
    ],
  },
  "pilot-shortlink": {
    Problem: [
      { kind: "split", caption: "One API file, two backends, one test suite", from: ["API file", "requirements and error cases"], to: [["Backend A", "Cloudflare Workers"], ["Backend B", "Render"]], end: ["Contract tests", "58 of 58 on both"] },
    ],
    "Results and limits": [
      { kind: "bars", caption: "Redirect time from Thailand, 50 requests each, B already awake", unit: " ms", bars: [["A, p50", 197], ["A, p95", 322], ["B, p50", 90], ["B, p95", 102]] },
    ],
  },
  testdesk: {
    "From a failed step to a closed bug": [
      { kind: "flow", caption: "Status of a bug. Every move can be taken back", steps: [["Open"], ["In progress"], ["Fixed"], ["Verified"], ["Closed", "or reopened"]] },
    ],
  },
  "tawan-os-agent-harness": {
    "How a request moves through the system": [
      { kind: "split", caption: "Who does what with one request", from: ["Hermes", "takes it from Discord"], to: [["Claude Code", "plans and reviews"], ["Antigravity", "writes larger changes"]], end: ["Shared files", "decisions, lessons, mistakes"] },
    ],
    "Checks that do not depend on the agent's word": [
      { kind: "flow", caption: "Before a tool call runs", steps: [["Tool call", "path or command"], ["Secret guard", "compares names and patterns"], ["Stop or run", "a match is stopped"]] },
      { kind: "flow", caption: "Before a task counts as done", steps: [["Plan", "three or more files"], ["Approval", "by me"], ["Work", "by an agent"], ["Check command", "run again by a script"], ["Pass or fail", "decided by the exit code"]] },
      { kind: "bars", caption: "First and second reply through the proxy, one measurement", unit: " s", bars: [["First", 206], ["Second", 5.7]] },
    ],
  },
  "there-there-my-dear": {
    "A different map every run": [
      { kind: "flow", caption: "How one map is made", steps: [["Random seed", "or a fixed one for tests"], ["Places", "1 to 3 on each floor"], ["Links", "never cross"], ["Rules", "every path has a rest stop"], ["Map", "a fixed one after 50 failed tries"]] },
    ],
    "What the first playtest found": [
      { kind: "bars", caption: "Average answer of 9 players, 5 is best", unit: "", bars: [["Mood", 4.89], ["Variety", 4.44], ["Overall", 4.33], ["Difficulty", 3.78], ["First run", 3.67], ["Attacks", 3.33], ["Merit, curse", 3.22], ["Prices", 3.11]] },
    ],
  },
};
