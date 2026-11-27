import { useState } from "react";
import Page from "../components/layout/Page";
import PageHeader from "../components/layout/PageHeader";
import WorkCard from "../components/project/WorkCard";
import { projectGroups, projects } from "../data/projects";
import useDocumentTitle from "../useDocumentTitle";

type Group = (typeof projectGroups)[number];

export default function Projects() {
  useDocumentTitle("Projects", "Mobile, web, database and machine learning projects by Md Shariful Aman.");
  const [group, setGroup] = useState<Group>("All");
  const shown = group === "All" ? projects : projects.filter((p) => p.group === group);

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="All projects"
        intro="Mobile apps, web platforms, databases and research, from internships to coursework."
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <Page compact>
        <section className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {projectGroups.map((g) => {
              const count = g === "All" ? projects.length : projects.filter((p) => p.group === g).length;
              return (
                <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>
                  {g} <span>{count}</span>
                </button>
              );
            })}
          </div>
          <div className="work-grid">
            {shown.map((p) => (
              <WorkCard key={p.id} project={p} withImage />
            ))}
          </div>
        </section>
      </Page>
    </>
  );
}
