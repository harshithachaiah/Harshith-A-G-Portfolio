import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import Tag from "../components/Tag";
import { experience } from "../data/experience";

function ExperienceCard({ job }) {
  const [open, setOpen] = useState(Boolean(job.current));
  const panelId = `exp-${job.id}`;

  return (
    <GlowCard as="article" className={`job ${job.current ? "job--current" : ""}`} aria-labelledby={`${panelId}-co`}>
      <div className="job__head">
        <div>
          <h3 id={`${panelId}-co`} className="job__company">
            {job.company}
            {job.current && <span className="badge badge--live">Current</span>}
          </h3>
          <p className="job__meta">
            <time>{job.period}</time> · {job.employment}
            {job.project && <> · Project: {job.project}</>}
          </p>
        </div>
      </div>

      <p className="job__desc">{job.description}</p>

      <button
        type="button"
        className="job__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Hide" : "Show"} responsibilities
        <FontAwesomeIcon icon={faChevronDown} className={open ? "is-flipped" : undefined} />
      </button>

      <div id={panelId} hidden={!open} className="job__panel">
        {job.roles.map((role) => (
          <div key={role.title} className="role">
            <h4>{role.title}</h4>
            <p className="role__meta">
              {role.period} · {role.location}
            </p>
            <ul>
              {role.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="job__tags">
        <p className="job__tags-label" id={`${panelId}-tags`}>{job.tagsLabel}</p>
        <ul className="chips" aria-labelledby={`${panelId}-tags`}>
          {job.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>
      </div>
    </GlowCard>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading id="experience-title" eyebrow="Experience" title="Where I've worked">
          From automotive and logistics to banking and broadcast, most recent first.
        </SectionHeading>

        <ol className="timeline">
          {experience.map((job, i) => (
            <li key={job.id} className="timeline__item">
              <span className={`timeline__dot ${job.current ? "is-current" : ""}`} aria-hidden="true" />
              <Reveal delay={Math.min(i, 3) * 60}>
                <ExperienceCard job={job} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
