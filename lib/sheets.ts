// Where each sheet lies on the table: column and row in a 3 x 3 grid.
// Start sits in the middle; the arrows on each sheet point the way.

export const SHEET_IDS = ["hero", "about", "projects", "experience", "skills", "contact"] as const;

export type SheetId = (typeof SHEET_IDS)[number];

export const SHEETS: Record<SheetId, { c: number; r: number; no: string; name: string }> = {
  hero: { c: 1, r: 1, no: "01", name: "Start" },
  about: { c: 2, r: 0, no: "02", name: "About me" },
  projects: { c: 2, r: 1, no: "03", name: "Projects" },
  experience: { c: 0, r: 1, no: "04", name: "Experience & Accolades" },
  skills: { c: 1, r: 0, no: "05", name: "Skills" },
  contact: { c: 1, r: 2, no: "06", name: "Contact" },
};

export function isSheetId(value: string): value is SheetId {
  return (SHEET_IDS as readonly string[]).includes(value);
}
