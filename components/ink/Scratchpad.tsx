"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { write, type WriteStats } from "@/lib/writer";

const DEFAULT_TEXT = "Try it!";

/** Interactive margin scratchpad demonstrating lib/writer.ts (Zhang-Suen + RDP) live. */
export function Scratchpad() {
  const [input, setInput] = useState(DEFAULT_TEXT);
  const [text, setText] = useState(DEFAULT_TEXT);
  const [skeleton, setSkeleton] = useState(true);
  const [stats, setStats] = useState<WriteStats | null>(null);
  const [runId, setRunId] = useState(0);
  const [done, setDone] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);

  const runWrite = useCallback(() => {
    const container = previewRef.current;
    if (!container) return undefined;
    const spans = Array.from(container.querySelectorAll<HTMLElement>(".wr"));
    if (!spans.length) return undefined;
    return write(spans, {
      ink: getComputedStyle(container).color,
      max: 1400,
      xray: skeleton,
      keepCanvas: skeleton,
      onDone: (s) => {
        setStats(s);
        setDone(true);
      },
    });
  }, [skeleton]);

  useEffect(() => {
    if (runId === 0) return;
    let stop: (() => void) | undefined;
    const id = window.requestAnimationFrame(() => {
      stop = runWrite();
    });
    return () => {
      window.cancelAnimationFrame(id);
      stop?.();
    };
  }, [runId, text, skeleton, runWrite]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = input.trim().slice(0, 22) || DEFAULT_TEXT;
    setText(cleaned);
    setDone(false);
    setRunId((n) => n + 1);
  };

  const words = text.split(/\s+/).filter(Boolean);
  const showDomText = runId === 0 || (!skeleton && done);

  return (
    <section className="scratchpad" aria-label="Handwriting engine demo">
      <div className="scratchpad-head">
        <h3 className="scratchpad-title">How these headings draw themselves</h3>
        <label className="scratchpad-check">
          <input
            type="checkbox"
            checked={skeleton}
            onChange={(e) => {
              setSkeleton(e.target.checked);
              setDone(false);
              setRunId((n) => (n === 0 ? 1 : n + 1));
            }}
          />
          <span>Show 1px skeleton</span>
        </label>
      </div>

      <p className="scratchpad-desc">
        Zero SVGs or animation libraries: each word is rasterised to a canvas, thinned with Zhang-Suen, simplified with
        Ramer-Douglas-Peucker, and traced live in <code>lib/writer.ts</code>.
      </p>

      <form className="scratchpad-form" onSubmit={handleSubmit}>
        <label htmlFor="scratchpad-input" className="sr-only">
          Text to draw with the marker engine
        </label>
        <input
          id="scratchpad-input"
          type="text"
          className="scratchpad-input"
          maxLength={22}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your name..."
        />
        <button type="submit" className="scratchpad-btn">
          Write
        </button>
      </form>

      <div ref={previewRef} className={`scratchpad-stage${showDomText ? " is-done" : ""}`} aria-live="polite">
        <span className="scratchpad-words">
          {words.map((w, i) => (
            <span key={`${w}-${i}`}>
              {i > 0 && " "}
              <span className="wr">{w}</span>
            </span>
          ))}
        </span>
      </div>

      <p className="scratchpad-stats">
        {stats
          ? `${stats.passes} thinning passes · ${stats.strokes} strokes · ${stats.points} pts`
          : "Click Write (or press X anywhere) to trace the Zhang-Suen skeleton."}
      </p>
    </section>
  );
}
