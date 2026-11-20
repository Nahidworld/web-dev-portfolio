import { publication } from '../data/research';
import { ArrowUpRightIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export function Research() {
  return (
    <section className="section research" id="research" aria-labelledby="research-heading">
      <div className="container">
        <SectionHeading
          number="05"
          label="Research"
          title={<span id="research-heading">Research &amp; publication.</span>}
          description="An ongoing contribution to endoscopic image classification through transfer learning and attention mechanisms."
        />

        <div className="research__panel">
          <div>
            <p className="research__status">
              <span className="research__status-dot" aria-hidden="true" />
              {publication.status}
            </p>
            <h3 className="research__title">{publication.title}</h3>
            <p className="research__note">{publication.note}</p>
          </div>
          <div className="research__aside">
            <div>
              <p className="research__label">Related project</p>
              <p className="research__project">{publication.project}</p>
            </div>
            <a
              className="text-link"
              href={publication.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {publication.sourceLabel}
              <ArrowUpRightIcon className="icon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
