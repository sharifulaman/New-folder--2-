import { useEffect, useRef } from "react";
import Lamp from "../shared/Lamp";
import { profile } from "../../data/profile";
import { MenuButton } from "../layout/Menu";
import Brand from "../shared/Brand";
import { Deco, Icon } from "../shared/Shapes";
import SocialLinks from "../shared/SocialLinks";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Mouse parallax on anything with data-depth
  useEffect(() => {
    const hero = ref.current;
    if (!hero) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) return undefined;
    const layers = hero.querySelectorAll<HTMLElement>("[data-depth]");
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / hero.offsetHeight - 0.5;
      layers.forEach((el) => {
        const d = Number(el.dataset.depth);
        el.style.setProperty("--px", `${x * d}px`);
        el.style.setProperty("--py", `${y * d}px`);
      });
    };
    hero.addEventListener("pointermove", onMove);
    return () => hero.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <header className="hero" id="top" ref={ref}>
      <div className="frame hero-frame" />
      <MenuButton className="hero-menu" />
      <Brand className="hero-brand" />

      <SocialLinks className="socials" />

      <div className="intro">
        <p className="hello">Hello</p>
        <h1>
          I’m <strong>{profile.firstName}</strong>
        </h1>
        <p className="tag">{profile.tagline}</p>
        <div className="intro-actions">
          <a className="btn" href="#about">
            Learn more
          </a>
          <a className="btn btn-ghost" href={profile.resume} download>
            Resume
          </a>
        </div>
      </div>

      <a className="scroll" href="#about">
        <span>Scroll Down</span>
        <Icon id="chev-d" />
      </a>

      <div className="mascot" data-depth="10">
        <img
          src={profile.heroImage}
          width="1192"
          height="1320"
          alt="3D character with headphones sitting cross-legged and typing on a laptop"
          fetchPriority="high"
          onError={(e) => {
            // Falls back to the portrait until the hero image file exists
            const img = e.currentTarget;
            if (!img.src.endsWith(profile.portrait)) img.src = profile.portrait;
          }}
        />
      </div>

      <Lamp size="lg" className="hero-lamp" />

      <Deco shape="cube-dim" className="c4" depth={-14} />
      <Deco shape="cube-dim" className="c5" depth={-8} />
      <Deco shape="cube-a" className="c1" depth={22} />
      <Deco shape="cube-b" className="c2" depth={26} />
      <Deco shape="cube-c" className="c3" depth={16} />
      <Deco shape="smiley" className="face" depth={18} />
      <a className="round next" href="#about" aria-label="Next section">
        <Icon id="chev-r" />
      </a>
    </header>
  );
}
