import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTv,
  faBolt,
  faGaugeHigh,
  faPlug,
  faLayerGroup,
  faBug,
  faArrowsRotate,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import { focusAreas, approach } from "../data/quality";

const icons = {
  tv: faTv,
  bolt: faBolt,
  gauge: faGaugeHigh,
  plug: faPlug,
  layers: faLayerGroup,
  bug: faBug,
  loop: faArrowsRotate,
};

export default function Quality() {
  return (
    <section id="quality" className="section section--tinted" aria-labelledby="quality-title">
      <div className="container">
        <SectionHeading id="quality-title" eyebrow="Quality engineering" title="Engineering Quality at Scale">
          Quality is a way of building software, not a gate at the end. These are the areas I focus on and how I
          approach them.
        </SectionHeading>

        <div className="focus-grid">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 70} className={i === 0 ? "focus-grid__lead" : undefined}>
              <GlowCard as="article" className="focus">
                <span className="focus__icon" aria-hidden="true">
                  <FontAwesomeIcon icon={icons[f.icon]} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="approach-wrap">
          <h3 className="approach-title">How I approach quality</h3>
          <ol className="approach">
            {approach.map((a, i) => (
              <li key={a.step} className="approach__step">
                <span className="approach__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h4>{a.step}</h4>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
