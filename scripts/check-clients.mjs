// Checks every client folder before a build. Runs by itself with: npm run check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'clients');
const TYPES = ['pictures', 'business-cards', 'board', 'post', 'letterhead', 'signature'];
const REQUIRED = [
  'slug', 'name', 'legalName', 'project', 'favicon',
  'theme.primary', 'theme.accent', 'theme.accentText', 'theme.tint', 'theme.paper', 'theme.ink',
  'theme.headingFont', 'theme.bodyFont', 'status.started', 'status.stages',
  'brand.eyebrow', 'brand.heading', 'brand.intro', 'brand.logos', 'brand.colours',
  'brand.fonts', 'brand.profile', 'brand.marks.horizontal',
  'mockups.eyebrow', 'mockups.heading', 'mockups.intro', 'mockups.items', 'website',
];
// What each drawn mockup reads from the rest of the file.
const NEEDS = {
  'business-cards': ['contact.person', 'contact.title', 'contact.phone', 'contact.email', 'contact.web', 'brand.marks.horizontalReversed', 'brand.marks.colour'],
  board: ['contact.phone', 'contact.web'],
  post: ['contact.phone', 'brand.marks.horizontalReversed', 'brand.marks.horizontalWhite'],
  letterhead: ['contact.phone', 'contact.email', 'contact.web', 'contact.areas', 'brand.marks.company'],
  signature: ['contact.person', 'contact.title', 'contact.phone', 'contact.phoneHref', 'contact.email', 'contact.web', 'brand.marks.companyPng'],
};
const get = (o, p) => p.split('.').reduce((v, k) => v?.[k], o);
const blank = (v) => v === undefined || v === null || v === '';
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
let failed = 0;

for (const dir of fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const slug = dir.name;
  const errors = [];
  let c;
  try {
    c = JSON.parse(fs.readFileSync(path.join(root, slug, 'client.json'), 'utf8').replace(/^\uFEFF/, ''));
  } catch (e) {
    errors.push(`client.json is missing or has a typing mistake: ${e.message}`);
  }
  if (c) {
    for (const p of REQUIRED) if (blank(get(c, p))) errors.push(`"${p}" is missing`);
    if (c.slug !== slug) errors.push(`"slug" is "${c.slug}" but the folder is "${slug}"`);
    if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) errors.push('the folder name may only use small letters, numbers and hyphens');
    for (const k of ['started', 'launch', 'launched']) {
      const v = c.status?.[k];
      if (!blank(v) && !isDate(v)) errors.push(`"status.${k}" must look like 2026-12-22`);
    }
    for (const s of c.status?.stages ?? []) {
      if (!['done', 'current', 'upcoming'].includes(s.status)) errors.push(`stage "${s.title}" has an unknown status "${s.status}"`);
    }
    for (const m of c.mockups?.items ?? []) {
      if (!TYPES.includes(m.type)) errors.push(`mockup "${m.title}" has an unknown type "${m.type}"`);
      for (const p of NEEDS[m.type] ?? []) if (blank(get(c, p))) errors.push(`mockup "${m.title}" needs "${p}"`);
    }
    for (const [i, f] of (c.flyers?.items ?? []).entries()) {
      for (const p of ['title', 'alt', 'width', 'height']) if (blank(f[p])) errors.push(`flyer ${i + 1} needs "${p}"`);
      if (!f.versions?.length) errors.push(`flyer ${i + 1} needs "versions"`);
      for (const v of f.versions ?? []) for (const p of ['label', 'file', 'preview']) if (blank(v[p])) errors.push(`flyer ${i + 1} has a version without "${p}"`);
    }
    const walk = (v, at) => {
      if (typeof v === 'string') {
        if (v.includes('TODO')) errors.push(`"${at}" still says TODO`);
        if (v.startsWith('./') && !fs.existsSync(path.join(root, slug, v))) errors.push(`"${at}" points to ${v}, which is not in the folder`);
        const other = v.match(/^\/clients\/([^/]+)/);
        if (other) errors.push(`"${at}" should start with "./", not "/clients/"`);
      } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, at ? `${at}.${k}` : k);
    };
    walk(c, '');
  }
  if (errors.length) {
    failed += 1;
    console.error(`\n${slug}: ${errors.length} to fix`);
    for (const e of errors) console.error(`  - ${e}`);
  } else console.log(`${slug}: ready`);
}
if (failed) {
  console.error('\nFix these, then run it again. Nothing was built.');
  process.exit(1);
}
