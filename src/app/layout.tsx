import type { Metadata, Viewport } from "next";
import { Anybody, IBM_Plex_Sans_Thai_Looped } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { share } from "@/lib/share";
import CutIn from "@/components/ink/CutIn";
import Footer from "@/components/ink/Footer";
import InkTrail from "@/components/ink/InkTrail";
import { Navbar, PageChange, ScrollFeel } from "@/components/ink/Shell";
import Stickers from "@/components/ink/Stickers";

/* Anybody carries the headings and stretches with its width axis. IBM Plex Sans Thai Looped carries all running text:
   its Thai letters keep their loops, which are easier to tell apart at body size than loopless ones. */
const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });
const plex = IBM_Plex_Sans_Thai_Looped({ subsets: ["latin", "thai"], weight: ["500", "700"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  ...share(
    `${profile.name} | Software, AI & UX/UI Portfolio`,
    `Portfolio of ${profile.name} (${profile.thaiName}), ${profile.standing.toLowerCase()} IT student at KMITL: UX/UI design, full-stack web apps, QA and AI tools.`,
  ),
};

/** Who the site is about, for search engines. Every value is a fixed string from profile.ts; "<" is escaped so no value can close the script tag. */
const person = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.thaiName,
  url: profile.website,
  jobTitle: profile.headline,
  alumniOf: { "@type": "CollegeOrUniversity", name: "King Mongkut's Institute of Technology Ladkrabang" },
  sameAs: [profile.github, profile.linkedin],
}).replace(/</g, "\\u003c");

// maximumScale is left out: blocking pinch-zoom breaks WCAG 1.4.4
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

/** Runs before the first paint: Recruiter view, and the opening screen once per visit on the home page. */
const beforePaint = `try{var d=document.documentElement;if(localStorage.getItem("portfolio-view")==="plain")d.classList.add("plain");else if(location.pathname==="/"&&!sessionStorage.getItem("portfolio-opened")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("opening")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anybody.variable} ${plex.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: person }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <Stickers />
        <InkTrail />
        <CutIn />
        <PageChange />
        <ScrollFeel />
      </body>
    </html>
  );
}
