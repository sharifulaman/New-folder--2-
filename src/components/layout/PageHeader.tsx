import type { ReactNode } from "react";
import { Link } from "../../router";
import Brand from "../shared/Brand";
import Lamp from "../shared/Lamp";
import { Deco } from "../shared/Shapes";
import { MenuButton } from "./Menu";

interface Crumb {
  label: string;
  href?: string;
}

interface Props {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
}

/** Short framed banner used at the top of every page except Home. */
export default function PageHeader({ eyebrow, title, intro, crumbs }: Props) {
  return (
    <header className="page-head" id="top">
      <div className="page-head-bar">
        <MenuButton />
        <Brand />
        <Lamp className="bar-lamp" />
      </div>
      <div className="page-head-text">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            {crumbs.map((c) => (
              <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        {eyebrow && <p className="hello">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
      </div>
      <Deco shape="cube-a" className="h1c" />
      <Deco shape="cube-dim" className="h2c" />
      <Deco shape="cube-c" className="h3c" />
      <Deco shape="smiley" className="h4c" />
    </header>
  );
}
