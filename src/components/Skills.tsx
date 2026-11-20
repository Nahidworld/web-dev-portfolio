import { skillGroups } from '../data/skills';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section className="section skills" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeading
          number="02"
          label="Skills"
          title={<span id="skills-heading">Tools I work with.</span>}
          description="Technologies used across my academic projects, professional work and continued learning."
        />

        <ul className="skill-list">
          {skillGroups.map((group) => (
            <li className="skill-row" key={group.label}>
              <h3 className="skill-row__label">{group.label}</h3>
              <ul className="skill-row__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
