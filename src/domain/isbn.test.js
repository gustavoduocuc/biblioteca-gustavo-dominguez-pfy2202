import { isValidIsbn13 } from './isbn';

describe('isValidIsbn13', () => {
  it('accepts a valid ISBN-13', () => {
    expect(isValidIsbn13('9788412345674')).toBe(true);
  });

  it('rejects a wrong check digit', () => {
    expect(isValidIsbn13('9788412345670')).toBe(false);
  });

  it('rejects a wrong length', () => {
    expect(isValidIsbn13('978841234567')).toBe(false);
    expect(isValidIsbn13('97884123456745')).toBe(false);
  });

  it('rejects non-digit characters', () => {
    expect(isValidIsbn13('978841234567X')).toBe(false);
    expect(isValidIsbn13('978-8412345674')).toBe(false);
  });
});
