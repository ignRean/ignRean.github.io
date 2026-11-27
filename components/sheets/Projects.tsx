import { projects, type Project } from "@/content/site";
import { Sheet } from "../board/Sheet";
import { Arrow } from "../ink/Arrow";
import { Reveal } from "../ink/Reveal";
import { Write } from "../ink/Write";
import { Polaroid } from "../paper/Polaroid";
import { HandSketch, PaperSketch } from "../paper/Sketches";

function Picture({ project }: { project: Project }) {
  if (project.image) return <img src={project.image.src} alt={project.image.alt} width={640} height={640} loading="lazy" />;
  if (project.sketch === "hand") return <HandSketch />;
  return <PaperSketch />;
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <article className="project">
      <Polaroid caption={project.caption} rot={project.rot} delay={delay} className="project-polaroid">
        <Picture project={project} />
      </Polaroid>
      <Reveal className="project-body" delay={delay + 350}>
        <h3 className="project-title">{project.title}</h3>
        {project.status && <p className="project-status">{project.status}</p>}
        <p className="project-summary">{project.summary}</p>
        <p className="project-stack">{project.stack.join(" · ")}</p>
        {project.links && (
          <p className="project-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener">
                {link.label}
              </a>
            ))}
          </p>
        )}
      </Reveal>
    </article>
  );
}

export function Projects() {
  return (
    <Sheet id="projects">
      <div className="sheet-inner wide">
        <Write as="h2" id="projects-title" tabIndex={-1} className="sheet-title" text="Projects" max={900} />
        <div className="project-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} delay={250 + i * 130} />
          ))}
        </div>
      </div>
      <Arrow dir="left" to="hero" label="Start" delay={1200} labelMax={450} />
    </Sheet>
  );
}
