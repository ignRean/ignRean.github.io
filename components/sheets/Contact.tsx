"use client";

import { useState } from "react";
import { person } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(person.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <Sheet id="contact">
      <Arrow dir="up" to="hero" label="Start" delay={1100} labelMax={450} />
      <div className="contact">
        <Write as="h2" id="contact-title" tabIndex={-1} className="sheet-title" text="Say hi" max={800} />
        <Reveal delay={700}>
          <p className="contact-lead">Email is the quickest way to reach me.</p>
        </Reveal>
        <Reveal delay={850}>
          <div className="contact-email-row">
            <p className="contact-email">
              <a href={`mailto:${person.email}`}>{person.email}</a>
            </p>
            <button
              type="button"
              className={`copy-btn${copied ? " is-copied" : ""}`}
              onClick={handleCopy}
              aria-live="polite"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="contact-resume">
            or grab my{" "}
            <a href={person.resume} target="_blank" rel="noopener">
              resume (PDF)<span className="sr-only"> (opens in new tab)</span>
            </a>{" "}
            · Phone / WhatsApp:{" "}
            <a href={`tel:${person.phone.replace(/[^+\d]/g, "")}`}>{person.phone}</a>
          </p>
        </Reveal>
        <Reveal delay={1000} className="contact-links">
          <a href={person.github} target="_blank" rel="noopener">
            GitHub<span className="sr-only"> (opens in new tab)</span>
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener">
            LinkedIn<span className="sr-only"> (opens in new tab)</span>
          </a>
          <a href={person.x} target="_blank" rel="noopener">
            X<span className="sr-only"> (opens in new tab)</span>
          </a>
          <a href={person.instagram} target="_blank" rel="noopener">
            Instagram<span className="sr-only"> (opens in new tab)</span>
          </a>
        </Reveal>
        <Reveal delay={1150}>
          <p className="meta">{person.workMode} · GMT+8</p>
          <p className="meta small">© 2026 {person.name} · Built with Next.js</p>
        </Reveal>
      </div>
    </Sheet>
  );
}
