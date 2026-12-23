/**
 * Single source for facts about Tawan: contact, study, internship window, work history.
 * Every page reads from here; tests/unit/profile.test.mjs fails if a fact is typed elsewhere.
 * Facts follow the Master CV, so change that first, then this file, then the PDFs.
 */

export const profile = {
  name: "Thanatpat Promthong",
  thaiName: "ธนัทภัทร พรหมทอง",
  headline: "Software, AI & UX/UI Designer",
  standing: "Third-year",
  termGpa: "3.64",
  gpax: "3.02",
  location: "Lat Krabang, Bangkok 10520",
  phone: "096-876-5392",
  email: "thanatpat.promthong@gmail.com",
  website: "https://thanatpat-portfolio.vercel.app",
  github: "https://github.com/tawaninm",
  linkedin: "https://www.linkedin.com/in/thanatpat-promthong-9084a4212",
  internshipWindow: "6 Apr – 30 Jun 2027",
  internshipTerms: "Full-time internship, 5 days/week",
} as const;

/** "https://www.github.com/x" -> "github.com/x", for links shown as text. */
export const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export interface Education {
  school: string;
  degree: string;
  dates: string;
  /** Card text on /about. */
  summary: string;
  /** Bullets on /resume. Empty means the entry is not listed there. */
  notes: string[];
}

export const education: Education[] = [
  {
    school: "King Mongkut's Institute of Technology Ladkrabang (KMITL)",
    degree: "Bachelor of Science in Information Technology",
    dates: "Aug 2024 – Present",
    summary: "Module: Multimedia & Game Development. Majoring in IT with focus on UX/UI design, and game development.",
    notes: [
      "Relevant coursework: Information System Analysis & Design (A), Server-side Web Development (A), Visual Design Fundamentals (A), Game Design (A), Introduction to Game Design and Development (A), Technopreneurs (A), Human Interface Design (B+), OOP Java (B+), Computer Graphics and Animation (B+), Cloud Computing (B), Database System Concepts (B)",
      "Course projects: ContextForge (Express, PostgreSQL), Disney Lorcana PlayLab (AWS, team of 6), There, There, My Dear (Unity 6, team of 6), EasyDom (Figma, team of 4)",
    ],
  },
  {
    school: "Rayongwittayakom School",
    degree: "Computer Math and Science Program (Wit-com)",
    dates: "2017 – 2023",
    summary: "Participated in national software contests and developed a passion for programming and game development.",
    notes: [],
  },
];

export interface Experience {
  id: string;
  role: string;
  company: string;
  dates: string;
  /** Card text on /about. */
  summary: string;
  /** Bullets on /resume. Empty means the entry is not listed there. */
  achievements: string[];
  tech: string[];
  link?: string;
}

export const experience: Experience[] = [
  {
    id: "gumon",
    role: "User Experience Designer Intern",
    company: "Gumon Technology",
    dates: "Jun – Aug 2026",
    summary:
      "Redesigned the MonsTask UI with my mentor, wrote the V1 to V2 UX/UI requirement document for the Business Analyst, presented user flows, user journeys and a phased work plan to the BA and developers, and set up a 121-token structure and 22-component roadmap for Gumon's first design system.",
    achievements: [
      "Redesigned the UI of MonsTask, a productivity workspace app, together with my mentor, and wrote the UX/UI requirement document (V1 to V2) for the Business Analyst.",
      "Proposed user flows, user journeys and a phased work plan in review sessions with the BA and developers.",
      "Set up the base of Gumon's first design system: a 4-tier token structure (Brand, Alias, Mapped, Responsive) with 121 tokens, a 22-component MVP roadmap and a 16-page Figma file structure.",
      "Discussed with developers which tech stack to use for exporting design tokens from Figma into code.",
    ],
    tech: ["Figma", "User Flow", "User Journey", "UI Redesign", "UX/UI Requirements", "Design Tokens"],
    link: "/projects/gumon-monstask",
  },
  {
    id: "ta-visual-design",
    role: "Teaching Assistant, Visual Design Fundamentals for Interactive Media",
    company: "School of Information Technology, KMITL",
    dates: "Dec 2026 – Apr 2027",
    summary: "Grade theory homework and run Adobe Illustrator lab work.",
    achievements: [
      "Grade theory homework on visual design principles.",
      "Run Adobe Illustrator lab work for the course.",
    ],
    tech: ["Adobe Illustrator", "Visual design", "Grading"],
  },
  {
    id: "ta-oop",
    role: "Teaching Assistant, Object-Oriented Programming (Java)",
    company: "School of Information Technology, KMITL",
    dates: "Nov 2025 – Apr 2026",
    summary:
      "Reviewed weekly lab submissions for 100+ first-year IT students and asked conceptual questions that checked and strengthened their understanding of OOP.",
    achievements: [
      "Reviewed weekly code submissions and gave 1-on-1 feedback to 100+ first-year IT students on OOP principles and debugging.",
      "Ran weekly Q&A sessions that explained software design patterns with simple mental models.",
    ],
    tech: ["Java", "OOP", "Git", "Mentoring"],
  },
  {
    id: "ta-math",
    role: "Teaching Assistant, Mathematics for Information Technology",
    company: "School of Information Technology, KMITL",
    dates: "Jun 2026 – Aug 2026",
    summary: "Graded linear algebra homework for the Mathematics for IT course.",
    achievements: [
      "Graded linear algebra homework, including vector space proofs, against the course solutions.",
    ],
    tech: ["Linear algebra", "Grading"],
  },
  {
    id: "itcamp22",
    role: "Head of Game Workshop (Unreal Engine)",
    company: "ITCAMP 22, School of IT, KMITL",
    dates: "Apr 29 – May 2, 2026",
    summary:
      "Designed the Unreal Engine game development curriculum for high school participants and trained the TA and TD team who ran it.",
    achievements: [
      "Designed the Unreal Engine game development curriculum for high school participants and trained the TA and TD team who ran it.",
    ],
    tech: ["Unreal Engine 5", "Blueprints", "Curriculum Design"],
  },
  {
    id: "openhouse",
    role: "Project Head, Multimedia Roblox Journey Workshop",
    company: "KMITL IT Openhouse 2025",
    dates: "Nov 28 – 29, 2025",
    summary:
      "Led curriculum design, syllabus pitching to faculty, and TA/TD team management for hands-on game development and coding workshops.",
    achievements: [
      "Designed the curriculum for a 2-day Lua coding workshop and presented the syllabus to faculty to get approval and lab resources.",
      "Recruited, trained and led 10+ Teaching Assistants and Technical Directors for 100+ high school participants.",
    ],
    tech: ["Roblox Studio", "Lua", "Curriculum Design", "Team Leadership"],
  },
  {
    id: "code-genius",
    role: "Part-time Coding Teacher",
    company: "Code Genius, EmQuartier",
    dates: "Feb 2026 – Present",
    summary:
      "Teach group classes in computational thinking and programming to primary and secondary school students, in Thai and English, including Tinkercad 3D design and Roblox for children aged 6–12.",
    achievements: [
      "Teach computational thinking and programming to primary and secondary school students in Thai and English, adjusting pace and explanations to each student.",
      "Teach Tinkercad 3D design and Roblox to children aged 6–12.",
    ],
    tech: ["Scratch", "Micro:bit", "Python", "Tinkercad", "Roblox"],
  },
  {
    id: "login-engineering",
    role: "Part-time Tutor, Math, Physics & Game Development",
    company: "Login-Engineering Academy",
    dates: "Sep 2024 – Mar 2026",
    summary:
      "Taught mathematics, physics and game development with Godot to junior and senior high school students, and supervised their projects for the National Software Contest and university application portfolios.",
    achievements: [
      "Taught mathematics, physics and game development with Godot to junior and senior high school students.",
      "Supervised student projects for the National Software Contest (NSC) and university application portfolios.",
    ],
    tech: ["Godot Engine", "Mathematics", "Physics"],
  },
  {
    id: "phoenix-next",
    role: "Part-time Book Fair Staff",
    company: "Phoenix Next",
    dates: "2025",
    summary:
      "Worked as booth staff responsible for preparing and arranging book displays. Managed cashier duties, processed payments, and assisted with booth teardown at the end of the event.",
    achievements: [],
    tech: [],
  },
  {
    id: "luckpim",
    role: "Part-time Book Fair Staff",
    company: "Luckpim",
    dates: "2024",
    summary:
      "Worked as booth staff responsible for preparing and arranging book displays. Managed cashier duties, processed payments, and assisted with booth teardown at the end of the event.",
    achievements: [],
    tech: [],
  },
];
