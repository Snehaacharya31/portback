import { useInView } from "../hooks/hooks";

// Wraps each section: adds heading + fade/slide-in when scrolled into view.
export default function Section({ id, number, title, children }) {
  const [ref, inView] = useInView({ threshold: 0.1 });
  return (
    <section id={id} className="section">
      <div ref={ref} className={`container reveal ${inView ? "in" : ""}`}>
        <h2 className="section-title">
          <span className="num">0{number}.</span> {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
