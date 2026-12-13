import { education, profile } from '../data/site';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeading
          number="01"
          label="About"
          title={<span id="about-heading">Engineering, with context.</span>}
          description="A concise introduction to who I am, what I have done and where I am heading."
        />

        <div className="about__grid">
          <div>
            <p className="about__lead">
              I am a Software Engineer who enjoys turning complex problems into clear, reliable
              software.
            </p>
          </div>
          <div className="about__body">
            <p>{profile.positioning}.</p>
            <p>
              My professional work has centered on Java Spring Boot services, REST APIs and
              production support for banking clients. Alongside that, I have built full-stack
              applications and machine learning projects. I&apos;m particularly interested in{' '}
              {profile.interests}. I care about reliable systems and clear, maintainable software.
            </p>

            <dl className="about__facts">
              <div>
                <dt>Name</dt>
                <dd>{profile.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{profile.locationDetail}</dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>{education.degree}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
