import { DOT, GLYPHS, SHIFTER, SPACE, TITTLE } from "@/motion/glyphs";

type Glyph = { w: number; top: number; bottom: number; d: string };

const G = GLYPHS as Record<string, Glyph>;
const WORD = [..."clupai"];
// Where "ai" starts, for the blue accent.
const AI = WORD.length - 2;

function layOut(gap = SPACE)
{
  let x = 0;
  let iX = 0;
  const letters = WORD.map((ch, i) => {
    const at = x;
    if (ch === "i") {
      iX = x;
    }
    x += G[ch].w + gap;
    return { key: `${ch}${i}`, x: at, d: G[ch].d };
  });
  // The star on the i reaches a little past it.
  return { letters, iX, width: x - gap + DOT.over };
}

// How much the small logotype is thickened: a stroke this wide, in glyph units, round each letter.
// It takes the Inter Tight 600 outlines to about a bold, like the live site's logo.
const BOLD = 6;

// The small logotype. With accent, "ai" and the star take --mark-ai: blue on dark bars, a deeper blue on light ones.
// height is the word's own, as if the i had a plain dot; the star stands a little above it.
export function Mark({ height, className, accent = false }: { height: number; className?: string; accent?: boolean })
{
  // The stroke grows each letter by half of it on every side, so the gaps grow by as much to stay open.
  const { letters, iX, width } = layOut(SPACE + BOLD);
  const pad = BOLD / 2;
  const bottom = G.p.bottom + pad + 1;
  const u = height / (bottom - (TITTLE.y - TITTLE.size / 2 - pad - 1));
  const top = DOT.top - pad - 1;
  const ai = "var(--mark-ai, var(--blue))";
  const paint = (blue: boolean) => ({ fill: blue ? ai : "currentColor", stroke: blue ? ai : "currentColor" });
  return (
    <svg
      className={className}
      viewBox={`${-pad} ${top} ${width + pad} ${bottom - top}`}
      height={(bottom - top) * u}
      width={(width + pad) * u}
      strokeWidth={BOLD}
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {letters.map((l, i) => (
        <path key={l.key} transform={`translate(${l.x} 0)`} d={l.d} {...paint(accent && i >= AI)} />
      ))}
      <path transform={`translate(${iX} ${-pad})`} d={DOT.d} {...paint(accent)} stroke="none" />
    </svg>
  );
}

// The full word with the mascot standing on the i, for a page that isn't moving.
// With a fill, the letters are a window onto that picture, as the moving home page has them.
export function StaticWord({ className, fill }: { className?: string; fill?: string })
{
  const { letters, iX, width } = layOut();
  const dotX = iX + G.i.w / 2;
  // With Shifter off the star on the i is part of the word, so the picture has to reach the top of it.
  const top = SHIFTER ? G.l.top : DOT.top;
  const bottom = G.p.bottom;
  const S = TITTLE.size * 1.15;
  const feet = -14;
  // The same face as the live mascot: see SHAPES.circle in motion/shapes.js and .dot-eyes in globals.css.
  const eyeW = S * 0.088;
  const eyeH = S * 0.25;
  const eyeGap = S * 0.085;
  const eyesX = dotX + S * 0.07;
  const eyesY = feet - S + S * 0.39;
  return (
    <svg className={className} viewBox={`0 -70 ${width} 210`} overflow="visible" role="img" aria-label="clupai">
      {letters.map((l) => (
        <path key={l.key} transform={`translate(${l.x} 0)`} d={l.d} fill="currentColor" />
      ))}
      {!SHIFTER && <path transform={`translate(${iX} 0)`} d={DOT.d} fill="currentColor" />}
      {fill && (
        <>
          <clipPath id="static-word-fill">
            {letters.map((l) => (
              <path key={l.key} transform={`translate(${l.x} 0)`} d={l.d} />
            ))}
            {!SHIFTER && <path transform={`translate(${iX} 0)`} d={DOT.d} />}
          </clipPath>
          <image
            href={fill}
            x={0}
            y={top}
            width={width}
            height={bottom - top}
            preserveAspectRatio="xMidYMid slice"
            clipPath="url(#static-word-fill)"
          />
        </>
      )}
      {SHIFTER && <circle cx={dotX} cy={feet - S / 2} r={S / 2} fill="#ffe100" />}
      {SHIFTER && [-1, 1].map((side) => {
        const cx = eyesX + side * (eyeGap + eyeW) / 2;
        return (
          <rect
            key={side}
            x={cx - eyeW / 2}
            y={eyesY - eyeH / 2}
            width={eyeW}
            height={eyeH}
            rx={eyeW / 2}
            transform={`rotate(11 ${cx} ${eyesY})`}
            fill="#070707"
          />
        );
      })}
    </svg>
  );
}
