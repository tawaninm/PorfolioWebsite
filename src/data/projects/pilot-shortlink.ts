import type { Project } from "../projects.ts";

export const pilotShortlink: Project = {
  // Facts: pilot-shortlink/CASE_STUDY.md and docs/architecture.md, figures as of 2026-11-18
  slug: "pilot-shortlink",
  title: "Pilot Shortlink: One API Contract, Two Backends",
  category: "software-qa",
  tracks: ["fullstack", "qa"],
  role: "Project Owner: requirements, design direction and architecture decisions · code written by AI agents",
  team: "Solo, with AI coding agents",
  myPart: ["Wrote down what the app must do and chose the design direction", "Settled the architecture, including password hashing after CPU measurements", "Approved each step before the agents wrote code"],
  keyMetric: "58/58 Contract Tests · 20/20 E2E on Both Backends",
  architecture:
    "One React front end and one hand-written OpenAPI file are served by two separate backends. A: Rust on Cloudflare Workers with D1. B: Go on Render with Neon Postgres. Each backend serves the site and the API from a single origin, so the session cookie works with SameSite=Lax and no CORS setup.",
  decisions: [
    {
      decision: "Keep Argon2id at OWASP settings on the Workers free plan",
      rationale:
        "Measured on the real account, Argon2id used about 54 ms of CPU and passed every time. WebCrypto's PBKDF2 is capped at 100,000 iterations there, below the OWASP figure, and local development does not show that cap.",
    },
    {
      decision: "Write the OpenAPI file by hand instead of generating it from the Go code",
      rationale: "Two backends have to match one file. A spec generated from one of them would make that backend the judge of the other.",
    },
    {
      decision: "Serve the site and the API from one origin",
      rationale: "The session cookie works directly and there is no CORS configuration to get wrong.",
    },
    {
      decision: "Build both backends in parallel with a different agent on each",
      rationale: "It was faster, and separate git worktrees kept the files apart. The cost was conflicts in two shared files that had no named owner.",
    },
  ],
  verification: [
    "58/58 contract tests pass against both backends from the same suite",
    "20/20 Playwright end-to-end tests pass on both production sites, on desktop and at 320 px",
    "No axe violations at WCAG 2.2 AA; Lighthouse accessibility 100 on both",
    "Adversarial security review found 4 issues the tests had missed; each got a failing test before the fix",
  ],
  thumbnail: "/projects/pilot-shortlink/stats-desktop.webp",
  heroImage: "",
  date: "Nov 2026",
  tags: ["Contract Testing", "OpenAPI", "Security Review", "Accessibility", "AI-Assisted Development"],
  techStack: ["React", "TypeScript", "Tailwind CSS", "OpenAPI 3.1", "Rust (Cloudflare Workers, D1)", "Go (Render, Neon Postgres)", "Playwright", "Vitest", "axe"],
  summary:
    "A link shortener with accounts and click statistics, built twice with different backends to test a web workflow from requirements to deployment. One contract test suite decides whether the two behave the same.",
  problem:
    "I wanted to know whether one set of requirements and one API file could produce two backends that behave the same, and to prove it by running tests instead of reading code.",
  process:
    "12 testable acceptance criteria → 28-row table of screen states → OpenAPI contract → contract tests → two backends in parallel → security review → deploy both.",
  result:
    "Delivered: both versions are live and pass the same 58 contract tests and 20 end-to-end tests.\nMeasured: redirects from Thailand, 50 requests on new connections, took 322 ms at p95 on A and 102 ms on B while B was awake.",
  highlights: [
    { label: "Contract tests", value: "58/58", detail: "Same suite, both backends" },
    { label: "End-to-end", value: "20/20", detail: "On production, desktop and 320 px" },
    { label: "Accessibility", value: "100", detail: "Lighthouse 13.6.0, login page" },
    { label: "Redirect p95", value: "102 ms", detail: "B awake; A took 322 ms" },
  ],
  sections: [
    {
      badge: "00 ROLES",
      title: "What AI did and what I decided",
      subtitle: "AI agents wrote the code in this project. I owned the requirements and the decisions.",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Decisions",
          description:
            "• Confirmed the requirements\n• Chose the design direction\n• Approved the architecture, and settled password hashing after seeing the CPU measurements\n• Gave the go-ahead before any code was written\n• Decided to build A and B in parallel",
        },
        {
          tag: "AI agents",
          title: "Drafting, code and review",
          description:
            "• Claude Code drafted the documents, wrote backend B and the front end, and reviewed the work\n• Antigravity CLI wrote backend A\n• Agents writing features could not change the contract tests or the API file",
        },
      ],
    },
    {
      badge: "01 PROBLEM",
      title: "Problem",
      subtitle: "Making \"the same\" something a machine can check",
      content:
        "The app is small on purpose: register, shorten a link, see how many people clicked and which site they came from. The difficult part is that two backends in different languages, with different databases and hosts, must give the same answers, including the error cases.",
      image: "/projects/pilot-shortlink/stats-desktop.webp",
      imageCaption: "Link list with click statistics, using test data. The interface is in Thai.",
      type: "text",
    },
    {
      badge: "02 STATES",
      title: "Screen states before screens",
      subtitle: "A 28-row state table came before the visual design",
      content: "Listing every state first exposed three cases that were close to being missed:",
      type: "cards",
      items: [
        { title: "Session expires midway", description: "The user is filling in a form when the session ends." },
        { title: "Double submit", description: "The same form is sent twice before the first answer arrives." },
        { title: "Deleted in another tab", description: "A link is still on screen but no longer exists." },
      ],
    },
    {
      badge: "03 SECURITY",
      title: "Security choices",
      subtitle: "Rules written into the contract and tested on both backends",
      type: "grid",
      items: [
        { title: "Other people's links look missing", description: "A link that belongs to someone else returns exactly the same 404 as a link that does not exist." },
        { title: "Same answer for every failed login", description: "The message and the timing do not reveal whether an email is registered." },
        { title: "Duplicate names are settled by the database", description: "Two people claiming one alias at the same moment hit a unique constraint, so there is no gap between checking and writing." },
        { title: "No personal data about visitors", description: "Clicks are stored as daily totals per source site. IP addresses and browser details are not kept." },
      ],
    },
    {
      badge: "04 RESULTS",
      title: "Results and limits",
      subtitle: "Measured on 18 November 2026",
      content:
        "Redirect time from Thailand, 50 requests with a new connection each time:\n• A (Cloudflare Workers): 197 ms at p50, 322 ms at p95\n• B (Render): 90 ms at p50, 102 ms at p95\n\nB was already awake for this test. On its free plan it sleeps after 15 minutes without traffic, so the first visit can take much longer. A has no delay of that kind, so the Open project button opens A. B is at pilot-shortlink-b.onrender.com.\n\nLighthouse performance on the login page, mobile / desktop: A 91 / 100, B 96 / 99.\n\nStill open at that date: no meta description, and two 404 errors in the console.",
      image: "/projects/pilot-shortlink/stats-dark.webp",
      imageCaption: "The same page in dark mode",
      type: "text",
    },
    {
      badge: "05 LEARNED",
      title: "What I learned",
      type: "cards",
      items: [
        { title: "Re-run what an agent reports", description: "One agent reported a ticket as passing. Running the check again found a failing test, caused by a rate-limit window that crossed a minute boundary." },
        { title: "Measure on the real host early", description: "The limit that decided password hashing does not appear in local development." },
        { title: "Choose regions first", description: "A service created without a region went to Oregon while its database was in Singapore, and the region cannot be changed later." },
      ],
    },
  ],
  gallery: [
    "/projects/pilot-shortlink/stats-desktop.webp",
    "/projects/pilot-shortlink/stats-dark.webp",
    "/projects/pilot-shortlink/stats-mobile.webp",
    "/projects/pilot-shortlink/login-desktop.webp",
    "/projects/pilot-shortlink/login-mobile.webp",
  ],
  liveUrl: "https://pilot-shortlink-a.pilot-shortlink-hash-cpu-spike.workers.dev",
  githubUrl: "https://github.com/tawaninm/pilot-shortlink",
};
