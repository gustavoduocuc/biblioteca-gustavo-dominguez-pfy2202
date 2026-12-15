import { getJson } from '../api/httpClient';
import { genres } from '../data/genres';
import { users } from '../data/users';

describe('The Library REST Handlers', () => {
  const originalEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    localStorage.clear();
  });

  it('lists the genres', async () => {
    const response = await getJson('/api/genres');

    expect(response).toHaveLength(7);
    expect(response).toEqual(genres);
  });

  it('lists users with their active loan counts', async () => {
    const response = await getJson('/api/users');

    expect(response).toHaveLength(8);
    expect(response).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'u8', name: users[7].name, activeLoans: 0 }),
      ])
    );
  });

  it('fails genres when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'genres');

    await expect(getJson('/api/genres')).rejects.toMatchObject({
      message: 'Error simulado del servidor.',
      status: 500,
    });
  });

  it('fails users when mockFail asks for it outside production', async () => {
    process.env.NODE_ENV = 'development';
    localStorage.setItem('mockFail', 'users');

    await expect(getJson('/api/users')).rejects.toMatchObject({
      message: 'Error simulado del servidor.',
      status: 500,
    });
  });

  it('ignores mockFail in production', async () => {
    process.env.NODE_ENV = 'production';
    localStorage.setItem('mockFail', 'genres');

    const response = await getJson('/api/genres');

    expect(response).toEqual(genres);
  });
});
