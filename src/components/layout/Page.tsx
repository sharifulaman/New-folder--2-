import type { ReactNode } from "react";
import { Deco, Icon } from "../shared/Shapes";
import Footer from "./Footer";

/** The content area below the hero / page banner. The shared frame around both is drawn in App. */
export default function Page({ children, compact = false }: { children: ReactNode; compact?: boolean }) {
  return (
    <div className="margin-wrap">
      <main className={`page${compact ? " page-compact" : ""}`} id="main">
        <Deco shape="cube-a" className="p1" />
        <Deco shape="cube-dim" className="p2" />
        {!compact && (
          <>
            <Deco shape="cube-b" className="p3" />
            <Deco shape="cube-dim" className="p4" />
            <Deco shape="cube-dim" className="p5" />
          </>
        )}
        <Deco shape="cube-c" className="p6" />
        <Deco shape="cube-dim" className="p7" />
        <a className="round prev" href="#top" aria-label="Back to top">
          <Icon id="chev-l" />
        </a>

        {children}

        <Footer />
      </main>
    </div>
  );
}
