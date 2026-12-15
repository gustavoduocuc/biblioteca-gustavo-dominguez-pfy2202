import { isMockFailing } from './mockFailure';

describe('The Mock Failure Flag', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('is off when nobody asked for a failure', () => {
    expect(isMockFailing('books')).toBe(false);
  });

  it('is on for the failure that was asked for outside production', () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'books');

    expect(isMockFailing('books')).toBe(true);
  });

  it('ignores a failure asked for another kind', () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'users');

    expect(isMockFailing('books')).toBe(false);
  });

  it('is always off in production', () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'books');

    expect(isMockFailing('books')).toBe(false);
  });
});
