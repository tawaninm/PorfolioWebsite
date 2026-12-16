# Portfolio site: rules for agents

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4. Deployed on Vercel from `main`.

## Run

- Work from `C:\Dev\Tawanagent\PorfolioWebsite`. `D:` is a `subst` of `C:\Dev`; `next.config.ts` stops any run from `D:`.
- `npm run dev`, then before saying a change is done: `npm run lint` (0 errors), `npm run test:unit`, `npm run build`, `npm run smoke`.
- If dev cannot resolve `tailwindcss` from the parent folder, the `.next/dev` cache is corrupt. Delete it.
- Do not push or deploy unless Tawan says so.

## Where things live

| What | File |
|---|---|
| Contact, study, internship window, work history | `src/data/profile.ts` only. The unit test fails if a fact is typed anywhere else. |
| Projects and case studies | `src/data/projects.ts` |
| Activities | `src/data/activities.ts` |
| Design tokens (colors, fonts, animations) | `@theme` in `src/app/globals.css`. There is no `tailwind.config.ts`. |
| Dark mode | `next-themes`, class `dark` on `<html>`, `dark:` variants |
| Studio / Retro look | `useVibe()` from `src/components/VibeProvider.tsx`. Studio is the default. Retro adds city pop details. |
| Reduced motion and pointer checks | `useMediaQuery` in `src/hooks/useMediaQuery.ts` |
| Resume PDFs | `public/resumes/`, copied from the TAWAN-OS vault. Never edit them here. |

## Rules

- Copy is in English. Every number needs a source file or a test run; projected figures say "projected".
- Never show work from Botnoi caregohospital, and nothing from Gumon beyond what Tawan cleared.
- Use token classes (`text-dark-navy`), not raw hex values, in new code.
- New images use `next/image`.
- Motion follows `prefers-reduced-motion`. Framer Motion gets this from `MotionProvider`; CSS, GSAP and three.js need their own check.
- Native elements (`button`, `a`, `label`), visible focus, contrast of at least 4.5:1.
- Check 375, 768 and 1280 px.
- Components are PascalCase in `src/components/`, hooks in `src/hooks/`, pages in `src/app/`.
