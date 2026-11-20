import { describe, expect, it } from 'vitest';
import { resolveInitialTheme } from '../lib/theme';

describe('resolveInitialTheme', () => {
  it('uses the stored theme when it is valid', () => {
    expect(resolveInitialTheme('dark', 'light')).toBe('dark');
    expect(resolveInitialTheme('light', 'dark')).toBe('light');
  });

  it('falls back to the system theme when storage is empty or invalid', () => {
    expect(resolveInitialTheme(null, 'dark')).toBe('dark');
    expect(resolveInitialTheme('auto', 'light')).toBe('light');
  });
});
