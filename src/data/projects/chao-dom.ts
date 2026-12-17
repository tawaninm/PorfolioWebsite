import type { Project } from "../projects.ts";

export const chaoDom: Project = {
  // Facts: TAWAN-OS 05_PROJECTS/UX Portfolio/Assets/Chaodomdetail (User Research, Analysis, Conceptual Design, Detailed Design & Evaluation reports). Participants stay anonymous.
  slug: "chao-dom",
  title: "EasyDom (Chao-dom): iOS Dorm Search for KMITL Students",
  category: "uxui-product",
  tracks: ["uxui"],
  role: "Figma lead, interviewer and usability tester · team of 4",
  team: "4 people",
  myPart: ["Led the Figma design: 9 documented screens", "Helped with the interviews", "Ran usability tests and wrote up the 18 issues"],
  keyMetric: "3 Interviews · 9 Screens · 18 Usability Issues Logged",
  architecture:
    "Five course phases: data gathering, user and task analysis, conceptual design, detailed design, and usability evaluation.",
  decisions: [
    {
      decision: "Show room status next to the dorm name",
      rationale: "Participants contacted dorms listed as available and were told the rooms were already full.",
    },
    {
      decision: "Mark dorms and contact channels that have been verified",
      rationale: "Listings were out of date and some contacts did not answer, so students went to the dorms to check.",
    },
    {
      decision: "Compare two dorms side by side",
      rationale: "Deposit, water and electricity costs decide the real price, and listings often leave them out.",
    },
  ],
  verification: [
    "Think-aloud usability tests with 3 second-year IT students",
    "5 task cards per session, 18 issues logged by screen",
  ],
  thumbnail: "/projects/chao-dom/preview.webp",
  heroImage: "/projects/chao-dom/preview.webp",
  date: "Jan – Mar 2026",
  tags: ["UX Research", "User Interviews", "iOS Design", "Figma", "Usability Testing"],
  techStack: ["Figma", "FigJam", "Apple Human Interface Guidelines", "NotebookLM", "Gemini"],
  summary:
    "An iOS prototype that helps KMITL students find a dorm with an available room. It was a team project for Human Interface Design, from interviews to usability testing.",
  problem:
    "Students who do not get a place in the university dorm have to find a private one. Online listings show old prices and rooms that are already taken, so students end up visiting dorms in person to check.",
  process:
    "3 interviews and observation → persona and experience map → 8 tasks → 9 screens in Figma → usability tests with 3 students → design revised from the findings.",
  result:
    "Delivered: research, analysis and design reports, and a clickable Figma prototype.\nLearned: the tests logged 18 issues, and I revised the design from the findings. The revised version has not had a second round of testing.",
  highlights: [
    { label: "Interviews", value: "3", detail: "First-year KMITL students" },
    { label: "Screens", value: "9", detail: "Documented against iOS guidelines" },
    { label: "Usability tests", value: "3", detail: "Second-year students, 5 tasks each" },
    { label: "Issues logged", value: "18", detail: "Some appeared in more than one session" },
  ],
  sections: [
    {
      badge: "00 ROLES",
      title: "What I did",
      subtitle: "Team of 4 for Human Interface Design, KMITL IT",
      type: "grid",
      items: [
        {
          tag: "Me",
          title: "Design and research",
          description:
            "• Led the Figma design and prototype\n• Interviewed first-year students\n• Ran usability test sessions",
        },
        {
          tag: "Team and AI",
          title: "Shared work",
          description:
            "• Reports, analysis and design reviews were team work\n• NotebookLM helped analyse the test recordings\n• Gemini made the 3D category icons and the persona picture, and helped with the guideline analysis",
        },
      ],
    },
    {
      badge: "01 RESEARCH",
      title: "How students searched for a dorm",
      subtitle: "Three first-year students, interviewed on video",
      type: "cards",
      items: [
        { tag: "Participant 1", title: "Started late", description: "Began the search late and had to decide quickly. Prices and vacancies online did not match what the dorms said." },
        { tag: "Participant 2", title: "Searched for about 3 months", description: "Made a list of almost 10 dorms and visited at weekends. Bad reviews of one dorm affected the choice." },
        { tag: "Participant 3", title: "Lost the university room", description: "Missed the dorm payment round, then needed 2–3 months to find a private room. Several places were already full." },
      ],
    },
    {
      badge: "02 DEFINE",
      title: "Persona and experience map",
      subtitle: "One persona, Nong Fresh, based on the interviews",
      content:
        "We turned the interviews into 8 tasks. They cover search, dorm details, comparison, a wishlist, verified contact, reviews, distance and transport, and reporting a problem.",
      image: "/projects/chao-dom/experience-map-wide.webp",
      imageCaption: "Experience map made by the team (in Thai)",
      type: "text",
    },
    {
      badge: "03 DESIGN",
      title: "Nine screens built on iOS patterns",
      subtitle: "Standard components, so students would not need to learn new controls",
      image: "/images/Project/Chaodom/UI Component Map/4.png",
      imageCaption: "Review screens with their iOS components labelled",
      type: "grid",
      items: [
        { title: "Search and details", description: "Students search by train line, province, campus or area. Each dorm page shows price, photos and room status." },
        { title: "Map and transport", description: "The map shows the dorm, the route and nearby public transport." },
        { title: "Comparison", description: "Two dorms side by side with their costs." },
        { title: "Contact and report", description: "Students contact the owner through listed channels and can report a problem with a listing." },
      ],
    },
    {
      badge: "04 TESTING",
      title: "What the usability tests found",
      subtitle: "Three second-year students thinking aloud through five tasks",
      type: "cards",
      items: [
        { tag: "2 of 3 students", title: "Back button lost the search", description: "Going back from a dorm opened the home screen. Recommended: return to the same results with the search kept." },
        { tag: "2 of 3 students", title: "Comparison was hard to find", description: "One student never saw the button and one did not know where to press. Recommended: a clearer button and panel." },
        { tag: "2 of 3 students", title: "Contact button was missed at first", description: "One scrolled past it, and one took it for a navigation icon. Recommended: combine it with the call button and make it stand out." },
        { tag: "2 of 3 students", title: "Map and transport were overlooked", description: "One did not notice the map, and one did not expect transport information there. Recommended: a clear map button with transport icons." },
      ],
    },
    {
      badge: "05 LIMITS",
      title: "Limits of the study",
      subtitle: "What I would do differently",
      content:
        "• All participants study IT at KMITL, so they may be more used to apps than other students.\n• We did not interview dorm owners, and live room status depends on them updating it.\n• I revised the design after the tests. The revised version still needs a second round of testing.",
      type: "callout",
    },
  ],
  gallery: [
    "/images/Project/Chaodom/App Screens Overview/3.png",
    "/images/Project/Chaodom/App Screens Overview/4.webp",
    "/projects/chao-dom/dorm-detail.webp",
    "/images/Project/Chaodom/App Screens Overview/6.webp",
    "/images/Project/Chaodom/App Screens Overview/7.webp",
    "/projects/chao-dom/compare.webp",
    "/images/Project/Chaodom/App Screens Overview/9.webp",
    "/images/Project/Chaodom/App Screens Overview/10.webp",
    "/images/Project/Chaodom/App Screens Overview/11.webp",
    "/images/Project/Chaodom/UI Component Map/1.png",
    "/images/Project/Chaodom/UI Component Map/2.webp",
    "/projects/chao-dom/dorm-detail-components.webp",
    "/images/Project/Chaodom/UI Component Map/4.png",
    "/projects/chao-dom/persona.webp",
    "/projects/chao-dom/experience-map-wide.webp",
  ],
  liveUrl: "https://www.figma.com/proto/2nTtYi87yFHnPVftJ8BNt6/EasyDom?node-id=0-1&t=lUHessBzTGrR6b5z-1",
  noSource: "A design project: the prototype is in Figma.",
};
