import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('portfolio page', () => {
  const html = renderToStaticMarkup(<App />);

  it('renders every required section', () => {
    for (const id of [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'research',
      'education',
      'awards',
      'contact',
    ]) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it('renders verified content', () => {
    expect(html).toContain('fahimbinimam@gmail.com');
    expect(html).toContain('Brain Station 23 PLC');
    expect(html).toContain('97.00% accuracy');
    expect(html).toContain('Under Review');
    expect(html).toContain('3.82 / 4.00');
    expect(html).toContain('Cockroach Poker');
    expect(html).toContain('More projects');
  });

  it('does not render placeholder links', () => {
    expect(html).not.toContain('your-linkedin');
    expect(html).not.toContain('your-github');
    expect(html).not.toContain('mfbinahid@gmail.com');
  });
});
