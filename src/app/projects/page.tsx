import type { Metadata } from "next";
import PageHero from "@/components/ink/PageHero";
import ProjectGrid from "@/components/ink/ProjectGrid";
import { profile } from "@/data/profile";
import { categoryLabels } from "@/data/projects";
import { tiles } from "@/data/site";
import { plain } from "@/lib/text";
import { share } from "@/lib/share";

export const metadata: Metadata = share(`Projects | ${profile.name}`, "Projects in UX/UI, web, QA, AI and games.");

export default function ProjectsPage() {
  return (
    <main id="main" data-page="lime">
      <PageHero art="reach" title="Projects" intro={`${tiles.length} projects in UX/UI, web, QA, AI and games.`} />
      <ProjectGrid projects={tiles.map((t) => ({ ...t, date: plain(t.date) }))} labels={categoryLabels} />
    </main>
  );
}
