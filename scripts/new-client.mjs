// Starts a new client folder: npm run new-client -- <slug> "Client name"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const [slug, name] = process.argv.slice(2);
if (!slug || !name || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error('Use it like this: npm run new-client -- adeshops "Ade Shops"\nThe first word becomes the link. Small letters, numbers and hyphens only.');
  process.exit(1);
}
const to = path.join(root, 'public', 'clients', slug);
if (fs.existsSync(to)) {
  console.error(`public/clients/${slug} already exists. Nothing was changed.`);
  process.exit(1);
}
for (const d of ['logos', 'social', 'fonts', 'mockups', 'downloads']) fs.mkdirSync(path.join(to, d), { recursive: true });
const c = JSON.parse(fs.readFileSync(path.join(root, 'templates', 'client', 'client.json'), 'utf8'));
Object.assign(c, { slug, name, legalName: name });
c.status.started = new Date().toLocaleDateString('en-CA');
fs.writeFileSync(path.join(to, 'client.json'), JSON.stringify(c, null, 2) + '\n');
console.log(`Created public/clients/${slug}\n1. Put the logos, fonts and pictures in the folders there.\n2. Fill in every TODO in client.json.\n3. Run: npm run check`);
