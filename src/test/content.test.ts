import { describe, expect, it } from 'vitest';
import { awards } from '../data/awards';
import { experiences } from '../data/experience';
import { projects } from '../data/projects';
import { publication } from '../data/research';
import { navigation, profile, resumePath, socialLinks } from '../data/site';
import { skillGroups } from '../data/skills';

const externalLinks = [
  ...socialLinks.map((link) => link.href),
  ...projects.flatMap((project) => project.links.map((link) => link.href)),
  publication.sourceUrl,
];

describe('site content', () => {
  it('uses verified contact details', () => {
    expect(profile.email).toBe('fahimbinimam@gmail.com');
    expect(resumePath).toMatch(/\.pdf$/);
  });

  it('contains no placeholder links', () => {
    for (const href of [...externalLinks, ...navigation.map((link) => link.href)]) {
      expect(href).not.toMatch(/your-|example\.com|localhost|#$|href="#"/);
    }
  });

  it('uses HTTPS for external resources and mailto for email', () => {
    for (const href of externalLinks) {
      expect(href.startsWith('https://') || href.startsWith('mailto:')).toBe(true);
    }
  });

  it('keeps all major sections populated', () => {
    expect(experiences).toHaveLength(1);
    expect(projects).toHaveLength(4);
    expect(skillGroups).toHaveLength(5);
    expect(awards).toHaveLength(2);
  });
});
