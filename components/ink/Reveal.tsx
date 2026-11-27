"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useSheet } from "../board/context";

/** Fades a block up into place when its sheet plays (or shows it at once if skipped). */
export function Reveal({ delay = 0, className, children }: { delay?: number; className?: string; children: ReactNode }) {
  const { played, skipped } = useSheet();
  return (
    <motion.div
      key={skipped ? "now" : "play"}
      className={className}
      initial={skipped ? false : { opacity: 0, y: 8 }}
      animate={played || skipped ? { opacity: 1, y: 0 } : undefined}
      transition={skipped ? { duration: 0 } : { delay: delay / 1000, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
