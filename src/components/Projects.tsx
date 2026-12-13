import { projects, type FeaturedProject, type ProjectLink } from '../data/projects';
import { ArrowUpRightIcon } from './icons';
import { SectionHeading } from './SectionHeading';

const featuredProjects = projects.filter(
  (project): project is FeaturedProject => project.featured === true,
);
const moreProjects = projects.filter((project) => !project.featured);

function ProjectTechnologies({ technologies }: { technologies: readonly string[] }) {
  return (
    <ul className="project__technologies" aria-label="Technologies used">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links }: { links: readonly ProjectLink[] }) {
  return (
    <div className="project__links">
      {links.map((link) => (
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
  );
}

export function Projects() {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeading
          number="04"
          label="Selected work"
          title={<span id="projects-heading">Projects with purpose.</span>}
          description="A selection of academic, professional and independent work across machine learning, full-stack development, backend engineering and systems programming."
        />

        <div className="project-list">
          {featuredProjects.map((project, index) => {
            const number = String(index + 1).padStart(2, '0');

            return (
              <article className="project" key={project.id}>
                <p className="project__index" aria-hidden="true">
                  {number}
                </p>

                <div className="project__content">
                  <p className="project__category">
                    {project.category}
                    {project.year ? ` · ${project.year}` : null}
                  </p>
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__summary">{project.summary}</p>

                  <ul className="project__highlights">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <ProjectTechnologies technologies={project.technologies} />
                  <ProjectLinks links={project.links} />
                </div>

                {project.image ? (
                  <figure className="project__cover project__cover--media">
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                    />
                    <figcaption className="project__cover-caption">
                      <span className="project__cover-label">{project.cover.label}</span>
                      <span className="project__cover-title">{project.cover.title}</span>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="project__cover project__cover--featured">
                    <span className="project__cover-index" aria-hidden="true">
                      {number}
                    </span>
                    <div>
                      <p className="project__cover-label">{project.cover.label}</p>
                      <p className="project__cover-title">{project.cover.title}</p>
                    </div>
                    {project.cover.metric ? (
                      <p className="project__cover-metric">{project.cover.metric}</p>
                    ) : null}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {moreProjects.length > 0 ? (
          <div className="project-more">
            <header className="project-more__heading">
              <h3 className="project-more__title">More projects</h3>
              <p className="project-more__description">
                Additional academic and independent work.
              </p>
            </header>

            <ul className="project-more__list">
              {moreProjects.map((project, index) => {
                const number = String(featuredProjects.length + index + 1).padStart(2, '0');

                return (
                  <li
                    className={`project-more__item${project.image ? ' project-more__item--with-image' : ''}`}
                    key={project.id}
                  >
                    <p className="project-more__index" aria-hidden="true">
                      {number}
                    </p>

                    <div className="project-more__content">
                      <p className="project-more__category">
                        {project.category}
                        {project.year ? ` · ${project.year}` : null}
                      </p>
                      <h4 className="project-more__item-title">{project.title}</h4>
                      <p className="project-more__summary">{project.summary}</p>

                      <ProjectTechnologies technologies={project.technologies} />
                      <ProjectLinks links={project.links} />
                    </div>

                    {project.image ? (
                      <figure className="project-more__image">
                        <img
                          src={project.image.src}
                          alt={project.image.alt}
                          width={project.image.width}
                          height={project.image.height}
                          loading="lazy"
                        />
                      </figure>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
