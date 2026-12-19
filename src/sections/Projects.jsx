import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import Tag from "../components/Tag";
import { featuredProjects, moreProjects } from "../data/projects";
import { profile } from "../data/profile";

/** Decorative, original CSS visuals. These are illustrations, not screenshots. */
function Visual({ kind, checks = [] }) {
  if (kind === "tv") {
    return (
      <div className="visual visual--tv" aria-hidden="true">
        <div className="tv-screen">
          {["Tic-Tac-Toe", "Higher or Lower", "Memory Match", "Would You Rather", "Snake"].map((g, i) => (
            <span key={g} className={`tv-tile ${i === 1 ? "is-focus" : ""}`}>{g}</span>
          ))}
        </div>
        <span className="tv-stand" />
      </div>
    );
  }
  if (kind === "web") {
    return (
      <div className="visual visual--web" aria-hidden="true">
        <div className="browser">
          <div className="browser__bar"><i /><i /><i /></div>
          <div className="browser__hero" />
          <div className="browser__cols"><span /><span /><span /></div>
        </div>
        <div className="phone"><span /><span /></div>
      </div>
    );
  }
  return (
    <div className="visual visual--test" aria-hidden="true">
      {checks.map((t, i) => (
        <div key={t} className="check-row" style={{ "--n": i }}>
          <span className="check-row__tick">✓</span>
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <GlowCard as="article" className="project" aria-labelledby={`proj-${project.id}`}>
      <Visual kind={project.visual} checks={project.checks} />
      <div className="project__body">
        <p className="badge">{project.label}</p>
        <h3 id={`proj-${project.id}`}>{project.title}</h3>
        <p className="project__desc">{project.description}</p>
        {project.note && <p className="project__note">{project.note}</p>}

        <ul className="project__features">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        {project.extra && (
          <>
            <p className="project__label" id={`${project.id}-extra`}>{project.extraLabel}</p>
            <ul className="chips" aria-labelledby={`${project.id}-extra`}>
              {project.extra.map((e) => (
                <Tag key={e} variant="accent">{e}</Tag>
              ))}
            </ul>
          </>
        )}

        <p className="project__label" id={`${project.id}-stack`}>Tech stack</p>
        <ul className="chips" aria-labelledby={`${project.id}-stack`}>
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </ul>

        {(project.github || project.demo) && (
          <div className="project__links">
            {project.github && (
              <a className="btn btn--ghost btn--sm" href={project.github} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} /> View on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.demo && (
              <a className="btn btn--primary btn--sm" href={project.demo} target="_blank" rel="noopener noreferrer">
                Live demo <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </GlowCard>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading id="projects-title" eyebrow="Projects" title="Selected work">
          Prototypes, personal projects and coursework, each labelled for what it is. No employer code or
          internal assets are shown.
        </SectionHeading>

        <div className="projects">
          {featuredProjects.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="more-projects__head">
          <h3 id="more-projects">More on GitHub</h3>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="more-projects__all">
            All repositories <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
        <ul className="more-projects" aria-labelledby="more-projects">
          {moreProjects.map((p, i) => (
            <Reveal as="li" key={p.url} delay={(i % 3) * 60}>
              <GlowCard as="a" className="mini" href={p.url} target="_blank" rel="noopener noreferrer">
                <span className="mini__top">
                  <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
                  {p.note && <span className="mini__note">{p.note}</span>}
                </span>
                <span className="mini__title">{p.title}</span>
                <span className="mini__text">{p.text}</span>
                <span className="mini__stack">{p.stack.join(" · ")}</span>
                <span className="sr-only"> (GitHub repository, opens in a new tab)</span>
              </GlowCard>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
