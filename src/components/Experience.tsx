import { experienceHighlights, experiences } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        <SectionHeading
          number="03"
          label="Experience"
          title={<span id="experience-heading">Where I have worked.</span>}
          description="Professional experience in backend engineering, production support and Agile delivery."
        />

        {experiences.map((experience) => (
          <article className="experience__item" key={experience.company}>
            <div className="experience__meta">
              <p className="experience__period">{experience.period}</p>
              <p className="experience__location">{experience.location}</p>
            </div>
            <div className="experience__detail">
              <h3>{experience.role}</h3>
              <p className="experience__company">{experience.company}</p>
              <p className="experience__summary">{experience.summary}</p>
              <ul className="experience__contributions">
                {experience.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        <ul className="experience__highlights" aria-label="Experience highlights">
          {experienceHighlights.map((highlight) => (
            <li key={highlight.value}>
              <strong>{highlight.value}</strong>
              <span>{highlight.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
