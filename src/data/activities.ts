// Activities data - Thanatpat Promthong

export type ActivityType = "camp" | "workshop" | "hackathon" | "training" | "volunteer" | "work";

export interface Activity {
  id: string;
  name: string;
  type: ActivityType;
  date: string;
  description: string;
  organizer: string;
  image?: string;
  imagePosition?: string;
}

export const activities: Activity[] = [
  // ── Camps ────────────────────────────────────────────────
  {
    id: "itcamp22",
    name: "ITCAMP 22 | The Auspicious Jamboree",
    type: "camp",
    date: "29 Apr - 2 May 2026",
    description: "Took part in ITCAMP 22 under the theme The Auspicious Jamboree, an IT skills camp at the School of Information Technology, KMITL. Joined activities and workshops with senior students and classmates.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/ITCAMP 22 The Auspicious Jamboree.jpg",
  },
  {
    id: "itcamp21",
    name: "ITCAMP 21 | The Glacial Horizon",
    type: "camp",
    date: "28 Apr - 1 May 2025",
    description: "Joined ITCAMP 21 under the theme The Glacial Horizon, a 4-day, 3-night IT camp. Practiced teamwork, design, and building a tech project with guidance from senior students.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/ITCAMP 21 The Glacial Horizon.jpg",
  },
  {
    id: "tobelt68",
    name: "TobelT'68 | The Golden Mist",
    type: "camp",
    date: "9, 10, 16, 17 Nov 2024",
    description: "Joined TobelT'68, a 4-day freshman orientation camp at the School of Information Technology, KMITL, under the theme The Golden Mist. Built connections and adjusted to university life with first-year classmates.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/TobelT68 The Golden Mist.jpg",
  },
  {
    id: "altv-camp",
    name: "Dream Mission Show (ALTV)",
    type: "camp",
    date: "2023",
    description: "Appeared on the Dream Mission TV show broadcast on ALTV. Joined design and technology workshops with Daydev at DPU University.",
    organizer: "DPU University & Daydev",
    image: "/images/ACTIVITIES/altv-camp.webp",
  },

  // ── Workshops ─────────────────────────────────────────────
  {
    id: "openhouse2025",
    name: "IT Openhouse 2025 - Roblox Journey Workshop",
    type: "workshop",
    date: "28 - 29 Nov 2025",
    description: "Served as Project Head for the Roblox Training program at IT Openhouse 2025. Designed the curriculum, selected TA and TD staff, and led the team teaching hands-on workshops for students interested in games and coding.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/it-openhouse-2025-roblox-workshop.webp",
  },
  {
    id: "game-biz-workshop",
    name: "Game Business Workshop: Turning Play into Business",
    type: "workshop",
    date: "6, 13, 20, 21 Dec 2025",
    description: "Completed a 4-day workshop on applying games to real business work. Learned gamification and game design for organizations, and practiced designing game mechanics that meet business goals.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/game-business-workshop.jpg",
  },
  {
    id: "line-dev-workshop",
    name: "LINE Developers University Workshop 2025",
    type: "workshop",
    date: "20 Sep 2025",
    description: "Joined a hands-on workshop on building a LINE Chatbot with Dialogflow, led by the LINE Developers Thailand team. Learned to build conversational AI connected to the LINE Messaging API.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/LINE Developers University Workshop 2025.jpg",
  },

  // ── Training / TA ─────────────────────────────────────────
  {
    id: "java-ta",
    name: "Java OOP Teaching Assistant",
    type: "training",
    date: "28 Nov 2025 - 13 Mar 2026",
    description: "Worked as a Teaching Assistant for Object-Oriented Programming in Java. Helped the lecturer grade lab work, asked conceptual questions, and helped students understand OOP principles in class.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/Java OOP Teaching Assistant.jpeg",
  },

  // ── Volunteer ─────────────────────────────────────────────
  {
    id: "itgg2024",
    name: "Infotech GateGame ITGG 2024",
    type: "volunteer",
    date: "25 Jul - 9 Aug 2024",
    description: "Volunteered at Infotech GateGame 2024, a game-based freshman welcome event at the School of Information Technology, KMITL. Ran activity stations and helped coordinate the event.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/Infotech GateGame ITGG 2024.jpg",
  },
  {
    id: "openhouse2024",
    name: "IT Ladkrabang Open House 2024",
    type: "volunteer",
    date: "13 - 14 Dec 2024",
    description: "Volunteered at the School of Information Technology, KMITL Open House. Introduced the faculty and degree programs to visiting high school students, staffed the booth, and guided tours of the faculty facilities.",
    organizer: "School of Information Technology, KMITL",
    image: "/images/ACTIVITIES/IT Ladkrabang Open House 2024.jpg",
  },
  {
    id: "kmitl-openhouse2025",
    name: "KMITL Open House 2024 - Dek-D's TCAS Fair",
    type: "volunteer",
    date: "27 - 28 Apr 2025",
    description: "Volunteered at the School of Information Technology, KMITL booth during KMITL Open House at Dek-D's TCAS Fair. Shared program details, answered questions, and advised students and parents on admissions.",
    organizer: "BITEC Bangna",
    image: "/images/ACTIVITIES/kmitl-openhouse-2024-tcas-fair.jpg",
  },

  // ── Work ──────────────────────────────────────────────────
  {
    id: "login-tutor",
    name: "IT & Math Tutor - Login Learning",
    type: "work",
    date: "Sep 2025 - Mar 2026",
    description: "Taught the Godot game engine and mathematics to junior and senior high school students. Mentored competition teams building university application portfolios and advised students on technology study paths.",
    organizer: "Login Learning",
    image: "/images/ACTIVITIES/login-learning-tutor.webp",
  },
  {
    id: "code-genius-tutor",
    name: "Coding Tutor - Code Genius",
    type: "work",
    date: "Feb 2026 - Present",
    description: "Taught basic computer skills to primary school students in group classes in Thai and English, covering Scratch, Python, Micro:bit, Tinkercad 3D design and Roblox.",
    organizer: "Code Genius Emquartier",
    image: "/images/ACTIVITIES/code-genius-tutor.webp",
  },
  {
    id: "phoenix-bibf2025",
    name: "Phoenix Next - Bangkok International Book Fair 2025",
    type: "work",
    date: "27 Mar - 7 Apr 2025",
    description: "Worked as booth staff for Phoenix Next at the Bangkok International Book Fair 2025. Arranged book displays, handled payments, and helped pack down the booth after the event.",
    organizer: "Queen Sirikit National Convention Center",
    image: "/images/ACTIVITIES/Phoenix Next Bangkok International Book Fair 2025  Staff.webp",
    imagePosition: "center 15%",
  },
  {
    id: "phoenix-bookfair2025",
    name: "30th National Book Expo 2025",
    type: "work",
    date: "9 - 19 Oct 2025",
    description: "Worked as booth staff for Phoenix Next at the 30th National Book Expo. Arranged merchandise displays, handled payments, and assisted customers throughout the event.",
    organizer: "Queen Sirikit National Convention Center",
    image: "/images/ACTIVITIES/phoenix-next-bookfair-2025.webp",
    imagePosition: "center 10%",
  },
  {
    id: "luckpim-bookfair",
    name: "Luckpim Book Fair Staff",
    type: "work",
    date: "28 Mar - 8 Apr 2024",
    description: "Worked as booth staff for Luckpim at the Book Fair. Arranged book displays, handled payments, helped customers, and packed down the booth at the end of the event.",
    organizer: "Queen Sirikit National Convention Center",
    image: "/images/ACTIVITIES/Luckpim Book Fair Staff.jpg",
  },
];

export const typeLabel: Record<ActivityType, string> = {
  camp: "Camp",
  workshop: "Workshop",
  hackathon: "Hackathon",
  training: "Training",
  volunteer: "Volunteer",
  work: "Work",
};
