import { useState } from "react";
import { FaEye, FaDownload, FaTimes } from "react-icons/fa";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { about } from "../data/portfolio";

export default function About() {
  const [viewing, setViewing] = useState(false);

  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const absolute = new URL(about.resume, window.location.origin).href;
  // Word files can't render inside a browser; Microsoft's online viewer can,
  // but only for publicly reachable URLs (i.e. after you deploy the site).
  const viewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absolute)}`;

  const onView = () => {
    if (isLocal) window.open(about.resume, "_blank"); // browser will open/download it locally
    else setViewing(true);
  };

  return (
    <Section id="about" number={2} title="About Me">
      <TiltCard className="about-card">
        {about.summary.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <div className="btn-row">
          <button className="btn" onClick={onView}>
            <FaEye /> View Resume
          </button>
          <a className="btn btn-outline" href={about.resume} download={about.resumeFileName}>
            <FaDownload /> Download Resume
          </a>
        </div>
      </TiltCard>

      {viewing && (
        <div className="modal" onClick={() => setViewing(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setViewing(false)} aria-label="Close">
              <FaTimes />
            </button>
            <iframe src={viewerUrl} title="Resume" />
          </div>
        </div>
      )}
    </Section>
  );
}
