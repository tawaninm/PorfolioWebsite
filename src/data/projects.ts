// Project data — Thanatpat Promthong (TAWAN-OS Portfolio)
export interface ProjectPhase {
  title: string;
  description: string;
}

export interface ProjectHighlight {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectSectionItem {
  title: string;
  subtitle?: string;
  description: string;
  tag?: string;
  image?: string;
  metrics?: string;
}

export interface ProjectSection {
  badge?: string;
  title: string;
  subtitle?: string;
  content?: string;
  type?: "text" | "callout" | "grid" | "cards" | "key-values" | "image-banner" | "quote";
  quoteAuthor?: string;
  items?: ProjectSectionItem[];
  image?: string;
  imageCaption?: string;
}

export type ProjectCategory = "software-qa" | "ai-systems" | "uxui-product" | "game-interactive";
export type HiringTrack = "fullstack" | "qa" | "ai" | "uxui";

export interface ProjectDecision {
  decision: string;
  rationale: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  tracks: HiringTrack[];
  role: string;
  keyMetric: string;
  thumbnail: string;
  heroImage: string;
  date: string;
  tags: string[];
  techStack: string[];
  summary: string;
  problem: string;
  process: string;
  architecture?: string;
  decisions?: ProjectDecision[];
  verification?: string[];
  phases?: ProjectPhase[];
  result?: string;
  gallery: string[];
  liveUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
  highlights?: ProjectHighlight[];
  sections?: ProjectSection[];
}

export const categoryLabels: Record<ProjectCategory, string> = {
  "software-qa": "Software & QA",
  "ai-systems": "AI & Agents",
  "uxui-product": "UX/UI & Product",
  "game-interactive": "Game & Interactive",
};

export const trackLabels: Record<HiringTrack, string> = {
  fullstack: "Fullstack / SWE",
  qa: "QA & Testing",
  ai: "AI Solution",
  uxui: "UX/UI & Product",
};

const projectEntries: Project[] = [
  {
    // Facts: TAWAN-OS/scratch/plan.md fact table + 09_WORK/Internships/Gumon/exports/case-study-gumon-monstask.md
    slug: "gumon-monstask",
    title: "Gumon Design System & MonsTask Redesign",
    category: "uxui-product",
    tracks: ["uxui", "fullstack"],
    role: "UX Designer Intern · Gumon Technology",
    keyMetric: "121 Design Tokens · 32 BA Requirements · 22 Components",
    architecture: "4-tier Design Token structure (Brand -> Alias -> Mapped -> Responsive) mapped between Figma Variables and JSON export for frontend CSS/React consumption.",
    decisions: [
      {
        decision: "Split workspace terminology between personal tasks and organization data",
        rationale: "V1 labels like 'Gadget' and 'Start Working' caused users to mistake time tracking for employee surveillance.",
      },
      {
        decision: "Adopt a 4-tier token hierarchy (Brand 68, Alias 12, Mapped 33, Responsive 8)",
        rationale: "Decouples raw color/spacing primitives from component semantics so designers and developers share exact token names in reviews.",
      },
    ],
    verification: [
      "32 prioritized UX/UI requirements (17 P0, 11 P1, 4 P2) reviewed with BA and developers",
      "16-page Figma file structure with 4 variable collections handed off for production V2",
    ],
    thumbnail: "/projects/gumon-monstask/monstask-landing-hero-desktop.webp",
    // Empty hero uses the gradient fallback: the screenshot's own headline competed with the page title.
    heroImage: "",
    date: "Jun – Aug 2026",
    tags: ["UX Internship", "User Flow", "User Journey", "UI Redesign", "UX Requirements", "Design Tokens", "Figma"],
    techStack: ["Figma (Variables, Components)", "Design Tokens (JSON)", "HTML / CSS", "React (PoC)"],
    summary:
      "UX internship at Gumon Technology. I redesigned the MonsTask productivity app with my mentor, wrote the UX/UI requirement document for the Business Analyst, and set up the token structure for the company's first design system.",
    problem:
      "MonsTask V1 worked as a proof of concept, but its words did not say what would happen, users could not tell personal data from organisation data, the worklog could read as employee monitoring, and there was no shared design foundation between designers and developers.",
    process:
      "Mapped user flows and journeys → proposed UI and wording changes → wrote 32 UX/UI requirements for the BA → planned delivery in phases → set up a 4-tier token structure and a 22-component roadmap → discussed the Figma-to-code token workflow with developers.",
    result:
      "Delivered: a V1 → V2 UX/UI requirement document with 32 items (17 P0, 11 P1, 4 P2), a 121-token structure, a 22-component MVP roadmap and a 16-page Figma file structure.\nWhat changed for the team: the BA and developers could refer to the same requirement IDs and token names in review sessions.",
    highlights: [
      { label: "Design tokens", value: "121", detail: "Brand 68 · Alias 12 · Mapped 33 · Responsive 8" },
      { label: "Component roadmap", value: "22", detail: "MVP components with required states" },
      { label: "Figma structure", value: "16 pages", detail: "4 variable collections" },
      { label: "Requirements for BA", value: "32", detail: "17 P0 · 11 P1 · 4 P2" },
    ],
    sections: [
      {
        badge: "00 MY ROLE",
        title: "My role",
        subtitle: "User Experience Designer Intern, Gumon Technology · Jun 1 – Aug 30, 2026",
        content:
          "I worked with Nop, my mentor, on design, and with the Business Analyst and developers in review sessions.\n\nWhat I did:\n• UI redesign of MonsTask (with my mentor)\n• UX/UI requirement document from V1 to V2 for the BA\n• User flows, user journeys and a phased work plan presented to the BA and developers\n• Token structure for Gumon's first design system and a 22-component roadmap\n• Tech stack discussion with developers for exporting design tokens from Figma into code",
        type: "callout",
      },
      {
        badge: "01 PROBLEM",
        title: "Problem",
        subtitle: "A working prototype that was hard to take to production",
        content:
          "MonsTask is a productivity workspace for individuals, small teams and small-to-medium organisations. It puts a personal dashboard, tasks, calendar, notes, worklog and timesheet in one place. Three things made V1 hard to take further:",
        type: "cards",
        items: [
          {
            title: "Unclear words and boundaries",
            description:
              "Terms like \"Gadget\", \"Presets\" and \"Start Working\" did not say what would happen. Users could not tell which data was personal and which was shared with the organisation.",
          },
          {
            title: "Privacy risk in the worklog",
            description: "Time tracking could read as employee monitoring, which would hurt trust in the product.",
          },
          {
            title: "No shared design foundation",
            description:
              "Colours, spacing and components were defined screen by screen, so designers and developers had no single source to work from.",
          },
        ],
      },
      {
        badge: "02 CONTEXT",
        title: "Context & stakeholders",
        subtitle: "Who I designed with and for",
        content:
          "Team: me and my mentor (Nop) on design, one Business Analyst, and the development team.\n\nMy job in the team was to turn design decisions into something the BA could approve and developers could build: flows, journeys, written requirements and tokens.\n\nConstraint: the proof of concept was desktop-first (1440px). Mobile scope had to be decided by the BA before production.",
        image: "/projects/gumon-monstask/monstask-landing-hero-desktop.webp",
        imageCaption: "MonsTask PoC landing page, desktop (1440px)",
        type: "text",
      },
      {
        badge: "03 FLOW",
        title: "User flow & journey",
        subtitle: "Three flows I walked the BA and developers through",
        content:
          "I mapped the main flows and journeys and presented them in review sessions, together with a phased work plan.",
        type: "cards",
        items: [
          {
            tag: "Flow 1",
            title: "Start the day",
            description: "Open the dashboard → see Personal or Organization context first → see which data is private.",
          },
          {
            tag: "Flow 2",
            title: "Customise the dashboard",
            description:
              "Widget Library → preview → add now or customise first → save setup → remove with confirmation. Removing a widget never deletes real data.",
          },
          {
            tag: "Flow 3",
            title: "Worklog to timesheet",
            description: "Log work privately → preview selected fields → export or submit only when the user chooses.",
          },
          {
            tag: "Phase 1 · P0",
            title: "Before production",
            description: "Workspace boundary, shared glossary, Start Task behaviour, worklog privacy, accessible modals.",
          },
          {
            tag: "Phase 2 · P1",
            title: "Before adding features",
            description: "Saved widget setups, layout templates, more detail in tasks, calendar and notes.",
          },
          {
            tag: "Phase 3 · P2",
            title: "Roadmap",
            description: "Virtual Workspace, Virtual Office and Finance modules, after the BA confirms scope.",
          },
        ],
      },
      {
        badge: "04 REDESIGN",
        title: "UI redesign",
        subtitle: "V2 kept every V1 feature and changed how the product explains itself",
        content:
          "Other changes:\n• The dashboard header shows whether you are in a Personal or Organization workspace and which data is private.\n• Dashboard editing gained Preview, Add, Customize, Save setup and Remove confirmation steps.\n• The worklog became a private work summary that is shared only when the user exports or submits.\n• Accessibility: dialogs close with Escape, focus stays inside modals, icon buttons have labels.",
        image: "/projects/gumon-monstask/monstask-landing-features.webp",
        imageCaption: "MonsTask PoC feature overview section",
        type: "grid",
        items: [
          { tag: "Glossary", title: "Gadget → Widget", description: "A term users already know." },
          { tag: "Glossary", title: "Presets → Starter layouts", description: "Says it changes the layout only, not the data." },
          { tag: "Glossary", title: "Theme → Workspace skin", description: "Separates how it looks from who can see what." },
          { tag: "Glossary", title: "Start Working → Start Task", description: "Does not suggest that time tracking starts automatically." },
        ],
      },
      {
        badge: "05 TOKENS",
        title: "Design system & tokens",
        subtitle: "The base of Gumon's first design system, adapted from the Ant Design token lifecycle",
        content:
          "Component roadmap: 22 MVP components (Button, Typography, Icon, Form, Input, Select, Checkbox, Radio, Switch, DatePicker, Table, Card, Tag, Badge, Tooltip, Modal, Drawer, Alert, Message, Pagination, Tabs, Menu). Every component needs default, hover, focus and disabled states; form components also need error and success.\n\nFigma file structure: 16 pages and 4 variable collections. The work was planned as 22 tickets on a shared kanban, split between me and my mentor.",
        type: "grid",
        items: [
          { tag: "Tier 1", title: "Brand", metrics: "68 tokens", description: "Raw values: colour scales, spacing, radius, type.\nExample: brand.color.blue.600" },
          { tag: "Tier 2", title: "Alias", metrics: "12 tokens", description: "What a colour means.\nExample: alias.color.primary.default → brand.color.blue.600" },
          { tag: "Tier 3", title: "Mapped", metrics: "33 tokens", description: "Where a value is used in the UI.\nExample: surface.action.default → alias.color.primary.default" },
          { tag: "Tier 4", title: "Responsive", metrics: "8 tokens", description: "Values that change by screen size.\nExample: page padding 32px on desktop, 16px on mobile" },
        ],
      },
      {
        badge: "06 HANDOFF",
        title: "Handoff to development",
        subtitle: "Making design decisions easy to build and check",
        content:
          "• Discussed with developers which tech stack to use for exporting design tokens from Figma into code, so a colour change in Figma could reach the product without manual copying.\n• Wrote each requirement with an ID, the change, the decision the BA had to make and a priority, so the BA and developers could refer to the same item. Example: BA-UX-004, \"Start Task must not suggest that time tracking starts automatically\".",
        image: "/projects/gumon-monstask/monstask-landing-pricing.webp",
        imageCaption: "MonsTask PoC pricing section",
        type: "text",
      },
      {
        badge: "07 LEARNED",
        title: "What I learned",
        type: "cards",
        items: [
          {
            title: "Words are design",
            description: "Most P0 items were about meaning and boundaries, not visuals. Changing a word removed a whole type of confusion.",
          },
          {
            title: "Name the decision",
            description: "A requirement is useful when it names the decision someone else has to make. The \"BA must decide\" column kept reviews focused.",
          },
          {
            title: "Tokens are a shared language",
            description: "Naming tokens by purpose (the Mapped tier) made handoff discussions with developers concrete.",
          },
        ],
      },
    ],
    gallery: [
      "/projects/gumon-monstask/monstask-landing-hero-desktop.webp",
      "/projects/gumon-monstask/monstask-landing-hero-mobile.webp",
      "/projects/gumon-monstask/monstask-landing-features.webp",
      "/projects/gumon-monstask/monstask-landing-pricing.webp",
    ],
  },
  {
    // Facts: pilot-shortlink/CASE_STUDY.md and docs/architecture.md, figures as of 2026-11-18
    slug: "pilot-shortlink",
    title: "Pilot Shortlink: One API Contract, Two Backends",
    category: "software-qa",
    tracks: ["fullstack", "qa"],
    role: "Project Owner: requirements, design direction and architecture decisions · code written by AI agents",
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
          "Redirect time from Thailand, 50 requests with a new connection each time:\n• A (Cloudflare Workers): 197 ms at p50, 322 ms at p95\n• B (Render): 90 ms at p50, 102 ms at p95\n\nB was already awake for this test. On its free plan it sleeps after 15 minutes without traffic, so the first visit can take much longer. A has no delay of that kind, so the Live Demo button opens A. B is at pilot-shortlink-b.onrender.com.\n\nLighthouse performance on the login page, mobile / desktop: A 91 / 100, B 96 / 99.\n\nStill open at that date: no meta description, and two 404 errors in the console.",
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
    ],
    liveUrl: "https://pilot-shortlink-a.pilot-shortlink-hash-cpu-spike.workers.dev",
    githubUrl: "https://github.com/tawaninm/pilot-shortlink",
  },
  {
    // Facts: ContextForge origin/main CASE_STUDY.md, README.md and docs/SLIDE_SCRIPT.md; registry counts read from the live site on 2026-12-16
    slug: "contextforge",
    title: "ContextForge: A Reviewed Registry for MCP Servers and AI Skills",
    category: "software-qa",
    tracks: ["fullstack", "ai", "qa"],
    role: "Solo course project: scope, API and data decisions, final approval · built with AI coding agents",
    keyMetric: "31 REST Endpoints · 197 Integration Tests on PostgreSQL",
    architecture:
      "React and an Express API share one origin on Vercel. The API is split into routes, controllers and services, validates input with zod and uses Prisma on PostgreSQL 17 (Supabase). Six tables hold users, servers, tools, skills, generated configs and review decisions.",
    decisions: [
      {
        decision: "Send an approved item back to review whenever its owner edits it",
        rationale: "Otherwise an approved listing could be swapped for a harmful install command after it had passed review.",
      },
      {
        decision: "Check approval inside the same transaction that creates a config",
        rationale: "If an admin takes an item down while a config is being generated, the generation rolls back. A test with a real row lock covers this.",
      },
      {
        decision: "Run integration tests on a real, isolated PostgreSQL schema",
        rationale: "Tests with a mocked database passed while real bugs existed.",
      },
      {
        decision: "Use PostgreSQL with JSONB instead of MongoDB",
        rationale: "Tool schemas are nested JSON, but servers, tools, configs and reviews still need strict foreign keys.",
      },
    ],
    verification: [
      "197 integration tests in 16 files against PostgreSQL",
      "Postman collection with 55 requests and 81 assertions, run with rate limits on",
      "Access control covered: 401 without a session, 403 for the wrong role or someone else's item",
    ],
    thumbnail: "/projects/contextforge/landing.webp",
    heroImage: "/projects/contextforge/hero.webp",
    date: "Sep – Nov 2026",
    tags: ["REST API", "AI Security", "Prompt Injection", "MCP", "Integration Testing"],
    techStack: ["Express 4", "TypeScript", "Prisma 5", "PostgreSQL 17 (Supabase)", "React 18", "Vite", "Vitest", "Postman", "Vercel"],
    summary:
      "A registry where MCP servers and AI skills are scanned and approved by an admin before anyone can see them. Users pick what they need and download a config file for Claude Desktop, Cursor, Cline or Antigravity.",
    problem:
      "MCP servers can read files, reach the network or run commands on a user's machine, and a skill can carry hidden instructions. People install both from scattered repositories and edit a different config file for each client.",
    process:
      "Course proposal → API and data model → integration tests on a real database → scanner and admin review → GitHub import → deployment on Vercel.",
    result:
      "Delivered: 31 endpoints, 6 tables and a deployed site for the Server-Side Web Development course at KMITL.\nContent on 16 December 2026: 39 approved MCP servers and 138 approved skills.",
    highlights: [
      { label: "REST endpoints", value: "31", detail: "Public, developer and admin roles" },
      { label: "Integration tests", value: "197", detail: "16 files, real PostgreSQL" },
      { label: "MCP servers", value: "39", detail: "Approved, with 457 tools" },
      { label: "AI skills", value: "138", detail: "Scanned and approved" },
    ],
    sections: [
      {
        badge: "00 ROLES",
        title: "What AI did and what I decided",
        subtitle: "Solo project for 06016418 Server-Side Web Development, built with AI coding agents",
        type: "grid",
        items: [
          {
            tag: "Me",
            title: "Scope and approval",
            description:
              "• Proposed the project and its scope\n• Approved the plan at each stage\n• Reviewed trial runs before live data was changed\n• Chose which imported items to approve or take down\n• Decided when to deploy and open the site to the public\n• Presented the system to the course",
          },
          {
            tag: "AI agents",
            title: "Code, tests and documents",
            description:
              "• Antigravity worked with me on the first versions\n• Claude Code did most of the later work: fixes, GitHub import, tests, interface and deployment files\n• Commit messages name the AI model used\n• Google Flow generated the film behind the landing page",
          },
        ],
      },
      {
        badge: "01 PROBLEM",
        title: "Problem",
        subtitle: "Installing an AI tool means trusting it",
        image: "/projects/contextforge/risk-levels.webp",
        imageCaption: "The answer on the landing page: 457 tools sorted by the most they can do on a user's machine",
        type: "cards",
        items: [
          { title: "Unclear reach", description: "Nothing tells the user whether a server only reads data or can also delete files." },
          { title: "Hidden instructions", description: "A skill is plain text that an agent follows. It can contain a line that sends the user's tokens somewhere else." },
          { title: "Manual setup", description: "Every client uses its own config format, so people copy JSON by hand." },
        ],
      },
      {
        badge: "02 FLOW",
        title: "From submission to config file",
        subtitle: "Nothing is public until an admin approves it",
        image: "/projects/contextforge/registry.webp",
        imageCaption: "The public registry: each server shows its highest-risk tool, and the cart builds the config file",
        type: "grid",
        items: [
          { tag: "1", title: "Submit", description: "A developer submits a server or skill, or an admin imports one from GitHub with its source, license and commit recorded." },
          { tag: "2", title: "Scan", description: "Skill text is checked for prompt-injection patterns. Each tool gets a risk level: read only, network, filesystem or destructive." },
          { tag: "3", title: "Review", description: "Flagged items go to the top of the queue. The admin approves, rejects with a note or takes an item down, and the decision is recorded." },
          { tag: "4", title: "Generate", description: "A user picks approved items and a client, and gets the files that client loads. Signing in is optional." },
        ],
      },
      {
        badge: "03 DATA",
        title: "Data model",
        subtitle: "Six tables, with GIN indexes on the JSONB columns",
        content:
          "Servers and skills are soft-deleted, so a config created earlier still points to a row that exists. The session is a JWT in an HttpOnly, SameSite=Strict cookie that page scripts cannot read.",
        image: "/projects/contextforge/erd.webp",
        imageCaption: "Entity relationship diagram",
        type: "text",
      },
      {
        badge: "04 TESTING",
        title: "Bugs that mocks had hidden",
        subtitle: "Found after moving the tests to a real database",
        type: "grid",
        items: [
          { title: "Tokens signed with a fallback secret", description: "The env file loaded too late, so the real secret was never read." },
          { title: "One database error could stop the server", description: "Express 4 does not catch rejected promises." },
          { title: "Internal errors reached the response", description: "Database messages with file paths were returned in development mode." },
          { title: "Health check that checked nothing", description: "It reported healthy without contacting the database." },
        ],
      },
      {
        badge: "05 LIMITS",
        title: "Known limits",
        subtitle: "What I would do next",
        content:
          "• The scanner looks for known patterns and does not analyse code, so an admin still has to read each item.\n• Access control lives in the API only. PostgreSQL Row Level Security is not set up.\n• Admins have no second login factor.\n• Rate limits are counted per server instance, so they are looser when Vercel runs several.",
        type: "callout",
      },
    ],
    gallery: [
      "/projects/contextforge/landing.webp",
      "/projects/contextforge/risk-levels.webp",
      "/projects/contextforge/registry.webp",
      "/projects/contextforge/erd.webp",
    ],
    liveUrl: "https://contextforge-seven.vercel.app",
    githubUrl: "https://github.com/I-have-no-Enemy/ContextForge-",
  },
  {
    slug: "lorcana-cloud-playlab",
    title: "Disney Lorcana PlayLab (AWS Serverless Real-Time Cloud TCG)",
    category: "software-qa",
    tracks: ["fullstack", "qa"],
    role: "Cloud Architect, Backend & QA Lead",
    keyMetric: "<100ms WebSocket Sync · 3,129 Cards · OWASP & Playwright QA",
    architecture: "React 19 client -> AWS API Gateway (WebSockets) -> AWS Lambda (Node.js/Python) -> Amazon DynamoDB Single-Table + ElastiCache, deployed via AWS SAM.",
    decisions: [
      {
        decision: "Serverless API Gateway WebSockets + DynamoDB Single-Table over always-on EC2",
        rationale: "Supports real-time two-player match relay within Free Tier budget while testing ASG failover recovery under load.",
      },
      {
        decision: "Document WebSocket $connect JWT and client-reported result boundaries explicitly",
        rationale: "Surfaces OWASP A01/A04 threat boundaries honestly during QA review instead of hiding prototype security gaps.",
      },
    ],
    verification: [
      "Playwright E2E regression suite + Vitest unit checks grounded in OWASP Top 10",
      "Load & ASG failover verification documented via test_asg_recovery.ps1",
    ],
    thumbnail: "/images/Project/Lorcana/landing_full.png",
    heroImage: "/images/Project/Lorcana/landing_full.png",
    date: "2026",
    tags: ["AWS Serverless", "Real-Time WebSocket", "DynamoDB Single-Table", "3D Card Physics", "OWASP Security", "E2E Testing", "KMITL IT"],
    techStack: ["AWS API Gateway (WebSockets)", "AWS Lambda (Node.js/Python)", "Amazon DynamoDB", "AWS S3 / CloudFront", "SAM CLI", "React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Playwright", "Vitest"],
    summary: "โครงงานวิชา Cloud Computing (1/2569) คณะเทคโนโลยีสารสนเทศ สจล. (KMITL) พัฒนาแพลตฟอร์มการเล่นการ์ดเกมออนไลน์แบบมัลติเพลเยอร์เรียลไทม์บนสถาปัตยกรรม AWS Serverless เต็มรูปแบบ ด้วยต้นทุนค่าเซิร์ฟเวอร์ $0.00 (AWS Free Tier Optimized) เชื่อมต่อผู้เล่น 2 ฝั่งด้วย API Gateway WebSocket (<100ms latency), สุ่มเปิดซองการ์ดด้วย Fisher-Yates Randomization Engine จากฐานข้อมูลการ์ดทางการ 3,129 ใบ (Set 1 & 2 ครบทั้ง 9 ระดับ Rarity), จำลองฟิสิกส์การฉีกซองและการพลิกการ์ด 3D พร้อมชุดทดสอบความปลอดภัยตามกรอบ OWASP Top 10 และ Playwright E2E Automation",
    problem: "โปรแกรมจำลองการ์ดเกม TCG บนเว็บส่วนใหญ่มี UI ที่เทอะทะ ขาดความลื่นไหลบนมือถือ/แท็บเล็ต, ขาดมิติทางกายภาพของการเล่นการ์ดจริง (เช่น การฉีกซอง Booster, การพลิกการ์ด 3D, แสงสะท้อน Foil) และมักใช้เซิร์ฟเวอร์แบบเดิมที่มีค่าใช้จ่ายรายเดือนสูง โจทย์หลักคือการสร้างระบบ Real-time State Sync บน Cloud ที่มี Latency ต่ำกว่า 100ms โดยไม่มีค่าใช้จ่ายเซิร์ฟเวอร์ ($0.00) และรองรับการ Reconnect อัตโนมัติเมื่อเกิดปัญหาสัญญาณเน็ตหลุด",
    process: "วางสถาปัตยกรรม Event-driven WebSocket Router ($connect, sendAction, $disconnect) -> ออกแบบ DynamoDB Single-Table State Storage -> สร้าง Hexagonal Architecture พร้อม Client-side In-memory Fallback Database (FALLBACK_DATABASE) สำหรับการทำงาน Offline -> พัฒนาระบบสุ่มการ์ด Fisher-Yates 100% True Randomization จากการ์ด 3,129 ใบ -> ออกแบบฟิสิกส์ฉีกซองและพลิกการ์ด 3D ด้วย Framer Motion & CSS 3D Transforms -> เขียน Master QA Test Suite และรัน Playwright E2E Automation ตรวจสอบความปลอดภัยตาม OWASP",
    result: "The Solution: แพลตฟอร์มการ์ดเกมบน Cloud สถาปัตยกรรม Serverless ที่เปิดให้ผู้เล่นจัดเด็ค เปิดซอง และดวลการ์ดแบบเรียลไทม์ได้อย่างลื่นไหล พร้อมระบบ Fallback Failsafe\nImpact: ค่าใช้จ่าย Server Cost คงที่อยู่ที่ $0.00 บน AWS Free Tier, ผ่านการทดสอบ Automated E2E Test ครอบคลุมทุก Action การเล่น และระบบ Reconnect คืนสถานะเกมได้ 100%",
    highlights: [
      { label: "Server Cost", value: "$0.00", detail: "AWS Free Tier optimized architecture" },
      { label: "WebSocket Latency", value: "<100ms", detail: "API Gateway bidirectional event routing" },
      { label: "Card Database", value: "3,129 Cards", detail: "Set 1 & 2 across 9 distinct rarities" },
      { label: "E2E Test Pass Rate", value: "100%", detail: "Playwright automated end-to-end suites" },
    ],
    sections: [
      {
        badge: "01 CLOUD ARCHITECTURE",
        title: "Event-Driven Serverless WebSocket Router (<100ms)",
        subtitle: "สถาปัตยกรรมคลาวด์แบบ Serverless 100% เชื่อมต่อสองทางระหว่างผู้เล่นผ่าน AWS API Gateway และ DynamoDB",
        content: "ระบบถูกออกแบบบนแนวคิด Event-driven Architecture โดยใช้ AWS API Gateway WebSockets ทำหน้าที่เป็นสถานีรับส่งข้อมูล ($connect, sendAction, $disconnect) ส่ง Event ไปประมวลผลยัง AWS Lambda Router เพื่ออัปเดต Turn Phase, Lore Count, และ Inkwell Pool\n\nข้อมูลสถานะการเล่นทั้งหมดถูกจัดเก็บบน Amazon DynamoDB ด้วยแนวคิด Single-Table Design (Partition Key: ROOM#<id>, Sort Key: STATE#latest) ซึ่งช่วยลด Database Overhead มี Latency ในการอ่านเขียนต่ำกว่า 15ms และทำงานแบบ Pay-per-request ทำให้ค่าใช้จ่ายคงที่อยู่ที่ $0.00 ตลอดการทดสอบบน AWS Free Tier",
        image: "/images/Project/Lorcana/07_realtime_room_play.png",
        imageCaption: "ระบบ Real-Time Room Play บน AWS WebSocket: แสดงสถานะการร่ายการ์ด, Inkwell Pool และ Lore Count แบบสองทาง",
        type: "cards",
        items: [
          {
            tag: "AWS API GATEWAY",
            title: "Bidirectional WebSocket",
            subtitle: "Latency < 100ms",
            description: "จัดการ persistent connection ของผู้เล่น 2 ฝั่ง รองรับ payload JSON ขนาดกะทัดรัด และบรอดแคสต์สถานะการร่ายการ์ดและการท้าประลองทันที",
          },
          {
            tag: "DYNAMODB",
            title: "Single-Table State Schema",
            subtitle: "Zero Schema Migration",
            description: "จัดเก็บ Room Metadata, Player 1/2 Decks, Active Inkwell, และ Game Logs ไว้ในตารางเดียวโดยใช้ Composite Keys เพื่อความเร็วสูงสุด",
          },
          {
            tag: "AWS LAMBDA",
            title: "Action-Driven Handlers",
            subtitle: "Cold Start < 250ms",
            description: "แยกฟังก์ชันย่อยตาม Action (Draw, Ink, Quest, Challenge) พร้อมประมวลผลกฎกติกาการ์ดตาม official rulebook ของ Disney Lorcana",
          },
          {
            tag: "COST GUARDRAIL",
            title: "$0.00 Serverless Cost",
            subtitle: "AWS Free Tier Budget",
            description: "ปรับจูนขนาด Memory ของ Lambda และตั้ง Time-to-Live (TTL) 24 ชั่วโมงใน DynamoDB เพื่อลบห้องร้างอัตโนมัติ ไม่ก่อให้เกิดค่าใช้จ่ายค้าง",
          },
        ],
      },
      {
        badge: "02 FAULT TOLERANCE",
        title: "Zero-Crash Hexagonal Architecture & In-Memory Failover",
        subtitle: "สถาปัตยกรรมแบบ Ports & Adapters ที่ทำงานได้ต่อเนื่องแม้ระบบคลาวด์หรือสัญญาณเน็ตภายนอกจะขาดหาย",
        content: "เพื่อป้องกันปัญหาหน้าเว็บค้างหรือ Crash เมื่อผู้เล่นเจอปัญหาสัญญาณเน็ตกระตุก (Offline Network Blips) โครงสร้างโค้ดฝั่ง Client จึงถูกพัฒนาตามหลัก Hexagonal Architecture แยก Core Domain Logic (กฎการเล่น, Phase Transitions, Damage Counters) ออกจาก Infrastructure Layer\n\nหากระบบตรวจพบว่าการเชื่อมต่อ AWS WebSocket ขัดข้อง ระบบจะสลับไปใช้ `FALLBACK_DATABASE` (In-memory Client Repository) โดยอัตโนมัติ ผู้เล่นยังคงสามารถจำลองการเล่นต่อได้ และเมื่อสัญญาณกลับมา ระบบจะทำ State Re-sync คืนค่าลงคลาวด์ได้อย่างปลอดภัย 100%",
        image: "/images/Project/Lorcana/rejoin_match.png",
        imageCaption: "หน้าต่างแจ้งเตือน Rejoin Match: ระบบตรวจจับการตัดการเชื่อมต่อและดึงสถานะเกมล่าสุดกลับมาอัตโนมัติ",
        type: "grid",
        items: [
          {
            tag: "PORT & ADAPTER",
            title: "Decoupled Domain Engine",
            subtitle: "ไร้การพึ่งพาภายนอก",
            description: "กฎการเล่นและ State Machine ถูกเขียนด้วย Pure TypeScript ไม่ผูกมัดกับ Framework หรือ Third-party API ใดๆ",
          },
          {
            tag: "FAILOVER",
            title: "In-Memory FALLBACK_DATABASE",
            subtitle: "Zero Runtime Freeze",
            description: "จำลอง Local State Memory ทันทีที่ WebSocket Disconnect เกิดขึ้น ผู้เล่นสามารถเล่นต่อเนื่องได้โดยไม่พบหน้าจอ Error",
          },
          {
            tag: "RESILIENCE",
            title: "Reconnection Handshake",
            subtitle: "Auto State Resync",
            description: "เมื่อกลับมาออนไลน์ ระบบจะส่ง Connection ID ใหม่ไป Match กับ Session Token เดิมใน DynamoDB เพื่อดึงกระดานล่าสุดกลับมา",
          },
          {
            tag: "TELEMETRY",
            title: "Client-Side Health Check",
            subtitle: "Visual Latency Ping",
            description: "มีตัววัด Ping Latency แบบ Real-time ที่มุมจอ พร้อมไฟสถานะเขียว/ส้ม/แดง เพื่อแจ้งเตือนสภาพเน็ตของผู้เล่นทั้งสองฝั่ง",
          },
        ],
      },
      {
        badge: "03 CARD & GACHA ENGINE",
        title: "3,129-Card Fisher-Yates Shuffle & 3D Physical Tearing",
        subtitle: "ระบบสุ่มการ์ดที่ไร้อคติทางสถิติ พร้อมการจำลองสัมผัสทางกายภาพของการเปิดซองการ์ดจริง",
        content: "หัวใจสำคัญของเกม TCG คือความรู้สึกตื่นเต้นของการเปิดซองการ์ด (Booster Pack Opening) ระบบได้รวบรวมข้อมูลการ์ดทางการครบทั้ง Set 1 (The First Chapter) และ Set 2 (Rise of the Floodborn) รวม 3,129 ใบ ครอบคลุม 9 ระดับ Rarity (ตั้งแต่ Common ไปจนถึง Enchanted Secret Art ที่มีอัตราดรอปต่ำกว่า 1%)\n\nระบบสุ่มใช้อัลกอริทึม Fisher-Yates Shuffle ร่วมกับ Crypto-grade PRNG เพื่อการันตีความยุติธรรม 100% ควบคู่กับการพัฒนาฟิสิกส์ 3D ด้วย Framer Motion & CSS 3D Transforms จำลองการใช้นิ้วเลื่อนฉีกซอง และการแตะพลิกการ์ด 180° พร้อมประกายแสงสะท้อน Foil Shimmer",
        image: "/images/Project/Lorcana/Card_open.png",
        imageCaption: "ระบบเปิดซองการ์ดและตรวจดูรายละเอียด (Card Inspector & Card Open) พร้อมแสดงผล Rarity และการ์ด Foil",
        type: "cards",
        items: [
          {
            tag: "ALGORITHM",
            title: "Fisher-Yates 100% Unbiased",
            subtitle: "สุ่มแบบไร้อคติ",
            description: "อัลกอริทึมสลับตำแหน่งการ์ดแบบสุ่มแท้ ป้องกันปัญหาการ์ดซ้ำซ้อนหรือติดลูปการสุ่มแบบ Pseudo Random ทั่วไป",
          },
          {
            tag: "PHYSICS",
            title: "2-Step Swipe & 3D Flip",
            subtitle: "CSS 3D Transforms",
            description: "ผู้เล่นลากนิ้วฉีกซองด้านบนเพื่อเผยการ์ดด้านใน จากนั้นแตะการ์ดแต่ละใบเพื่อพลิก 180° พร้อมเสียงและประกายแสงตามระดับความหายาก",
          },
          {
            tag: "DATASET",
            title: "3,129 Official Cards",
            subtitle: "Set 1 & Set 2 Complete",
            description: "สกัดข้อมูลและภาพความละเอียดสูงครบทั้ง Character, Action, Item และ Location พร้อมระบบค้นหาแบบละเอียด",
          },
          {
            tag: "CDN FIX",
            title: "Referrer-Policy Hotlink Fix",
            subtitle: "แก้ปัญหาภาพการ์ด 403 Forbidden",
            description: "แก้ปัญหา Ravensburger CDN ป้องกัน Hotlink ด้วยการกำหนด referrerPolicy='no-referrer' ทำให้แสดงผลภาพการ์ดแท้ได้ลื่นไหล",
          },
        ],
      },
      {
        badge: "04 QA & SECURITY",
        title: "Automated Playwright E2E Suites & OWASP Top 10",
        subtitle: "การทดสอบอัตโนมัติครอบคลุมทุก Action การเล่น และการวางเกราะป้องกันความปลอดภัยระดับ Production",
        content: "เพื่อยืนยันว่าระบบจะไม่มี Game Breaking Bug เมื่อผู้เล่นกดแอ็กชันรัวๆ ทีมงานได้พัฒนาชุดทดสอบ Master QA Suite ด้วย Playwright รันการเล่นจำลองแบบ Headless Browser ตั้งแต่สร้างห้อง, สุ่มการ์ด, ร่ายการ์ด, คำนวณค่าพลัง และประกาศผู้ชนะ\n\nในมิติความปลอดภัย ได้นำเกณฑ์ OWASP Top 10 มาใช้ตรวจสอบโค้ดอย่างเข้มงวด: ป้องกัน Insecure Output Handling, ตรวจสอบ Payload Injection บน WebSocket, เข้ารหัส Token, และกำหนด Principle of Least Privilege ให้ IAM Roles ของ AWS Lambda เข้าถึงเฉพาะ DynamoDB Partition ของห้องนั้นๆ เท่านั้น",
        image: "/images/Project/Lorcana/09_deck_analytics.png",
        imageCaption: "ระบบ Deck Analytics และ Rules Verification: วิเคราะห์สถิติต้นทุน Ink Curve และทดสอบความถูกต้องของกติกา",
        type: "grid",
        items: [
          {
            tag: "AUTOMATION",
            title: "Playwright E2E Testing",
            subtitle: "100% Critical Flow Coverage",
            description: "สคริปต์อัตโนมัติจำลองผู้เล่น 2 บราวเซอร์เข้าห้องเดียวกัน แข่งขันจนจบแมตช์ ตรวจสอบความถูกต้องของคะแนน Lore อย่างแม่นยำ",
          },
          {
            tag: "SECURITY",
            title: "OWASP Top 10 Hardening",
            subtitle: "Zero Trust Architecture",
            description: "ป้องกันการส่งค่า Inkwell เกินจริงจาก Client ฝั่งผู้เล่น โดยให้ Server-side Lambda เป็นผู้ตัดสินความถูกต้องของทุก Action เสมอ",
          },
          {
            tag: "IAM ROLE",
            title: "Principle of Least Privilege",
            subtitle: "จำกัดสิทธิ์คลาวด์ขั้นต่ำ",
            description: "Lambda Execution Roles ถูกจำกัดสิทธิ์ให้อ่านเขียนเฉพาะตารางที่กำหนด ไม่มีการเปิดสิทธิ์ Admin หรือ Wildcard เกินจำเป็น",
          },
          {
            tag: "ACCESSIBILITY",
            title: "WCAG 2.2 AA Compliance",
            subtitle: "Contrast Ratio > 4.5:1",
            description: "ออกแบบ UI ธีม Obsidian Slate & Gold Foil โดยคำนึงถึง Contrast Ratio การรองรับการควบคุมด้วยคีย์บอร์ด และ ARIA labels",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/Lorcana/landing_full.png",
      "/images/Project/Lorcana/01_game_hub_before_login.png",
      "/images/Project/Lorcana/02_login_modal.png",
      "/images/Project/Lorcana/03_login_modal_filled.png",
      "/images/Project/Lorcana/04_deck_builder.png",
      "/images/Project/Lorcana/05_match_lobby.png",
      "/images/Project/Lorcana/06_match_create_room_modal.png",
      "/images/Project/Lorcana/07_realtime_room_play.png",
      "/images/Project/Lorcana/07_deck_builder_overview.png",
      "/images/Project/Lorcana/08_deck_builder_filter.png",
      "/images/Project/Lorcana/09_deck_analytics.png",
      "/images/Project/Lorcana/11_user_dashboard.png",
      "/images/Project/Lorcana/Card_Inspector.png",
      "/images/Project/Lorcana/Card_open.png",
      "/images/Project/Lorcana/Realtime_play_table.png",
      "/images/Project/Lorcana/attacke_opponent.png",
      "/images/Project/Lorcana/chat_with_player.png",
      "/images/Project/Lorcana/exert_to_lore20.png",
      "/images/Project/Lorcana/matchpoint.png",
      "/images/Project/Lorcana/playcard_and_ability.png",
      "/images/Project/Lorcana/rejoin_match.png",
      "/images/Project/Lorcana/yourhand_inspect.png",
      "/images/Project/Lorcana/Mulligan.png",
      "/images/Project/Lorcana/Match_found.png",
      "/images/Project/Lorcana/new_Sandbox.png",
    ],
  },
  {
    slug: "tawan-os-agent-harness",
    title: "TAWAN-OS (Agentic AI Personal Operating System & CLI Harness)",
    category: "ai-systems",
    tracks: ["ai", "qa", "fullstack"],
    role: "Systems & Agentic AI Architect",
    keyMetric: "Multi-Proxy Routing · Pytest Secret Guardrails · MCP Bridge",
    architecture: "Hermes / CLI clients -> Local OpenAI-compatible HTTP Proxies (:3120 agy, :3125 Claude) -> Concurrency Gate & Tool Bridge -> MCP Servers (Figma, Obsidian, GitHub) + Deterministic Verifiers.",
    decisions: [
      {
        decision: "Enforce deterministic ticket verification scripts before marking tasks complete",
        rationale: "Prevents LLM self-report hallucinations by requiring passing pytest/build exit codes.",
      },
      {
        decision: "Separate Plan Folders (plan.md + tickets.md) and pre-tool secret-guard hooks",
        rationale: "Stops context rot across multi-agent handoffs and blocks accidental secret commits across PowerShell/Bash/MCP.",
      },
    ],
    verification: [
      "Automated Pytest suite covering proxy hardening, tool bridge, and secret guard hooks",
      "Deterministic verify_ticket.py + kb_doctor.py workspace integrity checks",
    ],
    thumbnail: "/images/Project/TawanOS/preview-tawanos.png",
    heroImage: "/images/Project/TawanOS/preview-tawanos.png",
    date: "2026",
    tags: ["Agentic AI", "MCP (Model Context Protocol)", "Terminal CLI Harness", "Obsidian Second Brain", "Dynamic Model Proxy", "500+ Skills"],
    techStack: ["Antigravity CLI (agy)", "Hermes Agent", "Model Context Protocol (MCP)", "Python 3.11", "Next.js", "Obsidian Markdown", "Gemini 3.7 Flash High / 3.1 Pro", "PowerShell / Bash"],
    summary: "ระบบปฏิบัติการส่วนบุคคลและ AI Agent Harness แบบ Markdown-first ออกแบบสำหรับรองรับการเรียนมหาวิทยาลัย (KMITL IT), การฝึกวินัยชีวิต (Life OS), คลังความรู้สมองที่สอง (Second Brain ใน Obsidian) และงานพัฒนาระบบซอฟต์แวร์ ควบคุมการทำงานของ Multi-Agent Orchestration ผ่าน Terminal และ Hermes Agent, มีระบบ Local MCP Bridge ควบคุม Canvas ของ Figma, เชื่อมโยงโน้ต Obsidian, และสั่งงาน Unity CLI พร้อมสถาปัตยกรรม Proxy Gateway (Port 3120) เชื่อมต่อโมเดล High-Tier และคลัง Custom Skills กว่า 500+ ทักษะ",
    problem: "การใช้งาน AI แชทบอทบนเว็บทั่วไปมักเจอปัญหา Context หลุด (Stateless), สลับเครื่องมือลำบาก, ไม่สามารถสั่งงานหรือแก้ไขไฟล์บนเครื่องได้จริง ขาดการเชื่อมโยงกับ Design Tools อย่าง Figma หรือ Knowledge Base อย่าง Obsidian และมักเกิดการเขียนโค้ดแบบ Vibe Coding ที่ไม่มีระบบทดสอบความถูกต้อง",
    process: "วางโครงสร้าง Persistent Memory Vault (AGENTS.md, RULES.md, 07_MEMORY/ Decisions, Lessons, Mistakes) -> สร้าง Bridge Protocol เชื่อมต่อ Hermes Agent เข้ากับ Antigravity CLI -> พัฒนา Python WebSocket MCP Bridge เพื่อให้ AI สร้าง Vector Components บนหน้าจอ Figma สดๆ -> สร้าง Proxy Gateway (proxy:3120) สำหรับสลับโมเดล High-Tier อัตโนมัติ -> พัฒนาระบบคัดกรอง 500+ Custom Skills พร้อม Verification Loops (Plan -> Execute -> Doctor Test / Lint Gate)",
    result: "The Solution: สภาพแวดล้อมวิศวกรรมซอฟต์แวร์ AI-Native ครบวงจร ที่ผสานการเขียนโค้ด การออกแบบ UI และการจัดการความรู้เข้าเป็นระบบอัตโนมัติที่มีความจำต่อเนื่อง\nImpact: ลดเวลาจัดการงานประจำวันลงกว่า 60%, ป้องกันปัญหา AI Code Slop ด้วย Spec-First Architecture และสั่งงานเครื่องมือภายนอกผ่าน MCP ได้อย่างไร้รอยต่อ",
    highlights: [
      { label: "Agent Orchestration", value: "Multi-Agent", detail: "Hermes Agent + Antigravity CLI" },
      { label: "Model Context Protocol", value: "3 Local Bridges", detail: "Figma Canvas, Obsidian, Unity" },
      { label: "Local Proxy Gateway", value: "Port 3120", detail: "Dynamic High-Tier Model Balancing" },
      { label: "Verified Skills", value: "500+ Skills", detail: "Domain auto-routing & SWE-loops" },
    ],
    sections: [
      {
        badge: "01 HARNESS ARCHITECTURE",
        title: "Multi-Agent Orchestration & Local Proxy (Port 3120)",
        subtitle: "การควบคุมฝูง Agent หลายบทบาทพร้อมกันผ่าน Terminal CLI และระบบสลับโมเดลอัจฉริยะ",
        content: "TAWAN-OS ถูกสร้างขึ้นเพื่อก้าวข้ามข้อจำกัดของ AI Web Chat ทั่วไป โดยพัฒนาบน Antigravity CLI ผสานการทำงานร่วมกับ Hermes Agent ทำหน้าที่เป็นสมองสั่งการกลาง (Central Orchestrator) ที่สามารถแตกงานเป็น Subagents ย่อยได้แบบขนาน (เช่น Planner, Coder, Reviewer, Doctor)\n\nเพื่อบริหารต้นทุน Token และลด Latency ได้สร้าง Local Proxy Gateway (Port 3120) ทำหน้าที่ Dynamic Model Balancing: สลับส่งงานตรรกะซับซ้อนหรืองานสถาปัตยกรรมไปยังโมเดล High-Tier (เช่น Gemini 3.7 Flash High หรือ 3.1 Pro) และสลับงานตรวจ Syntax หรือ Formatting ไปยังโมเดลความเร็วสูง ทำให้แก้โค้ดได้ต่อเนื่องหลายร้อย Prompts โดยไม่ติด Limit",
        image: "/images/Project/TawanOS/agent-architecture.png",
        imageCaption: "ไดอะแกรมสถาปัตยกรรม Multi-Agent Orchestration, CLI Subagents และ Local Model Proxy Gateway (Port 3120)",
        type: "cards",
        items: [
          {
            tag: "ORCHESTRATOR",
            title: "Antigravity CLI & Hermes",
            subtitle: "Agentic Execution Core",
            description: "สั่งการ Multi-Agent ใน Terminal ผ่านคำสั่งอัตโนมัติ มีระบบ Handoff ส่งต่อ Context ข้ามเซสชันผ่านไฟล์ scratch/handoff.md",
          },
          {
            tag: "DYNAMIC PROXY",
            title: "Port 3120 Model Gateway",
            subtitle: "Token & Latency Optimizer",
            description: "Proxy อัจฉริยะที่กระจาย Request ไปยัง Model Endpoints ตามความยากของงาน ป้องกันคอขวดและลด Token Burn ได้กว่า 50%",
          },
          {
            tag: "PARALLEL AGENTS",
            title: "Role-Based Delegation",
            subtitle: "Planner, Executor, Red Team",
            description: "แยก Agent ตามความถนัด เช่น Agent วางแผนโครงสร้าง, Agent เขียนโค้ด, และ Adversarial Agent สวมบทผู้ตรวจสอบช่องโหว่",
          },
          {
            tag: "HYGIENE",
            title: "Workspace Indexing Guard",
            subtitle: "Clean Root Directory",
            description: "รักษาสุขอนามัยของ Workspace อัตโนมัติ จัดเก็บไฟล์ชั่วคราวใน scratch/ และมี .obsidianignore ป้องกัน Obsidian แล็ก",
          },
        ],
      },
      {
        badge: "02 MODEL CONTEXT PROTOCOL",
        title: "Bidirectional MCP Bridges: Figma, Obsidian & Unity",
        subtitle: "ทลายกำแพงระหว่าง AI กับซอฟต์แวร์ภายนอก สั่งวาด UI อ่านโน้ตความรู้ และคุม Game Engine สดๆ",
        content: "หนึ่งในจุดเด่นสำคัญที่สุดของ TAWAN-OS คือการนำมาตรฐาน Model Context Protocol (MCP) มาประยุกต์ใช้งานจริงในระดับ Local Environment ทำให้ AI ไม่ได้ตอบเพียงข้อความแชท แต่สามารถยื่นมือไปควบคุมซอฟต์แวร์บนเครื่องได้โดยตรง\n\n1. Figma WebSocket MCP Bridge: AI สามารถสร้าง Frames, จัด Layout Auto-layout, วาด Vector Shapes และจัด Design Tokens ลงบนหน้าจอ Figma ได้แบบสดๆ\n2. Obsidian Vault MCP: อ่าน ค้นหา และเขียนโน้ต Markdown ในสมองที่สอง พร้อมถอดรหัสความรู้และรักษา Wiki Graph\n3. Unity CLI Engine Bridge: ส่งคำสั่งสคริปต์คอมไพล์ รันเทสต์ และสร้าง Scene ใน Unity Game Engine ผ่าน Terminal",
        image: "/images/Project/TawanOS/mcp-ecosystem.png",
        imageCaption: "ระบบนิเวศ Local MCP Protocol เชื่อมโยง AI เข้ากับ Figma Canvas, Obsidian Vault และ Unity Engine",
        type: "cards",
        items: [
          {
            tag: "FIGMA MCP",
            title: "Live Canvas Vector Generation",
            subtitle: "ควบคุม Figma สดผ่าน WebSocket",
            description: "AI ส่งคำสั่ง JSON สร้าง UI Components, วาง Grids, ปรับสี และจัด Typography บน Figma Canvas โดยไม่ต้องใช้เมาส์คลิก",
          },
          {
            tag: "OBSIDIAN MCP",
            title: "Second Brain Knowledge Sync",
            subtitle: "Zero-Omission Note Indexing",
            description: "ดึงเนื้อหาจาก 03_KNOWLEDGE/ เข้ามาวิเคราะห์ สร้างสรุปเชิงวิชาการแบบละเอียด และอัปเดตความจำระยะยาวของระบบ",
          },
          {
            tag: "UNITY MCP",
            title: "Headless CLI Game Engine",
            subtitle: "Automated Build & Test",
            description: "สั่งการสร้าง Scene 3D, ตรวจสอบ C# Script Compilation, และรัน PlayMode Unit Tests ผ่าน Terminal ได้อัตโนมัติ",
          },
          {
            tag: "CANVA MCP",
            title: "Asset Template Generation",
            subtitle: "Design Automation Pipeline",
            description: "เชื่อมต่อเพื่อสร้าง Graphic Assets สำหรับ Social Media และนำมาประกอบสไลด์นำเสนอได้อย่างรวดเร็ว",
          },
        ],
      },
      {
        badge: "03 MEMORY HIERARCHY",
        title: "Spec-Driven Memory Ledger & Zero-Drift Guardrails",
        subtitle: "ระบบความจำถาวร 3 ระดับ ป้องกันปัญหา AI ลืมบริบท หรือหลอนข้อมูลเก่าข้ามเซสชัน",
        content: "ปัญหาใหญ่ของ Agentic AI คือการเกิด Context Compaction Rot เมื่อคุยไปนานๆ AI จะเริ่มลืมกฎและสร้างโค้ดส่วนเกิน TAWAN-OS จึงวางกฎเกณฑ์ Single Living File Protocol และลำดับชั้นความจำที่เข้มงวด:\n\n- Spec Grounding: กำหนดให้ไฟล์ scratch/plan.md และ scratch/tickets.md เป็น Single Source of Truth เดียวของงานนั้นๆ ห้ามแตกไฟล์แปลกปลอม\n- Durable Memory Vault: เมื่อเสร็จสิ้นงาน Durable Architectural Decisions จะถูกสรุปเก็บเข้า `07_MEMORY/Decisions.md`, บทเรียนเข้า `Lessons Learned.md` และข้อผิดพลาดเข้า `Mistakes.md` เพื่อให้ Agent ทุกตัวเรียนรู้จากอดีต",
        type: "grid",
        items: [
          {
            tag: "SINGLE LIVING FILE",
            title: "scratch/plan.md Protocol",
            subtitle: "ห้ามเขียนโค้ดก่อนมี Spec",
            description: "บังคับวางแผนและแจกแจง Acceptance Criteria ชัดเจนก่อนลงมือทำโค้ด ป้องกันการเดาหรือ Vibe Coding ที่ไร้ทิศทาง",
          },
          {
            tag: "MEMORY VAULT",
            title: "Decisions, Lessons, Mistakes",
            subtitle: "คลังความทรงจำระยะยาว",
            description: "บันทึก Architectural Decision Records (ADR) พร้อมบริบท เพื่อให้ AI ในอนาคตเข้าใจว่าทำไมระบบถึงเลือกท่านี้",
          },
          {
            tag: "ANTI-COGNITIVE DEBT",
            title: "Explainable AI & Deep Modules",
            subtitle: "ถ้าอธิบายไม่ได้ แปลว่าไม่ใช่เจ้าของ",
            description: "บังคับให้ Agent ต้องสรุปโค้ดที่สร้างใน 3 บรรทัด และห้ามสร้าง Abstraction ซับซ้อนเกินความจำเป็น (Ponytail Bloat)",
          },
          {
            tag: "SAFETY INVARIANTS",
            title: "Non-Destructive Operations",
            subtitle: "ห้ามลบไฟล์โดยไม่ได้รับอนุญาต",
            description: "มี Git Checkpoint บันทึกสถานะก่อนเริ่มงานใหญ่เสมอ และห้ามแตะต้องโฟลเดอร์ที่เป็น Secret หรือ Credential เด็ดขาด",
          },
        ],
      },
      {
        badge: "04 VERIFICATION ENGINE",
        title: "500+ Skills Catalog, SWE-Loops & Doctor Test Gates",
        subtitle: "ทักษะเฉพาะทางกว่า 500 รายการพร้อมระบบตรวจสอบความถูกต้องแบบ Deterministic",
        content: "TAWAN-OS บรรจุคลังทักษะกว่า 500 ทักษะใน `.agents/skills/` ครอบคลุมตั้งแต่งาน UX/UI, Humanizer ลบคำอวย AI, Tailwind/React Refactoring, ไปจนถึง AWS DevOps โดยมีระบบ Skill Auto-Routing คัดเลือกทักษะที่ตรงกับงานทันทีโดยผู้ใช้ไม่ต้องสั่ง\n\nหัวใจของการส่งมอบงานคือ Verification Loop ที่ไม่พึ่งพาความรู้สึกของ AI แต่ใช้คำสั่งเทอร์มินัลระดับโปรแกรม (Deterministic Verifiers) เช่น TypeScript Typecheck, Linter, และ `agy doctor` หากพบ Error ระบบจะเข้าสู่ SWE-Loop ซ่อมแซมตัวเองสูงสุด 3 ครั้งก่อนแจ้งผู้ใช้",
        type: "cards",
        items: [
          {
            tag: "AUTO-ROUTING",
            title: "500+ Skills Catalog",
            subtitle: "โหลดทักษะอัตโนมัติ",
            description: "คลังทักษะพร้อมใช้งานทันที เช่น `humanizer` ลบคำเคลมเกินจริง, `codebase-design` ทำ Deep Modules, `anki-generator` สกัดการ์ดจำ",
          },
          {
            tag: "SWE-LOOP",
            title: "Self-Healing Verification Loop",
            subtitle: "ซ่อมแซม Bug อัตโนมัติ",
            description: "ดึง Traceback จากเทอร์มินัลมาวิเคราะห์และแก้ไขปัญหาที่ Root Cause พร้อมรันการทดสอบซ้ำจนกว่าจะผ่าน 100%",
          },
          {
            tag: "HUMANIZER",
            title: "Anti-Hype Rule (ห้ามใช้สำนวนขี้โม้)",
            subtitle: "25 AI Tell Patterns Guard",
            description: "แบนคำโฆษณาชวนเชื่อ เช่น 'revolutionary', 'ทรงพลังอย่างยิ่ง', 'game-changer' นำเสนอเฉพาะข้อเท็จจริง ตัวเลข และหลักฐานเชิงประจักษ์",
          },
          {
            tag: "QUALITY GATE",
            title: "agy doctor & Lint Enforcement",
            subtitle: "Evidence Before Assertions",
            description: "ห้ามอ้างว่างานเสร็จสิ้นหากไม่มีผลรันคำสั่งคอมไพล์ที่ยืนยันว่า 0 Errors, 0 Warnings มาแสดงเป็นหลักฐาน",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/TawanOS/preview-tawanos.png",
      "/images/Project/TawanOS/mcp-ecosystem.png",
      "/images/Project/TawanOS/agent-architecture.png",
    ],
  },
  {
    slug: "redbull-f1-verstappen",
    title: "Red Bull Racing F1 — Max Verstappen (3D Interactive Three.js Experience)",
    category: "game-interactive",
    tracks: ["fullstack", "uxui"],
    role: "Creative Front-End Developer",
    keyMetric: "60fps WebGL Exploded View · GSAP ScrollTrigger",
    architecture: "Three.js WebGL scene with scroll-driven GSAP ScrollTrigger camera rigging and custom dark-mode design tokens.",
    decisions: [
      {
        decision: "Bind 3D exploded-view progression to ScrollTrigger scrub",
        rationale: "Gives users direct mechanical control over assembly inspection without jarring camera cuts.",
      },
    ],
    verification: [
      "Verified smooth frame pacing across desktop viewports and scroll checkpoints",
    ],
    thumbnail: "/images/Project/RedBull-F1/1.png",
    heroImage: "/images/Project/RedBull-F1/1.png",
    date: "2026",
    tags: ["Three.js", "3D Exploded View", "GSAP Parallax", "Antigravity CLI Sprint", "Google Veo Video", "High-Performance Dark"],
    techStack: ["Three.js", "WebGL", "GSAP (ScrollTrigger)", "Antigravity CLI (Agent Harness)", "NotebookLM", "Google Flow (Veo AI)", "JavaScript", "HTML5/CSS3", "Custom Design Tokens"],
    summary: "เว็บไซต์ประสบการณ์จำลอง 3D Interactive สำหรับทีมแข่ง Oracle Red Bull Racing และแชมป์โลก F1 4 สมัย 'Max Verstappen' พัฒนาขึ้นในระยะเวลา 1 สัปดาห์เต็มผ่านการทดลองใช้ Antigravity CLI (ระบบ Agent Harness แบ่งงาน 17 Subagents และ 25 Skills โดยไม่ใช้ Claude) โดดเด่นด้วยโมเดล 3D รถแข่ง RB19 ที่หมุนสำรวจรอบคันและแสดงมุมมองระเบิดชิ้นส่วน (Exploded View) แยก Body, Aero Wings และ Slick Tires, แอนิเมชัน Parallax ไทม์ไลน์ความเร็วสูงด้วย GSAP ScrollTrigger, ระบบเสียงเครื่องยนต์ F1 และฟุตเทจวิดีโอ AI Cinematic จาก Google Veo",
    problem: "เว็บไซต์มอเตอร์สปอร์ตส่วนใหญ่มักเป็นภาพนิ่ง 2D ขาดความตื่นเต้นและไม่สามารถถ่ายทอดความล้ำสมัยของเทคโนโลยีแอร์โรไดนามิกส์ในรถแข่ง F1 ได้อย่างสมจริง ขณะเดียวกันการพัฒนาเว็บ 3D ด้วย AI มักเจอปัญหาโค้ดหลุดติด Template สำเร็จรูป ขาดเอกลักษณ์ และกิน Token มหาศาลจนไม่สามารถปรับแต่งงานคราฟต์ได้",
    process: "ดึงข้อมูลการแข่งขันและประวัติจาก YouTube เข้า NotebookLM เพื่อสร้าง Knowledge Base -> ใช้ Google Flow เจนวิดีโอ Cinematic ผ่านโมเดล Veo Fast -> ปรับจูนโมเดล 3D RB19 GLB และเขียนสคริปต์ three-exploded.js สำหรับแยกชิ้นส่วนตามแกนกล้อง -> ควบคุม Antigravity CLI 17 Agents จัดการงานเฉพาะจุดพร้อม Balance AI สลับโมเดล -> คุมแอนิเมชัน GSAP ScrollTrigger และวาง Design Tokens สไตล์ High-Performance Dark (#0a1024, Max Red #e01020, Champion Gold #f1c40f)",
    result: "The Solution: ผลงาน 3D Web Showpiece ระดับ Awwwards ที่ผสานกราฟิก 3D WebGL, แอนิเมชัน Scroll Parallax และวิดีโอ Generative AI ได้อย่างสมบูรณ์แบบ\nImpact: พิสูจน์ขีดความสามารถของ Agentic CLI ที่ทำงานร่วมกับ Taste ของคนในการสร้างสรรค์งาน Front-End ขั้นสูงได้เสร็จสิ้นภายใน 1 สัปดาห์ และรัน 3D ได้ลื่นไหล 60 FPS",
    highlights: [
      { label: "WebGL Framerate", value: "60 FPS", detail: "Optimized Three.js geometry rendering" },
      { label: "Agentic Sprint", value: "1 Week", detail: "17 subagents & 25 skills without Claude" },
      { label: "Generative AI", value: "Google Veo", detail: "Cinematic cutaway videos & audio engine" },
      { label: "Scroll Timeline", value: "GSAP Trigger", detail: "Telemetry-driven parallax animation" },
    ],
    sections: [
      {
        badge: "01 AGENTIC SPRINT",
        title: "1-Week Sprint with Antigravity CLI (17 Subagents)",
        subtitle: "ทดลองสร้างงาน Front-End ขั้นสูงด้วยระบบ Multi-Agent Orchestration โดยไม่พึ่งพา Claude",
        content: "โปรเจกต์นี้เริ่มต้นขึ้นจากการตั้งคำถามว่า 'เราสามารถสร้างเว็บไซต์ 3D Interactive ระดับ Awwwards ได้ภายใน 1 สัปดาห์โดยใช้ Agentic AI ได้หรือไม่?' ทีมงานได้เซ็ตอัป Antigravity CLI รันฝูง Agent แบบขนาน 17 Subagents ครอบคลุมหน้าที่ 3D Math, Shader Writing, GSAP Animation, Content Extraction และ Audio Sync\n\nการมี Dynamic Model Balancing ทำให้สามารถส่งงานคำนวณเวกเตอร์ยากๆ ให้โมเดลระดับสูง และส่งงาน CSS Tweaks ให้โมเดลความเร็วสูง ส่งผลให้แก้ไขและขัดเกลาโค้ดไปมากกว่า 100 Prompt Cycles ได้อย่างลื่นไหลโดยไม่เคยติด Token Limit",
        image: "/images/Project/RedBull-F1/1.png",
        imageCaption: "หน้าแรกของเว็บไซต์ Red Bull Racing F1 - Max Verstappen: ออกแบบธีม High-Performance Dark พร้อมระบบ 3D Hero Showcase",
        type: "cards",
        items: [
          {
            tag: "ORCHESTRATION",
            title: "17 Parallel Subagents",
            subtitle: "แบ่งงานตามความเชี่ยวชาญ",
            description: "แยกงานคณิตศาสตร์ 3D, เขียน Shaders, ควบคุม GSAP Timeline และจัดระเบียบ Design Tokens ออกจากกันอย่างเป็นระบบ",
          },
          {
            tag: "HUMAN TASTE",
            title: "Human-in-the-Loop Taste",
            subtitle: "ไม่ใช้ AI Template สำเร็จรูป",
            description: "ใช้ Taste ของมนุษย์เป็นตัวกำหนดทิศทางงานดีไซน์ จังหวะความเร็วของการ Scroll และความลื่นไหลของแสงสะท้อนตัวถัง",
          },
          {
            tag: "PRODUCTIVITY",
            title: "1-Week 0-to-1 Delivery",
            subtitle: "ส่งมอบงานสมบูรณ์ใน 7 วัน",
            description: "ย่นระยะเวลาการพัฒนา Front-End 3D ที่ปกติใช้เวลานับเดือน ให้เสร็จสิ้นได้ในเวลาเพียงหนึ่งสัปดาห์พร้อมระบบเสียงสมบูรณ์",
          },
          {
            tag: "EFFICIENCY",
            title: "Zero Token Overflow",
            subtitle: "บริหาร Context อย่างชาญฉลาด",
            description: "ใช้สถาปัตยกรรม Context Filtering ทำให้ไม่เกิดปัญหา Memory Rot หรือโค้ดหลุดข้ามไฟล์ตลอดการพัฒนา",
          },
        ],
      },
      {
        badge: "02 3D WEBGL ENGINE",
        title: "Three.js Exploded View Engine & Dynamic Vector Math",
        subtitle: "การเรนเดอร์โมเดลรถแข่ง RB19 GLB และระบบคำนวณการระเบิดแยกชิ้นส่วนตามแนวแกนมุมมองผู้ใช้",
        content: "หัวใจด้าน Visual ของเว็บไซต์คือโมเดล 3D Oracle Red Bull Racing RB19 GLB ความละเอียดสูง โดยพัฒนาโมดูล `three-exploded.js` ทำหน้าที่ดึงโครงสร้าง Hierarchy ของโมเดลออกมาแยกเป็น 3 กลุ่มหลัก: ตัวถังคาร์บอน (Carbon Monocoque), ปีกหน้า-หลัง (Aerodynamic Wings), และล้อแข่ง (Pirelli Slick Tires)\n\nเมื่อผู้ใช้เลื่อน Scroll หน้าจอ สคริปต์จะคำนวณ Projection Vector ตามตำแหน่งกล้อง ค่อยๆ ดันชิ้นส่วนแต่ละชิ้นให้กระจายออกจากศูนย์กลางอย่างนุ่มนวล พร้อมแสดงตัวเลขค่าแอร์โรไดนามิกส์และแรงกด (Downforce) ลอยอยู่ข้างชิ้นส่วนแบบ Real-time บนความเร็ว 60 FPS",
        image: "/images/Project/RedBull-F1/2.png",
        imageCaption: "โหมด 3D Exploded View: แยกชิ้นส่วนตัวถัง แอร์โรไดนามิกส์ และล้อรถแข่ง Red Bull RB19 ตามการเลื่อน Scroll",
        type: "grid",
        items: [
          {
            tag: "EXPLODED MATH",
            title: "three-exploded.js Algorithm",
            subtitle: "คำนวณเวกเตอร์กระจายชิ้นส่วน",
            description: "คำนวณพิกัด X, Y, Z ของแต่ละ Mesh ตามแนวตั้งฉากกับพื้นผิวตัวรถ เพื่อให้ชิ้นส่วนระเบิดออกอย่างมีมิติและไม่ชนกันเอง",
          },
          {
            tag: "WEBGL PERFORMANCE",
            title: "60 FPS Optimization",
            subtitle: "ปรับจูน Geometry & Texture",
            description: "บีบอัดไฟล์ GLB ด้วย Draco Compression และใช้ PBR Material Shaders ที่กินทรัพยากร GPU ต่ำ เล่นได้ลื่นไหลแม้บนแล็ปท็อปทั่วไป",
          },
          {
            tag: "ORBIT CONTROL",
            title: "Interactive 360° Inspection",
            subtitle: "หมุนดูมุมมองรอบคัน",
            description: "เปิดให้ผู้ใช้คลิกและลากเมาส์หมุนสำรวจรายละเอียดปีกหน้า ช่องดักลม Sidepod และดิฟฟิวเซอร์ด้านหลังได้อย่างอิสระ",
          },
          {
            tag: "LIGHTING",
            title: "Studio Lighting Environment",
            subtitle: "แสงเงาเน้นเส้นสายรถแข่ง",
            description: "จัดแสงแบบ Three-Point Studio Lighting เสริมด้วย HDRI Environment Map ให้เกิดไฮไลท์สะท้อนบนสีน้ำเงินด้านอันเป็นเอกลักษณ์",
          },
        ],
      },
      {
        badge: "03 MULTIMODAL AI PIPELINE",
        title: "Google Veo AI Cinematic Video & NotebookLM Grounding",
        subtitle: "การสกัดความรู้ประวัติศาสตร์การแข่งขัน F1 สู่การสังเคราะห์ฟุตเทจวิดีโอระดับภาพยนตร์ด้วย AI",
        content: "เพื่อสร้างประสบการณ์ที่ทรงพลัง เว็บไซต์ได้นำกระบวนการ Multimodal AI Pipeline มาผสมผสาน:\n\n1. Grounding with NotebookLM: สกัดประวัติศาสตร์ ชัยชนะ และสถิติสำคัญของ Max Verstappen ตั้งแต่ปี 2015 จนถึงแชมป์โลก 4 สมัย เพื่อเป็น Single Source of Truth สำหรับการสร้างเนื้อหาและ Timeline\n2. Google Veo AI Cinematic Video: นำ Prompt ที่ผ่านการคัดสรรไปเจนวิดีโอเปิดตัวรถแข่งและบรรยากาศ Pitstop ผ่านโมเดล Veo Fast ใน Google Flow นำมาตัดต่อเป็น Opening Sequence แบบไร้รอยต่อ\n3. Audio Synthesis: พัฒนาระบบเสียงเครื่องยนต์ V6 Turbo-Hybrid F1 ที่ปรับระดับเสียงตามความเร็วการเลื่อนหน้าจอของผู้ใช้",
        image: "/images/Project/RedBull-F1/3.png",
        imageCaption: "ส่วนจัดแสดงสถิติประวัติศาสตร์แชมป์โลกและเส้นทางอาชีพของ Max Verstappen Grounded ด้วย AI Data Pipeline",
        type: "cards",
        items: [
          {
            tag: "NOTEBOOKLM",
            title: "Historical Grounding Vault",
            subtitle: "คลังข้อมูลประวัติศาสตร์ F1",
            description: "สกัดข้อมูลบทวิเคราะห์การแข่งขันและสถิติจากวิดีโอและเอกสารทางการ เพื่อให้ข้อมูลบนไทม์ไลน์ถูกต้องและแม่นยำ 100%",
          },
          {
            tag: "GOOGLE VEO",
            title: "Cinematic Video Cutaways",
            subtitle: "ฟุตเทจเปิดตัวคุณภาพสูง",
            description: "สร้างคลิปวิดีโอความเร็วสูงมุมมอง Low-angle แสดงรถ RB19 พุ่งทะยานในสนามแข่ง นำมาใช้เป็น Hero Video Background",
          },
          {
            tag: "AUDIO ENGINE",
            title: "F1 Turbo-Hybrid Sound Engine",
            subtitle: "เสียงเครื่องยนต์ตามการ Scroll",
            description: "จำลองเสียงคิกดาวน์และเสียงรอบเครื่องยนต์ที่เร่งขึ้นตามความเร็วในการเลื่อนหน้าจอ เพิ่มความดื่มด่ำให้แก่ผู้เข้าชม",
          },
          {
            tag: "TELEMETRY HUD",
            title: "Pitwall Telemetry Dashboard",
            subtitle: "กราฟิกแสดงผลสถิติความเร็ว",
            description: "Overlay แสดงความเร็ว Top Speed, เกียร์ปัจจุบัน, และเปอร์เซ็นต์การเปิดวาล์ว DRS จำลองบรรยากาศห้องควบคุมพิทเลน",
          },
        ],
      },
      {
        badge: "04 HIGH-PERFORMANCE UI",
        title: "Dark Pitwall Aesthetic & GSAP ScrollTrigger Timelines",
        subtitle: "งานออกแบบอัตลักษณ์สไตล์ High-Performance Dark ที่ผสานแอนิเมชัน Parallax อย่างลงตัว",
        content: "การออกแบบ Visual Identity ยึดอัตลักษณ์ของทีมแข่ง Oracle Red Bull Racing ภายใต้แนวคิด High-Performance Dark (#0A1024 Deep Navy, Max Red #E01020, และ Champion Gold #F1C40F)\n\nการเลื่อนหน้าจอทั้งหมดถูกควบคุมด้วย GSAP ScrollTrigger เชื่อมโยงจังหวะข้อความ ตัวเลขสถิติ และการเคลื่อนที่ของกล้อง 3D ให้เป็นไทม์ไลน์เดียวกัน โดยออกแบบให้ผู้ใช้รู้สึกเหมือนกำลังเดินสำรวจโรงงาน Milton Keynes และศูนย์พัฒนารถแข่งระดับโลก",
        image: "/images/Project/RedBull-F1/4.png",
        imageCaption: "งานออกแบบส่วนติดต่อผู้ใช้ Pitwall Telemetry และการแสดงผลข้อมูลแบบ Real-Time บนความเร็ว 60 FPS",
        type: "grid",
        items: [
          {
            tag: "DESIGN SYSTEM",
            title: "High-Performance Dark Tokens",
            subtitle: "#0A1024, Max Red & Gold",
            description: "คู่สีที่สะท้อนความดุดันและเทคโนโลยีขั้นสูง ควบคุม Contrast Ratio ให้อ่านง่ายและไม่แย่งความโดดเด่นจากโมเดล 3D",
          },
          {
            tag: "GSAP SCROLLTRIGGER",
            title: "Synced Scrubbing Timeline",
            subtitle: "แอนิเมชันผูกกับตำแหน่ง Scroll",
            description: "ทุก Element มี Scrub Smoothing 0.5 วินาที ทำให้การเลื่อนหน้าจอไม่กระตุก แม้จะเลื่อนด้วย Trackpad หรือ Wheel เมาส์",
          },
          {
            tag: "RESPONSIVE LAYOUT",
            title: "Adaptive Viewport Scaling",
            subtitle: "รองรับทั้งจอ Ultra-Wide และ Mobile",
            description: "ปรับตำแหน่งกล้อง Three.js อัตโนมัติตาม Aspect Ratio เพื่อให้โมเดลรถแข่งอยู่กึ่งกลางสายตาของผู้ใช้เสมอ",
          },
          {
            tag: "AWWWARDS LEVEL",
            title: "Front-End Craftsmanship",
            subtitle: "ความประณีตในทุกปฏิสัมพันธ์",
            description: "ใส่ใจใน Micro-interactions ตั้งแต่การ Hover ชิปข้อมูล ไปจนถึงปุ่มเปลี่ยนมุมมองกล้องที่ให้สัมผัสแม่นยำ",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/RedBull-F1/1.png",
      "/images/Project/RedBull-F1/2.png",
      "/images/Project/RedBull-F1/3.png",
      "/images/Project/RedBull-F1/4.png",
      "/images/Project/RedBull-F1/5.png",
    ],
    liveUrl: "https://redbull-f1-verstappen.vercel.app/",
  },
  {
    slug: "hybricareer-ai",
    title: "HybriCareer AI (BridgeAI) — Generation Thailand Hackathon 2026",
    category: "ai-systems",
    tracks: ["ai", "uxui"],
    role: "Product Researcher & AI Prototype Builder",
    keyMetric: "Top 10 Finalist Nationwide · 7 Interviews · Skill-Proof Radar",
    architecture: "Dual-persona React/TypeScript web prototype combining NSO labor insights, Gemini prompt workflows, and an evidence-backed Skill-Proof Radar.",
    decisions: [
      {
        decision: "Dual-view toggle between Candidate portfolio proof and HR evaluation lens",
        rationale: "Addresses both sides of the ATS keyword bottleneck uncovered in 5 career-switcher and 2 HR manager interviews.",
      },
    ],
    verification: [
      "Selected Top 10 Finalist Proposal (5th Reserve) at Generation Thailand Hackathon 2026",
      "Grounded in National Statistical Office Q1/2569 youth unemployment dataset (34%)",
    ],
    thumbnail: "/images/Project/HybriCareer/slides/1.png",
    heroImage: "/images/Project/HybriCareer/slides/1.png",
    date: "2026",
    tags: ["Hackathon Proposal", "Top 10 Finalist (5th Reserve)", "User Research", "AI Skill-Proof Radar", "Dual-Persona SaaS", "ATS Bypass"],
    techStack: ["Figma", "Lovable", "React", "TypeScript", "Tailwind CSS", "Prompt Engineering", "Gemini API", "User Interviews", "Labor Data Analytics"],
    summary: "ข้อเสนอโครงการและ Interactive Web Prototype สำหรับการแข่งขัน Generation Thailand Hackathon 2026 ได้รับการคัดเลือกเป็น 'Top 10 Finalist Proposal' (ทีมสำรองอันดับที่ 5) พัฒนาขึ้นจากงานวิจัยเชิงลึกกับผู้ต้องการย้ายสายงาน 5 คน และ HR 2 คน เพื่อแก้ปัญหาอัตราการว่างงานของเด็กจบใหม่อายุ 20-24 ปีในไทยที่มีสัดส่วนสูงถึง 34% (สถิติ สสช. Q1/2569) โดดเด่นด้วยระบบ AI Skill-Proof & Benchmark Radar ประเมินทักษะที่ถ่ายทอดได้ (Transferable Skills) จากผลงานจริง, AI Hybrid Storyteller จำลองการสัมภาษณ์งาน และ ATS Bypass Skill Badge ช่วยให้ผู้สมัครที่วุฒิไม่ตรงสายสามารถพิสูจน์ความสามารถให้ HR เห็นได้ตั้งแต่ด่านแรก",
    problem: "ในตลาดแรงงานไทย เด็กจบใหม่และคนทำงานที่ต้องการเปลี่ยนสายงาน (เช่น จบเภสัชศาสตร์แต่อยากเป็น Data Analyst) มักถูกคัดทิ้งโดยระบบ ATS ตั้งแต่ด่านแรกเนื่องจากชื่อปริญญาไม่ตรงสาย แม้จะมีทักษะจริงผ่านการเรียนรู้ด้วยตนเอง ขณะที่ฝั่ง HR องค์กรขนาดเล็ก-กลางมีเวลาจำกัด ขาดเครื่องมือคัดกรองความสามารถเชิงประจักษ์ ทำให้เกิดการคัดคนไม่ตรงกับความสามารถจริงและเสียเวลาหางานนาน 4-6 เดือน",
    process: "สัมภาษณ์เชิงลึกกลุ่มตัวอย่าง 5 ผู้ย้ายสายงาน + 2 HR และวิเคราะห์สถิติแรงงาน สสช. -> กำหนด Persona 'น้องมิว' (จบเภสัชฯ อยากเป็น Healthcare Data Analyst) -> ออกแบบ Information Architecture & Visual Identity สไตล์ Modern SaaS (Indigo & Emerald) -> พัฒนา Interactive Prototype ใน Lovable มี View Switcher Toggle สลับมุมมอง Candidate vs. HR -> จัดทำสไลด์ Pitch Deck และได้รับคัดเลือกเป็น Top 10 Finalist Proposal (ทีมสำรองอันดับ 5)",
    result: "The Solution: ข้อเสนอแพลตฟอร์ม HR-Tech ที่เปลี่ยนใบปริญญาให้กลายเป็นหลักฐานทางทักษะเชิงประจักษ์ (Zero Bias on Degree Name)\nImpact: ได้รับการคัดเลือกเป็น Top 10 Finalist Proposal (ทีมสำรองอันดับที่ 5) ในเวที Hackathon ระดับประเทศ และได้ฝึกฝนกระบวนการ Product Discovery, User Research, และ AI Rapid Prototyping เต็มรูปแบบ",
    highlights: [
      { label: "Hackathon Result", value: "Top 10 Finalist", detail: "5th Reserve Proposal (Generation Thailand 2026)" },
      { label: "Youth Unemployment", value: "34%", detail: "National Statistical Office (NSO) Q1/2569 baseline" },
      { label: "User Interviews", value: "5 Switchers + 2 HR", detail: "Qualitative research on ATS screening hurdles" },
      { label: "PoC Delivery", value: "Lovable Web Prototype", detail: "Dual-persona switcher (Candidate vs. Recruiter)" },
    ],
    sections: [
      {
        badge: "01 PROBLEM DISCOVERY",
        title: "The 34% Youth Unemployment Crisis & ATS Screening Wall",
        subtitle: "วิเคราะห์ข้อมูลสถิติแรงงาน สสช. และปัญหาเชิงโครงสร้างของบัณฑิตจบใหม่ที่ต้องการย้ายสายงาน",
        content: "จากรายงานสถิติภาวะการทำงานของประชากรโดยสำนักงานสถิติแห่งชาติ (สสช.) ไตรมาส 1/2569 พบว่ากลุ่มผู้ว่างงานในประเทศไทยกระจุกตัวอยู่ในกลุ่มเยาวชนอายุ 20-24 ปี สูงถึง 34% (ประมาณ 134,900 คน) และส่วนใหญ่เป็นผู้จบการศึกษาระดับอุดมศึกษา\n\nทีมงานได้ลงพื้นที่สัมภาษณ์เชิงลึกกับผู้ต้องการย้ายสายงาน 5 คน และ HR Recruiter 2 คน พบ Insight สำคัญว่า: ผู้สมัครจำนวนมากมีความพยายามเรียนรู้ทักษะใหม่ผ่านคอร์สออนไลน์และทำผลงานจริง แต่กลับถูกระบบคัดกรองใบสมัครอัตโนมัติ (Applicant Tracking System: ATS) ปัดตกทันทีตั้งแต่รอบแรก เพียงเพราะ 'ชื่อปริญญาไม่ตรงกับตำแหน่งงาน' ส่งผลให้ต้องใช้เวลาเคว้งคว้างและหางานนาน 4-6 เดือน",
        image: "/images/Project/HybriCareer/slides/2.png",
        imageCaption: "สไลด์วิเคราะห์ปัญหาตลาดแรงงานไทยและกำแพงการคัดกรองเรซูเม่ด้วยระบบ ATS จาก Generation HackSlide",
        type: "cards",
        items: [
          {
            tag: "ATS BIAS",
            title: "Degree Name Filtering",
            subtitle: "ระบบกรองวุฒิตัดโอกาสคนมีทักษะ",
            description: "ระบบ ATS คัดทิ้งเรซูเม่ที่ไม่ตรงสายการเรียนโดยอัตโนมัติ ทำให้ผู้สมัครที่มีทักษะจริงไม่มีโอกาสได้โชว์ผลงานหรือเข้าสัมภาษณ์",
          },
          {
            tag: "TRANSITION TIME",
            title: "4-6 Months In Limbo",
            subtitle: "ระยะเวลาหางานยาวนาน",
            description: "ผู้ย้ายสายงานต้องใช้เวลาทำพอร์ตและส่งใบสมัครนับร้อยแห่งแต่ไม่ได้รับการตอบกลับ นำไปสู่ภาวะ Burnout และสูญเสียความมั่นใจ",
          },
          {
            tag: "HR CONSTRAINT",
            title: "6 Seconds Per Resume",
            subtitle: "HR องค์กรขนาดเล็ก-กลางขาดเวลา",
            description: "HR มีเวลาตรวจเรซูเม่เฉลี่ยเพียงไม่กี่วินาที จึงเลือกตัดคนไม่ตรงสายออกก่อนเพื่อลดภาระงาน แม้อาจพลาดบุคลากรที่มีศักยภาพ",
          },
          {
            tag: "UNUSED POTENTIAL",
            title: "Transferable Skills Wastage",
            subtitle: "ทักษะเดิมถูกมองข้ามอย่างน่าเสียดาย",
            description: "ความรู้ความเชี่ยวชาญจากสายงานเดิม (Domain Expertise) ไม่ถูกนำมาคำนวณเป็นมูลค่าเพิ่มในการทำงานตำแหน่งใหม่",
          },
        ],
      },
      {
        badge: "02 DUAL-PERSONA WORKFLOW",
        title: "Candidate vs. Recruiter Dual-Perspective Architecture",
        subtitle: "การออกแบบประสบการณ์ 2 มุมมองบนหน้าจอเดียว เพื่อตอบโจทย์ทั้งผู้หางานและผู้ว่าจ้าง",
        content: "ในการแข่งขัน Hackathon โจทย์สำคัญคือการสร้างโซลูชันที่ 'Win-Win' ทั้งสองฝั่ง ทีมงานจึงกำหนด Persona หลักคือ 'น้องมิว' (บัณฑิตคณะเภสัชศาสตร์ที่ต้องการเปลี่ยนสายอาชีพเป็น Healthcare Data Analyst) และออกแบบ Information Architecture ที่รองรับการสลับมุมมอง (Role Switcher):\n\n1. ฝั่ง Candidate: พื้นที่อัปโหลดผลงาน, กราฟเรดาร์แสดงความพร้อมของทักษะ (Skill Readiness %), และระบบซ้อมสัมภาษณ์งานกับ AI\n2. ฝั่ง HR Recruiter: แดชบอร์ดค้นหาผู้สมัครที่มีฟังก์ชัน 'ATS Bypass Mode' แสดงคะแนนหลักฐานเชิงประจักษ์ และปุ่ม '1-Click Fast Track Interview'",
        image: "/images/Project/HybriCareer/1.png",
        imageCaption: "หน้าจอ Interactive Prototype ของ HybriCareer AI: สลับมุมมองระหว่าง Candidate และ Recruiter",
        type: "grid",
        items: [
          {
            tag: "PERSONA",
            title: "น้องมิว (Healthcare to Data)",
            subtitle: "ตัวแทนผู้ต้องการย้ายสายงาน",
            description: "มีจุดแข็งด้านความรู้ทางการแพทย์และเภสัชกรรม (Domain Knowledge 99%) เสริมทักษะ SQL และ Python เพื่อวิเคราะห์ข้อมูลสุขภาพ",
          },
          {
            tag: "CANDIDATE VIEW",
            title: "Evidence-Based Profile",
            subtitle: "โปรไฟล์ที่พูดด้วยหลักฐานผลงาน",
            description: "ผู้สมัครอัปโหลด Project Files หรือ GitHub Repositories เพื่อให้ AI ตรวจสอบและออกเหรียญตรารับรองทักษะ",
          },
          {
            tag: "RECRUITER VIEW",
            title: "ATS Bypass Mode",
            subtitle: "ค้นหาคนที่ทักษะ ไม่ใช่วุฒิ",
            description: "HR สามารถเปิดตัวกรองพิเศษเพื่อดูเฉพาะผู้สมัครที่ผ่านการทดสอบทักษะเชิงประจักษ์ พร้อมปุ่มกดนัดสัมภาษณ์ในคลิกเดียว",
          },
          {
            tag: "INTERACTIVE TOGGLE",
            title: "Instant Role Switcher",
            subtitle: "สลับดูสองมุมมองได้ทันที",
            description: "ปุ่ม Toggle บน Navigation Bar ของ Prototype เปิดโอกาสให้กรรมการและผู้ทดสอบเห็น Flow การทำงานของทั้งสองฝั่งแบบเรียลไทม์",
          },
        ],
      },
      {
        badge: "03 AI SKILL-PROOF ENGINE",
        title: "Transferable Skills Benchmark & AI Storyteller",
        subtitle: "โมเดลประเมินทักษะที่นำความรู้เดิมมาผสานกับทักษะใหม่ และระบบจำลองการสัมภาษณ์งาน",
        content: "จุดเด่นทางเทคนิคที่นำเสนอต่อคณะกรรมการคือกลไก AI Skill-Proof & Benchmark Radar ซึ่งทำหน้าที่วิเคราะห์โค้ด เอกสารสรุปงาน และพอร์ตโฟลิโอของผู้สมัคร เพื่อประเมินความสอดคล้องกับ Job Description มาตรฐาน\n\nระบบยังเสริมด้วย 'AI Hybrid Storyteller' ซึ่งทำหน้าที่เป็นติวเตอร์จำลองคำถามสัมภาษณ์งานที่เจาะลึกเฉพาะทาง เช่น 'ในฐานะที่เคยเรียนเภสัชฯ คุณจะนำความเข้าใจเรื่องตัวยามาช่วยทำนายอัตราการคืนสินค้าในคลินิกได้อย่างไร?' ช่วยให้ผู้สมัครดึงจุดเด่นของตัวเองออกมาเล่าได้อย่างมั่นใจ",
        image: "/images/Project/HybriCareer/slides/Solution.png",
        imageCaption: "สไลด์สรุปโครงสร้าง Solution สถาปัตยกรรมของ HybriCareer AI (BridgeAI) จากชุด Generation HackSlide",
        type: "cards",
        items: [
          {
            tag: "SKILL RADAR",
            title: "Multi-Axis Benchmark",
            subtitle: "เรดาร์ประเมินทักษะหลายมิติ",
            description: "แสดงผลเปรียบเทียบระหว่างทักษะที่ตำแหน่งงานต้องการ กับระดับความสามารถที่ผู้สมัครพิสูจน์ได้ผ่านผลงาน",
          },
          {
            tag: "AI STORYTELLER",
            title: "Interview Simulator",
            subtitle: "จำลองการตอบคำถามสัมภาษณ์",
            description: "AI ดึงบริบทจากทั้งสายงานเก่าและสายงานใหม่มาสร้างคำถามสัมภาษณ์เชิงสถานการณ์ พร้อมให้ Feedback แบบรายข้อ",
          },
          {
            tag: "VERIFIED BADGE",
            title: "Cryptographic Skill Badge",
            subtitle: "เหรียญตรารับรองทักษะเชิงประจักษ์",
            description: "เมื่อผ่านการประเมิน ระบบจะสร้าง Badge ที่แนบหลักฐานผลงานยืนยัน ทำให้ HR ตรวจสอบความถูกต้องได้ทันที",
          },
          {
            tag: "FAIR SCORING",
            title: "Zero-Bias Assessment",
            subtitle: "การประเมินที่ไม่ดูเพศ อายุ หรือสถาบัน",
            description: "ตัดข้อมูลส่วนบุคคลออกจากการวิเคราะห์อัลกอริทึม เพื่อลดอคติในการจ้างงานตามหลักความเท่าเทียมในตลาดแรงงาน",
          },
        ],
      },
      {
        badge: "04 HACKATHON OUTCOME",
        title: "Top 10 Finalist Proposal & Rapid Lovable Prototyping",
        subtitle: "การสร้าง Interactive Web Prototype ใน Lovable และการคัดเลือกเป็นผลงานข้อเสนอ 10 อันดับแรก",
        content: "ตลอดระยะเวลาการแข่งขัน ทีมงานได้ใช้แพลตฟอร์ม Lovable ในการขึ้นโครงสร้างเว็บแอปพลิเคชันอย่างรวดเร็ว (Rapid Prototyping) เชื่อมต่อ Component ด้วย React, TypeScript, และ Tailwind CSS จนได้ Prototype ที่คลิกโต้ตอบได้เสมือนจริง\n\nผลงานได้รับการคัดเลือกจากคณะกรรมการ Generation Thailand ให้เป็นหนึ่งใน 'Top 10 Finalist Proposal' (ทีมสำรองอันดับที่ 5 จากผู้เข้าแข่งขันทั่วประเทศ) ถือเป็นก้าวสำคัญในการนำระเบียบวิธีวิจัย UX มาผสมผสานกับ AI Rapid Development เพื่อแก้ไขปัญหาสังคมจริง",
        image: "/images/Project/HybriCareer/slides/Impact.png",
        imageCaption: "สไลด์สรุปผลลัพธ์และความคุ้มค่าทางสังคม (Impact) ที่ทำให้ได้รับคัดเลือกเป็น Top 10 Finalist Proposal",
        type: "grid",
        items: [
          {
            tag: "RECOGNITION",
            title: "Top 10 Finalist Proposal",
            subtitle: "ทีมสำรองอันดับที่ 5 ระดับประเทศ",
            description: "ผ่านการคัดเลือกจากกรรมการผู้ทรงคุณวุฒิในแวดวง HR-Tech และสตาร์ทอัพด้านการศึกษาและการพัฒนาเยาวชน",
          },
          {
            tag: "RAPID PROTOTYPE",
            title: "Full-Stack Lovable PoC",
            subtitle: "เว็บแอปพลิเคชันที่คลิกเล่นได้จริง",
            description: "ขึ้นระบบ Interactive UI ทั้งหน้าผู้สมัคร หน้าแดชบอร์ด HR และระบบสลับ Role เสร็จสิ้นภายในระยะเวลาการแข่งขัน",
          },
          {
            tag: "PRODUCT ROADMAP",
            title: "Future Integration Scope",
            subtitle: "แผนการเชื่อมต่อระบบในอนาคต",
            description: "วางสถาปัตยกรรมสำหรับต่อเชื่อม API กับ LinkedIn, GitHub, และแพลตฟอร์มคอร์สออนไลน์เพื่อดึงผลงานอัตโนมัติ",
          },
          {
            tag: "LEARNING GAIN",
            title: "End-to-End Product Discovery",
            subtitle: "ประสบการณ์วงจรพัฒนาผลิตภัณฑ์",
            description: "ได้ฝึกฝนทักษะการสัมภาษณ์งานวิจัยผู้ใช้จริง การกลั่นกรอง Insight และการนำเสนอ Pitching ภายในเวลาจำกัด",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/HybriCareer/slides/1.png",
      "/images/Project/HybriCareer/slides/2.png",
      "/images/Project/HybriCareer/slides/Solution.png",
      "/images/Project/HybriCareer/slides/Impact.png",
      "/images/Project/HybriCareer/slides/Team.png",
      "/images/Project/HybriCareer/1.png",
      "/images/Project/HybriCareer/2.png",
      "/images/Project/HybriCareer/3.png",
      "/images/Project/HybriCareer/4.png",
      "/images/Project/HybriCareer/5.png",
      "/images/Project/HybriCareer/6.png",
      "/images/Project/HybriCareer/7.png",
      "/images/Project/HybriCareer/8.png",
      "/images/Project/HybriCareer/app/mascot.png",
      "/images/Project/HybriCareer/app/mascot_home.png",
      "/images/Project/HybriCareer/app/mascot_interview.png",
      "/images/Project/HybriCareer/app/mascot_success.png",
      "/images/Project/HybriCareer/slides/6.png",
      "/images/Project/HybriCareer/slides/7.png",
      "/images/Project/HybriCareer/slides/8.png",
      "/images/Project/HybriCareer/slides/9.png",
      "/images/Project/HybriCareer/slides/10.png",
      "/images/Project/HybriCareer/slides/11.png",
      "/images/Project/HybriCareer/slides/12.png",
      "/images/Project/HybriCareer/slides/13.png",
      "/images/Project/HybriCareer/slides/14.png",
      "/images/Project/HybriCareer/slides/16.png",
      "/images/Project/HybriCareer/slides/18.png",
      "/images/Project/HybriCareer/slides/21.png",
      "/images/Project/HybriCareer/slides/22.png",
      "/images/Project/HybriCareer/slides/23.png",
    ],
  },
  {
    slug: "nose-tea-case-competition",
    title: "NOSE TEA 'Sip to Scale' — Nosey's 45° Green Mustache DIY Studio (Business Case Competition 2026)",
    category: "uxui-product",
    tracks: ["uxui"],
    role: "O2O Journey & Service Experience Designer",
    keyMetric: "15,000+ Projected LINE OA Members · 55% GP · Break-even Week 3",
    architecture: "O2O Service Blueprint connecting Booku POS, Smart e-Queue, LINE OA paperless receipt, and physical DIY Photo Studio touchpoints.",
    decisions: [
      {
        decision: "Convert queue wait time into an interactive 45-degree stencil ritual via e-Queue",
        rationale: "Solves store queue bottlenecks while driving organic UGC within the 500,000 THB celebrity-free constraint.",
      },
    ],
    verification: [
      "20-slide business case + financial break-even model (7,576 cups, ROI 260%)",
    ],
    thumbnail: "/images/Project/NoseTea/Banner.jpg",
    heroImage: "/images/Project/NoseTea/1.png",
    date: "2026",
    tags: ["Business Case Competition", "Marketing Strategy", "O2O Experience Design", "Brand CI", "Financial Modeling", "UGC Viral Loop", "Celebrity-Free Strategy", "Team อาโหร่ยจริงๆครับพี่น้อง"],
    techStack: ["Business Case Structuring (SCQ)", "Financial Projections & Break-even Modeling", "Customer Journey Mapping (O2O)", "Brand Identity System (CI)", "Booku POS & Smart e-Queue Architecture", "Figma", "Canva", "Adobe Illustrator"],
    summary: "แผนกลยุทธ์การตลาดธุรกิจและประสบการณ์ O2O ที่พัฒนาขึ้นสำหรับการแข่งขัน NOSE TEA Marketing Business Case Competition 2026 (โครงการ 'Sip to Scale' ชิงเงินรางวัลรวมกว่า 385,000 บาท) โดยทีม 'อาโหร่ยจริงๆครับพี่น้อง' ภายใต้โจทย์ท้าทาย: ออกแบบแคมเปญออนไลน์ 30 วันเพื่อสร้าง Brand Awareness และ Consumer Engagement ที่วัดผลได้จริง ภายใต้งบประมาณ 500,000 บาท โดยไม่ใช้บุคคลที่มีชื่อเสียง (Celebrity-Free)\n\nทีมงานนำเสนอแนวคิด 'Nosey's 45° Green Mustache DIY Studio' พลิกแพลงหลักการดื่มชาชีสที่มุม 45 องศาให้กลายเป็นพิธีกรรมทางศิลปะ (Sip Ritual) ด้วยฝาครอบฉลุลาย Stencil ที่ปั๊ม 'หนวดชีสสีเขียวมัทฉะ' ใต้จมูกเลียนแบบมาสคอต Chibi Nosey เชื่อมโยงระบบ Smart e-Queue และ e-Receipt ของ Booku POS เข้ากับ LINE OA 100% ไร้ขยะกระดาษ ตู้ Photo Booth เซลฟี่ และสถานีตกแต่งเฟรมการ์ด DIY หน้าร้าน คาดการณ์ยอดขาย 15,000 แก้ว รายได้สะสม 1,800,000 บาท คืนทุนในสัปดาห์ที่ 3 (7,576 แก้ว) ให้ผลตอบแทนการลงทุน ROI สูงถึง 260% และปกป้องอัตรากำไรขั้นต้น (GP Margin) หน้าร้านที่ 55%",
    problem: "ตลาดเครื่องดื่มชาพรีเมียมของไทยมูลค่ากว่า 26,000 ล้านบาทตกอยู่ในภาวะ Red Ocean ที่แข่งขันรุนแรง การมีรสชาติที่ดีอย่างเดียวไม่เพียงพอต่อการสร้างความภักดีต่อแบรนด์ (Brand Loyalty) ขณะที่ Organic Reach บนโซเชียลมีเดียลดลงอย่างต่อเนื่องบีบให้ต้นทุนการตลาดสูงขึ้น นอกจากนี้ Nose Tea ยังเผชิญความท้าทายเรื่องคอขวดเวลารอคิวหน้าร้านนาน (Queue Congestion) และความกังวลด้านแคลอรี่ของผู้บริโภค (Calorie Guilt) โดยโจทย์การแข่งขันบังคับห้ามใช้ดาราหรือ Celebrity ทุกรูปแบบ และต้องคุมงบประมาณไม่เกิน 500,000 บาท",
    process: "วิเคราะห์คู่แข่งแยกตามโอกาสการบริโภค (CHAGEE, BEARHOUSE, GAGA, Karun) และทำ SWOT Audit เพื่อหา Strategic Gap -> พัฒนา Persona 'Gen Z Campus' (อายุ 17-24 ปี) ที่โหยหา 1-of-1 Personalization และ Tangible Nostalgia -> ออกแบบแกนสร้างสรรค์ 'Nosey's 45° Green Mustache DIY Studio' แปลงมุมจิบ 45° ให้เป็นกิมมิกหนวดชีสเขียว -> วางสถาปัตยกรรมระบบ O2O ผสาน Booku POS, Smart e-Queue, ตู้ Photo Kiosk, และ DIY Counter แยกสัดส่วนเพื่อลดคอขวด -> คำนวณโมเดลการเงิน ต้นทุนวัตถุดิบ (COGS 45%), จุดคุ้มทุน (7,576 แก้ว), และจัดสรรงบ 500,000 บาทอย่างมีประสิทธิภาพ",
    result: "The Solution: แผนกลยุทธ์ O2O ฉบับสมบูรณ์ 20 สไลด์หลัก พร้อมภาคผนวกการบริหารความเสี่ยงและแนวทางการตอบคำถามกรรมการ (Q&A Defense Guide) ที่บูรณาการระหว่าง Brand Theatre, Physical Gamification, และระบบ CRM ไร้กระดาษ\nImpact: โมเดลการเงินพิสูจน์ความเป็นไปได้เชิงพาณิชย์ คืนทุนได้ในสัปดาห์ที่ 3 (Break-even 7,576 แก้ว), คาดการณ์รายได้ 1,800,000 บาท (ROI 260%), เพิ่มฐานสมาชิก LINE OA +15,000 ราย, รักษา Store GP Margin 55% และสร้างปรากฏการณ์บอกต่อแบบ Organic UGC ผ่านชาเลนจ์หนวดชีส 45 องศาโดยไม่ต้องพึ่งพาดารา",
    highlights: [
      { label: "Team Name", value: "อาโหร่ยจริงๆครับ", detail: "Nose Tea Sip to Scale Competition 2026" },
      { label: "Projected ROI", value: "260%", detail: "Break-even at 7,576 cups (Week 3)" },
      { label: "Budget Constraint", value: "฿500,000", detail: "Celebrity-free 30-day O2O viral strategy" },
      { label: "Target Revenue", value: "฿1,800,000", detail: "15,000 cups + 15k new LINE OA members" },
    ],
    sections: [
      {
        badge: "01 STRATEGIC SCQ & RED OCEAN AUDIT",
        title: "Red Ocean Tea Market & The Queue Congestion Dilemma",
        subtitle: "การวิเคราะห์โครงสร้าง SCQ และการเปลี่ยนวิกฤตคิวหน้าร้านให้กลายเป็นโรงละครแบรนด์ (Brand Theatre)",
        content: "ตลาดชาชงพรีเมียมของไทยมูลค่ากว่า 26,000 ล้านบาทกำลังเติบโตอย่างดุเดือดท่ามกลางคู่แข่งยักษ์ใหญ่ ทั้งแบรนด์พรีเมียมระดับโลก (CHAGEE, HEYTEA) และแบรนด์ขวัญใจมหาชน (BEARHOUSE, GAGA, Karun)\n\nแม้ Nose Tea จะโดดเด่นด้วยจุดขายชาชีสคุณภาพสูง 'ทุกแก้วคือแก้วแรก' แต่กลับพบอุปสรรคสำคัญ 2 ประการ: คอขวดการรอคิวหน้าร้าน (Queue Congestion) อันเกิดจากความพิถีพิถันในการชง และการลดลงของ Organic Reach บนโซเชียลมีเดีย ทีมงานจึงตั้งคำถามเชิงกลยุทธ์ว่า: เราจะเปลี่ยนการรอคิวที่น่าเบื่อให้กลายเป็น 'Brand Theatre' ที่ลูกค้าสนุกจนลืมเวลาได้อย่างไร?",
        image: "/images/Project/NoseTea/2.png",
        imageCaption: "สไลด์ Strategic SCQ Executive Summary: การจัดโครงสร้างปัญหา โอกาส และผลลัพธ์ทางการเงินของโครงการ",
        type: "cards",
        items: [
          {
            tag: "SITUATION",
            title: "฿26B Premium Tea Market",
            subtitle: "ตลาดชาชงพรีเมียมมูลค่า 26,000 ล้านบาท",
            description: "ตลาดขยายตัวต่อเนื่องแต่ความภักดีต่อแบรนด์ลดลง ผู้บริโภคพร้อมเปลี่ยนใจตามกระแสเมนูใหม่และการมองหาความคุ้มค่าเชิงประสบการณ์",
          },
          {
            tag: "COMPLICATION",
            title: "Queue Bottleneck & Ad Fatigue",
            subtitle: "คอขวดเวลารอคิวและค่าแอดพุ่งสูง",
            description: "การรอคิวนานส่งผลต่อ Walk-away Rate ขณะที่อัลกอริทึมโซเชียลบีบให้พึ่งพา Paid Ads ทำให้ต้นทุนการตลาดพุ่งสูงเกินจำเป็น",
          },
          {
            tag: "QUESTION / SOLUTION",
            title: "Nosey's 45° DIY Studio",
            subtitle: "เปลี่ยนเวลารอคิวเป็น Brand Theatre",
            description: "แคมเปญ O2O 30 วัน งบ 500,000 บาท แบบ Celebrity-Free นำเสนอกิมมิกปั๊มหนวดชีสเขียว 45° ผสานตู้เซลฟี่และสถานี DIY เฟรมการ์ด",
          },
          {
            tag: "STRATEGIC IMPACT",
            title: "฿1.8M Revenue & 260% ROI",
            subtitle: "เป้าหมายรายได้และผลตอบแทนการเงิน",
            description: "เป้ายอดขาย 15,000 แก้ว คืนทุนในสัปดาห์ที่ 3 (7,576 แก้ว) ได้สมาชิก LINE OA ใหม่ +15,000 ราย และรักษา Store GP ปลอดภัยที่ 55%",
          },
        ],
      },
      {
        badge: "02 CONSUMER INSIGHT & BRAND DIFFERENTIATION",
        title: "Gen Z Campus Persona & The 45° Scientific Sip Ritual",
        subtitle: "ถอดรหัสพฤติกรรม Gen Z, การทลายกำแพง Calorie Guilt และการเปลี่ยนมุมยกดื่มเป็นไวรัลแบรนด์",
        content: "กลุ่มเป้าหมายหลักคือ 'Gen Z Campus' (อายุ 17-24 ปี) ผู้มองเครื่องดื่มเป็น Lifestyle Statement และโหยหาประสบการณ์เชิงกายภาพที่จับต้องได้ (Tangible Nostalgia) พร้อมกระแสความนิยมสะสม Photocard Frame Deco และสติกเกอร์ 1-of-1 Personalization\n\nทีมงานนำหลักวิทยาศาสตร์ 'การยกดื่มชาชีสที่มุม 45 องศาเพื่อรสสัมผัสที่ดีที่สุด' มาทำ Consumption Gamification ด้วยฝาครอบฉลุลาย Stencil (โลโก้จมูกเขียว) เมื่อยกดื่ม ผงมัทฉะนิวซีแลนด์จะประทับเป็น 'หนวดชีสสีเขียว' ใต้จมูกเลียนแบบมาสคอต Chibi Nosey ทลายความกังวล Calorie Guilt ด้วยตัวเลือกความหวาน 0-50% และน้ำเชื่อม Stevia",
        image: "/images/Project/NoseTea/7.png",
        imageCaption: "สไลด์ Brand Differentiation: การแปลงหลักวิทยาศาสตร์การจิบชาชีส 45 องศาให้กลายเป็นกิมมิกหนวดชีสเขียว",
        type: "grid",
        items: [
          {
            tag: "TARGET PERSONA",
            title: "Gen Z Campus (Ages 17-24)",
            subtitle: "กลุ่มนักเรียน-นักศึกษาผู้รักไลฟ์สไตล์",
            description: "ค้นพบร้านใหม่ผ่าน TikTok/Reels ชอบสะสมพวงกุญแจและเฟรมการ์ด ถ่ายรูปตู้ Photo Booth บ่งบอกอัตลักษณ์หนึ่งเดียวของตนเอง",
          },
          {
            tag: "CALORIE GUILT",
            title: "Emotional Reward vs Health",
            subtitle: "ความสุขเยียวยาชีวิตหลังเลิกเรียน",
            description: "ทลายความกังวลสุขภาพด้วยตัวเลือกระดับความหวาน 0%, 25%, 50% และน้ำเชื่อมธรรมชาติ Stevia ตอบรับเทรนด์รักสุขภาพโดยไม่เสียรสชาติ",
          },
          {
            tag: "SIP RITUAL",
            title: "45° Stencil Lid Gamification",
            subtitle: "การยกดื่มที่มุมองศาที่อร่อยที่สุด",
            description: "ฝาครอบฉลุลายฉลุ Stencil รูปจมูกโรยผงมัทฉะพรีเมียม เมื่อยกดื่ม 45° วิปชีสจะปั๊มติดเหนือริมฝีปากเป็นหนวดชีสเขียวกวนๆ ชวนถ่ายคลิป",
          },
          {
            tag: "1-OF-1 VALUE",
            title: "Tangible Nostalgia & Deco",
            subtitle: "เอกลักษณ์เฉพาะตัวหนึ่งเดียว",
            description: "ตอบโจทย์เทรนด์ตกแต่ง Photocard Frame แฮนด์เมด ให้ลูกค้านำรูปเซลฟี่หนวดชีสของตนเองมาประดับและแชร์ลงโซเชียลอย่างภาคภูมิใจ",
          },
        ],
      },
      {
        badge: "03 O2O OPERATIONS & CUSTOMER JOURNEY",
        title: "3S Journey (Sip, Style, Share) & Zero-Waste Smart e-Queue",
        subtitle: "สถาปัตยกรรมเชื่อมต่อระบบหน้าร้าน Booku POS, ตู้ถ่ายรูปเซลฟี่, และเวิร์กชอป DIY โดยไร้ขยะกระดาษ",
        content: "เพื่อป้องกันคอขวดหน้าร้านและสร้างความประทับใจระดับพรีเมียม แคมเปญได้วางผัง Customer Flow ผ่านบันได 3S Milestone Loop:\n\n1. SIP (แก้วแรก): สั่งผ่านตู้ Booku POS รับ e-Queue & e-Receipt ส่งตรงเข้า LINE OA ไร้ขยะกระดาษ ถ่ายเซลฟี่หน้าเปื้อนหนวดชีสที่ตู้ Photo Kiosk แล้วรับฟรี 'Nosey DIY Frame Starter Kit'\n2. STYLE (แก้วสอง): กลับมาซื้อซ้ำหรือพาเพื่อนมาร่วมสนุก ได้สิทธิ์ใช้ตรายาง Chibi และสติกเกอร์ 3D โดมปุ่มที่เคาน์เตอร์ DIY ขนาด 1.5-2 ตร.ม.\n3. SHARE (แชร์โซเชียล): ถ่ายรูปอวดหน้าหนวดชีสคู่กับเฟรมการ์ดลง TikTok/Reels ติดแท็กร้าน รับ 'Chibi Nosey Silicon Charm' คล้องเป็นพวงกุญแจครบชุด หากหน้าร้านแออัด พนักงานจะแจกชุด Take-Home DIY Kit ทันที",
        image: "/images/Project/NoseTea/14.png",
        imageCaption: "สไลด์ Customer Flow Phase 2: เส้นทาง 3S (Sip, Style, Share) และการบริหารพื้นที่ DIY Counter หน้าร้าน",
        type: "cards",
        items: [
          {
            tag: "1. SIP",
            title: "e-Queue & Frame Starter Kit",
            subtitle: "จิบแก้วแรก ปลดล็อกเฟรมการ์ด",
            description: "ผสานระบบ Booku POS ส่งบัตรคิวดิจิทัลและสลิปเซลฟี่เข้า LINE OA 100% ลดการใช้กระดาษความร้อนหน้าร้านกว่า 15,000 ใบ",
          },
          {
            tag: "2. STYLE",
            title: "DIY Counter & Upgrade Pack",
            subtitle: "แต่งแก้วสอง ปลดล็อกของตกแต่ง",
            description: "จัดตั้งเคาน์เตอร์ DIY กะทัดรัด 1.5-2 ตร.ม. แยกสัดส่วนจากบาร์ชง รองรับรอบละ 4 คน พร้อมการทำความสะอาดฆ่าเชื้อทุก 30 นาที",
          },
          {
            tag: "3. SHARE",
            title: "Social Stunt & Silicon Charm",
            subtitle: "แชร์หนวดชีส 45° ปลดล็อกตัวห้อยพวงกุญแจ",
            description: "ถ่ายภาพอวดหนวดชีสเขียวคู่กับเฟรมการ์ดลงโซเชียล ปลดล็อกรับตัวห้อยซิลิโคน Chibi Nosey เสริมแรงตามหลัก Set Completion",
          },
          {
            tag: "OPERATIONS",
            title: "Take-Home Fallback & Sourcing",
            subtitle: "แผนลดความแออัดและแต้มต่อต้นทุน",
            description: "แจก Take-Home DIY Kit ในซองกันน้ำทันทีเมื่อคิวเกิน 10 นาที พร้อมสั่งผลิตพลาสติก PP ผ่านซัพพลายเออร์ Nakiz ลดต้นทุนวัสดุลง 40%",
          },
        ],
      },
      {
        badge: "04 FINANCIAL ARCHITECTURE & MEASURABLE KPIS",
        title: "฿500K Budget Allocation, Break-Even at 7,576 Cups & 260% ROI",
        subtitle: "การวางแผนงบประมาณที่คุ้มค่า การรักษากำไรขั้นต้นหน้าร้าน 55% และการวัดผลลัพธ์ทางธุรกิจ",
        content: "ภายใต้งบประมาณจำกัด 500,000 บาท ทีมงานได้จัดสรรอย่างคุ้มค่า: ดิจิทัล & POS 24% (120,000บ.), ของพรีเมียม DIY 30% (150,000บ.), สื่อหน้าร้าน 16% (80,000บ.), Micro-Influencer UGC Loop 16% (80,000บ.), Performance Ads 12% (60,000บ.) และสำรองฉุกเฉิน 2% (10,000บ.)\n\nการตั้งราคาเมนูแคมเปญ 120 บาท ควบคุมต้นทุน COGS ที่ 45% (54 บาท: วัตถุดิบ 38บ. + พรีเมียม 16บ.) ส่งผลให้มีกำไรขั้นต้น 66 บาทต่อแก้ว (Store GP Margin 55%) จุดคุ้มทุนแคมเปญอยู่ที่ 7,576 แก้ว (สัปดาห์ที่ 3) และยอดขายเป้าหมาย 15,000 แก้วจะสร้างรายได้สะสม 1,800,000 บาท คิดเป็นผลตอบแทน ROI สูงถึง 260.0% พร้อมฐานสมาชิก LINE OA ใหม่กว่า 15,000 ราย",
        image: "/images/Project/NoseTea/20.png",
        imageCaption: "สไลด์ Financial & Measurable KPIs: โมเดลการเงิน จุดคุ้มทุน 7,576 แก้ว และผลตอบแทนการลงทุน 260%",
        type: "grid",
        items: [
          {
            tag: "BUDGET SPREAD",
            title: "฿500,000 Structured Allocation",
            subtitle: "จัดสรรงบ 6 หมวดเพื่อประสิทธิภาพสูงสุด",
            description: "กระจายงบสมดุลระหว่างระบบดิจิทัล (24%), ของพรีเมียม (30%), สื่อหน้าร้าน (16%), สื่อ UGC (16%), โฆษณา (12%), และสำรองฉุกเฉิน (2%)",
          },
          {
            tag: "GP PROTECTION",
            title: "55% Store Gross Profit Margin",
            subtitle: "ราคาขาย 120 บาท ควบคุม COGS 45%",
            description: "รักษา GP หน้าร้านที่ 55% (กำไร 66 บ./แก้ว) และปลอดภัยแม้ขายเดลิเวอรีแอปที่หัก GP 32% ยังคงมีกำไรขั้นต้นเหลือ 27.60 บ./แก้ว",
          },
          {
            tag: "BREAK-EVEN",
            title: "7,576 Cups in Week 3",
            subtitle: "จุดคุ้มทุนแคมเปญจากการขายจริง",
            description: "คำนวณจากงบ 500,000 บาท / กำไรขั้นต้นส่วนเพิ่ม 66 บาทต่อแก้ว คืนทุนได้ตั้งแต่สัปดาห์ที่ 3 ของการดำเนินงาน",
          },
          {
            tag: "CAMPAIGN ROI",
            title: "260.0% Financial Return",
            subtitle: "ยอดขายเป้าหมาย 15,000 แก้ว (1.8 ล้านบาท)",
            description: "สร้างผลตอบแทนสุทธิ 260% สมาชิก LINE OA ใหม่ +15,000 ราย อัตราซื้อซ้ำโต 25% และยอดวิว UGC รวมกว่า 2,000,000 วิว",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/NoseTea/Banner.jpg",
      "/images/Project/NoseTea/1.png",
      "/images/Project/NoseTea/2.png",
      "/images/Project/NoseTea/3.png",
      "/images/Project/NoseTea/4.png",
      "/images/Project/NoseTea/5.png",
      "/images/Project/NoseTea/6.png",
      "/images/Project/NoseTea/7.png",
      "/images/Project/NoseTea/8.png",
      "/images/Project/NoseTea/9.png",
      "/images/Project/NoseTea/10.png",
      "/images/Project/NoseTea/11.png",
      "/images/Project/NoseTea/12.png",
      "/images/Project/NoseTea/13.png",
      "/images/Project/NoseTea/14.png",
      "/images/Project/NoseTea/15.png",
      "/images/Project/NoseTea/16.png",
      "/images/Project/NoseTea/17.png",
      "/images/Project/NoseTea/18.png",
      "/images/Project/NoseTea/19.png",
      "/images/Project/NoseTea/20.png",
      "/images/Project/NoseTea/21.png",
      "/images/Project/NoseTea/22.png",
      "/images/Project/NoseTea/23.png",
      "/images/Project/NoseTea/24.png",
      "/images/Project/NoseTea/25.png",
      "/images/Project/NoseTea/26.png",
      "/images/Project/NoseTea/27.png",
      "/images/Project/NoseTea/28.png",
      "/images/Project/NoseTea/29.png",
      "/images/Project/NoseTea/30.png",
      "/images/Project/NoseTea/31.png",
    ],
  },
  {
    slug: "chao-dom",
    title: "Chao-dom (EasyDom — iOS Dorm Matching)",
    category: "uxui-product",
    tracks: ["uxui"],
    role: "Lead UX Researcher & Figma System Designer",
    keyMetric: "25+ HIG Components · 15+ Usability Insights · 10+ iOS Views",
    architecture: "5-phase Human Interface Design workflow: Data Gathering -> User Interviews -> Experience Map -> Apple HIG Component System -> Think-Aloud Usability Evaluation.",
    decisions: [
      {
        decision: "Prioritize real-time vacancy status and verified landlord contacts over map pins alone",
        rationale: "Student interviews showed wasted physical trips caused by stale Facebook/RentHub room availability.",
      },
    ],
    verification: [
      "Guerilla Think-Aloud usability testing with 3 target freshmen uncovering 15+ concrete fixes",
    ],
    thumbnail: "/images/Project/Chaodom/Preview.chaodom.png",
    heroImage: "/images/Project/Chaodom/Preview.chaodom.png",
    date: "2026",
    tags: ["UX Research", "User Interviews", "Apple HIG", "Figma Design System", "Guerilla Usability Testing", "KMITL IT"],
    techStack: ["Figma", "FigJam", "Apple Human Interface Guidelines (HIG)", "Microsoft Teams (Transcripts)", "Gemini AI", "NotebookLM", "Adobe Premiere Pro"],
    summary: "Term Project วิชา Human Interface Design (คณะเทคโนโลยีสารสนเทศ สจล.) ภายใต้หัวข้อ 'Easy Dorm: How to help freshy effectively and efficiently find rooms in university dormitory or private residence' นำทีม 4 คนทำหน้าที่ Head Figma Design, Interviewer และ Usability Tester ดำเนินการตามระเบียบวิธีวิจัย UX ครบทั้ง 5 เฟส: Data Gathering, User & Task Analysis, Conceptual Design, Detailed Design และ Usability Evaluation โดยมีผลลัพธ์เป็น Interactive iOS Prototype ตามแนวทาง Apple HIG แก้ไข Pain Points ข้อมูลล้าสมัย สถานะห้องไม่ตรงจริง และการเดินทางสำรวจหอพักด้วยการเดินเท้าข้ามซอยเกกี",
    problem: "นักศึกษาใหม่ (Freshmen) สจล. ต้องเผชิญความยากลำบากอย่างหนักในการหาหอพักรอบสถาบัน ข้อมูลบนแพลตฟอร์มอย่าง RentHub, Facebook Groups และ Google Maps มักไม่อัปเดต ราคาและรูปภาพไม่ตรงกับสภาพจริง เบอร์ติดต่อโทรแล้วถูกปฏิเสธเพราะห้องเต็มไปแล้ว ขณะที่หอพักในสถาบันมีระบบเปิดจองที่จำกัดและสถานะห้องไม่โปร่งใส ส่งผลให้นักศึกษาต้องเดินสำรวจหอนอกท่ามกลางแดดร้อนในซอยเกกี และใช้เวลาตัดสินใจหาห้องพักตั้งแต่ 1 วันจนถึง 3 เดือนเต็ม",
    process: "Phase 1: Data Gathering รวบรวมปัญหาจริง 7 ข้อ -> Phase 2: User Research สัมภาษณ์เชิงลึกนักศึกษา 3 คน พร้อมถอดเทปและสังเกตการณ์ภาคสนาม -> Phase 3: Conceptual Design สร้าง Persona 'น้องเฟรช' และ Experience Map บน FigJam -> Phase 4: Detailed Design วิเคราะห์ 8 Task Flows, ออกแบบ Window Diagram และสร้าง 25+ HIG Components -> Phase 5: Guerilla Usability Testing ทดสอบกับผู้ใช้ 3 คนด้วย Thinking Aloud protocol พบ 15+ จุดที่ต้องปรับปรุง",
    result: "The Solution: Interactive iOS Prototype ที่รวมสถานะห้องว่าง Real-time, ระบบกรองราคาและระยะทางไปคณะ, แผนที่เส้นทางขนส่ง, การเปรียบเทียบห้องพักแบบ Side-by-side, Wishlist แจ้งเตือนเมื่อมีห้องหลุดจอง และระบบ Verified Landlord Contact\nImpact: สัมภาษณ์เชิงลึก 3 คน, สร้าง User Persona & Experience Map จากหลักฐานจริง, ออกแบบหน้าจอ iOS 10+ Views พร้อม Design System 25+ Components และผ่านการทดสอบ Usability Testing พบจุดปรับปรุง 15+ จุด",
    highlights: [
      { label: "User Interviews", value: "3 Freshmen", detail: "บันทึกเทปและถอดบทสัมภาษณ์จริง" },
      { label: "iOS App Prototype", value: "10+ Screens", detail: "ออกแบบตาม Apple HIG 100%" },
      { label: "UI Design System", value: "25+ Components", detail: "Buttons, Segmented, Cards & Sheets" },
      { label: "Usability Testing", value: "15+ Findings", detail: "Thinking Aloud protocol iterations" },
    ],
    sections: [
      {
        badge: "01 DISCOVERY",
        title: "The Freshy Dorm Dilemma & Real-World Friction",
        subtitle: "จุดเริ่มต้นจากปัญหาจริง: นักศึกษาใหม่ลืมจ่ายค่าจองหอในจนหลุดจอง และการหาหอนอกที่ไร้ข้อมูลน่าเชื่อถือ",
        content: "โจทย์ตั้งต้นเกิดจากสถานการณ์จริงของนักศึกษา สจล. ที่ต้องแย่งชิงสิทธิ์หอพักในมหาวิทยาลัย หากพลาดรอบชำระเงินจะหลุดสิทธิ์ทันทีและต้องถูกผลักออกไปหาหอพักเอกชนรอบนอก (เช่น ซอยเกกีงาม 1-4, ซอยพรฉลองสุข, ซอยจินดา)\n\nจากการสำรวจช่องทางเดิม เช่น RentHub, Facebook Marketplace, และกระทู้ Pantip พบว่าข้อมูลส่วนใหญ่เป็นข้อมูลค้างเก่าตั้งแต่ 1-2 ปีก่อนหน้า: ราคาจริงไม่ตรงกับที่ลงประกาศ, รูปภาพถ่ายมุมกว้างเกินจริง, สถานะห้องว่างไม่มีการอัปเดตแบบ Real-time และไม่มีช่องทางยืนยันความน่าเชื่อถือของเจ้าของหอพัก ทำให้นักศึกษาและผู้ปกครองต้องใช้วิธี 'เดินเท้าตระเวนเคาะประตูถามทีละหอ' ซึ่งสิ้นเปลืองเวลาและพลังงานอย่างมาก",
        type: "cards",
        items: [
          {
            tag: "PAIN POINT 1",
            title: "Outdated Online Listings",
            subtitle: "ข้อมูลล้าสมัย 1-2 ปี",
            description: "ภาพถ่ายไม่ตรงปก ราคาค่าเช่าและค่าน้ำค่าไฟจริงสูงกว่าที่ระบุในประกาศออนไลน์ โทรไปเบอร์ที่ลงไว้มักได้รับคำตอบว่าห้องเต็มไปนานแล้ว",
          },
          {
            tag: "PAIN POINT 2",
            title: "Zero Real-Time Vacancy",
            subtitle: "ไม่มีระบบแสดงสถานะห้องว่าง",
            description: "ผู้ใช้ไม่สามารถรู้ได้เลยว่าหอพักไหนมีห้องว่างประเภทใดเหลืออยู่บ้าง ต้องเดินทางไปสอบถามกับผู้ดูแลหอพักด้วยตนเองเท่านั้น",
          },
          {
            tag: "PAIN POINT 3",
            title: "Commute & Safety Blindspot",
            subtitle: "ไม่รู้ระยะทางและการเดินทางจริง",
            description: "เด็กต่างจังหวัดไม่คุ้นเคยกับเส้นทางรถสองแถว มอเตอร์ไซค์รับจ้าง หรือระยะเดินเท้าไปคณะ ทำให้เลือกหอที่เดินทางลำบาก",
          },
          {
            tag: "PAIN POINT 4",
            title: "Unverified Landlord Risk",
            subtitle: "ความเสี่ยงการโอนเงินจอง",
            description: "กลัวมิจฉาชีพแอบอ้างสวมรอยเป็นเจ้าของหอพัก ขาดระบบตรวจสอบความถูกต้องและระบบรีวิวจากผู้ที่เคยพักอาศัยอยู่จริง",
          },
        ],
      },
      {
        badge: "02 USER RESEARCH",
        title: "Qualitative Interviews & Behavioral Observations",
        subtitle: "สัมภาษณ์เชิงลึกนักศึกษา 3 คนผ่าน Microsoft Teams และสำรวจพื้นที่จริงรอบมหาวิทยาลัย",
        content: "ทีมวิจัยได้คัดเลือกกลุ่มตัวอย่างนักศึกษาใหม่ 3 คนที่มีภูมิหลังและประสบการณ์หาหอพักต่างกันอย่างสิ้นเชิง ดำเนินการสัมภาษณ์แบบกึ่งมีโครงสร้าง (Semi-structured Interview) นานคนละ 45 นาที พร้อมบันทึกวิดีโอและถอด Transcript เพื่อจำแนก Journey, อารมณ์ความรู้สึก และจุดติดขัด (Friction Points)",
        type: "cards",
        items: [
          {
            tag: "USER #1",
            title: "โปเต้ (User #1)",
            subtitle: "หาหอผ่าน Facebook Groups",
            description: "พยายามค้นหาหอพักผ่านกลุ่ม Facebook แต่เจอปัญหาโพสต์ดันสแปม ข้อมูลไม่ระบุราคาชัดเจน ต้องคอยทักแชทถามทีละแห่ง และเมื่อติดต่อได้ก็มักมีคนจองตัดหน้าไปก่อน",
            metrics: "ใช้เวลาหา 3 สัปดาห์",
          },
          {
            tag: "USER #2",
            title: "ฟ้าใส (User #2)",
            subtitle: "พึ่งพา RentHub & Google Maps",
            description: "ต้องการหอพักที่เดินไปคณะได้สะดวกและปลอดภัย แต่แอป RentHub ไม่บอกระยะทางเดินเท้าจริงไปตึกเรียน และสถานะห้องว่างในเว็บไม่ตรงกับความเป็นจริง",
            metrics: "ใช้เวลาหา 1 เดือน",
          },
          {
            tag: "USER #3",
            title: "ทัก (User #3)",
            subtitle: "เดินสำรวจภาคสนามด้วยตัวเอง",
            description: "ไม่เชื่อข้อมูลบนอินเทอร์เน็ตเพราะเคยเกือบโดนหลอกมัดจำ จึงตัดสินใจพาผู้ปกครองเดินเท้าเคาะถามหอพักทีละตึกในซอยเกกีจนเหนื่อยล้าและเสียเวลา",
            metrics: "ใช้เวลาหา 3 เดือน",
          },
        ],
      },
      {
        badge: "03 CONCEPTUAL DESIGN",
        title: "Target Persona 'Nong Fresh' & FigJam Experience Map",
        subtitle: "การสังเคราะห์ข้อมูลเชิงคุณภาพสู่โมเดลผู้ใช้ และการจัดลำดับความสำคัญของฟีเจอร์",
        content: "จากข้อมูลบทสัมภาษณ์ ทีมงานได้สังเคราะห์ออกมาเป็น Persona ตัวแทนกลุ่มเป้าหมายชื่อ 'น้องเฟรช' (เด็กปี 1 ต่างจังหวัดที่ต้องการหอพักที่ปลอดภัย ใกล้เพื่อน และเดินทางสะดวก) พร้อมกาง FigJam Board จัดทำ Experience Map เพื่อระบุ Touchpoints ตั้งแต่ Awareness, Research, Decision, ไปจนถึง Booking\n\nทีมงานได้ทำ Pain vs. Gain Prioritization Matrix เพื่อคัดเลือกความต้องการจำเป็น (Functional Requirements) ที่สร้างผลกระทบสูงสุดแทนการทำฟีเจอร์ฟุ่มเฟือย",
        image: "/images/Project/Chaodom/Phase 3 Analysis & Conceptual Design/Persona.png",
        imageCaption: "Persona Poster: 'น้องเฟรช' — ตัวแทนนักศึกษาใหม่ สจล. ผู้มองหาหอพักที่โปร่งใสและปลอดภัย",
        type: "grid",
        items: [
          {
            tag: "REQUIREMENT 1",
            title: "Live Vacancy Tracker",
            subtitle: "สถานะห้องว่างแบบ Real-Time",
            description: "แสดงจำนวนห้องว่างที่อัปเดตตรงจากผู้ดูแลหอพัก พร้อมตัวกรองประเภทห้อง (พัดลม/แอร์, เตียงเดี่ยว/เตียงคู่)",
          },
          {
            tag: "REQUIREMENT 2",
            title: "Campus Transport Routing",
            subtitle: "แผนที่คำนวณระยะทางไปคณะ",
            description: "แสดงระยะทางเดินเท้า, จุดจอดรถสองแถว, วินมอเตอร์ไซค์ และเวลาเฉลี่ยในการเดินทางไปตึกเรียนของแต่ละคณะ",
          },
          {
            tag: "REQUIREMENT 3",
            title: "Side-by-Side Comparison",
            subtitle: "ตารางเปรียบเทียบคุณสมบัติ",
            description: "เลือกเปรียบเทียบหอพักได้พร้อมกันสูงสุด 3 แห่ง ดูผลต่างของค่าน้ำ ค่าไฟ ค่าส่วนกลาง และสิ่งอำนวยความสะดวกในหน้าเดียว",
          },
          {
            tag: "REQUIREMENT 4",
            title: "Verified Landlord & Review",
            subtitle: "ยืนยันตัวตนเจ้าของหอและรีวิวจริง",
            description: "ตราสัญลักษณ์ Verified จากสถาบัน พร้อมพื้นที่รีวิวจากนักศึกษาปัจจุบันที่ผ่านการยืนยันรหัสนักศึกษา",
          },
        ],
      },
      {
        badge: "04 DETAILED iOS DESIGN",
        title: "8 Task Flows, Window Diagrams & Apple HIG Component Map",
        subtitle: "สถาปัตยกรรมการนำทางบนระบบปฏิบัติการ iOS และการสร้างคลังส่วนประกอบ UI กว่า 25 ชิ้น",
        content: "ในฐานะ Head Figma Design ได้แปลง Conceptual Requirements เป็น 8 Core Task Lists (เช่น ค้นหาห้องว่าง, กรองตามระยะทาง, บันทึก Wishlist, และติดต่อเจ้าของหอพัก) ทำการออกแบบ Window Navigation Diagram และ Container Specifications เพื่อควบคุม Hierarchy ของหน้าจอให้เป็นระเบียบ\n\nทุกหน้าจอถูกสร้างขึ้นโดยอ้างอิง Apple Human Interface Guidelines (HIG) อย่างเคร่งครัด: ใช้ Dynamic Type ขนาดอ่านง่าย, Touch Target ไม่ต่ำกว่า 44x44pt, Native iOS Tab Bar, Segmented Controls, และ Bottom Sheets เพื่อให้ผู้ใช้รู้สึกคุ้นเคยและใช้งานได้ทันทีโดยไม่ต้องเรียนรู้ใหม่",
        image: "/images/Project/Chaodom/UI Component Map/1.png",
        imageCaption: "UI Component Map & Design Tokens ที่ออกแบบตามมาตรฐาน Apple Human Interface Guidelines",
        type: "grid",
        items: [
          {
            tag: "TASK OBJECT 1",
            title: "Dormitory Card & Header",
            subtitle: "Container สำหรับข้อมูลหอพัก",
            description: "แสดงรูปถ่ายจริง 3:2, ป้ายราคาเริ่มต้น, สถานะห้องว่างแบบ Badge สีเขียว, และระยะทางเดินไปคณะที่ใกล้ที่สุด",
          },
          {
            tag: "TASK OBJECT 2",
            title: "Interactive Filter Sheet",
            subtitle: "แผ่นกรองข้อมูลแบบ Bottom Sheet",
            description: "รองรับการสไลด์กรองช่วงงบประมาณ (Slider), สิ่งอำนวยความสะดวก (Chips), และประเภทสัญญาเช่า",
          },
          {
            tag: "TASK OBJECT 3",
            title: "Room Detail Modal",
            subtitle: "รายละเอียดห้องพักรายยูนิต",
            description: "แจกแจงค่าใช้จ่ายยิบย่อย: ค่าน้ำต่อยูนิต, ค่าไฟต่อหน่วย, ค่าอินเทอร์เน็ต และกฎระเบียบของหอพัก (เลี้ยงสัตว์/ที่จอดรถ)",
          },
          {
            tag: "TASK OBJECT 4",
            title: "One-Tap Landlord Dial & Chat",
            subtitle: "ช่องทางติดต่อตรงที่มีความปลอดภัย",
            description: "ปุ่มโทรออกและแชทตรงถึงเจ้าของหอพัก พร้อมประวัติการติดต่อและเวลาที่เจ้าของหอพักสะดวกรับสาย",
          },
        ],
      },
      {
        badge: "05 USABILITY EVALUATION",
        title: "Guerilla Usability Testing (Thinking Aloud) & Iterations",
        subtitle: "ทดสอบการใช้งานจริงกับกลุ่มตัวอย่าง 3 คน เพื่อวัด Success Rate และค้นพบจุดติดขัด 15+ รายการ",
        content: "ทีมงานได้นำ Interactive Figma Prototype ไปทดสอบ Usability Testing กับนักศึกษา 3 คน โดยกำหนด Scenario จริง เช่น 'ให้น้องเฟรชหาห้องพักแอร์ในซอยเกกีที่มีงบไม่เกิน 5,000 บาท และมีที่จอดรถ' พร้อมใช้เทคนิค Thinking Aloud ให้ผู้ใช้พูดความคิดออกมาตลอดการกดหน้าจอ\n\nผลการทดสอบพบจุดติดขัดและประเด็นปรับปรุงมากกว่า 15 จุด ซึ่งทีมงานได้นำมาปรับแก้ทันทีใน Prototype รอบสุดท้าย:",
        image: "/images/Project/Chaodom/Phase 3 Analysis & Conceptual Design/Experience Map.png",
        imageCaption: "Experience Map จาก FigJam: ติดตามความพึงพอใจและจุดสะดุดของผู้ใช้ตลอดกระบวนการทดสอบ",
        type: "cards",
        items: [
          {
            tag: "ITERATION 1",
            title: "Filter Visibility & Reset",
            subtitle: "ปุ่มกรองมองเห็นยาก",
            description: "เดิมปุ่ม Filter กลืนไปกับแถบค้นหา ปรับให้เป็น Sticky Floating Pill พร้อมแสดงตัวเลขจำนวน Filter ที่เปิดใช้งานอยู่",
          },
          {
            tag: "ITERATION 2",
            title: "Map Pinch & Touch Targets",
            subtitle: "หมุดบนแผนที่กดยากเมื่ออยู่ใกล้กัน",
            description: "ปรับ Marker Clustering บนแผนที่ และขยาย Touch Target ของหมุดหอพักให้แตะเลือกได้ง่ายขึ้นบนหน้าจอมือถือ",
          },
          {
            tag: "ITERATION 3",
            title: "Price Transparency Breakdown",
            subtitle: "ผู้ใช้กังวลค่าใช้จ่ายแฝง",
            description: "เพิ่ม Card แจกแจงค่าน้ำ ค่าไฟ และค่ามัดจำแรกเข้าให้เห็นเด่นชัดก่อนกดปุ่มติดต่อเจ้าของหอพัก",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/Chaodom/App Screens Overview/3.png",
      "/images/Project/Chaodom/App Screens Overview/4.png",
      "/images/Project/Chaodom/App Screens Overview/5.png",
      "/images/Project/Chaodom/App Screens Overview/6.png",
      "/images/Project/Chaodom/App Screens Overview/7.png",
      "/images/Project/Chaodom/App Screens Overview/8.png",
      "/images/Project/Chaodom/App Screens Overview/9.png",
      "/images/Project/Chaodom/App Screens Overview/10.png",
      "/images/Project/Chaodom/App Screens Overview/11.png",
      "/images/Project/Chaodom/UI Component Map/1.png",
      "/images/Project/Chaodom/UI Component Map/2.png",
      "/images/Project/Chaodom/UI Component Map/3.png",
      "/images/Project/Chaodom/UI Component Map/4.png",
      "/images/Project/Chaodom/Phase 3 Analysis & Conceptual Design/Persona.png",
      "/images/Project/Chaodom/Phase 3 Analysis & Conceptual Design/Experience Map.png",
    ],
    liveUrl: "https://www.figma.com/proto/2nTtYi87yFHnPVftJ8BNt6/EasyDom?node-id=0-1&t=lUHessBzTGrR6b5z-1",
  },
  {
    slug: "vps-tycoon",
    title: "VPS-Tycoon",
    category: "software-qa",
    tracks: ["fullstack"],
    role: "OOP Systems & UI Developer",
    keyMetric: "JavaFX Multi-System Simulation · Save/Load & Event Engine",
    architecture: "Object-oriented JavaFX simulation modeling company state, server racks, VM allocation, client messenger requests, and time-driven events.",
    decisions: [
      {
        decision: "Separate simulation time ticks and event queues from JavaFX view controllers",
        rationale: "Keeps complex resource dependencies (rack, VM specs, rating) maintainable across team branches.",
      },
    ],
    verification: [
      "Verified end-to-end save/load persistence and multi-event progression in JavaFX builds",
    ],
    thumbnail: "/images/Project/VPS-Tycoon/preview-gallery.png",
    heroImage: "/images/Project/VPS-Tycoon/preview-gallery.png",
    date: "2025",
    tags: ["Java", "JavaFX", "OOP", "Game Dev", "GitHub", "Cyberpunk"],
    techStack: ["Java", "JavaFX", "IntelliJ IDEA", "GitHub", "Aseprite", "Canva", "Discord"],
    summary: "ผู้เล่นเริ่มต้นในปี 2000 บริหารบริษัท VPS hosting ด้วยทรัพยากรหลักคือ money และ rating ซื้อ server ติดตั้งบน rack รับ requests จากลูกค้าผ่าน messenger ปรับสเปก VM จัดการเวลา deploy รับมือ event ระหว่างเช่า และอัปเกรด skill 6 ด้านเพื่อขยายกิจการ",
    problem: "การนำหัวข้อเทคนิคอย่าง VPS, rack, virtual machine, network และ security มาทำให้เข้าใจง่ายพอสำหรับผู้เล่นทั่วไปโดยยังคงความลึกของระบบ",
    process: "วาง core concept และ game loop → ออกแบบ data relationship ของ company, requests, rack และ VM → พัฒนาระบบเวลาและ event system → สร้าง UI ธีม cyberpunk พร้อม pixel art",
    result: "The Solution: เกมจำลองธุรกิจเชิงระบบที่มีทั้งความรู้สึกของ tycoon game และการจัดการ resource เชิงเทคนิค พร้อมระบบ save/load และ event-driven progression\nImpact: ได้ฝึก OOP, game system design, state management, และการทำงานร่วมกันในโปรเจกต์ขนาดทีม\nChallenges: จำลองระบบธุรกิจ VPS ที่มีทรัพยากรหลายชั้นให้เล่นสนุกและเข้าใจง่าย, ออกแบบความสัมพันธ์ระหว่าง rack / VM / requests / skill / events, และทำ UI ธีม cyberpunk ให้เข้ากับเนื้อหาเชิงเทคนิค",
    highlights: [
      { label: "Simulation Time", value: "30s = 1 Day", detail: "Real-time tick loop with month-end financial reconciliation" },
      { label: "Skill Progression", value: "6 Trees", detail: "Deploy, Networks, Security, Marketing, Management, Rack Slot" },
      { label: "UI & Graphics", value: "JavaFX + Aseprite", detail: "Custom pixel art server room, racks, and client chat UI" },
      { label: "State Architecture", value: "OOP Domain Model", detail: "Decoupled Company, Rack, VM, Contract, and Event listeners" },
    ],
    sections: [
      {
        badge: "01 CORE TYCOON LOOP",
        title: "Year 2000 ISP Hosting Economy & Time Tick Simulation",
        subtitle: "การจำลองเศรษฐกิจศูนย์ข้อมูลยุคดอทคอม: บริหารเงินทุน ค่าไฟ และความพึงพอใจของลูกค้า",
        content: "ผู้เล่นเริ่มต้นในยุคเริ่มต้นของอินเทอร์เน็ต (ปี 2000) สวมบทบาทเป็นผู้ก่อตั้งบริษัทให้บริการเช่าเซิร์ฟเวอร์เสมือน (VPS Hosting) มีทรัพยากรหลักคือ เงินทุน (Capital) และเรตติ้งความน่าเชื่อถือ (Rating)\n\nระบบเวลาในเกมถูกออกแบบเป็น Real-time Tick Loop โดยกำหนดให้ '30 วินาทีจริงเท่ากับ 1 วันในเกม' ทุกสิ้นเดือนระบบจะหักค่าใช้จ่ายคงที่ เช่น ค่าเช่าพื้นที่ดาต้าเซ็นเตอร์ ค่าไฟฟ้าของตู้ Rack และค่าแบนด์วิดท์เครือข่าย หากผู้เล่นบริหารกระแสเงินสดไม่ทันจนติดลบ บริษัทจะเข้าสู่ภาวะล้มละลายทันที",
        image: "/images/Project/VPS-Tycoon/58.png",
        imageCaption: "หน้าจอแดชบอร์ดหลักของ VPS-Tycoon: แสดงเงินทุน วันที่ เรตติ้ง และห้องเซิร์ฟเวอร์แบบ Real-time",
        type: "cards",
        items: [
          {
            tag: "TIME TICK",
            title: "30s = 1 Day Tick Engine",
            subtitle: "การหมุนเวียนของเวลาในเกม",
            description: "ระบบจำลองเวลาที่สร้างแรงกดดันให้ผู้เล่นต้องรีบตอบกลับข้อความลูกค้าและ Deploy เซิร์ฟเวอร์ให้ทันกำหนดสัญญาเช่า",
          },
          {
            tag: "RESOURCE BALANCE",
            title: "Capital vs Rating Dynamic",
            subtitle: "สมดุลเงินทุนและความน่าเชื่อถือ",
            description: "หากรับลูกค้าเกินกำลัง เซิร์ฟเวอร์จะล่มและเรตติ้งจะตก แต่ถ้าไม่ลงทุนซื้อเครื่องใหม่ รายได้ก็จะไม่พอจ่ายค่าไฟสิ้นเดือน",
          },
          {
            tag: "OPERATIONAL COST",
            title: "Data Center Overheads",
            subtitle: "ต้นทุนค่าไฟฟ้าและ Rack Slot",
            description: "คำนวณต้นทุนการกินไฟตามจำนวน Blade Server ที่ติดตั้งจริงบนตู้ Rack ทำให้ผู้เล่นต้องคิดถึงความคุ้มค่าของการลงทุน",
          },
          {
            tag: "PROGRESSION",
            title: "Year-by-Year Tech Evolution",
            subtitle: "การเปลี่ยนผ่านของเทคโนโลยี",
            description: "ปลดล็อกฮาร์ดแวร์รุ่นใหม่และสัญญาเช่าองค์กรขนาดใหญ่ขึ้นเมื่อบริษัทดำเนินกิจการข้ามปีอย่างมั่นคง",
          },
        ],
      },
      {
        badge: "02 OOP DOMAIN ARCHITECTURE",
        title: "Decoupled Server Racks, Virtual Machines & Customer Messenger",
        subtitle: "การออกแบบสถาปัตยกรรมเชิงวัตถุ (OOP) ที่จำลองความสัมพันธ์ของระบบเซิร์ฟเวอร์จริง",
        content: "แกนหลักด้านวิศวกรรมซอฟต์แวร์ของโปรเจกต์นี้คือการประยุกต์ใช้แนวคิดเชิงวัตถุ (Object-Oriented Programming) อย่างเคร่งครัด ทีมงานได้ออกแบบโครงสร้างคลาสแยกขาดจากกัน (Decoupled Domain Entities):\n\n- Company: ศูนย์กลางจัดการสถานะทางการเงิน ชื่อเสียง และคลังฮาร์ดแวร์\n- Rack & BladeServer: จำลองขนาด Unit (1U/2U/4U), กำลังไฟ, จำนวน Core CPU และ RAM สูงสุด\n- VirtualMachine: การจัดสรร Slice ทรัพยากรจากฮาร์ดแวร์จริงเพื่อจับคู่กับ Customer Request\n- MessengerQueue: ท่อรับข้อความจากลูกค้าที่ส่งความต้องการเข้ามาพร้อมกำหนดเวลาส่งมอบ",
        image: "/images/Project/VPS-Tycoon/63.png",
        imageCaption: "ระบบ Messenger รับคำสั่งเช่า VPS จากลูกค้า: ผู้เล่นต้องจัดสรรสเปก VM ให้ตรงกับความต้องการและงบประมาณ",
        type: "grid",
        items: [
          {
            tag: "CLASS DESIGN",
            title: "Rack & Blade Hierarchy",
            subtitle: "การประกอบชิ้นส่วนเซิร์ฟเวอร์",
            description: "ใช้ Composition และ Polymorphism จัดการตู้ Rack ที่สามารถเสียบ Blade Server แต่ละรุ่นที่มีสเปกต่างกันเข้าไปได้",
          },
          {
            tag: "ALLOCATION",
            title: "Virtual Machine Slicing",
            subtitle: "การแบ่งสเปก Core & RAM",
            description: "คำนวณทรัพยากรคงเหลือบน Physical Server หากผู้เล่นจัดสรร VM เกินขีดความสามารถ ระบบจะแจ้งเตือน Resource Overcommit",
          },
          {
            tag: "MESSENGER",
            title: "Dynamic Customer Contract",
            subtitle: "สัญญาเช่าที่หลากหลาย",
            description: "ลูกค้าแต่ละรายมี Persona, งบประมาณ, และความอดทนในการรอคอยที่ต่างกัน (เช่น เว็บไซต์อีคอมเมิร์ซ, บล็อกส่วนตัว, เซิร์ฟเวอร์เกม)",
          },
          {
            tag: "STATE PATTERN",
            title: "Lifecycle State Machine",
            subtitle: "สถานะของสัญญาเช่า",
            description: "จัดการ State ของ VM: PENDING → DEPLOYING → ACTIVE → EXPIRED → TERMINATED อย่างรัดกุม",
          },
        ],
      },
      {
        badge: "03 CRISIS SIMULATION & TECH TREE",
        title: "DDoS Attacks, Power Outages & 6-Branch Research Tree",
        subtitle: "การจำลองวิกฤตความปลอดภัยและระบบผังทักษะอัปเกรดประสิทธิภาพ 6 ด้าน",
        content: "เพื่อความสมจริงของธุรกิจโฮสติ้ง เกมได้ใส่ระบบ Event-Driven Simulation ที่สุ่มเกิดเหตุการณ์ไม่คาดฝัน เช่น เหตุการณ์ DDoS Attack ยิงทราฟฟิกถล่ม, ไฟกระชากในดาต้าเซ็นเตอร์, หรือความร้อนสะสมจนฮาร์ดแวร์เสียหาย\n\nผู้เล่นสามารถรับมือวิกฤตเหล่านี้ผ่าน 'Research Skill Tree' ที่แบ่งออกเป็น 6 สายความก้าวหน้า: Deploy Speed, Network Bandwidth, Cyber Security, Marketing, Datacenter Management, และ Rack Expansion Slots",
        image: "/images/Project/VPS-Tycoon/71.png",
        imageCaption: "หน้าจอวิจัยทักษะ 6 ด้าน (Research Tree): ปลดล็อกความสามารถด้านความปลอดภัย ระบบเครือข่าย และการตลาด",
        type: "cards",
        items: [
          {
            tag: "SECURITY EVENT",
            title: "DDoS & Firewall Mitigation",
            subtitle: "รับมือการโจมตีทางไซเบอร์",
            description: "เมื่อเกิดการโจมตี หากผู้เล่นไม่อัปเกรด Firewall สัญญาเช่าลูกค้าจะหลุดและค่าปรับจะพุ่งสูงทันที",
          },
          {
            tag: "HARDWARE FAILURE",
            title: "Hardware Depreciation & Heat",
            subtitle: "การเสื่อมสภาพและความร้อน",
            description: "เซิร์ฟเวอร์ที่ใช้งานหนักจะมีความร้อนสะสม ผู้เล่นต้องตัดสินใจซื้อระบบระบายความร้อนหรือเปลี่ยนอะไหล่",
          },
          {
            tag: "TECH TREE",
            title: "6 Specialized Skill Branches",
            subtitle: "สายการวิจัย 6 แขนง",
            description: "เลือกลงแต้มวิจัยเพื่อสร้างจุดเด่นให้บริษัท เช่น เน้นความเร็วในการ Deploy หรือเน้นความปลอดภัยระดับสถาบันการเงิน",
          },
          {
            tag: "MARKET REPUTATION",
            title: "Viral Marketing Multiplier",
            subtitle: "การตลาดเพิ่มจำนวนลูกค้า",
            description: "ลงทุนแคมเปญโฆษณาในนิตยสารคอมพิวเตอร์เพื่อดึงดูดสัญญาระยะยาวและลูกค้าระดับพรีเมียม",
          },
        ],
      },
      {
        badge: "04 CYBERPUNK UI & CRAFT",
        title: "JavaFX Scene Graph & Aseprite Pixel Aesthetics",
        subtitle: "งานดีไซน์ส่วนต่อประสานธีมไซเบอร์พังก์ยุคเรโทรด้วย JavaFX และภาพพิกเซลอาร์ตคราฟต์มือ",
        content: "งานภาพและบรรยากาศของเกมถูกรังสรรค์ขึ้นภายใต้แนวคิด Cyberpunk Tech Noir: ใช้พาเลตต์สี Dark Slate, Neon Cyan, และ Amber Orange จำลองหน้าจอเทอร์มินัลยุค 2000 ผสานเข้ากับ JavaFX Scene Graph ที่รองรับการแบ่งหน้าจอแบบ Responsive\n\nทุกไอคอน อุปกรณ์ตู้ Rack และภาพตัวละครลูกค้าถูกวาดขึ้นทีละพิกเซลด้วยโปรแกรม Aseprite พร้อมระบบเสียง Sound Effects เลียนแบบเสียงคีย์บอร์ดกลไก เสียงพัดลมเซิร์ฟเวอร์ และเสียงปี๊บของโมเด็ม Dial-Up",
        image: "/images/Project/VPS-Tycoon/75.png",
        imageCaption: "การจัดวางฮาร์ดแวร์ในตู้ Rack: อินเทอร์เฟซแบบโมดูลาร์ที่ผู้เล่นสามารถลากและติดตั้งชิ้นส่วนได้เสมือนจริง",
        type: "grid",
        items: [
          {
            tag: "PIXEL ART",
            title: "Handcrafted Aseprite Sprites",
            subtitle: "พิกเซลอาร์ตตู้เซิร์ฟเวอร์",
            description: "วาดดีเทลไฟ LED แสดงสถานะการทำงานของฮาร์ดไดรฟ์และพัดลมระบายอากาศที่หมุนวนสมจริง",
          },
          {
            tag: "JAVAFX ENGINE",
            title: "Custom CSS & Scene Graph",
            subtitle: "จัดสไตล์ UI ด้วย CSS",
            description: "ปรับแต่งคอมโพเนนต์ JavaFX (TabPane, ScrollPane, VBox) ด้วย Custom Stylesheet ให้ได้บรรยากาศไซเบอร์พังก์",
          },
          {
            tag: "AUDIO RETRO",
            title: "Dial-Up & Relay Soundscape",
            subtitle: "เสียงบรรยากาศศูนย์ข้อมูล",
            description: "สังเคราะห์เสียงคลิกสวิตช์ เสียงรีเลย์ไฟ และเสียงแจ้งเตือนข้อความสไตล์แอปแชทยุค MSN Messenger",
          },
          {
            tag: "PERSISTENCE",
            title: "JSON State Serialization",
            subtitle: "ระบบ Save / Load เกม",
            description: "บันทึกสถานะการเงิน ผังตู้ Rack และประวัติสัญญาเช่าทั้งหมดเป็นโครงสร้างไฟล์ เพื่อให้ผู้เล่นกลับมาเล่นต่อได้",
          },
        ],
      },
    ],
    gallery: [
      "/images/Project/VPS-Tycoon/preview-gallery.png",
      "/images/Project/VPS-Tycoon/preview and galleryVpstycoon.png",
      "/images/Project/VPS-Tycoon/58.png",
      "/images/Project/VPS-Tycoon/59.png",
      "/images/Project/VPS-Tycoon/61.png",
      "/images/Project/VPS-Tycoon/62.png",
      "/images/Project/VPS-Tycoon/63.png",
      "/images/Project/VPS-Tycoon/64.png",
      "/images/Project/VPS-Tycoon/65.png",
      "/images/Project/VPS-Tycoon/66.png",
      "/images/Project/VPS-Tycoon/67.png",
      "/images/Project/VPS-Tycoon/69.png",
      "/images/Project/VPS-Tycoon/70.png",
      "/images/Project/VPS-Tycoon/71.png",
      "/images/Project/VPS-Tycoon/72.png",
      "/images/Project/VPS-Tycoon/73.png",
      "/images/Project/VPS-Tycoon/74.png",
      "/images/Project/VPS-Tycoon/75.png",
      "/images/Project/VPS-Tycoon/76.png",
      "/images/Project/VPS-Tycoon/77.png",
      "/images/Project/VPS-Tycoon/78.png",
      "/images/Project/VPS-Tycoon/79.png",
      "/images/Project/VPS-Tycoon/80.png",
      "/images/Project/VPS-Tycoon/81.png",
    ],
  },
  {
    slug: "drive-kmitl",
    title: "Drive@KMITL",
    category: "software-qa",
    tracks: ["fullstack"],
    role: "Full-Stack WebSocket Developer",
    keyMetric: "Real-Time FastAPI + Next.js Room Matching & Countdown Sync",
    architecture: "Next.js + Tailwind CSS frontend connected via WebSockets to a FastAPI Python backend managing room capacity, vehicle roles, and countdown transitions.",
    decisions: [
      {
        decision: "Enforce room capacity and countdown transitions on the FastAPI WebSocket server",
        rationale: "Prevents race conditions when multiple passengers join or leave the same campus vehicle room.",
      },
    ],
    verification: [
      "Tested real-time multi-client WebSocket room matching, role split (Driver/Passenger), and countdown sync",
    ],
    thumbnail: "/images/Project/Drive@KMITL/preview-gallery.png",
    heroImage: "/images/Project/Drive@KMITL/preview-gallery.png",
    date: "2024",
    tags: ["Next.js", "FastAPI", "WebSocket", "Tailwind CSS", "Full-Stack", "Real-Time"],
    techStack: ["Next.js", "FastAPI (Python)", "WebSockets", "Tailwind CSS", "Figma", "GitHub Desktop"],
    summary: "เว็บไซต์แชทสำหรับพูดคุยกับคนแปลกหน้าแบบสุ่ม โดยเปลี่ยนบรรยากาศตามสถานที่ต่าง ๆ ในมหาวิทยาลัย เสมือนกำลังเดินทางด้วยพาหนะ แบ่งผู้ใช้เป็น Driver และ Passenger มีระบบสร้างห้อง สุ่มเข้าห้อง จำกัดจำนวนคนตามประเภทรถ countdown ก่อนย้ายห้อง พื้นหลังวิดีโอแต่ละสถานที่ และบรรยากาศที่เปลี่ยนไปตาม room type",
    problem: "ผู้ใช้หลายคนอยากมีพื้นที่ปลอดภัยสำหรับคุยกับคนไม่รู้จักโดยไม่ถูกตัดสิน แต่แพลตฟอร์มทั่วไปไม่ได้ออกแบบประสบการณ์ random chat แบบมีธีมและ room transition ชัดเจน",
    process: "ออกแบบ flow หน้าหลัก, join room, create room และ chat room ใน Figma → พัฒนา backend API และ WebSocket communication ระหว่าง frontend กับ backend → สร้างระบบ create room, random join, role-based access และ room type restrictions → ปรับปรุง room status, user count, room transitions และหน้าเว็บให้สมบูรณ์ขึ้น",
    highlights: [
      { label: "Vehicle Tiers", value: "4 Capacity Levels", detail: "Bicycle (2), Taxi (4), Songthaew (10), EV Minibus (15)" },
      { label: "Gateway Protocol", value: "FastAPI WebSocket", detail: "Bidirectional broadcast with auto-cleanup of ghost rooms" },
      { label: "User Roles", value: "Driver vs. Passenger", detail: "Driver controls journey; passengers engage in anonymous chat" },
      { label: "Campus Journey", value: "KMITL Locations", detail: "Dynamic video backgrounds matching physical routes on campus" },
    ],
    sections: [
      {
        badge: "01 PRODUCT CONCEPT",
        title: "Anonymous Campus Transit Journey & Safe Space Conversations",
        subtitle: "เปลี่ยนการแชทกับคนแปลกหน้าให้เป็นการร่วมโดยสารยานพาหนะผ่านทัศนียภาพรอบสถาบัน",
        content: "โจทย์ตั้งต้นเกิดจากความต้องการสร้างพื้นที่ปลอดภัย (Safe Space) ให้นักศึกษา สจล. สามารถพูดคุย ระบายความรู้สึก หรือแลกเปลี่ยนความคิดเห็นกับเพื่อนร่วมสถาบันโดยไม่ต้องเปิดเผยตัวตน (Anonymous) แต่แก้ปัญหาความน่าเบื่อของ Random Chat ทั่วไปด้วยแนวคิด 'Transit Journey'\n\nระบบจำลองว่าผู้ใช้กำลังนั่งรถผ่านจุดสำคัญต่างๆ ภายในมหาวิทยาลัย (เช่น หน้าตึกพระเทพ, หอประชุมเจ้าพระยาสุรวงษ์ฯ, ซอยเกกีงาม) โดยแบ่งผู้ใช้ออกเป็น 2 บทบาท: คนขับ (Driver) ที่เป็นเจ้าของห้องและมีอำนาจในการเร่งการเดินทาง และผู้โดยสาร (Passenger) ที่สุ่มขึ้นรถมาร่วมสนทนา",
        image: "/images/Project/Drive@KMITL/gallery2.png",
        imageCaption: "หน้าจอเลือกบทบาทและพาหนะการเดินทาง: เลือกระหว่างการเป็น Driver เปิดเส้นทางใหม่ หรือเป็น Passenger ร่วมเดินทาง",
        type: "cards",
        items: [
          {
            tag: "SAFE ANONYMOUS",
            title: "Zero-Judgment Space",
            subtitle: "พื้นที่ปลอดภัยไร้ตัวตน",
            description: "ผู้ใช้ตั้งชื่อเล่นชั่วคราว ไม่มีการเก็บประวัติส่วนตัว ทำให้กล้าเปิดใจและพูดคุยในเรื่องที่กังวลได้อย่างเป็นธรรมชาติ",
          },
          {
            tag: "JOURNEY VIBE",
            title: "Campus Video Backgrounds",
            subtitle: "พื้นหลังวิดีโอรอบ สจล.",
            description: "ใช้วิดีโอจำลองมุมมองหน้ารถที่บันทึกจากสถานที่จริงในมหาวิทยาลัย เพื่อสร้างบรรยากาศร่วมของการเดินทาง",
          },
          {
            tag: "ROLE DYNAMICS",
            title: "Driver vs Passenger",
            subtitle: "ปฏิสัมพันธ์เชิงบทบาท",
            description: "Driver มีหน้าที่ควบคุมทิศทางและกดเริ่มต้นการย้ายห้อง ขณะที่ Passenger สามารถพูดคุยและโหวตจุดหมายถัดไป",
          },
          {
            tag: "TRANSITION LOOP",
            title: "Timed Route Hopping",
            subtitle: "การเปลี่ยนห้องตามรอบเวลา",
            description: "มีตัวเลขนับถอยหลัง (Countdown Timer) ก่อนที่รถจะเดินทางถึงป้ายถัดไปและสลับผู้โดยสารเข้าสู่บรรยากาศใหม่",
          },
        ],
      },
      {
        badge: "02 REAL-TIME GATEWAY",
        title: "FastAPI WebSocket Room Router & State Synchronization",
        subtitle: "สถาปัตยกรรมแบ็กเอนด์แบบสองทางด้วย Python FastAPI เชื่อมต่อไปยัง Next.js Frontend",
        content: "ด้านการพัฒนาระบบ Backend ได้เลือกใช้ FastAPI ร่วมกับ Python WebSockets เพื่อจัดการการเชื่อมต่อของผู้ใช้แบบ Concurrent Connection โดยมีคลาส ConnectionManager ทำหน้าที่เป็น Event Hub:\n\nเมื่อผู้ใช้ส่งข้อความ ระบบจะทำการ Validate Payload ตรวจสอบ Room ID และ Broadcast ข้อความไปยังทุกคนในห้องนั้นทันทีด้วย Latency ต่ำกว่า 50ms พร้อมทั้งจัดการปัญหา Cross-Origin Resource Sharing (CORS) และการ Reconnect เมื่อสัญญาณอินเทอร์เน็ตบนมือถือขาดหายชั่วคราว",
        image: "/images/Project/Drive@KMITL/gallery3.png",
        imageCaption: "อินเทอร์เฟซห้องแชทระหว่างการเดินทาง: หน้าต่างข้อความแบบ Real-time พร้อมแถบสถานะเวลาและปุ่มควบคุมของ Driver",
        type: "grid",
        items: [
          {
            tag: "FASTAPI ENGINE",
            title: "ConnectionManager Hub",
            subtitle: "ศูนย์กลางจัดการ Socket",
            description: "เก็บสถานะ Active Connections แยกตาม Room Dictionary ทำให้บรอดแคสต์ข้อความได้ตรงกลุ่มโดยไม่กินทรัพยากร",
          },
          {
            tag: "LIGHTWEIGHT JSON",
            title: "Minimal Event Protocol",
            subtitle: "โครงสร้างข้อมูลขนาดกะทัดรัด",
            description: "ส่งเฉพาะ Payload ที่จำเป็น เช่น `sender`, `message`, `timestamp`, และ `room_state` เพื่อประหยัดแบนด์วิดท์",
          },
          {
            tag: "CORS & PROXY",
            title: "Robust Gateway Configuration",
            subtitle: "การเชื่อมต่อไร้รอยต่อข้ามโดเมน",
            description: "ปรับแต่ง Middleware และ WebSocket Headers เพื่อให้ Next.js ฝั่ง Client ติดต่อกับ Python Server ได้อย่างเสถียร",
          },
          {
            tag: "DISCONNECT HANDLING",
            title: "Graceful Socket Teardown",
            subtitle: "การตัดการเชื่อมต่อที่ปลอดภัย",
            description: "เมื่อแท็บเบราว์เซอร์ถูกปิด ระบบจะดักจับ Event และอัปเดตจำนวนผู้โดยสารบนหน้ารวมห้องทันที",
          },
        ],
      },
      {
        badge: "03 ROOM CAPACITY & LIFECYCLE",
        title: "Vehicle Tiers & Automated Ghost Room Garbage Collection",
        subtitle: "การควบคุมความจุตามประเภทพาหนะ 4 ระดับ และระบบทำความสะอาดห้องว่างอัตโนมัติ",
        content: "เพื่อป้องกันความแออัดและคงความอบอุ่นของการสนทนา ระบบได้จำลองความจุของยานพาหนะจริงเป็น 4 ลำดับขั้น:\n\n1. Bicycle (จักรยาน): สูงสุด 2 คน (การคุยแบบ 1-on-1 เชิงลึก)\n2. Taxi (รถแท็กซี่): สูงสุด 4 คน (กลุ่มเพื่อนขนาดเล็ก)\n3. Songthaew (รถสองแถว): สูงสุด 10 คน (การสนทนากลุ่มทั่วไป)\n4. EV Minibus (รถเมล์ไฟฟ้า สจล.): สูงสุด 15 คน (ห้องสังสรรค์ขนาดใหญ่)\n\nระบบยังเสริมด้วย Garbage Collection Worker คอยกวาดล้างห้องที่ไม่มีผู้ใช้งานเหลืออยู่ (Empty Room) ออกจากหน่วยความจำทันที เพื่อป้องกันปัญหา Ghost Rooms ค้างบนเซิร์ฟเวอร์",
        image: "/images/Project/Drive@KMITL/gallery4.png",
        imageCaption: "หน้ารวมห้องเดินทาง (Vehicle Room Browser): แสดงประเภทพาหนะ ความจุที่นั่งว่าง และสถานะห้องที่กำลังเดินทาง",
        type: "cards",
        items: [
          {
            tag: "TIER 1 & 2",
            title: "Bicycle (2) & Taxi (4)",
            subtitle: "พาหนะขนาดกะทัดรัด",
            description: "เหมาะสำหรับผู้ที่ต้องการสนทนาอย่างใกล้ชิดและจริงจัง มีระบบป้องกันไม่ให้บุคคลที่สามกด Join หากที่นั่งเต็ม",
          },
          {
            tag: "TIER 3 & 4",
            title: "Songthaew (10) & Minibus (15)",
            subtitle: "พาหนะขนส่งมวลชน",
            description: "รองรับการพูดคุยเป็นกลุ่มใหญ่ มีสีสัน และเปิดโอกาสให้ผู้คนใหม่ๆ ผลัดเปลี่ยนกันเข้ามาร่วมวงสนทนาได้ตลอดเวลา",
          },
          {
            tag: "GARBAGE COLLECTION",
            title: "Auto-Remove Empty Rooms",
            subtitle: "ลบห้องทิ้งทันทีเมื่อคนออกหมด",
            description: "ป้องกันฐานข้อมูลและหน่วยความจำบวมด้วยการเช็คจำนวน Active Users หากเท่ากับ 0 จะสั่ง Destroy Room ทันที",
          },
          {
            tag: "FULL-STACK TEAM",
            title: "5-Member Team Delivery",
            subtitle: "การประสานงานทีม 5 คน",
            description: "รับผิดชอบในส่วน Backend Architecture 50% และเอกสารทางเทคนิค 40% ส่งมอบระบบสมบูรณ์ตามกำหนดของคณะ",
          },
        ],
      },
    ],
    result: "ส่งมอบเว็บแอปพลิเคชัน Real-Time Campus Chat ที่รองรับพาหนะ 4 ระดับและระบบกวาดล้างห้องว่างอัตโนมัติ โดยมี Latency การส่งข้อความผ่าน WebSocket ต่ำกว่า 50ms ส่งมอบเป็นโครงงานของคณะเทคโนโลยีสารสนเทศ สจล.",
    gallery: [
      "/images/Project/Drive@KMITL/preview-gallery.png",
      "/images/Project/Drive@KMITL/Preview and gallery1.png",
      "/images/Project/Drive@KMITL/gallery2.png",
      "/images/Project/Drive@KMITL/gallery3.png",
      "/images/Project/Drive@KMITL/gallery4.png",
      "/images/Project/Drive@KMITL/gallery5.png",
      "/images/Project/Drive@KMITL/Logo Drive@kmitl.png",
    ],
  },
  {
    slug: "synchro",
    title: "Synchro",
    category: "software-qa",
    tracks: ["fullstack", "uxui"],
    role: "Embedded Hardware & Web Integration Developer",
    keyMetric: "ESP32 Physical Controller + Web Telemetry & Song Selector",
    architecture: "ESP32 (TFT_eSPI, SD, WiFi WebServer) hardware controller synchronized with a browser-based song selector and score telemetry UI.",
    decisions: [
      {
        decision: "Offload song selection and session summary UI to a local WebServer interface",
        rationale: "Overcomes small TFT screen ergonomics while keeping low-latency button input on the ESP32.",
      },
    ],
    verification: [
      "Verified hardware button timing, SD audio/chart loading, and WiFi web sync on physical ESP32 build",
    ],
    thumbnail: "/images/Project/Synchro/preview-gallery.png",
    heroImage: "/images/Project/Synchro/preview-gallery.png",
    date: "2025",
    tags: ["ESP32", "Arduino", "JavaScript", "Physical Computing", "Rhythm Game", "Web Integration"],
    techStack: ["ESP32", "Arduino IDE", "JavaScript", "HTML/CSS", "WiFi.h", "WebServer", "TFT_eSPI", "SD.h", "Figma"],
    summary: "โปรเจกต์ที่ผสม hardware และ software เข้าด้วยกัน โดยมีคอนโทรลเลอร์ที่ประกอบด้วยจอ TFT LCD และปุ่มกด เชื่อมต่อกับเว็บแอปพลิเคชันสำหรับเลือกเพลง สรุปสถิติการเล่น และฝึกสมาธิผ่าน rhythm game ที่สนุกพอให้กลับมาใช้งานต่อเนื่อง",
    problem: "ผู้ใช้หลายคนมีอาการหลุดโฟกัสจาก social media จนส่งผลต่อการเรียนและการทำงาน แต่เครื่องมือฝึกสมาธิมักไม่น่าสนใจพอให้ใช้งานต่อเนื่อง",
    process: "วางแผนอุปกรณ์ → ออกแบบ UI/CI ด้วย Figma → พัฒนา Frontend → ต่อวงจร Hardware (LCD, ESP32, Buttons) → เขียนโปรแกรมควบคุมเกม → สร้างเครื่องมือ Mapping เพลงแบบ JSON → เชื่อมต่อ Web Server เพื่อสรุปผลคะแนน",
    highlights: [
      { label: "Microcontroller", value: "ESP32 Dual-Core", detail: "Migrated from UNO R4 for SPI LCD & Wi-Fi capabilities" },
      { label: "Hit Window", value: "±40ms Accuracy", detail: "Microsecond-level timer interrupts for precise rhythm scoring" },
      { label: "Beatmap Format", value: "Custom JSON", detail: "Web-based song mapper with direct SD card parsing (SD.h)" },
      { label: "Physical Hardware", value: "TFT LCD + 4 Keys", detail: "Custom wired breadboard circuit with logic level shifting" },
    ],
    sections: [
      {
        badge: "01 HARDWARE WIRING",
        title: "Breadboard Engineering, ESP32 Pinout & Power Regulation",
        subtitle: "การออกแบบและประกอบวงจรฮาร์ดแวร์จริง: การแชร์บัส SPI, การกรองแรงดัน และปุ่มกดเกมตู้",
        content: "จุดเริ่มต้นของโปรเจกต์เดิมใช้บอร์ด Arduino UNO R4 แต่พบข้อจำกัดด้านหน่วยความจำและไลบรารีจอแสดงผล จึงตัดสินใจเปลี่ยนมาใช้ ESP32 Dual-Core ซึ่งมีประมวลผลสูงกว่าและมี Wi-Fi ในตัว\n\nความท้าทายหลักด้านอิเล็กทรอนิกส์คือการแชร์ SPI Bus เส้นเดียวกันระหว่างจอ TFT LCD และโมดูลอ่าน SD Card ซึ่งต้องการการสลับ Chip Select (CS Pins) อย่างรวดเร็ว พร้อมทั้งการจัดการแรงดันไฟฟ้าบน Breadboard Rail ให้มีเสถียรภาพ เพื่อไม่ให้หน้าจอขาวหรือรีเซ็ตเมื่อกดปุ่ม Arcade 4 ปุ่มพร้อมกัน",
        image: "/images/Project/Synchro/84.png",
        imageCaption: "การต่อวงจรฮาร์ดแวร์บน Breadboard: เชื่อมต่อจอ TFT LCD SPI, โมดูล SD Card และชุดปุ่มกดเข้ากับ ESP32",
        type: "cards",
        items: [
          {
            tag: "MICROCONTROLLER",
            title: "ESP32 Dual-Core Migration",
            subtitle: "แก้คอขวด RAM ของ UNO R4",
            description: "ขยายขีดความสามารถการคำนวณกราฟิก 60 FPS และการประมวลผลเครือข่าย Wi-Fi พร้อมกันบนชิปตัวเดียว",
          },
          {
            tag: "SPI BUS SHARING",
            title: "TFT LCD & SD Card CS",
            subtitle: "การแชร์สายสัญญาณ SPI",
            description: "จัดสรรพิน GPIO และคำนวณ Clock Frequency ไม่ให้การอ่านไฟล์เพลงจาก SD Card รบกวนสัญญาณภาพบนหน้าจอ",
          },
          {
            tag: "POWER INTEGRITY",
            title: "Decoupling Capacitor Filter",
            subtitle: "ป้องกันไฟตกขณะกดปุ่ม",
            description: "ใส่ตัวเก็บประจุช่วยกรองไฟเลี้ยงบน Breadboard ทำให้ระบบทำงานต่อเนื่องได้นานหลายชั่วโมงโดยไม่แฮงค์",
          },
          {
            tag: "TACTILE FEEL",
            title: "Debounced Arcade Pushbuttons",
            subtitle: "ปุ่มกดเกมสไตล์อาร์เคด",
            description: "ต่อวงจร Pull-up Resistor และเขียน Debounce Filter ใน C++ เพื่อป้องกันปุ่มลั่นและให้สัมผัสการกดที่แม่นยำ",
          },
        ],
      },
      {
        badge: "02 EMBEDDED C++ ENGINE",
        title: "Microsecond Hit Detection & Real-Time Graphics Rendering",
        subtitle: "การเขียนโค้ดภาษา C++ ควบคุมตรรกะเกมจังหวะและการแสดงผลกราฟิกบนจอ TFT LCD",
        content: "ความสนุกของเกม Rhythm ขึ้นอยู่กับความแม่นยำของ Hit Window ระดับเสี้ยววินาที ระบบได้ใช้ประโยชน์จาก Hardware Timer Interrupts ของ ESP32 คำนวณความต่างเวลาระหว่างจังหวะโน้ตเพลงกับเวลาที่ผู้เล่นกดปุ่ม (Perfect: ±40ms, Good: ±80ms, Miss: >80ms)\n\nการเรนเดอร์กราฟิกใช้ไลบรารี TFT_eSPI วาดเส้นเลนและโน้ตที่เลื่อนลงมาด้วยเทคนิค Sprite Double Buffering เพื่อป้องกันปัญหาภาพกระพริบ (Screen Tearing) บนหน้าจอความละเอียดสี 16-bit",
        image: "/images/Project/Synchro/86.png",
        imageCaption: "หน้าจอแสดงผลการเล่นเกมจริงบน TFT LCD: แถบโน้ตเลื่อนลงตามจังหวะเพลงพร้อมคะแนนสะสมและคอมโบ",
        type: "grid",
        items: [
          {
            tag: "HIT WINDOW",
            title: "±40ms Microsecond Precision",
            subtitle: "การตรวจจับจังหวะแม่นยำสูง",
            description: "จับเวลาด้วย `micros()` เปรียบเทียบตำแหน่งโน้ตกับจุด Judgement Line เพื่อตัดเกรดคะแนนอย่างเป็นธรรม",
          },
          {
            tag: "TFT_eSPI",
            title: "60 FPS Sprite Rendering",
            subtitle: "กราฟิกลื่นไหลไร้การกระตุก",
            description: "วาดโน้ตลง Sprite Buffer ในหน่วยความจำก่อนพ่นออกจอ SPI ในคำสั่งเดียว ทำให้ภาพเคลื่อนไหวเนียนตา",
          },
          {
            tag: "AUDIO SYNC",
            title: "Buzzer Frequency Synthesis",
            subtitle: "เสียงตอบสนองจังหวะเพลง",
            description: "สร้างเสียงบี๊บจังหวะเคาะตามบีตเพลงเพื่อเป็น Audio Feedback นำทางให้ผู้เล่นโฟกัสสายตาและหูพร้อมกัน",
          },
          {
            tag: "COMBO SYSTEM",
            title: "Streak Multiplier Engine",
            subtitle: "ระบบคูณคะแนนสะสม",
            description: "เมื่อกดจังหวะ Perfect ต่อเนื่อง ตัวคูณคะแนนจะเพิ่มขึ้น ช่วยสร้างแรงจูงใจให้ผู้เล่นรักษาสมาธิอย่างต่อเนื่อง",
          },
        ],
      },
      {
        badge: "03 BEATMAP PIPELINE",
        title: "Web-to-Device JSON Song Mapping & SD Card File Streaming",
        subtitle: "เครื่องมือสร้างโน้ตเพลงผ่านเบราว์เซอร์ และการอ่านไฟล์ Beatmap จากการ์ดหน่วยความจำ",
        content: "เพื่อไม่ให้เกมถูกจำกัดอยู่เพียงเพลงที่ฮาร์ดโค้ดไว้ ทีมงานได้พัฒนา Web Song Mapper ขึ้นบนเว็บเบราว์เซอร์ ผู้ใช้สามารถฟังเพลง กดแป้นพิมพ์เคาะจังหวะ และ Export โครงสร้างโน้ตออกมาเป็นไฟล์ JSON\n\nฝั่ง ESP32 จะมีสตรีมเมอร์ไลบรารี SD.h คอยอ่านและถอดรหัส JSON Payload จากการ์ด MicroSD ทีละบล็อก (Chunk-by-chunk) เพื่อประหยัด RAM ก่อนจะส่งข้อมูลเข้าสู่คิวโน้ตในเกม ทำให้รองรับการเพิ่มเพลงใหม่ได้อย่างไม่จำกัด",
        image: "/images/Project/Synchro/88.png",
        imageCaption: "การทดสอบการเชื่อมต่อและการอ่านข้อมูล Beatmap JSON จาก MicroSD Card บนตัวคอนโทรลเลอร์",
        type: "cards",
        items: [
          {
            tag: "WEB MAPPER",
            title: "Interactive Beatmap Editor",
            subtitle: "เครื่องมือสร้างเพลงบนเว็บ",
            description: "ฟังเพลงและเคาะคีย์บอร์ดบันทึกโน้ต 4 เลนแบบเรียลไทม์ พร้อมปรับแต่งความเร็วการเลื่อนของโน้ต (Scroll Speed)",
          },
          {
            tag: "COMPACT JSON",
            title: "Lightweight JSON Schema",
            subtitle: "รูปแบบข้อมูลขนาดกะทัดรัด",
            description: "จัดเก็บ Timestamp (ms), Lane Index (0-3), และ Duration ทำให้ไฟล์เพลงมีขนาดเพียงไม่กี่กิโลไบต์",
          },
          {
            tag: "SD STREAMER",
            title: "Non-Blocking SD File Read",
            subtitle: "อ่านไฟล์โดยไม่บล็อกการเล่น",
            description: "อ่านข้อมูลล่วงหน้าเป็นบัฟเฟอร์ขนาดเล็ก ป้องกันปัญหากระตุกขณะที่เพลงกำลังเล่นด้วยความเร็วสูง",
          },
          {
            tag: "EXTENSIBILITY",
            title: "Plug-and-Play Song Packs",
            subtitle: "เพิ่มเพลงใหม่ง่ายดาย",
            description: "ผู้เล่นเพียงคัดลอกไฟล์เพลงและ Beatmap ใส่ MicroSD Card ก็สามารถเลือกเล่นเพลงใหม่บนเครื่องได้ทันที",
          },
        ],
      },
      {
        badge: "04 FOCUS & DEEP WORK",
        title: "Embedded Web Server & Concentration Analytics Sync",
        subtitle: "การผสานฮาร์ดแวร์เข้ากับเว็บแอปพลิเคชัน เพื่อส่งเสริมสมาธิและการทำงานอย่างมีสมาธิ (Deep Work)",
        content: "โจทย์ทางสังคมของ SYNCHRO คือการแก้อาการหลุดโฟกัสและสมาธิสั้นจากการไถฟีดโซเชียลมีเดีย ตัวบอร์ด ESP32 ได้รัน Embedded Web Server (WiFi.h) ให้ผู้ใช้สามารถเปิดเบราว์เซอร์บนมือถือหรือคอมพิวเตอร์เพื่อเชื่อมต่อกับตัวเครื่องได้โดยตรง\n\nหน้าเว็บจะแสดงแดชบอร์ดสถิติการฝึกสมาธิ: ความแม่นยำในการรักษาจังหวะ (Accuracy %), ระยะเวลาที่โฟกัสต่อเนื่อง (Focus Duration), และกราฟพัฒนาการทางสมาธิ เพื่อเปลี่ยนการฝึกจิตใจให้เป็นประสบการณ์ที่จับต้องได้และสนุกสนาน",
        image: "/images/Project/Synchro/SYNCHROPoster.png",
        imageCaption: "โปสเตอร์แสดงภาพรวมโปรเจกต์ SYNCHRO: อุปกรณ์คอนโทรลเลอร์เกมจังหวะเพื่อการฝึกสมาธิและวิเคราะห์ผลผ่านเว็บ",
        type: "grid",
        items: [
          {
            tag: "WEB SERVER",
            title: "ESP32 Local Web Portal",
            subtitle: "เชื่อมต่อเว็บตรงไม่ต้องผ่านคลาวด์",
            description: "ESP32 ปล่อยสัญญาณ Wi-Fi SoftAP หรือเชื่อมเครือข่ายวงเดียวกันเพื่อให้ผู้ใช้เปิดดูผลคะแนนผ่านเบราว์เซอร์",
          },
          {
            tag: "FOCUS TRACKER",
            title: "Deep Work Analytics",
            subtitle: "บันทึกเวลาและสมาธิสะสม",
            description: "สรุปผลระยะเวลาที่ผู้ใช้สามารถคงความจดจ่ออยู่กับเกมจังหวะโดยไม่ละสายตาไปหามือถือหรือการแจ้งเตือน",
          },
          {
            tag: "TEAM ROLE",
            title: "Web Backend & Arduino Dev",
            subtitle: "ความรับผิดชอบในทีม 4 คน",
            description: "รับผิดชอบด้านการเขียนโค้ด C++ บน ESP32, การจัดการหน่วยความจำ SD Card, และการเชื่อมต่อ Web Server Handshaking",
          },
          {
            tag: "AWARD & SHOWCASE",
            title: "Physical Computing 2025",
            subtitle: "โครงงานฮาร์ดแวร์ระดับคณะ",
            description: "จัดแสดงผลงานคอนโทรลเลอร์ที่ประกอบขึ้นจริงพร้อมการสาธิตการเล่นสดในงานนิทรรศการของภาควิชา",
          },
        ],
      },
    ],
    result: "สร้างเครื่องคอนโทรลเลอร์ Rhythm Game บน ESP32 ที่ทำงานร่วมกับ Web Application สำเร็จ รองรับการเล่นเพลงผ่าน MicroSD Card ด้วยความแม่นยำระดับไมโครวินาที (±40ms) และจัดแสดงในนิทรรศการวิชาการ",
    gallery: [
      "/images/Project/Synchro/preview-gallery.png",
      "/images/Project/Synchro/SYNCHROPoster.png",
      "/images/Project/Synchro/84.png",
      "/images/Project/Synchro/85.png",
      "/images/Project/Synchro/86.png",
      "/images/Project/Synchro/87.png",
      "/images/Project/Synchro/88.png",
      "/images/Project/Synchro/89.png",
      "/images/Project/Synchro/90.png",
      "/images/Project/Synchro/91.png",
      "/images/Project/Synchro/92.png",
    ],
    liveUrl: "https://ganksterphy.github.io/Synchro/",
    videoUrl: "https://www.youtube.com/watch?v=TF4fjew09xc",
  },
  {
    slug: "detect-cheat",
    title: "สืบ-ล่า-โกง (DETEC-CHEAT)",
    category: "game-interactive",
    tracks: ["uxui"],
    role: "Game Designer & Illustrator (NSC 24 Finalist)",
    keyMetric: "NSC 24 National Finalist · Cyber-Fraud Scenario Learning",
    architecture: "Unity 2D chat-based Visual Novel branching narrative grounded in Thailand Computer Crime Act B.E. 2560.",
    decisions: [
      {
        decision: "Model scenarios after real chat-scam patterns instead of static legal quizzes",
        rationale: "Improves player recognition of social engineering cues before financial loss occurs.",
      },
    ],
    verification: [
      "Selected as National Finalist at National Software Contest (NSC 24, 2022)",
    ],
    thumbnail: "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/previewDetectcheat.png",
    heroImage: "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/previewDetectcheat.png",
    date: "2022",
    tags: ["Unity", "Illustrator", "NSC 24", "Visual Novel", "Cyber Law"],
    techStack: ["Unity", "Adobe Illustrator", "Adobe Photoshop", "Procreate", "C#"],
    summary: "โปรแกรมส่งเสริมทักษะการเรียนรู้เรื่อง พ.ร.บ. คอมพิวเตอร์ ปี 60 และกฎหมายการฉ้อโกงในรูปแบบเกม Chat Visual Novel 2D ส่งเข้าประกวดการแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย (NSC 24)",
    problem: "สื่อการเรียนรู้กฎหมายมักมีความน่าเบื่อ ทำให้เยาวชนไม่สนใจศึกษาจนตกเป็นเหยื่อของมิจฉาชีพทางไซเบอร์",
    process: "ค้นคว้าข้อมูลกฎหมาย พ.ร.บ. คอมพิวเตอร์ -> ออกแบบตัวละครและฉาก 2D -> พัฒนาระบบแชทสืบคดีและระบบเลือกทางแยก (Branching Storyline) -> ทดสอบและประเมินผลการเรียนรู้",
    highlights: [
      { label: "Competition", value: "NSC 24", detail: "24th National Software Contest (Code: 24p21e0061)" },
      { label: "Legal Framework", value: "พ.ร.บ. คอมฯ 2560", detail: "Grounding in actual cyber fraud statutes and evidence laws" },
      { label: "Game Mechanics", value: "Branching Chat VN", detail: "Interactive chat simulation with choice-driven investigation" },
      { label: "Case Scenarios", value: "4 Fraud Types", detail: "E-commerce scams, dating fraud, fake prizes, and phishing" },
    ],
    sections: [
      {
        badge: "01 LEGAL GROUNDING",
        title: "Computer Crime Act B.E. 2560 & Real-World Cyber Fraud",
        subtitle: "การสกัดข้อกฎหมายและพฤติการณ์กลโกงออนไลน์สู่สื่อการเรียนรู้เชิงปฏิสัมพันธ์สำหรับเยาวชน",
        content: "โจทย์หลักของโครงงานแข่งขัน NSC ครั้งที่ 24 (รหัส 24p21e0061) คือการแก้ปัญหาความน่าเบื่อของสื่อการเรียนรู้กฎหมาย ซึ่งส่งผลให้เยาวชนขาดความตระหนักรู้และตกเป็นเหยื่อของมิจฉาชีพบนโลกออนไลน์ ทีมงานจึงได้ค้นคว้า พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ พ.ศ. 2560 และประมวลกฎหมายอาญามาตราการฉ้อโกง\n\nเนื้อหาถูกสังเคราะห์ออกมาเป็น 4 คดีหลักที่พบบ่อยในชีวิตประจำวัน: การหลอกลวงซื้อขายสินค้าออนไลน์, ขบวนการ Romance Scam บนแอปหาคู่, การแอบอ้างแจกรางวัลเพื่อหลอกเอาข้อมูลส่วนบุคคล (Phishing), และการแชร์ลูกโซ่การลงทุน",
        image: "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/19.png",
        imageCaption: "หน้าจอจำลองการแชทกับมิจฉาชีพ: ผู้เล่นต้องอ่านบทสนทนาและสังเกตพิรุธของข้อความที่ส่งเข้ามา",
        type: "cards",
        items: [
          {
            tag: "STATUTE",
            title: "Computer Crime Act Section 14",
            subtitle: "มาตรา 14 กฎหมายคอมพิวเตอร์",
            description: "อธิบายฐานความผิดการนำเข้าข้อมูลอันเป็นเท็จสู่ระบบคอมพิวเตอร์ และการหลอกลวงประชาชนผ่านระบบเครือข่าย",
          },
          {
            tag: "CASE 1 & 2",
            title: "E-Commerce & Romance Scams",
            subtitle: "กลโกงซื้อขายและหลอกรักออนไลน์",
            description: "จำลองพฤติกรรมหลอกให้โอนเงินค่าสินค้าแล้วบล็อกหนี และการสร้างโปรไฟล์ปลอมเพื่อล่อลวงยืมเงิน",
          },
          {
            tag: "CASE 3 & 4",
            title: "Fake Prizes & Phishing Links",
            subtitle: "แอบอ้างรางวัลและดักขโมยรหัส",
            description: "สอนให้ผู้เล่นสังเกต URL เว็บไซต์ปลอม และข้อความ SMS ลวงที่หลอกให้กรอกข้อมูลบัตรประชาชนหรือ OTP",
          },
          {
            tag: "PREVENTION",
            title: "Digital Defense Mindset",
            subtitle: "ปลูกฝังภูมิคุ้มกันทางไซเบอร์",
            description: "เน้นย้ำคาถา 'เช็คก่อนเชื่อ ชัวร์ก่อนโอน' เพื่อให้ผู้เล่นนำความรู้ไปประยุกต์ใช้ป้องกันตนเองและครอบครัว",
          },
        ],
      },
      {
        badge: "02 INTERACTIVE DIALOGUE",
        title: "Branching Chat Mechanics & Evidence Preservation",
        subtitle: "กลไกการสนทนาแบบเลือกตอบ และการฝึกทักษะการเก็บพยานหลักฐานดิจิทัล",
        content: "แทนที่จะให้ผู้เล่นอ่านข้อความบรรยาย เกมได้ออกแบบในรูปแบบ Chat Visual Novel 2D เสมือนกำลังคุยกับมิจฉาชีพผ่านแอปพลิเคชันส่งข้อความจริง ผู้เล่นจะได้รับสิทธิ์ในการเลือกประโยคสนทนา (Dialogue Choices) ซึ่งมีทั้งคำตอบที่หลงกล และคำตอบที่ตลบหลังเพื่อเก็บหลักฐาน\n\nเมื่อผู้เล่นจับพิรุธได้ จะสามารถกดปุ่ม 'บันทึกหลักฐาน' (Save Evidence) เช่น แคปเจอร์สลิปโอนเงิน ประวัติการแชท หรือชื่อบัญชีม้า เพื่อนำไปใช้เป็นหลักฐานในการแจ้งความดำเนินคดีในตอนท้ายของแต่ละด่าน",
        image: "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/21.png",
        imageCaption: "ระบบตัวเลือกการสนทนา (Choice Branching): การตัดสินใจตอบของผู้เล่นจะส่งผลต่อการได้รับหลักฐานสำคัญ",
        type: "grid",
        items: [
          {
            tag: "BRANCHING LOGIC",
            title: "Choice-Driven Narrative Flow",
            subtitle: "ทางแยกการตัดสินใจ",
            description: "โครงสร้างการตอบแบบแตกแขนง หากผู้เล่นหลงเชื่อจะตกเป็นเหยื่อ แต่หากมีสติจะสามารถต้อนมิจฉาชีพจนมุมได้",
          },
          {
            tag: "DIGITAL EVIDENCE",
            title: "Evidence Pinning System",
            subtitle: "การเก็บรวบรวมหลักฐานดิจิทัล",
            description: "ระบบปักหมุดข้อความที่เข้าข่ายความผิดทางกฎหมาย เช่น สลิปโอนเงินปลอม, บัญชีธนาคารปลายทาง, และข้อความข่มขู่",
          },
          {
            tag: "CRITICAL THINKING",
            title: "Red Flag Detection Triggers",
            subtitle: "จุดสังเกตความผิดปกติ",
            description: "กระตุ้นให้ผู้เล่นฉุกคิดเมื่อเจอข้อความเร่งรัดเวลา ข้อเสนอที่ผลตอบแทนดีเกินจริง หรือการปฏิเสธวิดีโอคอล",
          },
          {
            tag: "CONSEQUENCE",
            title: "Dynamic Feedback Loops",
            subtitle: "ผลลัพธ์ที่สะท้อนการตัดสินใจ",
            description: "ทุกการตัดสินใจจะให้คะแนนไหวพริบและแสดงข้อคิดทางกฎหมายทันที เพื่อเสริมสร้างความเข้าใจอย่างถูกต้อง",
          },
        ],
      },
      {
        badge: "03 UNITY ARCHITECTURE & TESTING",
        title: "Unity 2D Mobile Engine & NSC 24 Evaluation",
        subtitle: "การพัฒนาเอนจินเกมด้วย Unity C# และการทดสอบประเมินผลสัมฤทธิ์ทางการเรียนรู้",
        content: "เกมถูกพัฒนาบน Unity Engine เพื่อให้สามารถ Export เป็นไฟล์ APK ติดตั้งบนแท็บเล็ตและสมาร์ตโฟน Android ได้อย่างลื่นไหล ตัวละครและกราฟิก UI ทั้งหมดถูกวาดขึ้นในสไตล์การ์ตูน 2D ด้วย Adobe Illustrator และ Photoshop\n\nทีมงานได้นำเกมไปทดสอบกับกลุ่มตัวอย่างนักเรียนระดับมัธยมศึกษาตอนต้น และทำการวัดผลก่อน-หลังการเล่น (Pre-test / Post-test) พบว่ากลุ่มตัวอย่างมีความรู้ความเข้าใจในข้อกฎหมายและวิธีการรับมือมิจฉาชีพเพิ่มขึ้นอย่างมีนัยสำคัญทางสถิติ พร้อมทั้งได้ระดับความพึงพอใจต่อสื่อการเรียนรู้ในระดับ 'มากที่สุด'",
        image: "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/25.png",
        imageCaption: "หน้าสรุปคดีและการประเมินผลการเรียนรู้: แสดงหลักฐานที่รวบรวมได้สำเร็จและบทสรุปโทษตามกฎหมาย",
        type: "cards",
        items: [
          {
            tag: "ENGINE",
            title: "Unity 2D C# Architecture",
            subtitle: "สถาปัตยกรรมเกม Visual Novel",
            description: "พัฒนาระบบ Dialogue Manager, Inventory หลักฐาน, และระบบบันทึกสถานะด่านด้วยภาษา C# ใน Unity",
          },
          {
            tag: "VECTOR ART",
            title: "Illustrator 2D Assets",
            subtitle: "งานภาพเวกเตอร์สดใส",
            description: "ออกแบบตัวละครมิจฉาชีพและเหยื่อให้เข้าถึงกลุ่มเป้าหมายวัยรุ่น ลดความตึงเครียดของเนื้อหากฎหมาย",
          },
          {
            tag: "USER EVALUATION",
            title: "Pre-Test & Post-Test Impact",
            subtitle: "ผลสัมฤทธิ์ทางการเรียนรู้เพิ่มขึ้น",
            description: "คะแนนทดสอบความรู้กฎหมายของกลุ่มตัวอย่างเพิ่มขึ้นอย่างชัดเจนหลังผ่านการเล่นเกมจำลองสถานการณ์",
          },
          {
            tag: "NSC MILESTONE",
            title: "National Software Contest",
            subtitle: "เวทีประกวดซอฟต์แวร์ระดับชาติ",
            description: "เป็นโปรเจกต์จุดประกายในการนำทักษะการเขียนโปรแกรมมาแก้ปัญหาและรับใช้สังคมตั้งแต่ระดับมัธยมศึกษา",
          },
        ],
      },
    ],
    result: "ส่งผลงานเข้าประกวดการแข่งขันพัฒนาโปรแกรมคอมพิวเตอร์แห่งประเทศไทย ครั้งที่ 24 (NSC 24 รหัส 24p21e0061) และผลการทดสอบ Pre-test/Post-test ในกลุ่มตัวอย่างแสดงให้เห็นถึงความตระหนักรู้ต่อภัยไซเบอร์ที่เพิ่มขึ้นอย่างมีนัยสำคัญ",
    gallery: [
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/previewDetectcheat.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/19.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/20.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/21.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/22.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/23.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/24.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/25.png",
      "/images/Project/%E0%B8%AA%E0%B8%B7%E0%B8%9A-%E0%B8%A5%E0%B9%88%E0%B8%B2-%E0%B9%82%E0%B8%81%E0%B8%87%20(DETEC-CHEAT)/26.png",
    ],
  },
  {
    slug: "criminal-mind",
    title: "ห้วงลึกภายในจิตใจ (Criminal Minds)",
    category: "game-interactive",
    tracks: ["uxui"],
    role: "Systems Developer & Narrative Support (NSC 25)",
    keyMetric: "3 Forensic Mini-Games · 3 Evidence-Driven Endings",
    architecture: "Unity C# investigation mechanics combining fingerprint matching, serology lab diagnostics, micro-expression interviews, and evidence correlation.",
    decisions: [
      {
        decision: "Calculate court verdicts strictly from objective forensic evidence collected",
        rationale: "Demonstrates due-process and presumption-of-innocence principles through player consequences.",
      },
    ],
    verification: [
      "Second Round Qualifier in National Software Contest (NSC 25, code 25p21e0082)",
    ],
    thumbnail: "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/preview-gallery.png",
    heroImage: "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/preview-gallery.png",
    date: "2023",
    tags: ["Unity", "Procreate", "NSC 25", "Forensics", "Detective RPG"],
    techStack: ["Unity", "Procreate", "C#"],
    summary: "โปรแกรมสวมบทบาทการทำงานของตำรวจพิสูจน์หลักฐานและสืบสวน เพื่อสอบสวนหาความจริงโดยยึดหลักนิติธรรมและความเป็นธรรมแก่ผู้ต้องหา ส่งเข้าประกวดการแข่งขัน NSC 25",
    problem: "ปัญหามิจฉาทิฐิหรือการปฏิบัติที่ไม่เหมาะสมของเจ้าหน้าที่ต่อผู้ต้องหาในชีวิตจริง และการขาดความรู้ความเข้าใจเกี่ยวกับกระบวนการพิสูจน์หลักฐานทางนิติวิทยาศาสตร์",
    process: "เขียนบทคดีธุรกิจ -> ออกแบบตัวละคร 2D ใน Procreate -> พัฒนามินิเกม (ตรวจรอยนิ้วมือ, ตรวจกรุ๊ปเลือด) -> สรุปคดีและตัดสินผู้กระทำความผิดตามหลักฐาน",
    highlights: [
      { label: "Competition", value: "NSC 25", detail: "25th National Software Contest (Code: 25p21e0082)" },
      { label: "Forensic Mini-Games", value: "3 Scientific Modules", detail: "Fingerprint dusting, ABO blood grouping, and interrogation polygraph" },
      { label: "Ethical Core", value: "Presumed Innocent", detail: "Advocacy for fair trial rights and elimination of coerced confessions" },
      { label: "Artwork & Engine", value: "Unity + Procreate", detail: "Custom hand-drawn character expressions and crime scene backgrounds" },
    ],
    sections: [
      {
        badge: "01 FORENSIC FOUNDATIONS",
        title: "Scientific Crime Scene Investigation & Due Process",
        subtitle: "การจำลองการทำงานของตำรวจพิสูจน์หลักฐานบนหลักนิติวิทยาศาสตร์และการคุ้มครองสิทธิมนุษยชน",
        content: "โครงงานแข่งขัน NSC ครั้งที่ 25 (รหัส 25p21e0082) ต่อยอดจากภาคแรกด้วยการยกระดับสู่เกมสืบสวนสอบสวนเชิงลึก (Detective & Forensic Visual Novel) โดยมีจุดยืนทางจริยธรรมที่สำคัญคือหลัก 'สันนิษฐานไว้ก่อนว่าผู้ต้องหาเป็นผู้บริสุทธิ์' (Presumption of Innocence)\n\nผู้เล่นรับบทเป็นเจ้าหน้าที่พิสูจน์หลักฐานและพนักงานสอบสวนในคดีฆาตกรรมและการทุจริตในแวดวงธุรกิจ โดยต้องเข้าตรวจสถานที่เกิดเหตุ เก็บรวบรวมวัตถุพยานอย่างเป็นระบบตามห่วงโซ่การคุ้มครองพยานหลักฐาน (Chain of Custody) เพื่อป้องกันการปนเปื้อนหรือการยัดข้อหา",
        image: "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/27.png",
        imageCaption: "การสำรวจสถานที่เกิดเหตุ (Crime Scene Investigation): ตรวจค้นวัตถุพยานและร่องรอยในห้องทำงานผู้บริหาร",
        type: "cards",
        items: [
          {
            tag: "ETHICAL CORE",
            title: "Presumption of Innocence",
            subtitle: "สันนิษฐานว่าเป็นผู้บริสุทธิ์",
            description: "ห้ามตั้งธงปรักปรำผู้ต้องสงสัยก่อนมีหลักฐานวิทยาศาสตร์ยืนยัน เพื่อสะท้อนการสอบสวนที่ยึดหลักนิติธรรม",
          },
          {
            tag: "CRIME SCENE",
            title: "Chain of Custody Protocol",
            subtitle: "การเก็บรักษาวัตถุพยาน",
            description: "บันทึกตำแหน่ง ถ่ายภาพหลักฐาน และใส่ถุงเก็บพยานอย่างระมัดระวังเพื่อไม่ให้หลักฐานเสียหายในชั้นศาล",
          },
          {
            tag: "BUSINESS CASE",
            title: "Corporate Conspiracy Plot",
            subtitle: "คดีความซับซ้อนเชิงธุรกิจ",
            description: "วางโครงเรื่องคดีความที่มีผู้ต้องสงสัยหลายคน แต่ละคนมีแรงจูงใจทางการเงินและความสัมพันธ์ที่ซ่อนเร้น",
          },
          {
            tag: "EMPATHY",
            title: "Investigative Interviewing",
            subtitle: "การสอบปากคำเชิงจิตวิทยา",
            description: "ใช้เทคนิคการพูดคุยที่เคารพศักดิ์ศรีความเป็นมนุษย์ หลีกเลี่ยงการบีบคั้นหรือใช้กำลังเพื่อเค้นความจริง",
          },
        ],
      },
      {
        badge: "02 FORENSIC MINI-GAMES",
        title: "Interactive Lab Diagnostics: Fingerprints, Blood & Polygraph",
        subtitle: "มินิเกมห้องปฏิบัติการทางนิติวิทยาศาสตร์: ตรวจลายนิ้วมือแฝง กรุ๊ปเลือด และจับเท็จ",
        content: "เพื่อสร้างความสนุกและให้ความรู้เชิงวิทยาศาสตร์ เกมได้พัฒนามินิเกม 3 รูปแบบในห้องแล็บ:\n\n1. มินิเกมปัดฝุ่นผงลายนิ้วมือ (Latent Fingerprint Dusting): ใช้แปรงปัดหาลายนิ้วมือแฝงบนแก้วน้ำและตู้เซฟ จากนั้นนำมาสแกนเทียบจุดตัด (Minutiae Points)\n2. มินิเกมตรวจคราบเลือด (ABO Blood Typing): หยดน้ำยาแอนติบอดี A, B เพื่อสังเกตการตกตะกอนของเม็ดเลือด\n3. มินิเกมสอบสวนจับพิรุธ (Cognitive Interrogation): สังเกตภาษากาย อัตราการเต้นของหัวใจ และจับความขัดแย้งในคำให้การของผู้ต้องสงสัย",
        image: "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/32.png",
        imageCaption: "ห้องปฏิบัติการนิติวิทยาศาสตร์: มินิเกมตรวจพิสูจน์ลายนิ้วมือและคราบเลือดเพื่อหาความเชื่อมโยงกับผู้ต้องสงสัย",
        type: "grid",
        items: [
          {
            tag: "MINI-GAME 1",
            title: "Fingerprint Minutiae Match",
            subtitle: "ตรวจลายนิ้วมือแฝง",
            description: "เทียบเคียงจุดสันนูน (Ridge Endings) และจุดแตกกิ่ง (Bifurcations) เพื่อยืนยันตัวบุคคลที่อยู่ในห้องเกิดเหตุ",
          },
          {
            tag: "MINI-GAME 2",
            title: "Serology & Blood Grouping",
            subtitle: "การตรวจคราบเลือดทางวิทยาศาสตร์",
            description: "ใช้สารลูมินอลตรวจหารอยเลือดที่ถูกเช็ดทำความสะอาด และวิเคราะห์กลุ่มเลือดเพื่อตัดผู้บริสุทธิ์ออกจากวงสืบสวน",
          },
          {
            tag: "MINI-GAME 3",
            title: "Micro-Expression Analysis",
            subtitle: "การวิเคราะห์สีหน้าและภาษากาย",
            description: "สังเกตความลังเล แววตา และสัญญาณชีพขณะสอบถามคำถามสำคัญเพื่อค้นหาว่ากำลังปกปิดสิ่งใด",
          },
          {
            tag: "DEDUCTION",
            title: "Evidence Correlation Board",
            subtitle: "กระดานโยงเบาะแสคดี",
            description: "ผู้เล่นลากเส้นเชื่อมโยงไทม์ไลน์ วัตถุพยาน และพยานบุคคล เพื่อสรุปรูปคดีก่อนยื่นขอหมายจับ",
          },
        ],
      },
      {
        badge: "03 ETHICAL TRIAL CONCLUSION",
        title: "Multiple Endings Grounded in Objective Evidence",
        subtitle: "ระบบฉากจบหลายแบบที่คำนวณจากความเที่ยงธรรมและหลักฐานวิทยาศาสตร์ของผู้เล่น",
        content: "จุดเด่นของบทสรุปเกมคือ 'ไม่มีการเฉลยแบบสำเร็จรูป' ผลลัพธ์ของคดีจะขึ้นอยู่กับหลักฐานที่ผู้เล่นรวบรวมได้จริง:\n\n- หากผู้เล่นเร่งรีบจับกุมโดยไร้หลักฐานรองรับ ศาลจะยกฟ้องและเกิดตราบาปต่อผู้บริสุทธิ์\n- หากผู้เล่นสืบสวนด้วยหลักวิทยาศาสตร์และยึดมั่นในจริยธรรม จะสามารถเปิดโปงผู้บงการตัวจริงและอำนวยความยุติธรรมให้แก่เหยื่อได้อย่างสมบูรณ์แบบ\n\nงานภาพทั้งหมดถูกวาดด้วยมือใน Procreate ถ่ายทอดอารมณ์ความสับสน ความหวาดกลัว และความมุ่งมั่นของตัวละครได้อย่างเข้าถึงอารมณ์",
        image: "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/36.png",
        imageCaption: "บทสรุปและการตัดสินคดีในชั้นศาล: ผลลัพธ์คำพิพากษาจะเปลี่ยนไปตามความเที่ยงธรรมและหลักฐานที่ผู้เล่นส่งฟ้อง",
        type: "cards",
        items: [
          {
            tag: "MULTIPLE ENDINGS",
            title: "3 Distinct Verdicts",
            subtitle: "ฉากจบ 3 รูปแบบตามหลักฐาน",
            description: "ฉากจบขึ้นอยู่กับว่าผู้เล่นจับแพะ ปล่อยคนผิดลอยนวล หรือสามารถส่งผู้กระทำความผิดตัวจริงเข้าสู่กระบวนการยุติธรรม",
          },
          {
            tag: "PROCREATE ART",
            title: "Emotional Character Expressions",
            subtitle: "งานวาดภาพอารมณ์ตัวละคร",
            description: "ออกแบบสีหน้าของตัวละครมากกว่า 30 แบบเพื่อถ่ายทอดความรู้สึกกดดันในการถูกสอบสวนได้อย่างสมจริง",
          },
          {
            tag: "LEGAL IMPACT",
            title: "Human Rights Awareness",
            subtitle: "สร้างความตระหนักเรื่องสิทธิผู้ต้องหา",
            description: "ช่วยให้ผู้เล่นเข้าใจว่าทำไมกฎหมายจึงต้องคุ้มครองสิทธิของผู้ต้องหา และทำไมหลักฐานนิติวิทยาศาสตร์จึงสำคัญ",
          },
          {
            tag: "TEAM RESPONSIBILITY",
            title: "Developer & Mechanics Support",
            subtitle: "บทบาทหน้าที่ในทีม 3 คน",
            description: "รับผิดชอบงานโค้ดระบบ Mini-games, ตรรกะการเชื่อมโยงหลักฐานใน Unity C#, และช่วยจัดทำเอกสารข้อเสนอโครงการ",
          },
        ],
      },
    ],
    result: "ส่งผลงานเข้าประกวด NSC ครั้งที่ 25 (รหัส 25p21e0082) โดยจำลองมินิเกมตรวจพิสูจน์หลักฐาน 3 รูปแบบและระบบฉากจบ 3 เส้นทางที่ยึดหลักนิติธรรมอย่างสมบูรณ์แบบ",
    gallery: [
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/preview-gallery.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/27.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/29.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/30.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/31.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/32.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/33.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/34.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/35.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/36.png",
      "/images/Project/%E0%B8%AB%E0%B9%89%E0%B8%A7%E0%B8%87%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%A0%E0%B8%B2%E0%B8%A2%E0%B9%83%E0%B8%99%E0%B8%88%E0%B8%B4%E0%B8%95%E0%B9%83%E0%B8%88%20(Criminal%20Minds)/37.png",
    ],
  },
  {
    slug: "there-there-my-dear",
    title: "ขวัญเอ้ย ขวัญมา (There, There, My Dear)",
    category: "game-interactive",
    tracks: ["fullstack", "qa", "uxui"],
    role: "Game Systems Architect, Save/Flow & QA Engineer",
    keyMetric: "11 Scenes · 42 Cards · Event-Driven C# · Batch-Mode QA",
    architecture: "Unity 6 (6000.3.19f1 URP) decoupled across 6 C# namespaces (GameFlow, CardEngine, MapEngine, EventEngine, ShopEngine, EditorTools) coordinated via GameFlowManager and C# events, with RunState.Current as single source of truth.",
    decisions: [
      {
        decision: "Enforce event-driven C# hooks and RunState.Current single source of truth",
        rationale: "Prevents tight coupling across 11 build scenes and keeps combat, shop, rest, and map states synchronized without polling.",
      },
      {
        decision: "Persist shop stock, randomized rewards, and Meru rest usage to JSON immediately",
        rationale: "Eliminates save-scumming exploits on exit/reload, verified by automated SaveExploitTests.",
      },
      {
        decision: "Build all scenes and assets via deterministic Editor SetupTools (-executeMethod)",
        rationale: "Avoids hand-editing fragile Unity YAML and enables reproducible headless CI compilation and smoke testing.",
      },
    ],
    verification: [
      "AutomatedCombatFlowTest & AutomatedRunFlowTest batch-mode smoke runs across New Game -> Story -> Map -> Boss -> Victory/Defeat",
      "NUnit EditMode tests (EndTurnButtonTests, KeywordGlossaryTests, VictoryAndMapVisualTests, SettingsTests, SaveExploitTests)",
      "Player accessibility settings supporting Reduce Motion, adjustable text speed (0.5x to instant), and Thai SDF glyph baking checks",
    ],
    thumbnail: "/projects/there-there-my-dear/play_07_combat_board.jpg",
    heroImage: "/projects/there-there-my-dear/play_01_mainmenu.jpg",
    date: "2026",
    tags: ["Unity 6", "C# Event Architecture", "Deck-Building Roguelike", "Automated QA", "Reduce Motion A11y", "KMITL IT"],
    techStack: ["Unity 6 (6000.3.19f1 URP)", "C#", "ScriptableObjects", "Newtonsoft JSON", "NUnit EditMode", "Unity Batch-Mode CLI", "AudioMixer"],
    summary:
      "Thai-horror deck-building roguelike developed in Unity 6 for KMITL's Introduction to Game Design and Development course. Combines white-magic Merit (กุศล) and black-magic Corruption (มลทิน) card dual-resource combat with Thai cultural locations (เมรุ, วัด, ศาลตายาย, กองของเซ่น), backed by modular C# event architecture, anti-save-scum JSON persistence, and automated batch-mode QA suites.",
    problem:
      "Multi-scene roguelike games quickly suffer from state drift, save-scumming exploits, broken scene references, and inaccessible text/motion effects when teams edit Unity scenes manually without automated verification.",
    process:
      "Designed decoupled C# namespaces (GameFlow, CardEngine, MapEngine, EventEngine, ShopEngine) -> centralized RunState.Current JSON persistence -> built deterministic Editor SetupTools callable via CLI -executeMethod -> implemented accessibility settings (Reduce Motion, text speed, audio mixer dB mapping) -> verified full run loops with Play Mode smoke tests and NUnit EditMode tests.",
    result:
      "Delivered: 11-scene playable Windows build featuring 42 ScriptableObject cards, multi-phase boss encounter, Visual Novel intro/ending engine, and deterministic scene setup tools.\nEngineering Quality: Full combat and run smoke automation, anti-save-scum test coverage, and baked Thai SDF font atlases.",
    highlights: [
      { label: "Build Scenes", value: "11", detail: "MainMenu to Victory & Ending" },
      { label: "Card Catalog", value: "42", detail: "ScriptableObjects (Merit & Corruption)" },
      { label: "Namespaces", value: "6+", detail: "Decoupled C# Event Bus" },
      { label: "QA Automation", value: "Batch + NUnit", detail: "Combat, Run & Save-Exploit Tests" },
    ],
    sections: [
      {
        badge: "00 ARCHITECTURE",
        title: "Decoupled C# Event Architecture & Single Source of Truth",
        subtitle: "6 runtime namespaces coordinated by GameFlowManager across 11 Unity scenes",
        content:
          "Instead of polling or tightly coupling UI buttons to combat math, every system publishes C# events (CombatManager.OnCombatEnded, OnMeritChanged, OnCorruptionChanged, MapManager.OnNodeEntered). GameFlowManager bootstraps before the first scene load and subscribes cleanly on every scene transition, while RunState.Current owns Khwan (HP), deck card IDs, incense currency, and resume checkpoints.",
        image: "/projects/there-there-my-dear/editor_07_combat.png",
        imageCaption: "Unity Editor Combat Scene hierarchy and inspector setup for decoupled managers",
        type: "cards",
        items: [
          {
            tag: "STATE",
            title: "RunState & Anti-Save-Scum",
            metrics: "run_save.json",
            description: "Writes shop stock, rolled reward cards, and Meru upgrade usage immediately on every state change so reloading cannot re-roll RNG.",
          },
          {
            tag: "COMBAT",
            title: "Merit vs. Corruption Engine",
            metrics: "42 Cards",
            description: "Balances White School (Merit up to 6) and Black School (Corruption backfire risk) cards through EffectResolver and EnemyStateMachine.",
          },
          {
            tag: "TOOLING",
            title: "Scripted Scene SetupTools",
            metrics: "-executeMethod",
            description: "Rebuilds MainMenu, Meru, Reward, Event, and Shop scenes via C# editor scripts rather than hand-editing brittle YAML files.",
          },
        ],
      },
      {
        badge: "01 GAMEPLAY LOOP",
        title: "Cultural Roguelike Loop: Story, Map Nodes & Boss Phases",
        subtitle: "Thai horror atmosphere translated into tactical node decisions",
        content:
          "Players begin with a 10-page Visual Novel sequence (including a playable tutorial fight on page 5), then navigate a branching procedural map across Minor Enemies, Event nodes (หมอกดำ), Offering treasures (กองของเซ่น), Shop (ศาลตายาย), Meru card upgrades, Temple healing (วัด), and a two-phase Boss encounter.",
        image: "/projects/there-there-my-dear/play_05_map.jpg",
        imageCaption: "Branching procedural map with Thai horror node locations",
        type: "grid",
        items: [
          {
            tag: "COMBAT",
            title: "3D Card Board & Keyword Glossary",
            description: "Clear visual feedback for blocked cards, turn banners, and inspectable card book collection across runs.",
          },
          {
            tag: "PROGRESSION",
            title: "Meru, Temple & Spirit Shop",
            description: "Meaningful trade-offs between upgrading cards at Meru, healing at Temple (+5 max Khwan when full), or buying blessings with incense.",
          },
        ],
      },
      {
        badge: "02 QUALITY & A11Y",
        title: "Automated Batch-Mode QA & Player Accessibility",
        subtitle: "CLI-runnable verification and player comfort controls",
        content:
          "Verified game stability through headless Unity CLI batch-mode smoke tests (AutomatedCombatFlowTest, AutomatedRunFlowTest) alongside NUnit EditMode suites covering settings persistence, keyword glossaries, end-turn states, and save-exploit prevention. Settings include Reduce Motion, 4 text speed presets (0.5x to instant), logarithmic AudioMixer dB controls, and display-change countdown confirmation.",
        image: "/projects/there-there-my-dear/play_14_boss.jpg",
        imageCaption: "Boss encounter verified in 1920x1080 automated Play Mode smoke run",
        type: "callout",
      },
    ],
    gallery: [
      "/projects/there-there-my-dear/play_01_mainmenu.jpg",
      "/projects/there-there-my-dear/play_05_map.jpg",
      "/projects/there-there-my-dear/play_07_combat_board.jpg",
      "/projects/there-there-my-dear/play_08_meru.jpg",
      "/projects/there-there-my-dear/play_10_shop.jpg",
      "/projects/there-there-my-dear/play_14_boss.jpg",
      "/projects/there-there-my-dear/play_15_victory_1.jpg",
      "/projects/there-there-my-dear/play_16_cardbook.jpg",
      "/projects/there-there-my-dear/editor_07_combat.png",
    ],
  },
];

/* Display order: UX/UI & Product -> Software & QA -> AI & Agents -> Game & Interactive */
const categoryOrder: ProjectCategory[] = ["uxui-product", "software-qa", "ai-systems", "game-interactive"];

export const projects: Project[] = [...projectEntries].sort(
  (a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category),
);
