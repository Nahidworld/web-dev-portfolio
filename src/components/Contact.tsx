import { profile } from '../data/site';
import { ArrowUpRightIcon } from './icons';
import { SectionHeading } from './SectionHeading';
import { SocialLinks } from './SocialLinks';

export function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          number="08"
          label="Contact"
          title={<span id="contact-heading">Let&apos;s make something meaningful.</span>}
        />

        <div className="contact__grid">
          <div>
            <p className="contact__intro">
              I&apos;m interested in software engineering roles and collaborations involving
              backend systems, full-stack products, system design and project management.
            </p>
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRightIcon className="icon" />
            </a>
          </div>
          <div className="contact__aside">
            <p className="contact__label">Elsewhere</p>
            <SocialLinks variant="detailed" />
          </div>
        </div>
      </div>
    </section>
  );
}
