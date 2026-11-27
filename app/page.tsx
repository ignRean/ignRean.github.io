import { Board } from "@/components/board/Board";
import { About } from "@/components/sheets/About";
import { Contact } from "@/components/sheets/Contact";
import { Experience } from "@/components/sheets/Experience";
import { Hero } from "@/components/sheets/Hero";
import { Projects } from "@/components/sheets/Projects";
import { Skills } from "@/components/sheets/Skills";

export default function Home() {
  return (
    <Board>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Contact />
    </Board>
  );
}
