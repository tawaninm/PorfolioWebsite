import type { Workflow } from "../workflows.ts";

export const workflow: Workflow = {
  id: "n8n-dispatch",
  title: "n8n for the small repeated jobs",
  why: "Quick notes and tasks from Discord, scheduled health checks, and social post drafts did not belong inside an AI agent's main prompt loop. Letting agents build raw curl commands risked printing secrets, and re-importing JSON without matching existing IDs created duplicate workflows on the n8n canvas. I set up self-hosted n8n in Docker and designed the workflow steps, secret-handling limits, and storage checks, while AI agents wrote most of the Python bridge and dispatch code.",
  steps: [
    [
      "Store workflows as JSON",
      "Save every workflow definition as a JSON file and bind-mount n8n data off the system drive.",
    ],
    [
      "Prune old execution logs",
      "Configure n8n to drop execution history older than 168 hours or past 1,000 runs so SQLite stays small.",
    ],
    [
      "Sync workflows in place",
      "Use n8n_bridge.py to import, export, publish, or update workflows by matching name or ID without duplicates.",
    ],
    [
      "Match strict chat prefixes",
      "Trigger n8n-dispatch only when a Discord message begins with a fixed note or task prefix.",
    ],
    [
      "Send via secret-safe script",
      "Run n8n_dispatch.py to read the webhook secret from environment variables and POST JSON without printing the secret.",
    ],
    [
      "Route inside n8n",
      "Normalize the payload in a Code node, switch by type, send notes to a Discord channel or tasks to Todoist, and return a status.",
    ],
    [
      "Fail loudly without fallback",
      "Return exit code 2 when the secret is missing and exit code 3 when n8n rejects or is offline instead of writing a local file.",
    ],
  ],
  parts: [
    {
      name: "n8n-dispatch",
      kind: "Skill",
      by: "own",
      does: "Defines strict Discord trigger prefixes, JSON payload shapes, and no-fallback failure rules for sending notes and tasks.",
    },
    {
      name: "n8n-automation-ops",
      kind: "Skill",
      by: "own",
      does: "Sets Docker bind-mount rules, log pruning limits, Code node sandbox rules, Discord webhook patterns, and in-place updates.",
    },
    {
      name: "n8n_dispatch.py",
      kind: "Script",
      by: "own",
      does: "Reads the webhook secret from process or Windows user env, validates ASCII headers, posts JSON to n8n, and exits 0, 2, or 3.",
    },
    {
      name: "n8n_bridge.py",
      kind: "Script",
      by: "own",
      does: "Lists, imports, exports, deletes, and activates workflows through the n8n REST API with a SQLite and Docker CLI fallback.",
    },
    {
      name: "n8n (Docker self-hosted)",
      kind: "App",
      by: "existing",
      does: "Runs the node-based workflows stored in four JSON files: an inbox, a 6-hour system monitor, and two Facebook auto-poster drafts.",
    },
    {
      name: "n8n-mcp",
      kind: "MCP",
      by: "existing",
      does: "Exposes workflow search, inspection, activation, execution, and log reading to agents under proxy deny rules.",
    },
    {
      name: "Discord and Todoist",
      kind: "App",
      by: "existing",
      does: "Receive the notes (Discord, over a webhook) and the tasks (Todoist) that the inbox workflow routes.",
    },
  ],
  learned: [
    "Use the HTTP Request node with a Discord webhook for one-way alerts instead of the built-in Discord node. The built-in node requires Bot OAuth server and channel settings and fails if unconfigured, while a JSON POST works cleanly.",
    "Write pure standard JavaScript inside n8n Code nodes. They run in an isolated sandbox where Node.js globals such as process.env, process.memoryUsage, and fs throw errors.",
    "Wrap webhook calls in a helper script that reads the secret itself and fails loudly when n8n is down. Letting agents write raw curl commands risks exposing secrets, and falling back to a local markdown inbox hides broken automations.",
    "Match existing workflow names or IDs on import and restart the n8n container if the UI shows stale state after SQLite writes. Generating a new ID on each import fills the canvas with duplicate workflows.",
  ],
  facts: [
    {
      value: "4 JSON files",
      label: "Saved workflows: an inbox, a 6-hour system monitor, and 2 Facebook auto-poster drafts",
    },
    {
      value: "24 nodes",
      label: "Total nodes across the four saved workflows (7, 4, 5, and 8 nodes)",
    },
    {
      value: "168 h / 1,000",
      label: "Execution log pruning limits (7 days max age or 1,000 runs)",
    },
    {
      value: "7 MCP tools",
      label: "Search, read, activate, deactivate, run, and execution audit exposed by n8n-mcp",
    },
  ],
  shots: [],
  madeWith: [],
  limits:
    "These run on my own machine and only while n8n is started. The inbox workflow is the one I used. The monitor and the two Facebook posters are saved drafts. n8n does not promise that a message is handled exactly once.",
};
