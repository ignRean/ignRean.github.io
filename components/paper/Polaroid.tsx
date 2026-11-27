"use client";

import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { useSheet } from "../board/context";
import { Flow } from "../ink/Flow";

/** A photo in a polaroid frame that drops onto the paper when its sheet plays. */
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
  const { played, skipped } = useSheet();
  return (
    <motion.figure
      key={skipped ? "now" : "play"}
      className={`polaroid${className ? ` ${className}` : ""}`}
      style={{ "--rot": `${rot}deg` } as CSSProperties}
      initial={skipped ? false : { opacity: 0, y: -24, rotate: rot - 8 }}
      animate={played || skipped ? { opacity: 1, y: 0, rotate: rot } : undefined}
      transition={skipped ? { duration: 0 } : { delay: delay / 1000, duration: 0.8, ease: [0.2, 0.8, 0.25, 1.1] }}
    >
      {tape && <span className="tape" aria-hidden="true" />}
      <div className="polaroid-photo">{children}</div>
      <figcaption>
        <Flow as="span" text={caption} delay={delay + 650} step={60} />
      </figcaption>
    </motion.figure>
  );
}
