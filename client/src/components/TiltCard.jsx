import { useRef } from "react";

// Card that tilts in 3D toward the cursor and shows a light spot under it.
export default function TiltCard({ children, className = "" }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(800px) rotateX(${((0.5 - y) * 10).toFixed(2)}deg) rotateY(${(
      (x - 0.5) * 10
    ).toFixed(2)}deg) translateY(-4px)`;
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };

  const onLeave = () => {
    ref.current.style.transform = "";
  };

  return (
    <div ref={ref} className={`card ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}
