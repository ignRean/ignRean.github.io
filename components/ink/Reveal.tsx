import type { CSSProperties, ReactNode } from "react";

/** Fades a block up into place via CSS when its sheet plays (or immediately if skipped). */
export function Reveal({ delay = 0, className, children }: { delay?: number; className?: string; children: ReactNode }) {
  return (
    <div
      className={`reveal${className ? ` ${className}` : ""}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
