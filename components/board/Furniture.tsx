"use client";

import { SHEETS, SHEET_IDS } from "@/lib/sheets";
import { useBoard } from "./context";

/** Things fixed to the drafting table rather than drawn on the paper. */
export function Furniture() {
  const { current, go } = useBoard();
  const here = SHEETS[current];

  return (
    <>
      {/* Gives every hand-drawn line a slight marker wobble (used via `filter: url(#rough)`). */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id="rough" x="-20%" y="-50%" width="140%" height="200%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={2.4} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* A map of the six sheets as they lie on the table. Shows where you are; each square is a shortcut. */}
      <nav className="sheetmap" aria-label="Sections">
        <div className="sheetmap-grid">
          {SHEET_IDS.map((id) => (
            <button
              key={id}
              type="button"
              className="sheetmap-cell"
              style={{ gridColumn: SHEETS[id].c + 1, gridRow: SHEETS[id].r + 1 }}
              aria-label={SHEETS[id].name}
              aria-current={id === current ? "location" : undefined}
              title={SHEETS[id].name}
              onClick={() => go(id)}
            />
          ))}
        </div>
        <span className="sheetmap-name" aria-hidden="true">
          {here.no} · {here.name}
        </span>
      </nav>

      <div className="frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="titleblock" aria-hidden="true">
        <span className="titleblock-head">Portfolio · rev 2026.11</span>
        <span className="titleblock-key">Drawn by</span>
        <span>R. Mohiuddin Mohammed</span>
        <span className="titleblock-key">Sheet</span>
        <span>
          {here.no} / 06 · {here.name}
        </span>
      </div>
    </>
  );
}
