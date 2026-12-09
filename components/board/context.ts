"use client";

import { createContext, useContext } from "react";
import type { SheetId } from "@/lib/sheets";

export interface BoardState {
  current: SheetId;
  played: Record<SheetId, boolean>;
  skipped: Record<SheetId, boolean>;
  go: (id: SheetId) => void;
  reduced: boolean;
  hydrated: boolean;
  overview: boolean;
  setOverview: (v: boolean) => void;
  toggleOverview: () => void;
  xray: boolean;
  toggleXray: () => void;
  modalOpen: boolean;
  setModalOpen: (v: boolean) => void;
  navHint: string | null;
}

export const BoardContext = createContext<BoardState | null>(null);

export function useBoard(): BoardState {
  const value = useContext(BoardContext);
  if (!value) throw new Error("useBoard must be used inside <Board>");
  return value;
}

export interface SheetState {
  id: SheetId;
  /** True once the sheet has been visited, so its writing and drawings play. */
  played: boolean;
  /** True when the visitor clicked, typed or scrolled mid-animation: show everything at once. */
  skipped: boolean;
  active: boolean;
}

export const SheetContext = createContext<SheetState>({ id: "hero", played: false, skipped: false, active: true });

export const useSheet = () => useContext(SheetContext);
