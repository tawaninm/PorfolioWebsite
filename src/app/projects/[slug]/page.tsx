import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Album from "@/components/ink/Album";
import Diagram from "@/components/ink/Diagram";
import Shot from "@/components/ink/Shot";
import Viewer from "@/components/ink/Viewer";
import TokenExplorer from "@/components/project-detail/TokenExplorer";
import { diagrams, type Diagram as DiagramData } from "@/data/diagrams";
import { album } from "@/data/pictures";
import { displayUrl, profile } from "@/data/profile";
import { projects, type ProjectSection } from "@/data/projects";
import { lookOf, tiles } from "@/data/site";
import { share } from "@/lib/share";
import { plain, th } from "@/lib/text";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? share(`${plain(project.title)} | ${profile.name}`, plain(project.summary), `/og/${project.slug}.jpg`) : { title: "Project not found" };
}

/** Project text uses lines that start with a bullet sign for lists; everything else is a paragraph. */
function Prose({ text }: { text?: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (list.length)
      out.push(
        <ul key={out.length}>
          {list.map((l) => (
            <li key={l} {...th(l)}>
              {l}
            </li>
          ))}
        </ul>,
      );
    list = [];
  };
  for (const line of plain(text).split(/\n+/).filter(Boolean)) {
    if (line.startsWith("•")) list.push(line.replace(/^•\s*/, ""));
    else {
      flush();
      out.push(
        <p key={out.length} {...th(line)}>
          {line}
        </p>,
      );
    }
  }
  flush();
  return <>{out}</>;
}

function Section({ section, short, figures = [], shown }: { section: ProjectSection; short: string; figures?: DiagramData[]; shown: string }) {
  const title = plain(section.title);
  const caption = section.imageCaption && plain(section.imageCaption);
  return (
    <section className="wrap sec">
      <h2 {...th(title)}>{title}</h2>
      {section.content && (
        <div className="prose">
          <Prose text={section.content} />
        </div>
      )}
      {figures.map((f) => (
        <Diagram key={f.caption} data={f} />
      ))}
      {section.image && section.image !== shown && <Shot src={section.image} alt={caption || `${short}: ${title}`} caption={caption} />}
      {!!section.items?.length && (
        <div className="items">
          {section.items.map((item) => (
            <div key={item.title}>
              {item.image && <Shot src={item.image} alt={plain(item.title)} width="(max-width: 767px) 100vw, 33vw" />}
              <h3 {...th(item.title)}>{plain(item.title)}</h3>
              {item.tag && <p className="tag">{plain(item.tag).replace(" · ", ", ")}</p>}
              <Prose text={item.description} />
            </div>
          ))}
        </div>
      )}
      {section.widget === "gumon-tokens" && <TokenExplorer />}
    </section>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { short, palette } = lookOf(slug);
  const next = tiles[(tiles.findIndex((t) => t.slug === slug) + 1) % tiles.length];
  const shots = album(project);
  const lead = project.heroImage || project.thumbnail;
  const leadCaption = project.sections?.find((s) => s.image === lead)?.imageCaption;

  return (
    <main id="main" data-page={palette}>
      <article className="case">
        <header className="chead">
          <div className="bar" />
          <div className="disc" />
          <div className="wrap">
            <h1 {...th(project.title)}>{plain(project.title).split(/: | \(/)[0]}</h1>
            <p {...th(project.role)}>{plain(project.role).replace(" · ", ", ")}</p>
          </div>
        </header>
        <Viewer>
          <div className="lead">
            <Shot src={lead} alt={`Screenshot of ${short}`} caption={leadCaption && plain(leadCaption)} eager />
          </div>
          <section className="wrap intro">
            <p {...th(project.summary)}>{plain(project.summary)}</p>
            {(project.liveUrl || project.githubUrl || project.videoUrl) && (
              <p className="act">
                {project.liveUrl && (
                  <a className="btn" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {project.liveUrl.includes("figma.com") ? "Open prototype" : "Open project"}
                  </a>
                )}
                {project.videoUrl && (
                  <a className="btn line" href={project.videoUrl} target="_blank" rel="noopener noreferrer">
                    Watch video
                  </a>
                )}
                {project.githubUrl && (
                  <a className="btn line" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    Source code
                  </a>
                )}
              </p>
            )}
          </section>
          <section className="wrap glance">
            <div>
              <h2>My part</h2>
              <ul>
                {project.myPart.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <dl>
              <dt>Team</dt>
              <dd>{project.team}</dd>
              <dt>When</dt>
              <dd>{plain(project.date)}</dd>
              <dt>Built with</dt>
              <dd>{project.techStack.join(", ")}</dd>
              <dt>Code</dt>
              <dd>
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    {displayUrl(project.githubUrl)}
                  </a>
                ) : (
                  project.noSource
                )}
              </dd>
            </dl>
          </section>
          {!!project.highlights?.length && (
            <section className="band">
              <dl className="wrap facts">
                {project.highlights.map((h) => (
                  <div key={h.label}>
                    <dd {...th(h.value)}>{plain(h.value)}</dd>
                    <dt>
                      {h.label}
                      {h.detail && <span {...th(h.detail)}>{plain(h.detail)}</span>}
                    </dt>
                  </div>
                ))}
              </dl>
            </section>
          )}
          <section className="wrap two">
            <div>
              <h2>Problem</h2>
              <Prose text={project.problem} />
            </div>
            {project.result && (
              <div>
                <h2>Result</h2>
                <Prose text={project.result} />
              </div>
            )}
          </section>
          {project.sections?.map((s) => (
            <Section key={s.title} section={s} short={short} figures={diagrams[slug]?.[s.title]} shown={lead} />
          ))}
          {!!project.decisions?.length && (
            <section className="wrap sec">
              <h2>Decisions</h2>
              <div className="dec">
                {project.decisions.map((d) => (
                  <details key={d.decision}>
                    <summary>{plain(d.decision)}</summary>
                    <p>{plain(d.rationale)}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          {shots.length > 0 && (
            <section className="wrap sec">
              <h2>More pictures</h2>
              <Album shots={shots} />
            </section>
          )}
        </Viewer>
        <Link className="next" href={`/projects/${next.slug}`}>
          <span className="wrap">
            <span>Next project</span>
            <strong {...th(next.short)}>{next.short}</strong>
          </span>
        </Link>
      </article>
    </main>
  );
}
