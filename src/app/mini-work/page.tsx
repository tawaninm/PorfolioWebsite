import type { Metadata } from "next";
import PageHero from "@/components/ink/PageHero";
import { Fill } from "@/components/ink/Picture";
import { profile } from "@/data/profile";
import { miniWorks } from "@/data/site";

export const metadata: Metadata = { title: `Mini Work | ${profile.name}`, description: "Short UI exercises in Figma." };

export default function MiniWorkPage() {
  return (
    <main id="main" data-page="orange">
      <PageHero art="draw" title="Mini Work" intro="Four short UI exercises in Figma, 2025." />
      <section className="mini wrap">
        {miniWorks.map((m) => (
          <a key={m.name} href={m.href} target="_blank" rel="noopener noreferrer">
            <span className="pic">
              <Fill src={m.image} alt={`Screens of ${m.name}`} width="(max-width: 767px) 100vw, 58vw" />
            </span>
            <strong>{m.name}</strong>
            <span className="line">Open in Figma</span>
          </a>
        ))}
      </section>
    </main>
  );
}
