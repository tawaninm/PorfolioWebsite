# Tawan's portfolio

Portfolio of Thanatpat Promthong (Tawan), third-year IT student at KMITL: UX/UI design, full-stack web apps, QA and AI tools.

Live site: [thanatpat-portfolio.vercel.app](https://thanatpat-portfolio.vercel.app/)

The pages look like a manga printed in flat ink: four colours per page, drawings of Tawan, and short cut-ins. **Recruiter view** in the menu bar shows the same content without drawings, loops or effects.

## Pages

| Route | What is there |
|---|---|
| `/` | Opening, six projects, a manga page of how I work, results per role |
| `/about` | Background, work, teaching, skills |
| `/projects`, `/projects/[slug]` | All projects and their case studies |
| `/mini-work` | Short UI exercises in Figma |
| `/activities` | Workshops and events |
| `/resume` | One resume per role, printable |

## Run it

```bash
npm install
npm run dev
```

On Windows, run it from the real folder and not from a `subst` drive: Turbopack fails there.

## Checks

| Command | What it does |
|---|---|
| `npm run lint` | ESLint |
| `npm run test:unit` | Facts, project data, pictures, diagrams, redirects |
| `npm run build && npm run smoke` | Every page, link and picture on the production build |
| `npm run build && npm run test:interact` | Plays with the site in Chromium: opening screen, special move, stickers, role cut-in, manga page. Needs Python with Playwright |

## Where things are

| Path | What |
|---|---|
| `src/data/profile.ts` | Dates, jobs and contact details. The only place for them |
| `src/data/projects.ts` | Case studies |
| `src/data/pictures.ts`, `diagrams.ts` | Picture captions and diagrams of the case studies |
| `src/data/site.ts` | Colours per page, lead projects, results per role |
| `src/components/ink/engine.ts` | WebGL shader that colours and smears a drawing |
| `src/components/ink/CutIn.tsx`, `Opening.tsx`, `Manga.tsx`, `Stickers.tsx`, `InkTrail.tsx` | The interactive parts. All of them stay off with reduced motion or in Recruiter view, except stickers, which only leave in Recruiter view |
| `public/ink/` | `m-*` drawings as maps (red = ink, green = disc, blue = figure), `p-*` manga panels, `s-*` stickers |
| `scripts/image-sizes.py` | Run after adding a picture, so pages keep their layout while it loads |

Built with Next.js 16, React 19, TypeScript, GSAP and WebGL. Hosted on Vercel.

## Contact

[github.com/tawaninm](https://github.com/tawaninm), [thanatpat.promthong@gmail.com](mailto:thanatpat.promthong@gmail.com)
