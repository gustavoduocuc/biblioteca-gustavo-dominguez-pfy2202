import { createAppStore } from './store';

describe('The App Store', () => {
  it('starts with an empty state', () => {
    const store = createAppStore();

    expect(store.getState()).toEqual({});
  });

  it('creates an independent store on every call', () => {
    const first = createAppStore();
    const second = createAppStore();

    expect(first).not.toBe(second);
  });

  it('keeps the state it starts with when one is given', () => {
    const store = createAppStore({ books: { items: [] } });

    expect(store.getState()).toEqual({ books: { items: [] } });
  });
});
