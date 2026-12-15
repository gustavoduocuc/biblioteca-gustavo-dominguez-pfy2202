import { ensureBasenameTrailingSlash } from './ensureBasenameTrailingSlash';

describe('The Basename Trailing Slash', () => {
  it('redirects when the path equals the basename without a trailing slash', () => {
    expect(
      ensureBasenameTrailingSlash('/biblioteca-gustavo-dominguez-pfy2202', '/biblioteca-gustavo-dominguez-pfy2202')
    ).toBe('/biblioteca-gustavo-dominguez-pfy2202/');
  });

  it('keeps search and hash when redirecting', () => {
    expect(
      ensureBasenameTrailingSlash(
        '/biblioteca-gustavo-dominguez-pfy2202',
        '/biblioteca-gustavo-dominguez-pfy2202',
        '?x=1',
        '#top'
      )
    ).toBe('/biblioteca-gustavo-dominguez-pfy2202/?x=1#top');
  });

  it('does nothing when the path already has a trailing slash', () => {
    expect(
      ensureBasenameTrailingSlash('/biblioteca-gustavo-dominguez-pfy2202', '/biblioteca-gustavo-dominguez-pfy2202/')
    ).toBeNull();
  });

  it('does nothing on nested paths or at the site root', () => {
    expect(
      ensureBasenameTrailingSlash(
        '/biblioteca-gustavo-dominguez-pfy2202',
        '/biblioteca-gustavo-dominguez-pfy2202/libros'
      )
    ).toBeNull();
    expect(ensureBasenameTrailingSlash('/', '/')).toBeNull();
  });
});
