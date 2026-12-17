import type { Project } from "../projects.ts";

export const noseTeaCaseCompetition: Project = {
  // Facts: SipToScale-Case-Booklet-2026.pdf, CaseCompettion submitted 30-slide PDF (2026-07-15), presentation_20_slides_head.md, appendix_references.md, Tawan confirmation (2026-12-17)
  slug: "nose-tea-case-competition",
  title: "NOSE TEA Sip to Scale",
  category: "uxui-product",
  tracks: ["uxui"],
  role: "Concept, Marketing Strategy, and Visual Design",
  team: "3 people",
  myPart: [
    "Created the core campaign concept, turning Nose Tea's 45-degree sip angle into a green cheese mustache ritual",
    "Mapped the online-to-offline customer journey across LINE OA, photo booth queue tickets, the store screen, and DIY stickers",
    "Planned the 4-week marketing rollout, Gen Z audience insights, and celebrity-free influencer and UGC loop",
    "Designed the slide deck layout, brand visuals, and kiosk and sticker interface mockups in Canva",
  ],
  keyMetric: "30-Slide Deck · 500,000 THB Cap · 15,000 Projected Cups",
  architecture:
    "Online-to-offline service plan linking social discovery, LINE OA check-in, Booku POS photo queue kiosks, an in-store digital mirror screen, and a separate DIY sticker counter.",
  decisions: [
    {
      decision: "Turn the 45-degree sip angle into a stencil lid ritual",
      rationale:
        "The brief banned celebrities and capped spend at 500,000 THB. Turning Nose Tea's own 45-degree drinking method into a green mustache gave customers a visual moment to film and share on their own.",
    },
    {
      decision: "Move waiting customers to a photo kiosk and a separate DIY counter",
      rationale:
        "Long queues were a store bottleneck. A kiosk photo queue ticket, LINE OA alerts, and a separate 1.5 to 2 sq. m. DIY table with a take-home kit fallback keep the drink bar clear.",
    },
    {
      decision: "Offer 0% to 50% sweetness and stevia options",
      rationale:
        "Gen Z students see cheese tea as a reward after class, but worry about sugar and calories. Lower sweetness choices ease that worry without changing the drink.",
    },
  ],
  verification: [
    "Submitted a 15-page, 30-slide Thai PDF deck (2 slides per page) on Contester.life on 15 July 2026",
    "Checked the plan against the official Sip to Scale case booklet rules: 1-month window, 500,000 THB cap, and no celebrities",
    "Included 4 appendix Q&A slides and 8 cited market and competitor sources",
  ],
  thumbnail: "/images/Project/NoseTea/Banner.jpg",
  heroImage: "/images/Project/NoseTea/1.png",
  date: "Jul 2026",
  tags: ["Case Competition", "Marketing Strategy", "O2O Journey", "Brand Design", "UGC Campaign"],
  techStack: ["Canva", "SCQ Framework", "SWOT Analysis", "O2O Journey Mapping", "Brand CI", "LINE OA & Booku POS Concept"],
  summary:
    "A 30-day online-to-offline marketing campaign built by a 3-person team for the NOSE TEA Sip to Scale 2026 business case competition, under a 500,000 THB cap with no celebrities. The concept, Nosey's 45-Degree Green Mustache DIY Studio, turns long store queues into a 45-degree sip challenge, photo queue tickets, and custom cup stickers.",
  problem:
    "Thailand's bubble and cheese tea market is worth about 26 billion THB across more than 31,000 outlets, so good taste alone no longer keeps buyers loyal. Nose Tea also faced long store queues, lower organic reach on social media, and customer worry about calories, while the brief capped the 1-month campaign at 500,000 THB and banned celebrities.",
  process:
    "Case booklet audit -> competitor map and SWOT -> Gen Z student persona -> 45-degree stencil and DIY concept -> O2O queue and store flow -> team financial model -> 30-slide Canva deck.",
  result:
    "Delivered: a 30-slide competition deck submitted on 15 July 2026, covering market analysis, the 45-degree creative concept, store operations, a 4-week rollout, Q&A defense, and 8 cited sources.\nProjected by the team (not run in stores): 15,000 cups sold, 1,800,000 THB revenue, break-even at 7,576 cups in Week 3, 260% campaign ROI, 55% store gross margin, and 15,000 new LINE OA members.",
  highlights: [
    { label: "Budget cap", value: "500,000 THB", detail: "1-month celebrity-free brief" },
    { label: "Projected break-even", value: "7,576 cups", detail: "Team model, projected Week 3" },
    { label: "Projected revenue", value: "1.8M THB", detail: "Team target of 15,000 cups" },
    { label: "Projected store GP", value: "55%", detail: "Team model at 120 THB per cup" },
  ],
  sections: [
    {
      title: "Who did what on the team",
      content:
        "• I created the campaign concept, planned the marketing rollout and customer journey, and designed the slides and interface mockups.\n• Teammates handled the business calculations: the 500,000 THB spending plan, drink pricing, store gross margin, break-even count, and ROI forecast.\n• Every financial figure on this page is a team projection for the competition, not a live store result.",
      type: "text",
    },
    {
      title: "Market challenge and campaign brief",
      content:
        "Thailand is Southeast Asia's second-largest bubble and cheese tea market at about 26 billion THB. Nose Tea stands out for its New Zealand cream cheese and its promise that every cup is the first cup, yet long store lines and lower social reach make growth harder without heavy ad spend.",
      image: "/images/Project/NoseTea/2.png",
      imageCaption: "Executive summary slide framing the market situation, the 30-day campaign idea, and the team's projected targets (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Market",
          title: "26 billion THB tea market",
          description: "More than 31,000 tea outlets compete across international chains, mass-market shops, and cafes, making loyalty harder to hold.",
        },
        {
          tag: "Bottleneck",
          title: "Long queues and calorie guilt",
          description: "Careful drink prep creates store queues, health-minded buyers hesitate over sugar, and falling social reach raises ad spend.",
        },
        {
          tag: "Brief rules",
          title: "30 days, 500,000 THB, no celebrities",
          description: "The competition asked for measurable awareness and engagement in one month without hiring celebrities.",
        },
        {
          tag: "Target group",
          title: "Gen Z students aged 17 to 24",
          description: "High school and university students find drinks on TikTok and Instagram Reels and collect photo booth strips and custom keychains.",
        },
      ],
    },
    {
      title: "The 45-degree green mustache ritual",
      content:
        "Nose Tea teaches buyers to tilt the cup at 45 degrees so tea and cream cheese mix in one sip. I turned that habit into a playful campaign hook using a custom stencil lid dusted with matcha powder.",
      image: "/images/Project/NoseTea/7.webp",
      imageCaption: "Brand differentiation slide showing the 45-degree cheese tea sip angle, stencil lid, and lower-sugar choices (in Thai)",
      type: "grid",
      items: [
        {
          tag: "Sip ritual",
          title: "Matcha stencil lid",
          description: "A food-grade silicone lid cut in the Nose Tea nose shape stamps a green cheese mustache above the lip when tilted at 45 degrees.",
        },
        {
          tag: "Health choice",
          title: "0% to 50% sweetness",
          description: "Buyers can choose 0%, 25%, or 50% sweetness and natural stevia syrup so cheese tea feels like an easier daily reward.",
        },
        {
          tag: "Personal item",
          title: "One-of-one stickers and frames",
          description: "Customers design custom cup stickers and decorate a photocard frame, tapping into Gen Z keepsake and photo booth habits.",
        },
        {
          tag: "Organic reach",
          title: "Micro-influencers and customer clips",
          description: "Instead of celebrities, the plan works with 20 micro-influencers in event and craft niches and boosts authentic customer videos.",
        },
      ],
    },
    {
      title: "Online to store customer flow",
      content:
        "I mapped a 4-step loop from TikTok discovery to store visit and social sharing so waiting time feels like part of the event instead of a delay. Store operations also set hygiene rules: matcha powder stored below 5 degrees C, kiosk touchscreens sanitized every 30 minutes, and stencil lids washed in 100 degrees C water every 10 cups.",
      image: "/images/Project/NoseTea/13.png",
      imageCaption: "First stage of the customer flow showing the touch kiosk, photo queue receipt, LINE OA screen, and 3D stencil lid (in Thai)",
      type: "cards",
      items: [
        {
          tag: "Order",
          title: "Kiosk photo queue ticket",
          description: "Buyers check in with LINE OA at the kiosk, join the 45-degree challenge, and get a selfie queue ticket synced to their phone.",
        },
        {
          tag: "Sip",
          title: "45-degree challenge and store screen",
          description: "After sipping at 45 degrees, customers take a green mustache photo that plays in a loop on the store's digital mirror screen.",
        },
        {
          tag: "Style",
          title: "Separate DIY counter and kit",
          description: "A 1.5 to 2 sq. m. DIY table sits away from the drink bar; if queues pass 10 minutes, staff hand out a take-home DIY kit.",
        },
        {
          tag: "Rollout",
          title: "4-week campaign schedule",
          description: "Week 1 teases on social media, Week 2 launches in stores, Week 3 adds Grab and LINE MAN cup stickers, and Week 4 awards top clips.",
        },
      ],
    },
    {
      title: "Team financial model and targets",
      content:
        "A teammate built the financial model under the 500,000 THB cap to check whether the campaign could pay for itself while protecting store margins. Every figure below is a team projection from the competition deck, not measured store sales.",
      image: "/images/Project/NoseTea/20.webp",
      imageCaption: "KPI and ROI forecast slide showing the team's projected break-even point, revenue target, ROI, and LINE OA growth (in Thai)",
      type: "grid",
      items: [
        {
          tag: "Projected price",
          title: "120 THB drink, 55% store GP",
          description: "The team priced the campaign cup at 120 THB with 54 THB in projected drink and item costs, leaving 66 THB gross profit per cup.",
        },
        {
          tag: "Delivery check",
          title: "27.60 THB margin on delivery",
          description: "After an assumed 32% delivery app fee, the team calculated 27.60 THB in projected gross profit per cup.",
        },
        {
          tag: "Projected break-even",
          title: "7,576 cups in Week 3",
          description: "Dividing the 500,000 THB budget by 66 THB gross profit per cup puts the team's projected break-even at 7,576 cups.",
        },
        {
          tag: "Projected target",
          title: "1.8M THB and 15,000 members",
          description: "At a projected 15,000 cups in one month, the team forecast 1,800,000 THB in revenue, 260% campaign ROI, and 15,000 new LINE OA members.",
        },
      ],
    },
  ],
  gallery: [
    "/images/Project/NoseTea/Banner.jpg",
    "/images/Project/NoseTea/1.png",
    "/images/Project/NoseTea/2.png",
    "/images/Project/NoseTea/3.webp",
    "/images/Project/NoseTea/5.webp",
    "/images/Project/NoseTea/7.webp",
    "/images/Project/NoseTea/8.webp",
    "/images/Project/NoseTea/10.webp",
    "/images/Project/NoseTea/11.webp",
    "/images/Project/NoseTea/12.webp",
    "/images/Project/NoseTea/13.png",
    "/images/Project/NoseTea/14.webp",
    "/images/Project/NoseTea/15.webp",
    "/images/Project/NoseTea/16.png",
    "/images/Project/NoseTea/17.webp",
    "/images/Project/NoseTea/19.webp",
    "/images/Project/NoseTea/20.webp",
  ],
  captions: {
    "/images/Project/NoseTea/Banner.jpg": "Official event banner for the NOSE TEA Sip to Scale marketing business case competition",
    "/images/Project/NoseTea/1.png": "Cover slide for the NOSEY'S 45-degree 2026 O2O campaign deck (in Thai)",
    "/images/Project/NoseTea/2.png": "Executive summary slide framing the market situation, the 30-day campaign idea, and the team's projected targets (in Thai)",
    "/images/Project/NoseTea/3.webp": "Four-pillar campaign feasibility blueprint covering Gen Z insights, the 45-degree viral loop, queue operations, and financial targets (in Thai)",
    "/images/Project/NoseTea/5.webp": "Competitor positioning map comparing Nose Tea against international chains, mass-market bubble tea shops, and cafes (in Thai)",
    "/images/Project/NoseTea/7.webp": "Brand differentiation slide showing the 45-degree cheese tea sip angle, stencil lid, and lower-sugar choices (in Thai)",
    "/images/Project/NoseTea/8.webp": "Target audience slide profiling Gen Z high school and university students aged 17 to 24 who discover drinks on TikTok and Instagram Reels (in Thai)",
    "/images/Project/NoseTea/10.webp": "Concept slide explaining handmade photocard frames, one-of-one personalization, and photo booth queue receipts (in Thai)",
    "/images/Project/NoseTea/11.webp": "Four-step online-to-offline customer loop from TikTok discovery to kiosk photo ticket, in-store 45-degree stunt, and social referral (in Thai)",
    "/images/Project/NoseTea/12.webp": "Core creative concept slide showing the 45-degree green mustache idea and the campaign's main pillars (in Thai)",
    "/images/Project/NoseTea/13.png": "First stage of the customer flow showing the touch kiosk, photo queue receipt, LINE OA screen, and 3D stencil lid (in Thai)",
    "/images/Project/NoseTea/14.webp": "Second stage of the customer flow illustrating the 45-degree cheese tea challenge and the in-store digital mirror screen (in Thai)",
    "/images/Project/NoseTea/15.webp": "Third stage of the customer flow presenting the custom cup sticker web interface and in-store DIY decorating table (in Thai)",
    "/images/Project/NoseTea/16.png": "Four-week campaign roadmap from social media teaser to in-store launch, delivery stickers, and final gallery prizes (in Thai)",
    "/images/Project/NoseTea/17.webp": "Operations slide detailing matcha storage below 5 degrees C, 30-minute kiosk sanitizing, and 100 degrees C stencil lid washing (in Thai)",
    "/images/Project/NoseTea/19.webp": "Unit economics slide showing the team's projected 120 THB drink price, 54 THB cost, 55% store margin, and 27.60 THB delivery margin (in Thai)",
    "/images/Project/NoseTea/20.webp": "KPI and ROI forecast slide showing the team's projected break-even point, revenue target, ROI, and LINE OA growth (in Thai)",
  },
  noSource: "Business case competition slides only, no source code.",
};
