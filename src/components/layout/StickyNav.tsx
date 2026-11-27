import { useEffect, useState } from "react";
import { Link, useLocation } from "../../router";
import Brand from "../shared/Brand";
import Lamp from "../shared/Lamp";
import { MenuButton } from "./Menu";

const links = [
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
  { label: "Works", id: "works" },
  { label: "Blog", id: "blog" },
  { label: "Get a quote", id: "contact" },
];

/** Bar that slides in once you scroll past the top of the page; highlights the section in view on Home. */
export default function StickyNav() {
  const { path } = useLocation();
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState("");
  const onHome = path === "/";

  // Show the bar past the hero; on Home, the active link is the last section whose top has reached
  // the upper third of the screen. Sections are looked up on every scroll, so it works even if they render late.
  useEffect(() => {
    const onScroll = () => {
      setShown(window.scrollY > Math.min(window.innerHeight * 0.55, 480));
      if (!onHome) return setActive("");
      const line = window.innerHeight * 0.35;
      let current = "";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= line) current = l.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path, onHome]);

  return (
    <header className={`sticky-nav${shown ? " shown" : ""}`} aria-hidden={!shown} inert={!shown}>
      <div className="sticky-inner">
        <MenuButton />
        <Brand />
        <nav aria-label="Sections">
          {links.map((l) => (
            <Link key={l.id} href={`/#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Lamp className="bar-lamp" />
      </div>
    </header>
  );
}
