import { FaGraduationCap } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <Section id="education" number={3} title="Education">
      <div className="timeline">
        {education.map((e, i) => (
          <div className="tl-item" key={e.degree} style={{ transitionDelay: `${i * 0.1}s` }}>
            <span className="tl-dot">
              <FaGraduationCap />
            </span>
            <TiltCard>
              <span className="chip">{e.period}</span>
              <h3>{e.degree}</h3>
              <p className="muted">{e.institute}</p>
              <p className="accent">{e.score}</p>
            </TiltCard>
          </div>
        ))}
      </div>
    </Section>
  );
}
