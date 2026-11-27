import { Link } from "../../router";
import type { Project } from "../../types";
import { Icon } from "../shared/Shapes";

/** The bordered project card from the Featured Works rail. `withImage` adds a preview on the Projects page. */
export default function WorkCard({ project, withImage = false }: { project: Project; withImage?: boolean }) {
  const { id, title, summary, category, year, image, imageFit, links } = project;
  return (
    <article className={`work${withImage ? " work-media" : ""}`}>
      {withImage && (
        <div className={`shot shot-${imageFit ?? "cover"}`}>
          {image ? <img src={image} alt="" loading="lazy" /> : <span className="shot-initial">{title[0]}</span>}
        </div>
      )}
      <p className="work-meta">
        {category} · {year}
      </p>
      <h4>
        <Link href={`/projects/${id}`} className="work-title">
          {title}
        </Link>
      </h4>
      <p>{summary}</p>
      <div className="work-actions">
        <Link className="btn" href={`/projects/${id}`}>
          Case study
        </Link>
        {links.live && (
          <a className="text-link" href={links.live} target="_blank" rel="noopener noreferrer">
            Live <Icon id="arrow-ur" />
          </a>
        )}
      </div>
    </article>
  );
}
