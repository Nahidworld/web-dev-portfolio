import { awards } from '../data/awards';
import { SectionHeading } from './SectionHeading';

export function Awards() {
  return (
    <section className="section awards" id="awards" aria-labelledby="awards-heading">
      <div className="container">
        <SectionHeading
          number="07"
          label="Awards"
          title={<span id="awards-heading">Recognition.</span>}
          description="Academic and competitive achievements from my time at university."
        />

        <ul className="awards__list">
          {awards.map((award, index) => (
            <li className="award" key={award.title}>
              <span className="award__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="award__title">{award.title}</h3>
                <p className="award__detail">{award.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
