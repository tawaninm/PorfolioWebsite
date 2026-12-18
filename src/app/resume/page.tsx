import type { Metadata } from "next";
import type { ReactNode } from "react";
import ResumeTracks from "@/components/ink/ResumeTracks";
import { displayUrl, education, experience, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { awards, languages, resumeTracks, skillGroups } from "@/data/resume";
import { tiles } from "@/data/site";
import { plain, th } from "@/lib/text";
import { share } from "@/lib/share";

export const metadata: Metadata = share(`Resume | ${profile.name}`, `${profile.internshipTerms}, ${plain(profile.internshipWindow)}.`);

/** One row of the sheet: name and dates on the left, what was done on the right. */
function Row({ title, when, children }: { title: string; when?: string[]; children: ReactNode }) {
  return (
    <article>
      <h3 {...th(title)}>{plain(title)}</h3>
      {when && (
        <p className="when">
          {when.map((line) => (
            <span key={line}>{plain(line)}</span>
          ))}
        </p>
      )}
      {children}
    </article>
  );
}

const List = ({ lines }: { lines: string[] }) => (
  <ul>
    {lines.map((line) => (
      <li key={line}>{plain(line)}</li>
    ))}
  </ul>
);

export default function ResumePage() {
  const shown = tiles
    .filter((t) => resumeTracks.some((r) => r.projects.includes(t.slug)))
    .map((t) => ({
      slug: t.slug,
      short: t.short,
      role: t.role,
      date: plain(t.date),
      summary: plain(projects.find((p) => p.slug === t.slug)!.summary),
    }));

  return (
    <main id="main" data-page="paper">
      <section className="resume">
        <div className="bar" />
        <div className="wrap sheet">
          <header>
            <h1>{profile.name}</h1>
            <p>
              {profile.standing} IT student, KMITL
              <br />
              {profile.internshipTerms}
              <br />
              {plain(profile.internshipWindow)}
            </p>
            <ul className="reach">
              <li>{profile.location}</li>
              <li>
                <a href={`tel:${profile.phone.replaceAll("-", "")}`}>{profile.phone}</a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              {[profile.linkedin, profile.github].map((url) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {displayUrl(url)}
                  </a>
                </li>
              ))}
            </ul>
          </header>
          <ResumeTracks tracks={resumeTracks} projects={shown} />
          <section>
            <h2>Experience</h2>
            {experience
              .filter((e) => e.achievements.length)
              .map((e) => (
                <Row key={e.id} title={e.role} when={[e.company, e.dates]}>
                  <List lines={e.achievements} />
                </Row>
              ))}
          </section>
          <section>
            <h2>Education</h2>
            {education
              .filter((e) => e.notes.length)
              .map((e) => (
                <Row key={e.school} title={e.degree} when={[e.school, e.dates]}>
                  <List lines={[`GPA ${profile.termGpa} in year 3 semester 1 (GPAX ${profile.gpax})`, ...e.notes]} />
                </Row>
              ))}
          </section>
          <section>
            <h2>Skills</h2>
            {skillGroups.map((g) => (
              <Row key={g.label} title={g.label}>
                <p>{g.items.join(", ")}</p>
              </Row>
            ))}
            <Row title="Languages">
              <p>{languages.map((l) => `${l.lang} (${l.level})`).join(", ")}</p>
            </Row>
          </section>
          <section>
            <h2>Awards and workshops</h2>
            {awards.map((a) => (
              <Row key={a.name} title={a.name} when={[a.year]}>
                <p>{plain(a.detail)}</p>
              </Row>
            ))}
          </section>
        </div>
      </section>
    </main>
  );
}
