"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { paletteOf } from "@/data/site";
import { StickerTray } from "./Stickers";
import { calm, repaint, smear } from "./engine";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Project"],
  ["/workflows", "Workflows"],
  ["/mini-work", "Mini Work"],
  ["/activities", "Activities"],
  ["/resume", "Resume"],
] as const;

const VIEW = "portfolio-view";
const onView = (changed: () => void) => {
  addEventListener(VIEW, changed);
  return () => removeEventListener(VIEW, changed);
};
/** Recruiter view: the same pages without drawings, loops or 3D. The class is set before paint by the script in layout.tsx. */
export const usePlain = () => useSyncExternalStore(onView, () => document.documentElement.classList.contains("plain"), () => false);

function toggleView() {
  const on = document.documentElement.classList.toggle("plain");
  try {
    localStorage.setItem(VIEW, on ? "plain" : "ink");
  } catch {
    // storage is blocked: the choice lasts for this page only
  }
  dispatchEvent(new Event(VIEW));
  ScrollTrigger.refresh();
  repaint();
}

export function Navbar() {
  const path = usePathname();
  const plain = usePlain();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path; // a page change closes the phone menu
  return (
    <header className="nav">
      <Link href="/" className="logo" aria-label="Tawan, home page">
        <i aria-hidden="true" />
        Tawan
      </Link>
      <button type="button" className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpenOn(open ? null : path)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="links" className={open ? "open" : ""} aria-label="Main">
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <StickerTray />
      <button type="button" className="view" aria-pressed={plain} onClick={toggleView}>
        {plain ? "Creative view" : "Recruiter view"}
      </button>
    </header>
  );
}

/** Page change: the colour of the next page opens as a disc from the point that was clicked. */
export function PageChange() {
  const path = usePathname();
  const router = useRouter();
  const wipe = useRef<HTMLDivElement>(null);
  const covered = useRef(false);

  const reveal = useCallback(() => {
    const el = wipe.current;
    if (!el || !covered.current) return;
    covered.current = false;
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 60, fill: "forwards" }).finished.then(() => {
      if (covered.current) return;
      el.style.visibility = "hidden";
      el.getAnimations().forEach((a) => a.cancel());
    });
  }, []);

  useEffect(() => {
    delete document.documentElement.dataset.pal;
    repaint();
    reveal();
  }, [path, reveal]);

  useEffect(() => {
    let late = 0;
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href^='/']");
      if (!a || a.target || a.hasAttribute("download") || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
      const to = a.getAttribute("href")!;
      const el = wipe.current;
      if (!el || calm() || to.split("#")[0] === location.pathname) return;
      e.preventDefault(); // next/link leaves the click alone once it is handled here
      const x = e.clientX || innerWidth / 2;
      const y = e.clientY || innerHeight / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      el.dataset.pal = paletteOf(to);
      el.style.visibility = "visible";
      covered.current = true;
      el.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }], {
        duration: 380,
        easing: "cubic-bezier(.7,0,.3,1)",
        fill: "forwards",
      }).finished.then(() => router.push(to));
      clearTimeout(late);
      late = window.setTimeout(reveal, 6000); // never leave the page covered if the next one fails
    };
    addEventListener("click", click, true);
    return () => {
      removeEventListener("click", click, true);
      clearTimeout(late);
    };
  }, [router, reveal]);

  return <div ref={wipe} className="wipe" aria-hidden="true" />;
}

/** Scroll speed smears the drawings; the bar gets a solid ground once the page moves under it. */
export function ScrollFeel() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        document.documentElement.toggleAttribute("data-scrolled", self.scroll() > 8);
        smear(gsap.utils.clamp(-0.12, 0.12, self.getVelocity() / 26000));
      },
    });
    return () => trigger.kill();
  }, []);
  return null;
}
