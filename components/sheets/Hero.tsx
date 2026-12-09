import { intro, person } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Flow } from "../ink/Flow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";
import { Polaroid } from "../paper/Polaroid";
import { ResumePage } from "../paper/ResumePage";

// Timings (ms after the sheet starts) are kept tight: name and intro are
// readable in under two seconds, and any click or key finishes everything.
export function Hero() {
  return (
    <Sheet id="hero">
      <div className="hero">
        <div className="hero-text">
          <Write as="p" className="greet" text="Hi, I'm" max={600} />
          <Write as="h1" id="hero-title" tabIndex={-1} className="name" text={person.first} delay={450} max={1000} />
          <Flow className="hero-sub" text={intro} delay={900} step={22} />
          <Reveal className="hero-links" delay={1300}>
            <a href={person.github} target="_blank" rel="noopener">
              GitHub<span className="sr-only"> (opens in new tab)</span>
            </a>
            <a href={person.linkedin} target="_blank" rel="noopener">
              LinkedIn<span className="sr-only"> (opens in new tab)</span>
            </a>
          </Reveal>
        </div>

        <div className="pinboard">
          <ResumePage delay={900} />
          <Polaroid caption="that's me" tape delay={500} className="hero-polaroid">
            <img
              src="/images/portrait.jpg"
              alt="Rehaan in a dark suit and red tie"
              width={640}
              height={800}
              fetchPriority="high"
            />
          </Polaroid>
        </div>
      </div>

      <nav className="compass" aria-label="Section arrows">
        <Arrow dir="up" to="skills" label="Skills" delay={1200} labelMax={450} />
        <Arrow dir="ne" to="about" label="About me" delay={1500} labelMax={500} />
        <Arrow dir="left" to="experience" label="Experience & Accolades" delay={1300} labelMax={800} />
        <Arrow dir="right" to="projects" label="Projects" delay={1100} labelMax={500} />
        <Arrow dir="down" to="contact" label="Contact" delay={1400} labelMax={500} />
      </nav>
    </Sheet>
  );
}
