import { formatDate } from './formatDate';

describe('formatDate', () => {
  it('formats a valid ISO date in Spanish with day, month and year', () => {
    expect(formatDate('2026-01-26')).toMatch(/26/);
    expect(formatDate('2026-01-26')).toMatch(/2026/);
    expect(formatDate('2026-01-26')).toMatch(/ene|jan/i);
  });

  it('returns the original value when the date is invalid', () => {
    expect(formatDate('not-a-date')).toBe('not-a-date');
  });
});
