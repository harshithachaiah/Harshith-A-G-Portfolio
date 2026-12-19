import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faDownload } from "@fortawesome/free-solid-svg-icons";
import Reveal from "../components/Reveal";
import { profile } from "../data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact__card">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let's Build Something Great</h2>
          <p className="section-lead">
            I'm always interested in connecting with engineers, sharing ideas, and exploring opportunities to
            build better software.
          </p>

          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              <FontAwesomeIcon icon={faEnvelope} /> {profile.email}
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faGithub} /> GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--ghost" href={profile.instagram} target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faInstagram} /> Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="btn btn--ghost" href={profile.resume} download={profile.resumeFileName}>
              <FontAwesomeIcon icon={faDownload} /> Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
