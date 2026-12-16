export type ResumeTrack = "swe-qa" | "ai-solution" | "uxui-product";

/** One PDF per track, and the projects shown first on /resume for it. */
export const resumeTracks: { key: ResumeTrack; label: string; pdf: string; projects: string[] }[] = [
  {
    key: "swe-qa",
    label: "Software & QA",
    pdf: "/resumes/Resume_Thanatpat_Promthong_SWE_QA_2027.pdf",
    projects: ["pilot-shortlink", "contextforge", "lorcana-cloud-playlab"],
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
    label: "Experience Design",
    items: [
      "User Flow",
      "User Journey",
      "Information Architecture",
      "Wireframing",
      "Interactive Prototyping",
      "User Interviews",
      "Usability Testing",
      "UX Writing",
      "WCAG Accessibility",
      "Apple HIG",
    ],
  },
  {
    label: "Design Tools",
    items: ["Figma (Auto Layout, Variables, Components)", "FigJam", "Adobe Photoshop", "Adobe Illustrator", "Canva"],
  },
  {
    label: "Design Systems & Front-end",
    items: ["Design Tokens", "Component Guidelines", "HTML/CSS", "Tailwind CSS", "React", "Next.js", "TypeScript", "Git/GitHub"],
  },
  {
    label: "Collaboration & Strategy",
    items: [
      "Stakeholder Presentation",
      "Requirement Discussions with BA and Developers",
      "Customer Journey Mapping (O2O)",
      "SCQ Problem Framing",
      "Agile Sprint Planning",
    ],
  },
  {
    label: "AI & Automation",
    items: ["Claude Code", "Model Context Protocol (MCP)", "Prompt Engineering", "Python Scripting"],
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
    name: "Business Case Competitor — NOSE TEA 'Sip to Scale' 2026",
    detail: "Formulated 30-day celebrity-free O2O growth strategy and ฿1.8M financial feasibility model for premium tea brand",
    year: "2026",
  },
  {
    name: "LINE Developers University Workshop 2025",
    detail: "Hands-on conversational AI development using Dialogflow and LINE Messaging API by LINE Developers Thailand",
    year: "2025",
  },
  {
    name: "Game Business Workshop (เล่น..ให้เป็นเรื่อง ธุรกิจ)",
    detail: "Intensive 4-day workshop applying game mechanics and gamification frameworks to corporate business strategy",
    year: "2025",
  },
  {
    name: "NSC 2022 — Final Round Finalist",
    detail: "National Software Contest — Learning Mobile Application \"Detectcheat\" made with Unity engine learning how to respond to online fraud",
    year: "2022",
  },
  {
    name: "NSC 2023 — Second Round Finalist",
    detail: "National Software Contest — Computer game \"CriminalMind\" made with Unity engine",
    year: "2023",
  },
];
