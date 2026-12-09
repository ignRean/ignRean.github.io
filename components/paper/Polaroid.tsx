import type { CSSProperties, ReactNode } from "react";
import { Flow } from "../ink/Flow";

/** A photo in a polaroid frame that drops onto the paper via CSS when its sheet plays. */
export function Polaroid({
  caption,
  rot = -4,
  delay = 0,
  tape = false,
  className,
  children,
}: {
  caption: string;
  rot?: number;
  delay?: number;
  tape?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={`polaroid${className ? ` ${className}` : ""}`}
      style={{ "--rot": `${rot}deg`, "--d": `${delay}ms` } as CSSProperties}
    >
      {tape && <span className="tape" aria-hidden="true" />}
      <div className="polaroid-photo">{children}</div>
      <figcaption>
        <Flow as="span" text={caption} delay={delay + 650} step={60} />
      </figcaption>
    </figure>
  );
}
