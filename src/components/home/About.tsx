import { about } from "../../data/profile";

export default function About() {
  const [before, highlight, after] = about.heading;
  return (
    <section className="wrap about reveal">
      <div>
        <h2>About me</h2>
        <h3>
          {before}
          <em>{highlight}</em>
          {after}
        </h3>
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <dl className="facts">
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
