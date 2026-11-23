import { FaBriefcase, FaFileAlt } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { internships } from "../data/portfolio";

export default function Internship() {
  return (
    <Section id="internship" number={5} title="Internship">
      <div className="grid-2">
        {internships.map((it) => (
          <TiltCard key={it.company}>
            <div className="icon-badge">
              <FaBriefcase />
            </div>
            <span className="chip">{it.period}</span>
            <h3>{it.role}</h3>
            <p className="accent">{it.company}</p>
            <p className="muted">{it.description}</p>
            <a className="btn btn-sm" href={it.certificate} target="_blank" rel="noopener noreferrer">
              <FaFileAlt /> View Certificate
            </a>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
