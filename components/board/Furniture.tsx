"use client";

import { useState } from "react";
import { SHEETS, SHEET_IDS, type SheetId } from "@/lib/sheets";
import { useBoard } from "./context";

/** Things fixed to the drafting table rather than drawn on the paper. */
export function Furniture() {
  const { current, go, overview, toggleOverview, xray, toggleXray, navHint } = useBoard();
  const [hovered, setHovered] = useState<SheetId | null>(null);
  const shown = hovered ?? current;
  const here = SHEETS[current];
  const labelSheet = SHEETS[shown];

  return (
    <>
      {/* Gives every hand-drawn line a slight marker wobble (used via `filter: url(#rough)`). */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id="rough" x="-20%" y="-50%" width="140%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={2.4} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Top-left drafting controls: clickable 3x3 sheet map + Full table + X-Ray toggles. */}
      <nav className="sheetmap" aria-label="Drafting table map">
        <div className="sheetmap-grid">
          {SHEET_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="sheetmap-cell"
              style={{ gridColumn: SHEETS[id].c + 1, gridRow: SHEETS[id].r + 1 }}
              aria-label={`Go to ${SHEETS[id].name}`}
              aria-current={id === current && !overview ? "location" : undefined}
              title={SHEETS[id].name}
              onMouseEnter={() => setHovered(id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered(null)}
              onClick={() => go(id)}
            />
          ))}
        </div>

        <span className="sheetmap-name" aria-hidden="true">
          {overview && !hovered ? "Full table · pick a sheet" : `${labelSheet.no} · ${labelSheet.name}`}
        </span>

        <div className="table-controls">
          <button
            type="button"
            className={`table-btn${overview ? " is-on" : ""}`}
            aria-pressed={overview}
            onClick={toggleOverview}
          >
            {overview ? "Zoom in" : "Full table"}
            <kbd aria-hidden="true">M</kbd>
          </button>
          <button
            type="button"
            className={`table-btn table-btn-xray${xray ? " is-on" : ""}`}
            aria-pressed={xray}
            onClick={toggleXray}
            title="Show live Zhang-Suen skeleton strokes on headings"
          >
            {xray ? "X-Ray: on" : "X-Ray"}
            <kbd aria-hidden="true">X</kbd>
          </button>
        </div>
      </nav>

      <div className="frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      {(current === "hero" || overview) && (
        <div className="titleblock" aria-hidden="true">
          <span className="titleblock-head">Portfolio · rev 2026.12</span>
          <span className="titleblock-key">Drawn by</span>
          <span>R. Mohiuddin Mohammed</span>
          <span className="titleblock-key">Sheet</span>
          <span>{overview ? "All / 06 · Overview" : `${here.no} / 06 · ${here.name}`}</span>
          <span className="titleblock-key">Ink</span>
          <span>{xray ? "Zhang-Suen · RDP · 0 deps" : "Canvas marker · Sharpie"}</span>
        </div>
      )}

      {navHint && (
        <p className="nav-hint" role="status" aria-live="polite">
          {navHint}
        </p>
      )}
    </>
  );
}
