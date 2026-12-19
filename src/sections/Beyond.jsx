import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMicrophone, faPaw, faMountain, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import { beyond, offTheClock } from "../data/beyond";

const icons = { mic: faMicrophone, paw: faPaw, mountain: faMountain };

export default function Beyond() {
  return (
    <section id="beyond" className="section" aria-labelledby="beyond-title">
      <div className="container">
        <SectionHeading id="beyond-title" eyebrow="Beyond work" title="Life off the keyboard">
          A few things about me that don't fit in a test plan.
        </SectionHeading>

        <div className="beyond">
          {beyond.map((b, i) => (
            <Reveal key={b.id} delay={i * 80} className={b.id === "bgt" ? "beyond__lead" : undefined}>
              <GlowCard as="article" className={`beyond-card beyond-card--${b.id}`}>
                <span className="focus__icon" aria-hidden="true">
                  <FontAwesomeIcon icon={icons[b.icon]} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                {b.link && (
                  <a className="beyond-card__link" href={b.link.href} target="_blank" rel="noopener noreferrer">
                    {b.link.label} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="off-clock">
          <h3 id="off-clock">Off the clock</h3>
          <ul className="chips" aria-labelledby="off-clock">
            {offTheClock.map((x) => (
              <li key={x} className="tag">{x}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
