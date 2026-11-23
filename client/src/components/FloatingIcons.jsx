import { useEffect, useRef } from "react";

const ITEMS = [
  { t: "</>", x: 6, y: 18, d: 30, s: 2.2 },
  { t: "{ }", x: 90, y: 14, d: 45, s: 2.6 },
  { t: "JS", x: 12, y: 62, d: 25, s: 2 },
  { t: "React", x: 84, y: 48, d: 55, s: 1.3 },
  { t: "Node", x: 4, y: 86, d: 40, s: 1.4 },
  { t: "01", x: 94, y: 82, d: 35, s: 2.4 },
  { t: "DB", x: 48, y: 8, d: 20, s: 1.8 },
  { t: "API", x: 70, y: 92, d: 50, s: 1.5 },
  { t: "git", x: 30, y: 40, d: 28, s: 1.3 },
  { t: "=>", x: 62, y: 30, d: 38, s: 2 },
];

// Tech symbols that float on their own and shift with the mouse (parallax).
export default function FloatingIcons() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const onMove = (e) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div ref={root} className="floaters" aria-hidden="true">
      {ITEMS.map((it, i) => (
        <span
          key={i}
          className="floater"
          style={{ left: `${it.x}%`, top: `${it.y}%`, "--depth": it.d }}
        >
          <b style={{ fontSize: `${it.s}rem`, animationDelay: `${-i * 1.3}s` }}>{it.t}</b>
        </span>
      ))}
    </div>
  );
}
