import { useRef, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";
import { skillCategories } from "../data/skills";

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const tabRefs = useRef([]);
  const active = skillCategories.find((c) => c.id === activeId);

  // Roving tabindex with arrow-key support, per the WAI-ARIA tabs pattern.
  const onKeyDown = (e, index) => {
    const last = skillCategories.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    setActiveId(skillCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" eyebrow="Skills" title="Technical toolkit">
          Grouped by area. Established means used in professional work; learning means I'm still building it.
        </SectionHeading>

        <Reveal>
          <div className="tabs" role="tablist" aria-label="Skill categories">
            {skillCategories.map((cat, i) => (
              <button
                key={cat.id}
                ref={(el) => (tabRefs.current[i] = el)}
                role="tab"
                type="button"
                id={`tab-${cat.id}`}
                aria-selected={cat.id === activeId}
                aria-controls={`panel-${cat.id}`}
                tabIndex={cat.id === activeId ? 0 : -1}
                className={`tab ${cat.id === activeId ? "is-active" : ""}`}
                onClick={() => setActiveId(cat.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <GlowCard className="skill-panel">
            <div role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`} tabIndex={0}>
              <p className="skill-panel__blurb">{active.blurb}</p>
              <ul className="skill-grid">
                {active.items.map((s) => (
                  <li key={s.name} className={`skill skill--${s.level}`}>
                    <span className="skill__name">{s.name}</span>
                    <span className="skill__level">{s.level === "learning" ? "Learning" : "Established"}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </section>
  );
}
