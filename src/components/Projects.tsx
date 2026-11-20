import { projects } from '../data/projects';
import { ArrowUpRightIcon } from './icons';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          number="04"
          label="Selected work"
          title={<span id="projects-heading">Projects with purpose.</span>}
          description="A selection of academic, professional and independent work across machine learning, full-stack development and backend engineering."
        />

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.id}>
              <p className="project__index" aria-hidden="true">
                {project.index}
              </p>

              <div className="project__content">
                <p className="project__category">{project.category}</p>
                <h3 className="project__title">{project.title}</h3>
                <p className="project__summary">{project.summary}</p>

                <ul className="project__highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <ul className="project__technologies" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <div className="project__links">
                  {project.links.map((link) => (
                    <a
                      className="text-link"
                      href={link.href}
                      key={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="icon" />
                    </a>
                  ))}
                </div>
              </div>

              <div className={`project__cover${project.featured ? ' project__cover--featured' : ''}`}>
                <span className="project__cover-index" aria-hidden="true">
                  {project.index}
                </span>
                <div>
                  <p className="project__cover-label">{project.cover.label}</p>
                  <p className="project__cover-title">{project.cover.title}</p>
                </div>
                {project.cover.metric ? (
                  <p className="project__cover-metric">{project.cover.metric}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
