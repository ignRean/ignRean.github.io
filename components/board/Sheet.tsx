"use client";

import { useMemo, type ReactNode } from "react";
import type { SheetId } from "@/lib/sheets";
import { SheetContext, useBoard } from "./context";

/** One screen of the table. Only the sheet in view can be focused or clicked. */
export function Sheet({ id, children }: { id: SheetId; children: ReactNode }) {
  const { current, played } = useBoard();
  const active = current === id;
  const value = useMemo(() => ({ id, played: played[id], active }), [id, played, active]);

  return (
    <SheetContext.Provider value={value}>
      <section
        id={`sheet-${id}`}
        className={`sheet sheet-${id}${played[id] ? " is-played" : ""}`}
        aria-labelledby={`${id}-title`}
        inert={!active}
      >
        {children}
      </section>
    </SheetContext.Provider>
  );
}
