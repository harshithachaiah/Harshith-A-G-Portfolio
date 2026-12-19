import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faArrowRight, faDownload, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { profile } from "../data/profile";

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Cycles a highlight through the focus areas. All five are always in the DOM,
  // so the content is complete without animation (and reduced-motion users see no cycling).
  useEffect(() => {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => setIndex((i) => (i + 1) % profile.focusAreas.length), 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__orb hero__orb--a" />
        <span className="hero__orb hero__orb--b" />
        <span className="hero__grid" />
      </div>

      <div className="container hero__inner">
        <p className="hero__hello hero-in" style={{ "--i": 0 }}>
          <span className="pulse-dot" aria-hidden="true" /> Hi, I'm {profile.preferredName}
        </p>

        <h1 id="hero-title" className="hero__title hero-in" style={{ "--i": 1 }}>
          {profile.name}
        </h1>

        <p className="hero__role hero-in" style={{ "--i": 2 }}>
          {profile.title}
        </p>

        <p className="hero__tagline hero-in" style={{ "--i": 3 }}>
          {profile.tagline}
        </p>

        <ul className="hero__focus hero-in" style={{ "--i": 4 }} aria-label="Areas of focus">
          {profile.focusAreas.map((area, i) => (
            <li key={area} className={i === index ? "is-lit" : undefined}>
              {area}
            </li>
          ))}
        </ul>

        <div className="hero__ctas hero-in" style={{ "--i": 5 }}>
          <a className="btn btn--primary" href="#projects">
            View My Work <FontAwesomeIcon icon={faArrowRight} />
          </a>
          <a className="btn btn--ghost" href="#experience">
            Explore Experience
          </a>
          <a className="btn btn--ghost" href={profile.resume} download={profile.resumeFileName}>
            <FontAwesomeIcon icon={faDownload} /> Download Resume
          </a>
          <a className="btn btn--ghost" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="hero__meta hero-in" style={{ "--i": 6 }}>
          <ul className="social" aria-label="Social links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                <FontAwesomeIcon icon={faLinkedin} /> <span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                <FontAwesomeIcon icon={faGithub} /> <span>GitHub</span>
              </a>
            </li>
            <li>
              <a href={profile.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
                <FontAwesomeIcon icon={faInstagram} /> <span>Instagram</span>
              </a>
            </li>
          </ul>
          <p className="hero__now">
            <FontAwesomeIcon icon={faLocationDot} /> {profile.location} · Currently at {profile.employer}
          </p>
        </div>
      </div>
    </section>
  );
}
