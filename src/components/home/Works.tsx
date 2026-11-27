import { useEffect, useRef, useState } from "react";
import { projects } from "../../data/projects";
import { Link } from "../../router";
import WorkCard from "../project/WorkCard";
import { Icon } from "../shared/Shapes";

const GAP = 34;

export default function Works() {
  const rail = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const featured = projects.filter((p) => p.featured);

  useEffect(() => {
    const el = rail.current;
    if (!el) return undefined;

    const sync = () => {
      setAtStart(el.scrollLeft < 4);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
    };

    // Mouse drag to scroll; a drag doesn't count as a click on the card's links
    let start: number | null = null;
    let from = 0;
    let moved = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      start = e.clientX;
      from = el.scrollLeft;
      moved = false;
    };
    const move = (e: PointerEvent) => {
      if (start === null) return;
      if (Math.abs(e.clientX - start) > 5) {
        moved = true;
        el.classList.add("drag");
      }
      if (moved) el.scrollLeft = from - (e.clientX - start);
    };
    const up = () => {
      start = null;
      el.classList.remove("drag");
      window.setTimeout(() => (moved = false));
    };
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    sync();
    el.addEventListener("scroll", sync, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("click", click, true);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("click", click, true);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const step = (dir: number) => {
    const el = rail.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + GAP), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section className="wrap reveal">
      <div className="works-head">
        <h2>Featured Works</h2>
        <div className="arrows">
          <button type="button" aria-label="Previous project" disabled={atStart} onClick={() => step(-1)}>
            <Icon id="chev-l" />
          </button>
          <button type="button" aria-label="Next project" disabled={atEnd} onClick={() => step(1)}>
            <Icon id="chev-r" />
          </button>
        </div>
      </div>
      <div className={`rail${atEnd ? " end" : ""}`} ref={rail} tabIndex={0} aria-label="Projects">
        {featured.map((p) => (
          <WorkCard key={p.id} project={p} />
        ))}
      </div>
      <Link className="see-all" href="/projects">
        See all {projects.length} projects <Icon id="chev-r" />
      </Link>
    </section>
  );
}
