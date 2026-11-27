import { intro, person } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Flow } from "../ink/Flow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";
import { Polaroid } from "../paper/Polaroid";
import { ResumePage } from "../paper/ResumePage";

export function Hero() {
  return (
    <Sheet id="hero">
      <div className="hero">
        <div className="hero-text">
          <Write as="p" className="greet" text="Hi, I'm" max={700} />
          <Write as="h1" id="hero-title" tabIndex={-1} className="name" text={person.first} delay={750} max={1300} />
          <Flow className="hero-sub" text={intro} delay={1950} step={38} />
          <Reveal className="hero-links" delay={2700}>
            <a href={person.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={`mailto:${person.email}`}>Email</a>
          </Reveal>
        </div>

        <div className="pinboard">
          <ResumePage delay={1500} />
          <Polaroid caption="that's me" tape delay={900} className="hero-polaroid">
            <img src="/images/portrait.jpg" alt="Rehaan in a dark suit and red tie" width={640} height={800} />
          </Polaroid>
        </div>
      </div>

      <nav className="compass" aria-label="Sections">
        <Arrow dir="up" to="skills" label="Skills" delay={2250} labelMax={550} />
        <Arrow dir="ne" to="about" label="About me" delay={2850} labelMax={600} />
        <Arrow dir="left" to="experience" label="Experience & Accolades" delay={2400} labelMax={1100} />
        <Arrow dir="right" to="projects" label="Projects" delay={2550} labelMax={650} />
        <Arrow dir="down" to="contact" label="Contact" delay={2700} labelMax={650} />
      </nav>
    </Sheet>
  );
}
