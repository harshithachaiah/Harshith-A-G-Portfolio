import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin, faGithub, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { navItems, profile } from "../data/profile";

const socials = [
  { href: profile.linkedin, label: "LinkedIn", icon: faLinkedin },
  { href: profile.github, label: "GitHub", icon: faGithub },
  { href: profile.instagram, label: "Instagram", icon: faInstagram },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React and Vite.
        </p>
        <nav aria-label="Footer">
          <ul>
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="footer__social" aria-label="Social links">
          {socials.map((s) => (
            <li key={s.label}>
              <a className="icon-btn" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                <FontAwesomeIcon icon={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
