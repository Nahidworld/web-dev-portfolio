import { socialLinks } from '../data/site';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons';

const icons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: MailIcon,
} as const;

type SocialLinksProps = {
  variant?: 'compact' | 'detailed';
};

export function SocialLinks({ variant = 'compact' }: SocialLinksProps) {
  return (
    <ul className={`social-links social-links--${variant}`} aria-label="Social links">
      {socialLinks.map((link) => {
        const Icon = icons[link.icon];
        const external = link.href.startsWith('http');

        return (
          <li key={link.label}>
            <a
              href={link.href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon className="icon" />
              <span className="social-links__label">{link.label}</span>
              {variant === 'detailed' ? (
                <span className="social-links__handle">{link.handle}</span>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
