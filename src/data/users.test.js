import { users } from './users';

describe('The Users Seed', () => {
  it('has eight users with the required fields', () => {
    expect(users).toHaveLength(8);
    users.forEach(function assertUser(user) {
      expect(user).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          email: expect.any(String),
          memberSince: expect.any(String),
        })
      );
    });
  });

  it('keeps unique ids and emails', () => {
    const ids = users.map(function idOf(user) {
      return user.id;
    });
    const emails = users.map(function emailOf(user) {
      return user.email;
    });

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(emails).size).toBe(emails.length);
  });
});
