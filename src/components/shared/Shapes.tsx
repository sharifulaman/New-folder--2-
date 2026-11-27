import type { CSSProperties } from "react";

/** Rendered once in App; everything else references these with <use href="#id">. */
export function SvgSymbols() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="cube-a" viewBox="53 52 441 388">
        <path fill="#bdbdbd" d="M150 73 342 52 245 292 53 307Z" />
        <path fill="#d9d9d9" d="M342 52 494 206 399 436 245 292Z" />
        <path fill="#8c8c8c" d="M53 307 245 292 399 436 192 440Z" />
      </symbol>
      <symbol id="cube-b" viewBox="35 54 467 397">
        <path fill="#bdbdbd" d="M128 69 335 54 250 308 35 321Z" />
        <path fill="#d9d9d9" d="M335 54 502 188 420 438 250 308Z" />
        <path fill="#8c8c8c" d="M35 321 250 308 420 438 198 451Z" />
      </symbol>
      <symbol id="cube-c" viewBox="613 345 311 272">
        <path fill="#bdbdbd" d="M613 439 718 351 777 520 663 612Z" />
        <path fill="#d9d9d9" d="M718 351 845 345 924 522 777 520Z" />
        <path fill="#8c8c8c" d="M663 612 777 520 924 522 808 617Z" />
      </symbol>
      <symbol id="cube-dim" viewBox="41 33 325 305">
        <path fill="#2b2b2b" d="M127 66 215 215 135 338 41 184Z" />
        <path fill="#262626" d="M127 66 276 33 366 185 215 215Z" />
        <path fill="#202020" d="M215 215 366 185 286 303 135 338Z" />
      </symbol>
      <symbol id="smiley" viewBox="0 0 100 96">
        <defs>
          <radialGradient id="skin" cx=".4" cy=".28" r=".85">
            <stop offset="0" stopColor="#fff" />
            <stop offset=".65" stopColor="#e6e2e6" />
            <stop offset="1" stopColor="#b9adb3" />
          </radialGradient>
        </defs>
        <circle cx="53" cy="48" r="47" fill="url(#skin)" />
        <g fill="#0c0b0d" stroke="#222025" strokeWidth="2" strokeLinejoin="round">
          <path d="M5 38Q20 33 35 35Q39 37 37 49Q33 61 21 61Q8 60 6 49Z" />
          <path d="M45 33Q61 28 76 30Q79 33 77 44Q73 57 61 58Q48 57 46 44Z" />
        </g>
        <path d="M34 39q7-5 13-2" fill="none" stroke="#222025" strokeWidth="3" />
        <path d="M12 42l9-3-5 14M54 37l9-3" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 70Q47 81 64 67" fill="none" stroke="#18161a" strokeWidth="5.5" strokeLinecap="round" />
      </symbol>
      <symbol id="chev-r" viewBox="0 0 24 24">
        <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="chev-l" viewBox="0 0 24 24">
        <path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="chev-d" viewBox="0 0 24 24">
        <path d="m4 8 8 8 8-8" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="arrow-ur" viewBox="0 0 24 24">
        <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
    </svg>
  );
}

export type ShapeId = "cube-a" | "cube-b" | "cube-c" | "cube-dim" | "smiley";

const viewBoxes: Record<ShapeId, string> = {
  "cube-a": "0 0 441 388",
  "cube-b": "0 0 467 397",
  "cube-c": "0 0 311 272",
  "cube-dim": "0 0 325 305",
  smiley: "0 0 100 96",
};

interface DecoProps {
  shape: ShapeId;
  className: string;
  /** mouse-parallax strength in px (hero only) */
  depth?: number;
  style?: CSSProperties;
}

/** A floating cube or face. Purely decorative. */
export function Deco({ shape, className, depth, style }: DecoProps) {
  return (
    <div className={`deco ${className}`} data-depth={depth} style={style} aria-hidden="true">
      <svg viewBox={viewBoxes[shape]}>
        <use href={`#${shape}`} />
      </svg>
    </div>
  );
}

export function Icon({ id, className }: { id: "chev-r" | "chev-l" | "chev-d" | "arrow-ur"; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}
