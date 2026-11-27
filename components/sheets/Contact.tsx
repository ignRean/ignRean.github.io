import { person } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";

export function Contact() {
  return (
    <Sheet id="contact">
      <Arrow dir="up" to="hero" label="Start" delay={1100} labelMax={450} />
      <div className="contact">
        <Write as="h2" id="contact-title" tabIndex={-1} className="sheet-title" text="Say hi" max={800} />
        <Reveal delay={700}>
          <p className="contact-lead">Email is the quickest way to reach me.</p>
        </Reveal>
        <Reveal delay={850}>
          <p className="contact-email">
            <a href={`mailto:${person.email}`}>{person.email}</a>
          </p>
          <p className="contact-resume">
            or grab my{" "}
            <a href={person.resume} target="_blank" rel="noopener">
              resume (PDF)
            </a>
          </p>
        </Reveal>
        <Reveal delay={1000} className="contact-links">
          <a href={person.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={person.x} target="_blank" rel="noopener">
            X
          </a>
          <a href={person.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </Reveal>
        <Reveal delay={1150}>
          <p className="meta">{person.location}</p>
          <p className="meta small">© 2026 {person.name} · Built with Next.js</p>
        </Reveal>
      </div>
    </Sheet>
  );
}
