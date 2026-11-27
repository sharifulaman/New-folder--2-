import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { setTheme, useTheme } from "../../theme";

const CORD = 52; // resting cord length in SVG units
const MAX_PULL = 42; // how far the cord stretches
const TRIGGER = 18; // pull at least this far to switch

function LampArt({ id, pull = 0 }: { id: string; pull?: number }) {
  return (
    <svg viewBox="0 0 140 250" aria-hidden="true">
      <defs>
        <linearGradient id={`beam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`bulb-${id}`}>
          <stop offset="0" stopColor="#fffdf3" />
          <stop offset=".55" stopColor="#ffeab0" />
          <stop offset="1" stopColor="#ffeab0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* beam of light, only visible when on */}
      <path className="lamp-beam" d="M18 96 L122 96 L170 250 L-30 250 Z" fill={`url(#beam-${id})`} />
      {/* base, stem and neck */}
      <ellipse className="lamp-metal" cx="70" cy="238" rx="44" ry="9" />
      <rect className="lamp-metal-dark" x="26" y="230" width="88" height="8" rx="4" />
      <rect className="lamp-metal" x="66" y="104" width="8" height="128" rx="3" />
      <rect className="lamp-metal-dark" x="62" y="96" width="16" height="12" rx="3" />
      {/* bulb glow + bulb */}
      <circle className="lamp-glow" cx="70" cy="100" r="34" fill={`url(#bulb-${id})`} />
      <circle className="lamp-bulb" cx="70" cy="100" r="11" />
      {/* shade */}
      <path className="lamp-shade" d="M42 16 Q70 8 98 16 L126 94 Q70 106 14 94 Z" />
      <path className="lamp-rim" d="M14 94 Q70 106 126 94" />
      {/* pull cord: the line stretches and the bead follows the pull */}
      <g className="lamp-cord" style={{ "--s": (CORD + pull) / CORD, "--pull": `${pull}px` } as CSSProperties}>
        <line x1="104" y1="98" x2="104" y2={98 + CORD} />
        <circle cx="104" cy={102 + CORD} r="5" />
      </g>
    </svg>
  );
}

/**
 * Table lamp that switches the theme: on = light mode, off = dark mode.
 * `lg` (hero): clicking the lamp does nothing; pull the cord down to switch it, pull again to switch back.
 * `sm` (bars): a compact icon button.
 */
export default function Lamp({ size = "sm", className = "" }: { size?: "sm" | "lg"; className?: string }) {
  const on = useTheme() === "light";
  const toggle = () => setTheme(on ? "dark" : "light");
  const label = on ? "Pull the cord to turn the lamp off (dark mode)" : "Pull the cord to turn the lamp on (light mode)";

  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ y: number; scale: number } | null>(null);
  const svgWrap = useRef<HTMLDivElement>(null);

  if (size === "sm") {
    return (
      <button type="button" className={`lamp lamp-sm ${className}`} aria-pressed={on} aria-label={label.replace("Pull the cord to turn", "Turn")} onClick={toggle}>
        <LampArt id="sm" />
      </button>
    );
  }

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const w = svgWrap.current?.getBoundingClientRect().width || 140;
    drag.current = { y: e.clientY, scale: 140 / w };
    setDragging(true);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!drag.current) return;
    const dy = (e.clientY - drag.current.y) * drag.current.scale;
    setPull(Math.max(0, Math.min(MAX_PULL, dy)));
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    if (pull >= TRIGGER) toggle();
    setPull(0); // springs back up (CSS transition)
  };
  // Keyboard: Enter / Space gives the cord a tug and switches
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    setPull(MAX_PULL * 0.7);
    window.setTimeout(() => {
      toggle();
      setPull(0);
    }, 160);
  };

  return (
    <div className={`lamp lamp-lg${on ? " is-on" : ""}${dragging ? " dragging" : ""} ${className}`} ref={svgWrap}>
      <LampArt id="lg" pull={pull} />
      <button
        type="button"
        className="lamp-pull"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      />
    </div>
  );
}
