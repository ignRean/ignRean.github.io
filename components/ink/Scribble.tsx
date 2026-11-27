import type { CSSProperties } from "react";

type Stroke = { d: string; at: number; dur: number; thin?: boolean };

/** A hand-drawn SVG that draws itself, stroke by stroke, when its sheet plays.
    Pure CSS (stroke-dashoffset on a normalised pathLength), see .scribble in globals.css. */
export function Scribble({
  viewBox,
  strokes,
  delay = 0,
  className,
  preserveAspectRatio,
}: {
  viewBox: string;
  strokes: Stroke[];
  delay?: number;
  className?: string;
  preserveAspectRatio?: string;
}) {
  return (
    <svg
      className={`scribble${className ? ` ${className}` : ""}`}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
      focusable="false"
    >
      {strokes.map((s, i) => (
        <path
          key={i}
          d={s.d}
          pathLength={1}
          className={s.thin ? "thin" : undefined}
          style={{ "--d": `${delay + s.at}ms`, "--dur": `${s.dur}ms` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
