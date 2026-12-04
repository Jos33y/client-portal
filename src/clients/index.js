// Client registry. Adding a client = add a config file and one line here.
import sasa from './sasa.js';

export const clients = { [sasa.slug]: sasa };

export function clientFromPath(pathname) {
  const slug = pathname.split('/').filter(Boolean)[0];
  return slug ? clients[slug] ?? null : null;
}
