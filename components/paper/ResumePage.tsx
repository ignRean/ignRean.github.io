"use client";

import { motion } from "motion/react";
import { person } from "@/content/site";
import { useSheet } from "../board/context";
import { Flow } from "../ink/Flow";
import { Scribble } from "../ink/Scribble";

const LINES: [string, string[]][] = [
  ["Education", ["92%", "70%"]],
  ["Projects", ["96%", "84%", "90%", "62%"]],
  ["Experience", ["88%", "74%"]],
  ["Skills", ["94%", "58%"]],
];

/** The resume as a printed page tucked behind the polaroid. One click opens the PDF. */
export function ResumePage({ delay = 0 }: { delay?: number }) {
  const { played, skipped } = useSheet();
  return (
    <motion.a
      key={skipped ? "now" : "play"}
      className="resume"
      href={person.resume}
      target="_blank"
      rel="noopener"
      aria-label="Resume (PDF)"
      initial={skipped ? false : { opacity: 0, x: "-18%", y: "-20%", rotate: -4 }}
      animate={played || skipped ? { opacity: 1, x: 0, y: 0, rotate: 6 } : undefined}
      transition={skipped ? { duration: 0 } : { delay: delay / 1000, duration: 0.8, ease: [0.2, 0.8, 0.25, 1] }}
    >
      <span className="resume-sheet">
        <span className="printout" aria-hidden="true">
          <b className="pr-name">{person.name}</b>
          <span className="pr-sub">Software Engineer · Sunway University &amp; Lancaster University</span>
          {LINES.map(([heading, widths]) => (
            <span key={heading} className="pr-group">
              <b className="pr-h">{heading}</b>
              {widths.map((w, i) => (
                <i key={i} style={{ width: w }} />
              ))}
            </span>
          ))}
        </span>
        <span className="resume-note" aria-hidden="true">
          <Flow as="span" text="My resume" delay={delay + 600} step={80} />
          <Scribble
            viewBox="0 0 24 18"
            delay={delay + 900}
            strokes={[
              { d: "M2 15 C 8 11, 14 8, 21 3", at: 0, dur: 260 },
              { d: "M13 2 L 21 3 L 19 11", at: 250, dur: 160 },
            ]}
          />
        </span>
      </span>
    </motion.a>
  );
}
