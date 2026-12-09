"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SHEETS, type SheetId } from "@/lib/sheets";
import { SheetContext, useBoard } from "./context";

/** One screen of the table. Only the sheet in view can be focused or clicked. */
export function Sheet({ id, children }: { id: SheetId; children: ReactNode }) {
  const { current, played, skipped, hydrated, overview, go } = useBoard();
  const active = current === id;
  const value = useMemo(
    () => ({ id, played: played[id], skipped: skipped[id], active }),
    [id, played, skipped, active],
  );

  // Show a "more below" hint while part of the sheet is out of view.
  const ref = useRef<HTMLElement>(null);
  const [more, setMore] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 96);
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    Array.from(el.children).forEach((child) => ro.observe(child));
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  // Reset sheet scroll when zooming out to full table so every sheet tab stays visible.
  useEffect(() => {
    if (overview && ref.current) {
      ref.current.scrollTop = 0;
    }
  }, [overview]);

  const classes = [
    "sheet",
    `sheet-${id}`,
    active && "is-active",
    played[id] && "is-played",
    skipped[id] && "is-skipped",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <SheetContext.Provider value={value}>
      <section
        ref={ref}
        id={`sheet-${id}`}
        className={classes}
        aria-labelledby={`${id}-title`}
        inert={hydrated && !active && !overview}
      >
        {children}
        <div className="more-cue-wrap" aria-hidden="true">
          <p className={`more-cue${more && !overview ? " is-shown" : ""}`}>
            more below
            <svg viewBox="0 0 12 14">
              <path d="M6 1 C 5 5, 7 8, 6 12 M2 8.5 L 6 12.5 L 10 8.5" />
            </svg>
          </p>
        </div>
        {overview && (
          <button
            type="button"
            className="overview-hit"
            onClick={() => go(id)}
            aria-label={`Zoom into ${SHEETS[id].name}`}
          >
            <span className="overview-badge">
              {SHEETS[id].no} · {SHEETS[id].name}
            </span>
          </button>
        )}
      </section>
    </SheetContext.Provider>
  );
}
