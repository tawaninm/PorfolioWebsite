import type { Project } from "../projects.ts";

export const contextforge: Project = {
  // Facts: ContextForge origin/main CASE_STUDY.md, README.md and docs/SLIDE_SCRIPT.md; registry counts read from the live site on 2026-12-16
  slug: "contextforge",
  title: "ContextForge: A Reviewed Registry for MCP Servers and AI Skills",
  category: "software-qa",
  tracks: ["fullstack", "ai", "qa"],
  role: "Solo course project: scope, API and data decisions, final approval · built with AI coding agents",
  team: "Solo, with AI coding agents",
  myPart: ["Proposed the project and its scope", "Decided on the API, the data model and the review rules", "Reviewed trial runs, approved items and presented it to the course"],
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
    "/projects/contextforge/server-page.webp",
    "/projects/contextforge/skills.webp",
    "/projects/contextforge/server-mobile.webp",
    "/projects/contextforge/scan-result.webp",
    "/projects/contextforge/review.webp",
    "/projects/contextforge/admin.webp",
    "/projects/contextforge/cart.webp",
    "/projects/contextforge/config.webp",
  ],
  liveUrl: "https://contextforge-seven.vercel.app",
  githubUrl: "https://github.com/I-have-no-Enemy/ContextForge-",
};
