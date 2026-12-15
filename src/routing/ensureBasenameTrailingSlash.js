import { getRouterBasename } from './routerBasename';

// Sin la barra final, el Service Worker de MSW (scope …/basename/) no controla la
// página y MSW llama location.reload() en bucle. Normalizamos a basename/.
export function ensureBasenameTrailingSlash(publicUrl, pathname, search = '', hash = '') {
  const basename = getRouterBasename(publicUrl);
  if (basename === '/' || pathname !== basename) {
    return null;
  }
  return `${basename}/${search}${hash}`;
}
