import type { Metadata } from "next";
import Likes from "@/components/ink/Likes";
import PageHero from "@/components/ink/PageHero";
import { Fill } from "@/components/ink/Picture";
import { education, experience, profile } from "@/data/profile";
import { likes, photos } from "@/data/site";
import { plain } from "@/lib/text";
import { share } from "@/lib/share";

export const metadata: Metadata = share(`About | ${profile.name}`, "Experience, education and teaching.");

export default function AboutPage() {
  return (
    <main id="main" data-page="blue">
      <PageHero art="close" title="About" intro="I study IT at KMITL and work between design and code." />
      <section className="wrap bio">
        <p>{profile.standing} Information Technology student at KMITL. I design interfaces, build them in TypeScript, and test what I build.</p>
        <p>
          At Gumon Technology I redesigned the MonsTask app with my mentor, wrote 32 UX/UI requirements for the Business Analyst, and set up a structure of 121 design tokens for the company&apos;s first design system.
        </p>
        <p>Outside class I teach. I am a teaching assistant for Visual Design Fundamentals, after Java OOP labs for 100+ first-year students and Mathematics for IT, and I teach children aged 6-12 Tinkercad and Roblox.</p>
      </section>
      <section className="pair">
        {photos.map((p) => (
          <figure key={p.name}>
            <span className="photo">
              <Fill src={p.image} alt={p.name} width="(max-width: 767px) 100vw, 62vw" />
            </span>
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}
      </section>
      <section className="wrap jobs" id="experience">
        <h2>Experience</h2>
        {experience.map((e, i) => (
          <details key={e.id} open={i === 0}>
            <summary>
              <span>{e.role}</span>
              <em>{e.company}</em>
              <time>{plain(e.dates)}</time>
            </summary>
            {e.achievements.length ? (
              <ul>
                {e.achievements.map((a) => (
                  <li key={a}>{plain(a)}</li>
                ))}
              </ul>
            ) : (
              <p>{plain(e.summary)}</p>
            )}
          </details>
        ))}
      </section>
      <section className="band">
        <div className="wrap edu">
          <h2>Education</h2>
          {education.map((e) => (
            <article key={e.school}>
              <h3>{e.school}</h3>
              <p>
                {e.degree}
                <br />
                {plain(e.dates)}
              </p>
              {e.notes[0] && <p>{plain(e.notes[0])}</p>}
            </article>
          ))}
        </div>
      </section>
      <Likes likes={likes} />
    </main>
  );
}
