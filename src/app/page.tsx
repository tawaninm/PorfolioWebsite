import Link from "next/link";
import { preload } from "react-dom";
import HomeHero from "@/components/ink/HomeHero";
import Manga from "@/components/ink/Manga";
import Opening from "@/components/ink/Opening";
import { Fill } from "@/components/ink/Picture";
import Roles from "@/components/ink/Roles";
import Strips from "@/components/ink/Strips";
import { experience, profile } from "@/data/profile";
import { leads, panels, proof } from "@/data/site";
import { plain } from "@/lib/text";

export default function Home() {
  preload("/ink/m-key.webp", { as: "image", fetchPriority: "high" }); // the drawing is asked for by a script, so the browser cannot see it coming
  return (
    <main id="main" data-page="red">
      <Opening />
      <HomeHero name={profile.name} projects={leads} />
      <section className="quick wrap">
        <h2>At a glance</h2>
        <dl>
          <div>
            <dt>Available</dt>
            <dd>{plain(profile.internshipWindow)}, full-time</dd>
          </div>
          <div>
            <dt>Last job</dt>
            <dd>UX Designer Intern, Gumon Technology</dd>
          </div>
          <div>
            <dt>Teaching</dt>
            <dd>TA for Java OOP, 100+ first-year students</dd>
          </div>
          <div>
            <dt>School</dt>
            <dd>B.Sc. IT, KMITL, third year</dd>
          </div>
        </dl>
      </section>
      <section className="work">
        <h2 className="wrap">Six projects to start with</h2>
        <Strips projects={leads} />
      </section>
      <section className="way">
        <h2 className="wrap">Ask, draw, build, test, teach</h2>
        <Manga panels={panels} />
      </section>
      <section className="tracks wrap">
        <h2>Pick the role you are hiring for</h2>
        <Roles proof={proof} />
      </section>
      <section className="exp">
        <figure className="fill">
          <Fill src="/images/ACTIVITIES/it-openhouse-2025-roblox-workshop.webp" alt="Students at the Roblox workshop, KMITL IT Openhouse 2025" width="(max-width: 767px) 100vw, 55vw" />
        </figure>
        <div>
          <h2>Work and teaching</h2>
          {experience.slice(0, 3).map((e) => (
            <article key={e.id}>
              <h3>{e.role}</h3>
              <p>
                {e.company}
                <br />
                {plain(e.dates)}
              </p>
            </article>
          ))}
          <Link className="txt" href="/about">
            About me
          </Link>
        </div>
      </section>
    </main>
  );
}
