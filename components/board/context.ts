"use client";

import { createContext, useContext } from "react";
import type { SheetId } from "@/lib/sheets";

export interface BoardState {
  current: SheetId;
  played: Record<SheetId, boolean>;
  go: (id: SheetId) => void;
  reduced: boolean;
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
  active: boolean;
}

export const SheetContext = createContext<SheetState>({ id: "hero", played: false, active: true });

export const useSheet = () => useContext(SheetContext);
