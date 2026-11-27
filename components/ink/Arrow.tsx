"use client";

import type { SheetId } from "@/lib/sheets";
import { useBoard } from "../board/context";
import { Scribble } from "./Scribble";
import { Write } from "./Write";

export type Dir = "up" | "down" | "left" | "right" | "ne" | "sw";

// Three hand-drawn shapes: a scribbled underline that turns into an arrowhead,
// a wavy vertical arrow, and a diagonal one. Left/up/sw are mirrored in CSS.
const SHAPES = {
  h: {
    viewBox: "0 0 150 40",
    strokes: [
      { d: "M4 17 C 38 12, 82 21, 132 15", at: 0, dur: 420 },
      { d: "M12 26 C 50 21, 92 28, 128 23", at: 150, dur: 400, thin: true },
      { d: "M118 4 L 142 15 L 117 28", at: 350, dur: 260 },
    ],
  },
  v: {
    viewBox: "0 0 44 100",
    strokes: [
      { d: "M22 3 C 14 24, 30 44, 22 64 C 18 74, 20 84, 22 94", at: 0, dur: 480 },
      { d: "M10 80 L 22 96 L 35 79", at: 430, dur: 240 },
    ],
  },
  d: {
    viewBox: "0 0 70 70",
    strokes: [
      { d: "M6 64 C 16 48, 34 28, 58 12", at: 0, dur: 420 },
      { d: "M42 10 L 60 10 L 59 28", at: 400, dur: 220 },
    ],
  },
} as const;

const SHAPE_OF: Record<Dir, keyof typeof SHAPES> = { left: "h", right: "h", up: "v", down: "v", ne: "d", sw: "d" };

/** A handwritten label with a hand-drawn arrow. Clicking it slides the board to another sheet. */
export function Arrow({
  dir,
  to,
  label,
  delay = 0,
  labelMax = 600,
}: {
  dir: Dir;
  to: SheetId;
  label: string;
  delay?: number;
  labelMax?: number;
}) {
  const { go } = useBoard();
  const shape = SHAPES[SHAPE_OF[dir]];
  const text = <Write className="arrow-label" text={label} delay={delay} max={labelMax} />;
  const drawing = (
    <Scribble className={`shape-${SHAPE_OF[dir]}`} viewBox={shape.viewBox} strokes={[...shape.strokes]} delay={delay + 450} />
  );

  return (
    <button type="button" className={`arrow arrow-${dir}`} onClick={() => go(to)}>
      {dir === "sw" ? (
        <>
          {drawing}
          {text}
        </>
      ) : (
        <>
          {text}
          {drawing}
        </>
      )}
    </button>
  );
}
