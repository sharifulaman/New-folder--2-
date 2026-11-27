import type { PostCoverKind } from "../../types";

// Deterministic "code editor" lines so the cover looks the same on every render
const codeLines = (() => {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const colors = ["#e8e8e8", "#bdbdbd", "#9a9a9a", "#777", "#d0d0d0", "#5f5f5f"];
  const out: { x: number; y: number; w: number; c: string; o: number }[] = [];
  for (let y = 14; y < 490; y += 20) {
    let x = [22, 40, 58][Math.floor(rnd() * 3)];
    const n = 1 + Math.floor(rnd() * 4);
    for (let i = 0; i < n; i++) {
      const w = 20 + Math.floor(rnd() * 54);
      out.push({ x, y, w, c: colors[Math.floor(rnd() * colors.length)], o: 0.45 + rnd() * 0.5 });
      x += w + 10;
    }
  }
  return out;
})();

/** Illustrated cover art for blog posts (no image files needed). */
export default function PostCover({ kind }: { kind: PostCoverKind }) {
  if (kind === "code") {
    return (
      <svg viewBox="0 0 340 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="340" height="500" fill="#0f0f0f" />
        <g transform="rotate(-7 170 250)">
          {codeLines.map((l, i) => (
            <rect key={i} x={l.x} y={l.y} width={l.w} height="6" rx="3" fill={l.c} opacity={l.o.toFixed(2)} />
          ))}
        </g>
        <g fill="none" strokeWidth="5" strokeLinecap="round">
          <path d="M-10 40C90 60 130 10 230-10" stroke="#8a8a8a" />
          <path d="M-10 75C110 90 170 50 280-10" stroke="#d0d0d0" />
        </g>
      </svg>
    );
  }
  if (kind === "mug") {
    return (
      <svg viewBox="0 0 340 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="pc-bg" x2="0" y2="1">
            <stop stopColor="#3c3c3c" />
            <stop offset="1" stopColor="#0b0b0b" />
          </linearGradient>
          <linearGradient id="pc-mug">
            <stop stopColor="#1c1c1c" />
            <stop offset=".45" stopColor="#4a4a4a" />
            <stop offset="1" stopColor="#141414" />
          </linearGradient>
        </defs>
        <rect width="340" height="500" fill="url(#pc-bg)" />
        <circle cx="285" cy="85" r="90" fill="#a0a0a0" opacity=".18" />
        <path d="M240 190c75-8 75 125-5 120" fill="none" stroke="#2c2c2c" strokeWidth="24" />
        <rect x="75" y="130" width="175" height="235" rx="26" fill="url(#pc-mug)" />
        <ellipse cx="162" cy="140" rx="82" ry="14" fill="#0b0b0b" />
        <g fill="#f2f2f2" fontFamily="Inter,sans-serif" fontWeight="800" fontSize="34">
          <text x="98" y="205">Build.</text>
          <text x="98" y="248">Test.</text>
          <text x="98" y="291">Ship.</text>
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 340 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="340" height="500" fill="#dedcda" />
      <path d="M0 300 340 235V500H0Z" fill="#c9c6c3" />
      <g transform="rotate(-9 150 190)">
        <rect x="40" y="80" width="190" height="250" rx="12" fill="#fff" />
        <g fill="#d3d0cd">
          <rect x="60" y="105" width="100" height="12" rx="6" />
          <rect x="60" y="135" width="150" height="7" rx="3" />
          <rect x="60" y="153" width="130" height="7" rx="3" />
          <rect x="60" y="171" width="145" height="7" rx="3" />
        </g>
        <rect x="60" y="205" width="150" height="90" rx="8" fill="#3d3d3d" />
      </g>
      <circle cx="245" cy="255" r="76" fill="#161616" />
      <circle cx="245" cy="255" r="56" fill="#33363a" />
      <circle cx="245" cy="255" r="38" fill="#0b0d10" />
      <circle cx="228" cy="237" r="12" fill="#b0b0b0" opacity=".75" />
      <rect x="55" y="335" width="170" height="14" rx="7" fill="#262626" transform="rotate(14 140 342)" />
    </svg>
  );
}
