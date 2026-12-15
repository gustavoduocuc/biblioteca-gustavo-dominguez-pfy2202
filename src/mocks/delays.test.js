import { mockDelay } from './delays';

describe('The Mock Delays', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
  });

  it('removes the waiting time in tests', () => {
    process.env.NODE_ENV = 'test';

    expect(mockDelay(600)).toBe(0);
  });

  it('keeps the simulated waiting time outside tests', () => {
    process.env.NODE_ENV = 'development';

    expect(mockDelay(600)).toBe(600);
  });
});
