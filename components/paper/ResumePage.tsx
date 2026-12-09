import type { CSSProperties } from "react";
import { person } from "@/content/site";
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
  return (
    <a
      className="resume"
      href={person.resume}
      target="_blank"
      rel="noopener"
      aria-label="Resume (PDF, opens in new tab)"
      style={{ "--d": `${delay}ms` } as CSSProperties}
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
    </a>
  );
}
