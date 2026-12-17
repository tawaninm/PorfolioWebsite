import type { Workflow } from "../workflows.ts";

export const workflow: Workflow = {
  id: "plan-ticket-check",
  title: "Agents that must prove a task is done",
  why:
    "AI agents kept ticking tasks as done without rerunning checks, overwrote a single shared plan file 74 times while juggling parallel work, and could still reach secret files through shell commands or MCP tools. I designed the folder layout, approval gates, hook rules, and verification checks, while AI agents wrote most of the scripts, hooks, and tests.",
  steps: [
    [
      "Open a task folder",
      "Create one kebab-case folder with plan.md and tickets.md, and register its status in PLANS.md.",
    ],
    [
      "Approve the written plan",
      "Fill the 11-section plan template with assumptions, invariants, and gates, and wait for human approval before editing three or more files.",
    ],
    [
      "Guard every tool call",
      "Run Claude Code hooks on every prompt and tool call to route skills, block secret paths, and log tool names without inputs.",
    ],
    [
      "Attach a verify command",
      "Give each ticket a verify line with a real check command; editing tickets.md triggers verify_gate.js to check proof statically.",
    ],
    [
      "Rerun proof before ticking",
      "Run verify_ticket.py without a shell to execute every ticked verify command against a 12-program allow-list and return PASS, FAIL, MISSING, or REFUSED.",
    ],
    [
      "Review and archive cleanly",
      "Use a read-only Claude Code verifier in mixed swarms when needed, run kb_doctor.py, and archive the folder with a durable spec.",
    ],
  ],
  parts: [
    {
      name: "verify_ticket.py",
      kind: "Script",
      by: "own",
      does: "Reruns every verify command under ticked tickets without a shell, using a 12-program allow-list and 300-second timeout.",
    },
    {
      name: "verify_gate.js",
      kind: "Hook",
      by: "own",
      does: "Runs on Edit, Write, and MultiEdit of tickets.md to check statically that every ticked task has an allowed verify line.",
    },
    {
      name: "block_secret_reads.js",
      kind: "Hook",
      by: "own",
      does: "Blocks shell and MCP tool calls whose path or command fields reference env, key, token, or credential files.",
    },
    {
      name: "skill_router.js",
      kind: "Hook",
      by: "own",
      does: "Matches the end of a prompt against the skill category table and prints up to two topic hints without blocking.",
    },
    {
      name: "trace_events.js",
      kind: "Hook",
      by: "own",
      does: "Logs tool name, timestamp, session ID, and error flag to a hidden trace file while skipping all inputs and outputs.",
    },
    {
      name: "kb_doctor.py",
      kind: "Script",
      by: "own",
      does: "Audits the workspace in read-only mode for unregistered plan folders, bad statuses, stray plan files, stale indexes, and long handoffs.",
    },
    {
      name: "swarm_claude.py and claude-code-member",
      kind: "Skill",
      by: "own",
      does: "Lets an Antigravity swarm member send review work to a read-only Claude Code worker capped at 2 USD per call.",
    },
    {
      name: "vault_backup.py and snapshot_machine_state.py",
      kind: "Script",
      by: "own",
      does: "Commits note folders every 30 minutes with a 2-hour pause flag and saves redacted machine configs for recovery.",
    },
    {
      name: "Claude Code, Antigravity CLI, and Hermes Agent",
      kind: "Agent",
      by: "existing",
      does: "Run the interactive coding, swarm, and Discord sessions that share the Markdown plans, rules, and verification scripts.",
    },
  ],
  learned: [
    "Make hooks fail loud, not silent. The first verify_gate.js exited 0 when Python failed to start, hiding a broken gate until a second-opinion review caught it; it now exits 2 with the exact error.",
    "Treat commands inside tickets.md as untrusted input. Agents can edit Markdown, so verify_ticket.py runs without a shell, rejects command chaining, and blocks write flags like ruff --fix, git --output, and npx without --no-install.",
    "Give every parallel task its own folder and keep trace logs in a dot-folder. Overwriting one shared plan file broke links 74 times, and putting traces in a normal folder triggered stray-file warnings from kb_doctor.py.",
    "Skip literal git commit messages in secret guards and add a pause flag to auto-backups. Matching commit text caused four false blocks in one day, and a 30-minute backup once committed 52 half-edited notes before --pause was added.",
  ],
  facts: [
    { value: "38", label: "Automated tests covering verify_ticket.py (28) and verify_gate.js (10)" },
    { value: "4", label: "Claude Code hooks guarding secrets, ticket proofs, skill routing, and traces" },
    { value: "12", label: "Allow-listed programs in verify_ticket.py with no shell and 7 read-only git commands" },
    { value: "$0.17 / 35 s", label: "Measured read-only Claude Code verifier call inside a 4-agent mixed swarm ($2 cap)" },
  ],
  shots: [
    {
      src: "/projects/tawan-os/request-flow.webp",
      alt: "Diagram of a request moving from Discord or terminal through Hermes, proxies, secret guard, tools, and the ticket checker",
      caption: "How a request moves through the harness: secret guard before tools, ticket checker after work, and shared Markdown files.",
    },
    {
      src: "/projects/workflows/plan-ticket-check/ticket-check.webp",
      alt: "Terminal output of verify_ticket.py showing six PASS lines and one red FAIL line for a ticked task",
      caption: "Real verify_ticket.py output catching a ticked task whose unit test command still exited 1 (local repository path redacted).",
    },
    {
      src: "/projects/tawan-os/discord-run.webp",
      alt: "Discord conversation where Hermes Agent runs tests, updates a Lambda function, reports a 600-second timeout, and resumes",
      caption: "Real Discord session where Hermes Agent reports test and DLQ check logs, hits a 600-second CLI timeout, and resumes after a continue reply (in Thai).",
    },
  ],
  madeWith: ["tawan-os-agent-harness", "pilot-shortlink", "contextforge", "hd2d-explorer"],
  limits:
    "The allow-list in verify_ticket.py is not a sandbox because python -c, node -e, npm run, and uv run can execute arbitrary code, so a ticket file from someone else must be read first. The verify_gate.js hook only checks statically after Claude Code edits a file; it does not run the test, cannot catch a no-op command like python -c pass, and is bypassed by shell commands or by Antigravity CLI, which does not load Claude hooks. There is no file lock when two agents edit tickets.md at once, pooled Antigravity processes keep old rules until restarted, and automated second-opinion reviews and script-counted retries are not built yet.",
};
