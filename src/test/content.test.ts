import { describe, expect, it } from 'vitest';
import { awards } from '../data/awards';
import { experiences } from '../data/experience';
import { projects, type FeaturedProject } from '../data/projects';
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
    expect(projects.length).toBeGreaterThanOrEqual(6);
    expect(skillGroups).toHaveLength(5);
    expect(awards).toHaveLength(2);
  });
});

describe('project content', () => {
  it('uses unique project ids', () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('includes featured projects with covers and additional projects', () => {
    const featured = projects.filter(
      (project): project is FeaturedProject => project.featured === true,
    );
    const additional = projects.filter((project) => !project.featured);

    expect(featured.length).toBeGreaterThan(0);
    expect(additional.length).toBeGreaterThan(0);

    for (const project of featured) {
      expect(project.cover.title.length).toBeGreaterThan(0);
    }
  });

  it('gives every project a verified source link', () => {
    for (const project of projects) {
      expect(project.links.length).toBeGreaterThan(0);

      for (const link of project.links) {
        expect(link.href.startsWith('https://')).toBe(true);
      }
    }
  });

  it('formats optional years as four digits', () => {
    for (const project of projects) {
      if (project.year) {
        expect(project.year).toMatch(/^\d{4}$/);
      }
    }
  });
});
