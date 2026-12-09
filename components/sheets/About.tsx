import { about } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Flow } from "../ink/Flow";
import { Reveal } from "../ink/Reveal";
import { Scratchpad } from "../ink/Scratchpad";
import { Write } from "../ink/Write";

export function About() {
  return (
    <Sheet id="about">
      <div className="sheet-inner about">
        <Write as="h2" id="about-title" tabIndex={-1} className="sheet-title" text="About me" max={900} />
        <Flow className="about-text" text={about} delay={700} step={30} />
        <Reveal delay={1350}>
          <Scratchpad />
        </Reveal>
      </div>
      <Arrow dir="sw" to="hero" label="Start" delay={1400} labelMax={450} />
    </Sheet>
  );
}
