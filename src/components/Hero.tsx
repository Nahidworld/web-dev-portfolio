import portrait from '../assets/portrait.jpg';
import { profile, resumePath } from '../data/site';
import { ArrowDownIcon, ArrowUpRightIcon, DownloadIcon } from './icons';
import { SocialLinks } from './SocialLinks';

export function Hero() {
  const resumeUrl = `${import.meta.env.BASE_URL}${resumePath}`;

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Software Engineer · CSE Graduate
          </p>

          <h1 className="hero__title" id="hero-title">
            Building <em>thoughtful</em> digital experiences<span className="accent">.</span>
          </h1>

          <p className="hero__lead">
            Hi, I&apos;m {profile.shortName} — a Computer Science and Engineering graduate with
            experience across backend services, full-stack applications and machine learning. I&apos;m
            especially interested in backend and full-stack engineering, system design and project
            management.
          </p>

          <dl className="hero__facts">
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Interested in</dt>
              <dd>Backend, full-stack &amp; system design</dd>
            </div>
            <div>
              <dt>Background</dt>
              <dd>Backend &amp; machine learning</dd>
            </div>
          </dl>

          <div className="hero__actions">
            <a className="button" href="#projects">
              View selected work
              <ArrowUpRightIcon className="icon" />
            </a>
            <a className="text-link" href={resumeUrl} download>
              Download résumé
              <DownloadIcon className="icon" />
            </a>
          </div>

          <SocialLinks />
        </div>

        <figure className="hero__portrait">
          <div className="hero__portrait-frame">
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              width="450"
              height="570"
              fetchPriority="high"
            />
          </div>
          <figcaption>
            <span>{profile.name}</span>
            <span>{profile.title}</span>
          </figcaption>
        </figure>
      </div>

      <a className="hero__scroll" href="#about">
        <span>Scroll to explore</span>
        <ArrowDownIcon className="icon" />
      </a>
    </section>
  );
}
