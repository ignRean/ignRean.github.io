"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/content/site";
import { useBoard } from "../board/context";

type HandGesture = "pinch" | "double" | "drag" | "ema";

const HAND_POINTS: [number, number][] = [
  [50, 90],
  [37, 82], [28, 72], [22, 62], [17, 53],
  [40, 56], [38, 42], [37, 33], [36, 24],
  [50, 54], [50, 38], [50, 28], [50, 18],
  [59, 56], [61, 42], [62, 33], [63, 25],
  [67, 60], [71, 49], [73, 42], [75, 35],
];

const HAND_BONES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const GESTURE_INFO: Record<HandGesture, { label: string; note: string; active: number[] }> = {
  pinch: {
    label: "Pinch → Click",
    note: "Thumb tip (4) + index tip (8) distance threshold triggers primary click; middle pinch triggers right-click.",
    active: [4, 8],
  },
  double: {
    label: "Double pinch → <400ms",
    note: "State machine detects two pinches within 400 ms as a native OS double-click.",
    active: [4, 8, 12],
  },
  drag: {
    label: "Hold → Drag",
    note: "Sustained pinch locks mouse-down state for window dragging with boundary-loss failsafe.",
    active: [4, 8, 0],
  },
  ema: {
    label: "EMA α=0.35 → -65% jitter",
    note: "Exponential Moving Average smooths raw 30+ FPS MediaPipe landmarks without noticeable pointer lag.",
    active: [8],
  },
};

function InteractiveHandDiagram() {
  const [gesture, setGesture] = useState<HandGesture>("pinch");
  const current = GESTURE_INFO[gesture];

  return (
    <div className="diagram-box">
      <div className="diagram-pills" role="group" aria-label="H.A.N.D. gesture modes">
        {(Object.keys(GESTURE_INFO) as HandGesture[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`diagram-pill${gesture === key ? " is-active" : ""}`}
            aria-pressed={gesture === key}
            onClick={() => setGesture(key)}
          >
            {GESTURE_INFO[key].label}
          </button>
        ))}
      </div>

      <svg className="sketch sketch-hand diagram-svg" viewBox="0 0 100 100" role="img" aria-label="Interactive 21 hand landmarks diagram">
        {gesture === "ema" && (
          <>
            <path
              className="ema-raw"
              d="M14 26 L 22 18 L 28 29 L 36 16 L 44 25 L 52 17 L 60 27"
              fill="none"
            />
            <path
              className="ema-smooth"
              d="M14 23 C 26 22, 42 22, 60 22"
              fill="none"
            />
          </>
        )}
        <g className="bones">
          {HAND_BONES.map(([a, b], i) => (
            <line key={i} x1={HAND_POINTS[a][0]} y1={HAND_POINTS[a][1]} x2={HAND_POINTS[b][0]} y2={HAND_POINTS[b][1]} />
          ))}
        </g>
        {(gesture === "pinch" || gesture === "double" || gesture === "drag") && (
          <path className="pinch is-highlight" d="M17 53 Q 26 34 36 24" />
        )}
        {gesture === "double" && <path className="pinch is-highlight" d="M17 53 Q 33 34 50 18" />}
        <g className="joints">
          {HAND_POINTS.map(([x, y], i) => {
            const lit = current.active.includes(i);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={lit ? 3.2 : 1.7}
                className={lit ? "is-lit" : undefined}
              />
            );
          })}
        </g>
      </svg>
      <p className="diagram-caption">{current.note}</p>
    </div>
  );
}

function BenchmarkDiagram() {
  return (
    <div className="diagram-box benchmark-box">
      <p className="diagram-kicker">50,000-record study · execution plan comparison</p>
      <div className="bench-grid">
        <div className="bench-col">
          <h4>MongoDB</h4>
          <ul>
            <li>
              <span className="bench-tag">Scan</span>
              <span>COLLSCAN vs IXSCAN (B-tree)</span>
            </li>
            <li>
              <span className="bench-tag">Join</span>
              <span>Aggregation pipeline ($lookup)</span>
            </li>
            <li>
              <span className="bench-tag">Tool</span>
              <span>explain(&quot;executionStats&quot;)</span>
            </li>
          </ul>
        </div>
        <div className="bench-col">
          <h4>Oracle Database</h4>
          <ul>
            <li>
              <span className="bench-tag">Scan</span>
              <span>TABLE ACCESS FULL vs INDEX RANGE</span>
            </li>
            <li>
              <span className="bench-tag">Join</span>
              <span>Normalized SQL &amp; PL/SQL joins</span>
            </li>
            <li>
              <span className="bench-tag">Tool</span>
              <span>EXPLAIN PLAN / cost optimizer</span>
            </li>
          </ul>
        </div>
      </div>
      <p className="diagram-caption">
        Every query benchmark in the IEEE paper was paired with its engine&apos;s execution plan rather than black-box timings alone.
      </p>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
  onContact,
}: {
  project: Project | null;
  onClose: () => void;
  onContact: () => void;
}) {
  const { hydrated, setModalOpen } = useBoard();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setModalOpen(Boolean(project));
    if (!project) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      setModalOpen(false);
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [project, onClose, setModalOpen]);

  if (!hydrated || !project) return null;

  return createPortal(
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <span className="tape" aria-hidden="true" />
        <button
          ref={closeRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close field notes"
        >
          Close · Esc
        </button>

        <div className="modal-layout">
          <div className="modal-media">
            {project.image ? (
              <figure className="modal-frame">
                <img src={project.image.src} alt={project.image.alt} />
                <figcaption>{project.caption}</figcaption>
              </figure>
            ) : project.sketch === "hand" ? (
              <InteractiveHandDiagram />
            ) : (
              <BenchmarkDiagram />
            )}
          </div>

          <div className="modal-body">
            <div className="modal-head">
              <h3 id="modal-project-title" className="modal-title">
                {project.title}
              </h3>
              {(project.period || project.role) && (
                <p className="modal-meta">
                  {[project.role, project.period].filter(Boolean).join(" · ")}
                </p>
              )}
              {project.status && <p className="project-status">{project.status}</p>}
            </div>

            <p className="modal-summary">{project.summary}</p>

            <div className="modal-section">
              <h4 className="modal-label">Measured impact &amp; implementation</h4>
              <ul className="modal-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-section">
              <h4 className="modal-label">Engineering note</h4>
              <p className="modal-note">{project.engineeringNote}</p>
            </div>

            <p className="project-stack modal-stack">{project.stack.join(" · ")}</p>

            {project.repoNote && <p className="modal-repo-note">{project.repoNote}</p>}

            <div className="modal-actions">
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="modal-link"
                >
                  {link.label} ↗
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
              ))}
              {project.repoNote && (
                <button type="button" className="modal-walkthrough" onClick={onContact}>
                  Ask for a walkthrough →
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}
