import type { ReactNode } from "react";

/** A framed card; on Home each one fills a screen and carries its section's anchor id. */
export default function Card({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <div className={`card ${className}`} id={id}>
      <div className="frame card-frame" />
      {children}
    </div>
  );
}
