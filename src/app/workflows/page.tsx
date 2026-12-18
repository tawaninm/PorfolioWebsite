import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ink/PageHero";
import Shot from "@/components/ink/Shot";
import Viewer from "@/components/ink/Viewer";
import { profile } from "@/data/profile";
import { lookOf } from "@/data/site";
import { workflows, type Workflow } from "@/data/workflows";
import { share } from "@/lib/share";

export const metadata: Metadata = share(`AI Workflows | ${profile.name}`, "How I work with AI agents on 3D models, pixel art, pictures, web apps and small jobs: the steps, the tools, the lessons and the limits.");

function Parts({ title, parts }: { title: string; parts: Workflow["parts"] }) {
  if (!parts.length) return null;
  return (
    <div>
      <h4>{title}</h4>
      <dl>
        {parts.map((p) => (
          <div key={p.name}>
            <dt>
              {p.name} <span>{p.kind}</span>
            </dt>
            <dd>{p.does}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Flow({ workflow: w }: { workflow: Workflow }) {
  return (
    <section className="wrap sec work" id={w.id} aria-labelledby={`${w.id}-title`}>
      <h2 id={`${w.id}-title`}>{w.title}</h2>
      <p>{w.why}</p>
      <ol className="steps">
        {w.steps.map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ol>
      {w.shots.length > 0 && (
        <div className="album">
          {w.shots.map((s) => (
            <Shot key={s.src} src={s.src} alt={s.alt} caption={s.caption} width="(max-width: 767px) 100vw, 33vw" />
          ))}
        </div>
      )}
      {w.facts.length > 0 && (
        <dl className="facts">
          {w.facts.map((f) => (
            <div key={f.label}>
              <dd>{f.value}</dd>
              <dt>{f.label}</dt>
            </div>
          ))}
        </dl>
      )}
      <h3>What I learned</h3>
      <ul className="lessons">
        {w.learned.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <div className="dec">
        <details>
          <summary>Tools and scripts ({w.parts.length})</summary>
          <div className="parts">
            <Parts title="Made for this workflow" parts={w.parts.filter((p) => p.by === "own")} />
            <Parts title="Existing tools I set up" parts={w.parts.filter((p) => p.by === "existing")} />
          </div>
        </details>
        <details>
          <summary>Limits</summary>
          <p>{w.limits}</p>
        </details>
      </div>
      {w.madeWith.length > 0 && (
        <p>
          Used in{" "}
          {w.madeWith.map((slug, i) => (
            <span key={slug}>
              {i > 0 && ", "}
              <Link href={`/projects/${slug}`}>{lookOf(slug).short}</Link>
            </span>
          ))}
        </p>
      )}
    </section>
  );
}

export default function WorkflowsPage() {
  return (
    <main id="main" data-page="yellow">
      <PageHero art="move" title="Workflows" intro="How I work with AI agents. I design the steps, the limits and the checks. Agents write most of the code." />
      <nav className="wrap index" aria-label="Workflows on this page">
        <ul>
          {workflows.map((w) => (
            <li key={w.id}>
              <a href={`#${w.id}`}>{w.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      <article className="case">
        <Viewer>
          {workflows.map((w) => (
            <Flow key={w.id} workflow={w} />
          ))}
        </Viewer>
      </article>
    </main>
  );
}
