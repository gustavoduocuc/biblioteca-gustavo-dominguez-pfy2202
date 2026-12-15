import { isAbortError } from './isAbortError';

describe('The Abort Error Check', () => {
  it('recognizes the error of a cancelled request', () => {
    const controller = new AbortController();
    controller.abort();

    expect(isAbortError(controller.signal.reason)).toBe(true);
  });

  it('does not take other errors as a cancellation', () => {
    expect(isAbortError(new TypeError('Failed to fetch'))).toBe(false);
    expect(isAbortError(undefined)).toBe(false);
  });
});
