import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import GlowCard from "../components/GlowCard";

const domains = ["Media streaming", "Banking", "Logistics", "Automotive", "Enterprise software"];
const interests = ["Frontend development", "AI-assisted engineering", "Building interactive applications"];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" eyebrow="About" title="Curious about how software really works" />

        <div className="about">
          <Reveal className="about__text">
            <p>
              I'm a Software Development Engineer in Test with experience across media streaming, banking,
              logistics, automotive, and enterprise software.
            </p>
            <p>
              At the BBC, I contribute to the quality and reliability of BBC iPlayer across connected TV
              platforms. My work combines functional testing, automation, software engineering, API testing,
              and non-functional testing.
            </p>
            <p>
              I enjoy understanding how applications work internally, investigating complex issues, improving
              test coverage, and exploring technologies that make development and quality engineering more
              efficient.
            </p>
            <p>
              Beyond testing, I'm passionate about frontend development, AI-assisted engineering, and building
              interactive applications. My goal is to keep growing as a software engineer while contributing to
              high-quality digital products.
            </p>
          </Reveal>

          <div className="about__side">
            <Reveal delay={80}>
              <GlowCard className="about__card">
                <h3>Industries worked in</h3>
                <ul className="chips">
                  {domains.map((d) => (
                    <li key={d} className="tag">{d}</li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
            <Reveal delay={160}>
              <GlowCard className="about__card">
                <h3>Beyond testing</h3>
                <ul className="chips">
                  {interests.map((d) => (
                    <li key={d} className="tag tag--accent">{d}</li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
