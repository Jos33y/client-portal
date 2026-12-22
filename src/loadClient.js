// Loads one client, and only that client, from public/clients/<slug>/client.json.
// The shared code never names a client: a new folder is all a new client needs.

export function slugFromPath(pathname) {
  const slug = (pathname.split('/').filter(Boolean)[0] ?? '').toLowerCase();
  return /^[a-z0-9][a-z0-9-]*$/.test(slug) ? slug : null;
}

// In client.json, a value that starts with "./" is a file in that client's own folder.
function resolveFiles(value, base) {
  if (typeof value === 'string') return value.startsWith('./') ? `${base}/${value.slice(2)}` : value;
  if (Array.isArray(value)) return value.map((v) => resolveFiles(v, base));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveFiles(v, base)]));
  }
  return value;
}

// Returns the client, or null when there is no such client. Throws when the network fails.
export async function loadClient(pathname) {
  const slug = slugFromPath(pathname);
  if (!slug) return null;
  const base = `/clients/${slug}`;
  const res = await fetch(`${base}/client.json`, { cache: 'no-cache' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Client file returned ${res.status}`);
  // The dev server answers unknown paths with index.html instead of a 404.
  if ((res.headers.get('content-type') ?? '').includes('text/html')) return null;
  return resolveFiles(await res.json(), base);
}
