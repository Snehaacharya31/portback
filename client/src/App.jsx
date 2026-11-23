
import { useEffect, useRef } from "react";
import ParticleBackground from "./components/ParticleBackground";
import FloatingIcons from "./components/FloatingIcons";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Internship from "./components/Internship";
import Certificates from "./components/Certificates";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile } from "./data/portfolio";

export default function App() {
  const glow = useRef(null);


  useEffect(() => {
    const move = (e) => {
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - 150}px, ${e.clientY - 150}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <ParticleBackground />
      <FloatingIcons />
      <div ref={glow} className="cursor-glow" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Internship />
        <Certificates />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} {profile.name} · Built with MongoDB, Express, React &amp; Node.js
      </footer>
    </>
  );
}
