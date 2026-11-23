import Section from "./Section";
import TiltCard from "./TiltCard";
import { skills } from "../data/portfolio";
import { useInView, useCountUp } from "../hooks/hooks";

function SkillBar({ name, level, active }) {
  const value = useCountUp(level, active);
  return (
    <div className="skill">
      <div className="skill-head">
        <span>{name}</span>
        <span className="pct">{value}%</span>
      </div>
      <div className="bar">
        <div className="fill" style={{ width: active ? `${level}%` : "0%" }} />
      </div>
    </div>
  );
}

function Group({ title, items }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <TiltCard>
      <div ref={ref}>
        <h3>{title}</h3>
        {items.map((s) => (
          <SkillBar key={s.name} {...s} active={inView} />
        ))}
      </div>
    </TiltCard>
  );
}

export default function Skills() {
  return (
    <Section id="skills" number={4} title="Skills">
      <div className="grid-3">
        <Group title="💻 Technical Skills" items={skills.technical} />
        <Group title="🗣️ Language Skills" items={skills.languages} />
        <Group title="🛠️ Tools" items={skills.tools} />
      </div>
    </Section>
  );
}
