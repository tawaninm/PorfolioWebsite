import type { Metadata } from "next";
import PageHero from "@/components/ink/PageHero";
import Viewer from "@/components/ink/Viewer";
import Wall from "@/components/ink/Wall";
import { activities, typeLabel } from "@/data/activities";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: `Activities | ${profile.name}`, description: "Camps, workshops, teaching and part-time work." };

export default function ActivitiesPage() {
  return (
    <main id="main" data-page="teal">
      <PageHero art="crew" title="Activities" intro="Camps, workshops and part-time work since 2023." />
      <Viewer>
        <Wall activities={activities} labels={typeLabel} />
      </Viewer>
    </main>
  );
}
