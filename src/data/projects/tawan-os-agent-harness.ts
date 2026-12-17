import type { Project } from "../projects.ts";

export const tawanOsAgentHarness: Project = {
  // Facts: TAWAN-OS docs/specs/{proxy_tool_bridge,harness_se_upgrade,harness_hardening,plan_folders}.md; counts read from the repo on 2026-12-16
  slug: "tawan-os-agent-harness",
  title: "TAWAN-OS: A Personal Harness for AI Coding Agents",
  category: "ai-systems",
  tracks: ["ai", "qa", "fullstack"],
  role: "Solo project: rules, architecture decisions, approval · built with AI coding agents",
  team: "Solo, with AI coding agents",
  myPart: ["Decide what the system does and in what order", "Set the safety rules and approve each plan", "Use it every day and report what breaks"],
  keyMetric: "1,513 Automated Tests · 2 Local Model Proxies · 3 Agents",
  architecture:
    "One agent takes requests from Discord or the terminal. Two local proxies with an OpenAI-compatible API pass them to the Antigravity and Claude Code command-line tools. All agents share the same rules, plans and memory, stored as Markdown files.",
  decisions: [
    {
      decision: "Tick a task only after its check command passes again",
      rationale: "In one project an agent reported 53 of 53 tests passing. Running them again found a failure. A script now repeats the check for every ticked task.",
    },
    {
      decision: "Block commands that touch secret files before they run",
      rationale: "The built-in read permission did not cover shell commands or MCP tools, so a plain command could still print a key file.",
    },
    {
      decision: "Accept tool calls only for tools the caller offered",
      rationale: "The proxy checks the tool name and its required fields, and marks tool output as data so that text in a file is not followed as an instruction.",
    },
    {
      decision: "Give every task its own folder with one plan and one ticket list",
      rationale: "Any agent can continue the work from the files without reading an old conversation.",
    },
  ],
  verification: [
    "Full pytest run on 16 December 2026: 1,513 passed, 1 skipped",
    "Secret guard, ticket checker and proxies each have their own test files",
    "A health script checks plans, links and note metadata in the workspace",
  ],
  thumbnail: "/projects/tawan-os/request-flow.webp",
  heroImage: "",
  date: "Jun 2026 – Present",
  tags: ["AI Agents", "MCP", "LLM Security", "Verification", "Developer Tools"],
  techStack: ["Python", "Pytest", "Claude Code", "Antigravity CLI", "Hermes Agent", "Model Context Protocol (MCP)", "Node.js hooks", "Obsidian / Markdown"],
  summary:
    "The workspace I use every day to study and build software with several AI agents. It gives them shared rules and memory, keeps them away from secret files, and checks their work before a task counts as done.",
  problem:
    "AI agents forget decisions between sessions, say work is finished when it is not, and can read files they should never open. Using several agents makes each of these harder to notice.",
  process:
    "Shared rule files → local proxies between agents → plan folders → secret guard → automatic check of finished tasks → skills loaded by topic.",
  result:
    "In daily use for coursework, this portfolio and the pilot-shortlink project.\nMeasured: keeping an agent process open between messages cut the reply time from 206 seconds on the first turn to 5.7 seconds on the second.",
  highlights: [
    { label: "Automated tests", value: "1,513", detail: "Pytest, 1 skipped, run on 16 Dec 2026" },
    { label: "Second reply", value: "5.7 s", detail: "First reply took 206 s, one measurement" },
    { label: "Skills", value: "167", detail: "Own and open-source, loaded by topic" },
    { label: "Agents", value: "3", detail: "Hermes, Claude Code, Antigravity" },
  ],
  sections: [
    {
      badge: "00 ROLES",
      title: "What AI did and what I decided",
      subtitle: "I own the rules and approvals, and agents write most of the code",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Rules and approval",
          description:
            "• Decide what the system should do and in what order\n• Set the safety rules and the list of actions that need my approval\n• Approve each plan before code is written\n• Use the system every day and report what breaks",
        },
        {
          tag: "AI agents",
          title: "Planning, code and review",
          description:
            "• Hermes takes requests from Discord and passes work on\n• Claude Code plans, writes checks and reviews\n• Antigravity writes larger code changes\n• Agents log each mistake with the rule that should prevent it",
        },
      ],
    },
    {
      badge: "01 ARCHITECTURE",
      title: "How a request moves through the system",
      subtitle: "From a message to a checked result",
      image: "/projects/tawan-os/request-flow.webp",
      imageCaption: "Agents share one set of files, and a task is ticked only after its check passes",
      type: "cards",
      items: [
        { title: "Local proxies", description: "Two small Python servers let any program with an OpenAI-style client use the Claude and Antigravity command-line tools, including tool calls." },
        { title: "Tools through MCP", description: "Agents can work in Obsidian, Figma, Blender, Aseprite and Unreal Engine. A script opens a desktop app only when a task needs it." },
        { title: "Shared memory", description: "Decisions, lessons and mistakes are Markdown files, so they can be read, searched and corrected by hand." },
      ],
    },
    {
      badge: "02 CHECKS",
      title: "Checks that do not depend on the agent's word",
      subtitle: "Scripts and hooks around each task",
      image: "/projects/tawan-os/ticket-check.webp",
      imageCaption: "Real output from 16 December 2026: a task that was already ticked shows FAIL, because a new test was still failing",
      type: "grid",
      items: [
        { tag: "Before", title: "Secret guard", description: "Looks at the paths and commands of each tool call and stops those that point to keys, tokens or env files." },
        { tag: "During", title: "Plan first", description: "Changes across three or more files need a written plan and my approval." },
        { tag: "After", title: "Ticket checker", description: "Runs the check command of every ticked task without a shell, and only for programs on an allow list." },
        { tag: "Always", title: "Mistake log", description: "Mistakes are written down so that a repeated one can become a rule or a test." },
      ],
    },
    {
      badge: "03 LIMITS",
      title: "Known limits",
      subtitle: "What this system does not do",
      content:
        "• It is built for one person on one Windows laptop.\n• The secret guard matches known names and patterns. It is a safety net and does not replace proper permissions.\n• The allow list is not a sandbox: an allowed program can still run any code.\n• The time saved has not been measured.\n• The repository is private because it also holds my notes.",
      type: "callout",
    },
  ],
  gallery: [
    "/projects/tawan-os/request-flow.webp", "/projects/tawan-os/ticket-check.webp",
    "/projects/tawan-os/discord-run.webp",
  ],
  noSource: "The repository is private because it also holds my notes.",
};
