import type { Project } from "../projects.ts";

export const testdesk: Project = {
  // Facts: testdesk/CASE_STUDY.md, docs/ux-audit.md and `verify.py all` on the CI run of pull request 2, figures as of 2026-12-24
  slug: "testdesk",
  title: "testdesk: Test Cases, Test Runs and Bug Reports for a Small QA Team",
  category: "software-qa",
  tracks: ["qa", "fullstack"],
  role: "Project Owner: problem, scope, design direction and testing by hand · most code written by AI agents",
  team: "Solo, with AI coding agents",
  myPart: [
    "Chose the problem, the scope and the stack",
    "Chose the design direction and asked for a sample test run on the login page",
    "Approved each step, then tested the live app and found that a bug status could not be taken back",
  ],
  keyMetric: "231 Cypress Tests · 559 Unit and API Tests",
  architecture:
    "A Vue 3 app and an Express 5 API share one origin on Vercel, next to PostgreSQL on Neon in the same region. The API is split into routes, services and repositories with SQL written by hand. One OpenAPI file holds all 39 operations, and both sides use the types generated from it. A small MCP server lets an AI assistant use the same API with a token.",
  decisions: [
    {
      decision: "Copy the test cases into a run when it starts",
      rationale: "A report from last month has to say what was tested then, not what the case says today.",
    },
    {
      decision: "Show a conflict instead of keeping the last result",
      rationale: "When two people test the same case, the second save is refused with the first person's result, and the note stays on screen.",
    },
    {
      decision: "Answer 404 for a project the user is not in",
      rationale: "403 would confirm that the project exists. One middleware guards every project route.",
    },
    {
      decision: "Count failed logins in the database",
      rationale: "Serverless instances do not share memory, so a counter in one of them can be passed by.",
    },
    {
      decision: "Give a program a token for one project, not a login",
      rationale: "A token that leaks opens one project. It cannot delete anything or see who the members are, and it stops at once when it is revoked.",
    },
    {
      decision: "Link a Google or GitHub login by verified email only",
      rationale: "Otherwise somebody could sign up with an address that is not theirs and wait for its owner to arrive.",
    },
  ],
  verification: [
    "231 Cypress tests against the built app, with axe on every page at three widths",
    "559 unit and API tests on PostgreSQL 18; one of them calls every operation with the wrong account",
    "Postman collection with 70 requests and 105 checks, run in CI and against the live site",
    "A UX audit and two code reviews of the first version found 25 critical and major defects; each got a failing test before the fix",
  ],
  thumbnail: "/projects/testdesk/run.webp",
  heroImage: "",
  date: "Dec 2026",
  tags: ["Test Cases", "Bug Reports", "End-to-End Testing", "OpenAPI", "OAuth", "MCP", "Accessibility", "AI-Assisted Development"],
  techStack: ["Vue 3", "TypeScript", "Pinia", "Express 5", "PostgreSQL (Neon)", "OpenAPI 3.1", "OAuth 2.0", "MCP", "Cypress", "Vitest", "Postman", "axe", "Vercel"],
  summary:
    "A web app where a small QA team writes test cases, runs them as regression, smoke or UAT, and files a bug from a failed result. The login page has demo accounts and a short test run to try before signing up.",
  problem:
    "A small QA team often keeps test cases and bug reports in spreadsheets. Editing a case changes what an old report seems to say, two testers overwrite each other, and nobody sees which failed case already has a bug.",
  process:
    "24 acceptance criteria → OpenAPI contract → failing tests for one slice → code by an agent that could not edit the tests → review → UX audit → deploy.",
  result:
    "Delivered: a live app with two demo projects, one in English and one in Thai, and a public repository.\nMeasured on the login page with Lighthouse: performance 99 on mobile and 100 on desktop, accessibility 100.",
  highlights: [
    { label: "Browser tests", value: "231", detail: "Cypress, in CI on every push" },
    { label: "Unit and API tests", value: "559", detail: "PostgreSQL 18 in CI" },
    { label: "API operations", value: "39", detail: "All in one OpenAPI file" },
    { label: "Accessibility", value: "100", detail: "Lighthouse, login page" },
  ],
  sections: [
    {
      badge: "00 ROLES",
      title: "What AI did and what I decided",
      subtitle: "AI agents wrote most of the code. I owned the problem, the scope and the decisions.",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Decisions and testing by hand",
          description:
            "• Chose the problem, the scope and the stack\n• Chose one of the design directions and asked for a sample run on the login page\n• Approved the plan and each gate\n• Tested the live app and sent back what was wrong",
        },
        {
          tag: "AI agents",
          title: "Contract, tests, code and review",
          description:
            "• Claude Code wrote the API contract, the failing tests and the reviews\n• Antigravity CLI wrote most of the code that makes the tests pass\n• The agent writing features could not change the tests or the contract\n• A separate agent did the UX audit",
        },
      ],
    },
    {
      badge: "01 RUN",
      title: "A test run is a line with stops",
      subtitle: "One case at a time, one key for each result",
      content:
        "Each case is a stop on the line, and the stop shows the result by its shape. P, F, B and S set pass, fail, blocked and skipped, and the buttons do the same. The run holds its own copy of the cases, so a later edit does not change the report.",
      image: "/projects/testdesk/run.webp",
      imageCaption: "A regression run with one failed case and five left, using sample data",
      type: "text",
    },
    {
      badge: "02 CONFLICT",
      title: "Two testers, one case",
      subtitle: "The second result is refused, not lost",
      content:
        "Every result carries a version number. A save with an old version gets the current result back, and the page says who was first and that nothing was saved. Choosing a result again saves over it on purpose.",
      image: "/projects/testdesk/conflict.webp",
      imageCaption: "Mint pressed Fail after Nok had already set the case to passed",
      type: "text",
    },
    {
      badge: "03 BUG",
      title: "From a failed step to a closed bug",
      subtitle: "The report starts with the steps already filled in",
      content:
        "A double click does not file the bug twice, because the form sends an idempotency key. Only the allowed status changes are offered.\n\nIn the first live version a bug could only move forward. I pressed the wrong status and had no way back. The code followed the requirement, and the requirement was wrong. Now each move can be undone from the message or with a button, and a closed bug can be reopened.",
      image: "/projects/testdesk/bug-undo.webp",
      imageCaption: "A bug just moved to verified, with Undo in the message and a button back to fixed",
      type: "text",
    },
    {
      badge: "04 FIRST VISIT",
      title: "A tour for people, a text file for AI",
      subtitle: "Two ways to learn the app without asking anybody",
      content:
        "On the first visit the page goes dark and one spot at a time is explained, on three pages with two to four steps each. It can be skipped, and a button shows it again.\n\nThe docs page is open without a login. One Markdown file is the source of the page, of the Copy as Markdown button and of the plain file an AI assistant reads, so they always say the same.",
      image: "/projects/testdesk/tour.webp",
      imageCaption: "The second of four steps on the dashboard of a sample project",
      type: "text",
    },
    {
      badge: "05 AI ASSISTANT",
      title: "An assistant can test along",
      subtitle: "Nine tools, and none of them deletes",
      content:
        "An owner makes a token for one project, to read or to read and write. With it an assistant such as Claude Code finds cases, starts a run, records results and reports bugs.\n\nThe same rules hold as for people. If somebody set the result first, the assistant gets theirs back and does not write over it. A report sent twice becomes one bug.",
      image: "/projects/testdesk/tokens.webp",
      imageCaption: "Two tokens of a sample project. The value of a token is shown once, when it is made",
      type: "text",
    },
    {
      badge: "06 FOUND",
      title: "What green tests did not show",
      type: "cards",
      items: [
        { title: "Typed text disappeared", description: "Words typed while a save was on its way were replaced by the answer. A code review found it; every test was green." },
        { title: "Unsaved work at the end of a session", description: "The audit found that an expired login threw away the form. Now the user logs in again on the same page and the text stays." },
        { title: "A token made one moment too late", description: "A request allowed just before the real owner took an account back saved a working token just after. A security review found it." },
        { title: "Everyone could lock the demo", description: "Five wrong passwords blocked an account for all visitors. Shared demo accounts now have only the limit per address." },
      ],
    },
    {
      badge: "07 LIMITS",
      title: "Limits",
      content:
        "No team outside the project has used it yet. The demo data is shared, so a visitor can change what the next one sees. There are no attachments, no password reset and no live updates between browsers.",
      type: "text",
    },
  ],
  gallery: [
    "/projects/testdesk/dashboard.webp",
    "/projects/testdesk/cases.webp",
    "/projects/testdesk/docs.webp",
    "/projects/testdesk/login.webp",
    "/projects/testdesk/run-mobile.webp",
  ],
  captions: {
    "/projects/testdesk/dashboard.webp": "Dashboard: bugs that are not fixed yet and the pass rate of the last runs",
    "/projects/testdesk/cases.webp": "Test cases with search, tags and CSV export",
    "/projects/testdesk/docs.webp": "Docs page with a button that copies it as Markdown",
    "/projects/testdesk/login.webp": "Login page with Google, GitHub and a sample test run of the page itself",
    "/projects/testdesk/run-mobile.webp": "The same run on a phone",
  },
  liveUrl: "https://testdesk-five.vercel.app",
  githubUrl: "https://github.com/tawaninm/testdesk",
};
