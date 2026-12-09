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
  const { played, skipped, active } = useSheet();
  const { reduced, xray, overview } = useBoard();
  const [el, setEl] = useState<HTMLElement | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!el) return;

    // X-Ray mode: replay on the active sheet with the Zhang-Suen blueprint skeleton kept visible.
    if (xray) {
      if (!active || overview) return;
      let stop: (() => void) | undefined;
      const timer = window.setTimeout(() => {
        const spans = Array.from(el.querySelectorAll<HTMLElement>(".wr"));
        stop = write(spans, {
          ink: getComputedStyle(el).color,
          max: Math.min(max, 1100),
          xray: true,
          keepCanvas: true,
        });
      }, 40);
      return () => {
        window.clearTimeout(timer);
        stop?.();
      };
    }

    if (done || reduced || skipped || overview) return;
    if (!played || !active) return;

    let stop: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      const spans = Array.from(el.querySelectorAll<HTMLElement>(".wr"));
      stop = write(spans, {
        ink: getComputedStyle(el).color,
        max,
        onDone: () => setDone(true),
      });
    }, delay);

    return () => {
      window.clearTimeout(timer);
      stop?.();
    };
  }, [played, skipped, done, reduced, xray, overview, active, delay, max, el]);

  const isDone = !xray && (done || reduced || skipped || overview);
  const words = text.split(" ");

  return createElement(
    as,
    {
      ref: setEl,
      id,
      tabIndex,
      className: `write${isDone ? " is-done" : ""}${className ? ` ${className}` : ""}`,
    },
    words.map((word, i) => (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className="wr">{word}</span>
      </Fragment>
    )),
  );
}
