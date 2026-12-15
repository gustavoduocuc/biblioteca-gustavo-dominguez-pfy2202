import { genres } from './genres';

describe('The Genres Seed', () => {
  it('has seven genres with id and name', () => {
    expect(genres).toHaveLength(7);
    genres.forEach(function assertGenre(genre) {
      expect(genre).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
        })
      );
    });
  });

  it('keeps unique genre ids', () => {
    const ids = genres.map(function idOf(genre) {
      return genre.id;
    });

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('includes the essay genre that will have no books', () => {
    expect(genres.some(function isEssay(genre) {
      return genre.id === 'ensayo';
    })).toBe(true);
  });
});
