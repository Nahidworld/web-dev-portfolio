import { education } from '../data/site';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section className="section education" id="education" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeading
          number="06"
          label="Education"
          title={<span id="education-heading">Academic foundation.</span>}
        />

        <div className="education__grid">
          <div className="education__main">
            <p className="education__years">{education.years}</p>
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__institution">{education.institution}</p>
            <p className="education__summary">{education.summary}</p>
          </div>
          <dl className="education__facts">
            <div>
              <dt>Result</dt>
              <dd>{education.cgpa}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Computer Science &amp; Engineering</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Bangladesh</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
