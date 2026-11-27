import Page from "../components/layout/Page";
import PageHeader from "../components/layout/PageHeader";
import WorkCard from "../components/project/WorkCard";
import { Icon } from "../components/shared/Shapes";
import { projects } from "../data/projects";
import { Link } from "../router";
import type { Project } from "../types";
import useDocumentTitle from "../useDocumentTitle";

export default function ProjectDetail({ project }: { project: Project }) {
  useDocumentTitle(project.title, project.summary);
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const related = projects.filter((p) => p.group === project.group && p.id !== project.id).slice(0, 2);
  const { links } = project;

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.year}`}
        title={project.title}
        intro={project.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects", href: "/projects" }, { label: project.title }]}
      />
      <Page compact>
        <article className="wrap case">
          <div className={`shot shot-lg shot-${project.imageFit ?? "cover"}`}>
            {project.image ? <img src={project.image} alt={`${project.title} preview`} /> : <span className="shot-initial">{project.title[0]}</span>}
          </div>

          <div className="case-grid">
            <div className="case-main">
              <h2>Overview</h2>
              <p>{project.overview}</p>
              <h3>What I worked on</h3>
              <ul className="ticks">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {project.metrics && (
                <dl className="metrics">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.label}</dt>
                      <dd>{m.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <aside className="case-side">
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>
                    <ul className="chips">
                      {project.technologies.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
              <div className="case-links">
                {links.live && (
                  <a className="btn" href={links.live} target="_blank" rel="noopener noreferrer">
                    View live
                  </a>
                )}
                {links.github && (
                  <a className="btn btn-ghost" href={links.github} target="_blank" rel="noopener noreferrer">
                    Source on GitHub
                  </a>
                )}
                {links.paper && (
                  <a className="btn btn-ghost" href={links.paper} target="_blank" rel="noopener noreferrer">
                    Read paper
                  </a>
                )}
                {!links.live && !links.github && !links.paper && <p className="muted">Private project. Ask me for a walkthrough.</p>}
              </div>
            </aside>
          </div>
        </article>

        {related.length > 0 && (
          <section className="wrap">
            <h2>Related work</h2>
            <div className="work-grid work-grid-2">
              {related.map((p) => (
                <WorkCard key={p.id} project={p} withImage />
              ))}
            </div>
          </section>
        )}

        <nav className="wrap pager" aria-label="More projects">
          <Link href="/projects">
            <Icon id="chev-l" /> All projects
          </Link>
          <Link href={`/projects/${next.id}`}>
            Next: {next.title} <Icon id="chev-r" />
          </Link>
        </nav>
      </Page>
    </>
  );
}
