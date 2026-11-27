import { useCallback, useEffect, useRef, useState } from "react";
import { MenuOverlay, MenuProvider } from "./components/layout/Menu";
import StickyNav from "./components/layout/StickyNav";
import PageLoader from "./components/loader/PageLoader";
import PwaControls from "./components/pwa/PwaControls";
import { SvgSymbols } from "./components/shared/Shapes";
import { findPost } from "./data/posts";
import { findProject } from "./data/projects";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import { scrollForLocation, useLocation } from "./router";

function route(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/") return <Home />;
  if (clean === "/projects") return <Projects />;
  if (clean === "/blog") return <Blog />;
  const [, section, slug] = clean.split("/");
  if (section === "projects") {
    const p = findProject(slug);
    return p ? <ProjectDetail key={p.id} project={p} /> : <NotFound />;
  }
  if (section === "blog") {
    const post = findPost(slug);
    return post ? <BlogPost key={post.slug} post={post} /> : <NotFound />;
  }
  return <NotFound />;
}

/** Fades sections in as they scroll into view; re-runs for every page. */
function useReveal(key: string) {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.in)");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const finishLoading = useCallback(() => setIsLoading(false), []);
  const { path, hash, key } = useLocation();
  const first = useRef(true);

  useReveal(path);

  // Scroll to the #section (or top) after each navigation. On first load the page loader locks
  // scrolling, so a deep link like /#contact waits until it has finished.
  useEffect(() => {
    if (isLoading) return;
    if (first.current) {
      first.current = false;
      // Re-scroll once the web font has loaded, since swapping it in shifts the layout
      if (hash) document.fonts.ready.then(() => scrollForLocation(hash, false));
      return;
    }
    scrollForLocation(hash, !matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, [key, hash, isLoading]);

  return (
    <MenuProvider>
      <SvgSymbols />
      {isLoading ? <PageLoader onFinish={finishLoading} /> : null}
      <a className="skip" href="#main">
        Skip to content
      </a>
      <MenuOverlay />
      <StickyNav />
      {/* Home: framed hero + bento cards. Other pages: one frame around the banner and content. */}
      {path === "/" ? (
        <div id="app-content" className="home">
          {route(path)}
        </div>
      ) : (
        <div id="app-content" className="shell">
          <div className="frame shell-frame" />
          {route(path)}
        </div>
      )}
      <PwaControls />
    </MenuProvider>
  );
}
