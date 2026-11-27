"use client";

import { createElement, Fragment, useEffect, useState } from "react";
import { write } from "@/lib/writer";
import { useBoard, useSheet } from "../board/context";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** ms after the sheet starts playing */
  delay?: number;
  /** longest the whole text may take to write, in ms */
  max?: number;
  className?: string;
  id?: string;
  tabIndex?: number;
};

/** Text that writes itself stroke by stroke, like a freehand marker, when its sheet plays.
    The real text stays in the page (transparent until written) for screen readers and search. */
export function Write({ text, as = "span", delay = 0, max = 2000, className, id, tabIndex }: Props) {
  const { played, skipped } = useSheet();
  const { reduced } = useBoard();
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (reduced || skipped) {
      setDone(true); // eslint-disable-line react-hooks/set-state-in-effect -- no animation: show the text at once
      return;
    }
    if (!played || !el) return;
    let stop: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      const spans = Array.from(el.querySelectorAll<HTMLElement>(".wr"));
      stop = write(spans, { ink: getComputedStyle(el).color, max, onDone: () => setDone(true) });
    }, delay);
    return () => {
      window.clearTimeout(timer);
      stop?.();
    };
  }, [played, skipped, done, reduced, delay, max, el]);

  const words = text.split(" ");
  return createElement(
    as,
    { ref: setEl, id, tabIndex, className: `write${done ? " is-done" : ""}${className ? ` ${className}` : ""}` },
    words.map((word, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className="wr">{word}</span>
      </Fragment>
    )),
  );
}
