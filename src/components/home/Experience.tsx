import { certifications, volunteering } from "../../data/profile";
import { experience } from "../../data/experience";
import type { ExperienceItem } from "../../types";

type Props = { kind: ExperienceItem["kind"]; title: string };

/** Timeline of either work roles or education (plus certifications), depending on `kind`. */
export default function Experience({ kind, title }: Props) {
  return (
    <section className="wrap reveal">
      <h2>{title}</h2>
      <ol className="timeline">
        {experience
          .filter((item) => item.kind === kind)
          .map((item) => (
            <li key={item.id} className={`tl-item tl-${item.kind}`}>
              <p className="tl-period">{item.period}</p>
              <div className="tl-body">
                <h4>{item.role}</h4>
                <p className="tl-org">{item.company}</p>
                {item.description && <p>{item.description}</p>}
                {item.points && (
                  <ul className="tl-points">
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                )}
                {item.technologies.length > 0 && (
                  <ul className="chips">
                    {item.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
      </ol>

      {kind === "education" && (
        <div className="creds">
          <div>
            <h3>Certifications</h3>
            <ul className="ticks">
              {certifications.map((c) => (
                <li key={c.title}>
                  <b>{c.title}</b> <span className="muted">· {c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Volunteering</h3>
            <ul className="ticks">
              <li>
                <b>{volunteering.role}</b> <span className="muted">· {volunteering.org}</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
