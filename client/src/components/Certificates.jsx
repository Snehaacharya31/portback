import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { certificates } from "../data/portfolio";

export default function Certificates() {
  return (
    <Section id="certificates" number={6} title="Certificates">
      <div className="grid-3">
        {certificates.map((c) => (
          <TiltCard key={c.name}>
            <div className="icon-badge">
              <FaCertificate />
            </div>
            <h3>{c.name}</h3>
            <p className="muted">{c.institute}</p>
            <a className="btn btn-sm" href={c.file} target="_blank" rel="noopener noreferrer">
              <FaExternalLinkAlt /> View Certificate
            </a>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
