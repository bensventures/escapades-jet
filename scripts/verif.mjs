/**
 * Vérifications sur le site construit.
 *
 *   node scripts/verif.mjs      (après `npm run build`)
 *
 * Three checks, each of which caught a real bug that was invisible in the
 * source and silent at build time:
 *
 *   1. Dead internal links — every href="/…" resolves to a page that exists.
 *   2. Orphan scoped styles — an Astro scoped rule whose data-astro-cid reaches
 *      no element on any page. This is what silently dropped the hero's height
 *      and the destination cards' aspect ratio: a class passed into a child
 *      component compiles against the *parent's* scope id, which only lands on
 *      the element if the child spreads its rest props.
 *   3. Heading structure — exactly one <h1> per page, no skipped levels.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';

const walk = (dir) =>
  readdirSync(dir).flatMap((e) => {
    const p = join(dir, e);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const all = walk(DIST);
const pages = all.filter((f) => f.endsWith('.html'));
const styles = all.filter((f) => f.endsWith('.css'));

const routes = new Set(['/']);
for (const p of pages) {
  // Handles both output formats: foo.html and foo/index.html both serve /foo.
  const rel = relative(DIST, p).replace(/\.html$/, '').replace(/(^|\/)index$/, '');
  routes.add('/' + rel.replace(/\/$/, ''));
}

const strip = (h) => h.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ');
const problemes = [];

// 1 — dead internal links
const ignorer = /^\/_astro|\.(xml|woff2?|png|jpe?g|svg|txt|css|ico)$/;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const cible = m[1];
    if (ignorer.test(cible) || routes.has(cible)) continue;
    problemes.push(`lien mort : ${cible}  ← ${relative(DIST, p)}`);
  }
}

// 2 — orphan scoped styles
const css = styles.map((f) => readFileSync(f, 'utf8')).join('');
const dansCss = new Set([...css.matchAll(/\[(data-astro-cid-[a-z0-9]+)\]/g)].map((m) => m[1]));
const dansHtml = new Set(
  pages.flatMap((p) => [...readFileSync(p, 'utf8').matchAll(/(data-astro-cid-[a-z0-9]+)/g)].map((m) => m[1])),
);
for (const cid of dansCss) {
  if (!dansHtml.has(cid)) {
    problemes.push(`style orphelin : [${cid}] ne correspond à aucun élément — règles ignorées`);
  }
}

// 3 — heading structure
for (const p of pages) {
  const corps = strip(readFileSync(p, 'utf8'));
  const niveaux = [...corps.matchAll(/<h([1-6])[^>]*>/g)].map((m) => Number(m[1]));
  const h1 = niveaux.filter((n) => n === 1).length;
  if (h1 !== 1) problemes.push(`titres : ${h1} <h1> sur ${relative(DIST, p)}`);
  let precedent = 0;
  for (const n of niveaux) {
    if (precedent && n > precedent + 1) {
      problemes.push(`titres : saut h${precedent} → h${n} sur ${relative(DIST, p)}`);
    }
    precedent = n;
  }
}

console.log(`${pages.length} pages vérifiées`);
if (problemes.length) {
  console.error('\n' + problemes.map((p) => `  ✗ ${p}`).join('\n'));
  process.exit(1);
}
console.log('  ✓ aucun lien mort');
console.log('  ✓ aucun style orphelin');
console.log('  ✓ structure des titres correcte');
