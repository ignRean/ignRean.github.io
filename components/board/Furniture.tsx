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

      {/* Hidden until focused: lets keyboard users jump straight to a section. */}
      <nav className="jump" aria-label="Jump to a section">
        {SHEET_IDS.map((id) => (
          <button key={id} type="button" onClick={() => go(id)} aria-current={id === current ? "true" : undefined}>
            {SHEETS[id].name}
          </button>
        ))}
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
