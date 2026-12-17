import type { Workflow } from "../workflows.ts";

export const workflow: Workflow = {
  id: "web-from-brief-to-deploy",
  title: "One router skill for a whole web app",
  why: "Before this workflow, building a full-stack web app with AI meant stitching separate skills and chat threads together by hand. Agents skipped tests, forgot rules between steps, or reported passing checks while a test still failed. I designed the 10 stages, the decision gates, the limits, and the checks, while AI agents (Claude Code and Antigravity CLI) wrote most of the code.",
  steps: [
    [
      "Intake and level",
      "Write testable acceptance criteria, pick engineering level 1 to 3, and stop for Tawan to approve.",
    ],
    [
      "Research with sources",
      "Record user, competitor, and stack notes in markdown files with a source for every claim.",
    ],
    [
      "UX and UI design",
      "Run the UX/UI workflow to build design tokens, screen state tables, and layouts for approval.",
    ],
    [
      "System and API design",
      "Pick a stack profile and write a hand-authored OpenAPI contract, data model, and threat model.",
    ],
    [
      "Plan and red tests",
      "Split work into vertical tickets and write failing contract and end-to-end tests before any feature code.",
    ],
    [
      "Build backends and UI",
      "Assign feature tickets to Antigravity CLI in separate git worktrees without letting it edit tests or the contract.",
    ],
    [
      "Verify and security review",
      "Re-run every suite in Claude Code, check design tokens, and run an independent security and feature review.",
    ],
    [
      "Migrate, deploy, and record",
      "Set host secrets, run additive migrations, deploy with Tawan's approval, smoke test live, and write the case study.",
    ],
  ],
  parts: [
    {
      name: "web-build-workflow",
      kind: "Skill",
      by: "own",
      does: "Routes a web project across 10 stages, 3 engineering levels, and 2 backend stack profiles without duplicating child skill rules.",
    },
    {
      name: "uxui-workflow",
      kind: "Skill",
      by: "own",
      does: "Runs design briefs, design tokens, screen state tables, and UI audits before frontend code starts.",
    },
    {
      name: "verify.py",
      kind: "Script",
      by: "own",
      does: "Runs lint, typecheck, build, local migrations, server startup, contract tests, and Playwright e2e in one command.",
    },
    {
      name: "ds-check.mjs",
      kind: "Script",
      by: "own",
      does: "Fails frontend checks if source files contain raw hex colors, raw pixel values, or unknown CSS variables.",
    },
    {
      name: "grilling",
      kind: "Skill",
      by: "existing",
      does: "Asks structured intake questions at the start so rough ideas turn into testable acceptance criteria.",
    },
    {
      name: "Claude Code",
      kind: "Agent",
      by: "existing",
      does: "Writes specs, OpenAPI contracts, and failing tests, re-runs verification, reviews diffs, and syncs Trello.",
    },
    {
      name: "Antigravity CLI (agy)",
      kind: "Agent",
      by: "existing",
      does: "Implements backend and frontend tickets in isolated git worktrees and runs read-only feature reviews.",
    },
    {
      name: "Trello connector",
      kind: "MCP",
      by: "existing",
      does: "Mirrors ticket progress one-way from tickets.md to a private board for mobile tracking at level 2 and up.",
    },
    {
      name: "Vitest",
      kind: "App",
      by: "existing",
      does: "Runs the shared OpenAPI contract test suite against both backend profiles.",
    },
    {
      name: "Playwright",
      kind: "App",
      by: "existing",
      does: "Runs browser end-to-end tests and axe accessibility checks on desktop and mobile widths.",
    },
  ],
  learned: [
    "Always re-run verification yourself and forbid feature agents from editing tests. In the pilot, an agent reported 53/53 passing tests while a re-run caught 1 failure, and locking test files exposed 3 bugs in Claude's own tests.",
    "Run a separate reviewer that sees only the plan and diff even after every test passes. Across pilot-addons and pilot-oauth, independent security and read-only reviews caught 13 extra full-feature issues plus an OAuth pre-hijack bug and rate-limit flaws.",
    "Measure host limits on the real deployed account instead of trusting local dev or docs. Local wrangler dev hid Cloudflare Workers CPU and WebCrypto PBKDF2 caps (100,000 iterations), and Render proxy headers did not match its docs until tested live with 40 requests.",
    "Run heavy test suites one at a time on an 8 GB machine and keep project code outside the Obsidian vault. Running two verify suites beside an agent exhausted memory and killed the local gateway, and putting node_modules inside the vault slowed startup across about 46,000 files.",
  ],
  facts: [
    {
      value: "10 stages",
      label: "Intake to record across 3 levels and 2 stack profiles",
    },
    {
      value: "27 gaps",
      label: "Missing rules caught in the first pilot and fixed in the skill",
    },
    {
      value: "110 / 64",
      label: "Contract and Playwright tests passing on both backends after sign-in with Google and GitHub was added (58 and 20 in the first release)",
    },
    {
      value: "100",
      label: "Lighthouse mobile accessibility score on both deployed backends",
    },
    {
      value: "322 / 102 ms",
      label: "Measured redirect p95 from Thailand on Workers and awake Render",
    },
  ],
  shots: [
    {
      src: "/projects/pilot-shortlink/login-desktop.webp",
      alt: "Pilot Shortlink desktop login screen with email, password, Google, and GitHub sign-in buttons",
      caption:
        "Login screen built with the workflow, including email sign-in, password reset, and Google and GitHub OAuth (in Thai)",
    },
    {
      src: "/projects/pilot-shortlink/stats-desktop.webp",
      alt: "Pilot Shortlink light-mode desktop dashboard showing the URL form, shortened link row, click count, and referrer breakdown",
      caption:
        "Light-mode desktop dashboard with link form, 30-day click chart, and referrer bar using smoke-test data (in Thai)",
    },
    {
      src: "/projects/pilot-shortlink/stats-dark.webp",
      alt: "Pilot Shortlink dark-mode desktop dashboard showing the same shortened link and click chart",
      caption:
        "Dark-mode desktop dashboard checked against design tokens with ds-check and Playwright (in Thai)",
    },
    {
      src: "/projects/pilot-shortlink/stats-mobile.webp",
      alt: "Pilot Shortlink mobile dashboard showing stacked URL inputs, link row, and click chart",
      caption:
        "Mobile layout of the link dashboard checked in Playwright alongside desktop widths (in Thai)",
    },
  ],
  madeWith: ["pilot-shortlink"],
  limits:
    "It has run through one pilot app in three rounds, so there is no starter repository yet. The strictest of its three levels has not been used on a real project, and checks run on my machine, not on GitHub Actions.",
};
