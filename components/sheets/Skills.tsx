import { skills } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";

export function Skills() {
  return (
    <Sheet id="skills">
      <div className="sheet-inner narrow">
        <Write as="h2" id="skills-title" tabIndex={-1} className="sheet-title" text="Skills" max={700} />
        <dl className="parts">
          {skills.map((group, i) => (
            <Reveal key={group.label} className="parts-row" delay={500 + i * 110}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(" · ")}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
      <Arrow dir="down" to="hero" label="Start" delay={1100} labelMax={450} />
    </Sheet>
  );
}
