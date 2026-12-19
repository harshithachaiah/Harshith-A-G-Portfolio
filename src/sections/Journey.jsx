import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import { journey, education, certifications, awards } from "../data/journey";

export default function Journey() {
  return (
    <section id="journey" className="section" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading id="journey-title" eyebrow="Career journey" title="From testing to quality engineering">
          How my focus has widened over time.
        </SectionHeading>

        <ol className="journey">
          {journey.map((step, i) => (
            <li key={step.company} className={`journey__step ${step.current ? "is-current" : ""}`}>
              <Reveal delay={i * 90}>
                <p className="journey__year">{step.year}</p>
                <span className="journey__node" aria-hidden="true" />
                <h3>{step.company}</h3>
                <p>{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="credentials">
          <Reveal>
            <GlowCard className="cred">
              <h3>Education</h3>
              <ul className="cred__list">
                {education.map((e) => (
                  <li key={e.title}>
                    <strong>{e.title}</strong>
                    {e.note && <span className="badge">{e.note}</span>}
                    <a href={e.url} target="_blank" rel="noopener noreferrer">
                      {e.place}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <span className="muted">{e.period}</span>
                  </li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
          <Reveal delay={80}>
            <GlowCard className="cred">
              <h3>Certifications</h3>
              <ul className="cred__plain">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
          <Reveal delay={160}>
            <GlowCard className="cred">
              <h3>Awards</h3>
              <ul className="cred__plain">
                {awards.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
