import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <Section id="projects" number={7} title="Projects">
      <div className="grid-3">
        {projects.map((p) => (
          <TiltCard key={p.name} className="project">
            <h3>{p.name}</h3>
            <p className="muted">{p.description}</p>

            <h5>Languages used</h5>
            <div className="chips">
              {p.languages.map((l) => (
                <span className="chip lang" key={l}>{l}</span>
              ))}
            </div>

            <h5>Tools used</h5>
            <div className="chips">
              {p.tools.map((t) => (
                <span className="chip tool" key={t}>{t}</span>
              ))}
            </div>

            <div className="btn-row">
              {p.github && (
                <a className="btn btn-sm btn-outline" href={p.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> Code
                </a>
              )}
              {p.live && (
                <a className="btn btn-sm" href={p.live} target="_blank" rel="noopener noreferrer">
                  <FaExternalLinkAlt /> Live
                </a>
              )}
            </div>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
