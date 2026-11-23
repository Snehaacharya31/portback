import { FaLinkedinIn, FaGithub, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { profile } from "../data/portfolio";
import { useTypewriter } from "../hooks/hooks";

export default function Hero() {
  const role = useTypewriter(profile.roles);
  const { social } = profile;
  const wa = `https://wa.me/${social.whatsappNumber}?text=${encodeURIComponent(social.whatsappText)}`;

  const links = [
    { href: social.linkedin, icon: <FaLinkedinIn />, label: "LinkedIn", cls: "li" },
    { href: social.github, icon: <FaGithub />, label: "GitHub", cls: "gh" },
    { href: wa, icon: <FaWhatsapp />, label: "WhatsApp", cls: "wa" },
    { href: social.instagram, icon: <FaInstagram />, label: "Instagram", cls: "ig" },
  ];

  return (
    <section id="home" className="hero container">
      <div className="hero-text">
        <p className="eyebrow">&gt; Welcome to my portfolio</p>
        <h1>
          Hi, I'm <span className="grad">{profile.name}</span>
        </h1>
        <h3 className="typing">
          {role}
          <span className="caret">|</span>
        </h3>

        <div className="goal">
          <h4>🎯 My Goal</h4>
          <p>{profile.goal}</p>
        </div>

        <div className="socials">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`social ${l.cls}`}
              aria-label={l.label}
              title={l.label}
            >
              {l.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-photo">
        <div className="ring" />
        <div className="ring r2" />
        <img src={profile.photo} alt={profile.name} />
      </div>
    </section>
  );
}
