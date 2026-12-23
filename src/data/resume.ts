export type ResumeTrack = "swe-qa" | "ai-solution" | "uxui-product";

/** One PDF per track, and the projects shown first on /resume for it. */
export const resumeTracks: { key: ResumeTrack; label: string; pdf: string; projects: string[] }[] = [
  {
    key: "swe-qa",
    label: "Software & QA",
    pdf: "/resumes/Resume_Thanatpat_Promthong_SWE_QA_2027.pdf",
    projects: ["testdesk", "contextforge", "pilot-shortlink", "lorcana-cloud-playlab"],
  },
  {
    key: "ai-solution",
    label: "AI & Solution",
    pdf: "/resumes/Resume_Thanatpat_Promthong_AI_Solution_2027.pdf",
    projects: ["tawan-os-agent-harness", "contextforge"],
  },
  {
    key: "uxui-product",
    label: "UX/UI & Product",
    pdf: "/resumes/Resume_Thanatpat_Promthong_UXUI_Product_2027.pdf",
    projects: ["gumon-monstask", "chao-dom", "nose-tea-case-competition"],
  },
];

export const skillGroups = [
  {
    label: "Programming languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C#", "SQL", "HTML/CSS"],
  },
  {
    label: "Frameworks and engines",
    items: ["React", "Next.js", "Express", "FastAPI", "Tailwind CSS", "Three.js", "GSAP", "Unity 6", "JavaFX"],
  },
  {
    label: "Databases and cloud",
    items: ["PostgreSQL", "Prisma", "Supabase", "DynamoDB", "AWS (EC2, Lambda, API Gateway, SQS)", "Vercel", "Git/GitHub"],
  },
  {
    label: "Testing",
    items: ["Playwright", "Vitest", "Pytest", "Postman", "axe (WCAG 2.2)", "Contract tests from an OpenAPI file"],
  },
  {
    label: "AI tools",
    items: ["Claude Code", "Antigravity CLI", "Model Context Protocol (MCP)", "OpenAI-compatible API proxies in Python"],
  },
  {
    label: "UX and UI design",
    items: ["Figma (Auto Layout, Variables, Components)", "Design Tokens", "User Flow and Journey", "Wireframes and Prototypes", "User Interviews", "Usability Testing", "Apple HIG", "Photoshop", "Illustrator"],
  },
  {
    label: "Working with a team",
    items: ["Requirements for Business Analysts", "Presenting to stakeholders", "Project planning", "Code review", "Teaching"],
  },
];

export const languages = [
  { lang: "Thai", level: "Native" },
  { lang: "English", level: "Working Proficiency" },
  { lang: "Japanese", level: "Beginner" },
];

export const awards = [
  {
    name: "Google Student Ambassador Thailand",
    detail: "Google Student Ambassador program, Thailand",
    year: "2026",
  },
  {
    name: "Business Case Competitor - NOSE TEA 'Sip to Scale' 2026",
    detail: "30-day campaign plan with a sales projection of THB 1.8 million for a tea brand",
    year: "2026",
  },
  {
    name: "LINE Developers University Workshop 2025",
    detail: "Hands-on conversational AI development using Dialogflow and LINE Messaging API by LINE Developers Thailand",
    year: "2025",
  },
  {
    name: "Game Business Workshop: Turning Play into Business",
    detail: "Intensive 4-day workshop applying game mechanics and gamification frameworks to corporate business strategy",
    year: "2025",
  },
  {
    name: "NSC 2022 - Final Round Finalist",
    detail: "National Software Contest - Learning Mobile Application \"Detectcheat\" made with Unity engine learning how to respond to online fraud",
    year: "2022",
  },
  {
    name: "NSC 2023 - Second Round Finalist",
    detail: "National Software Contest - Computer game \"CriminalMind\" made with Unity engine",
    year: "2023",
  },
];
