import { certificates, education, leadership, systems } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Reveal } from "../ink/Reveal";
import { Scribble } from "../ink/Scribble";
import { Write } from "../ink/Write";

export function Experience() {
  return (
    <Sheet id="experience">
      <div className="sheet-inner">
        <Write
          as="h2"
          id="experience-title"
          tabIndex={-1}
          className="sheet-title"
          text="Experience & Accolades"
          max={1700}
        />
        <div className="cols">
          <Reveal delay={900}>
            <div className="block">
              <h3 className="label">Education</h3>
              <p>
                <strong>{education.degree}</strong>, {education.school}
              </p>
              <p className="meta">
                {education.dates} · {education.cgpa} ·{" "}
                <span className="circled">
                  {education.honours}
                  <Scribble
                    className="circle"
                    viewBox="0 0 200 60"
                    preserveAspectRatio="none"
                    delay={1800}
                    strokes={[
                      {
                        d: "M30 12 C 70 2, 150 4, 186 18 C 204 30, 186 52, 120 56 C 64 58, 10 50, 8 32 C 6 18, 30 8, 64 6",
                        at: 0,
                        dur: 700,
                      },
                    ]}
                  />
                </span>
              </p>
            </div>
            <div className="block">
              <h3 className="label">Systems</h3>
              <p>
                <strong>{systems.title}</strong> {systems.body}
              </p>
            </div>
          </Reveal>

          <Reveal delay={1050}>
            <div className="block">
              <h3 className="label">Certificates</h3>
              <ul className="dated">
                {certificates.map((c) => (
                  <li key={c.title}>
                    <span className="date">{c.date}</span>
                    <span>
                      {c.title}, {c.issuer}
                      {c.id && <span className="credential">ID {c.id}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="block">
              <h3 className="label">Leadership</h3>
              <ul className="dated">
                {leadership.map((l) => (
                  <li key={l.title}>
                    <span className="date">{l.date}</span>
                    <span>{l.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
      <Arrow dir="right" to="hero" label="Start" delay={1400} labelMax={450} />
    </Sheet>
  );
}
