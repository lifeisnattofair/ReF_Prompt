const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const pages = ['index.html', 'list.html', 'detail.html'];
const localAsset = /(?:src|href)="((?:assets|data)\/[^"]+\.(?:js|css)[^"]*)"/g;

test('every local js/css link carries the same ?v= cache-busting version', () => {
  const versions = new Set();
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), 'utf8');
    const refs = [...html.matchAll(localAsset)].map((m) => m[1]);
    assert.ok(refs.length > 0, page);
    for (const ref of refs) {
      const m = ref.match(/\?v=([\w-]+)$/);
      assert.ok(m, `${page}: ${ref} has no ?v=`);
      versions.add(m[1]);
    }
  }
  assert.equal(versions.size, 1, `versions differ: ${[...versions].join(', ')}`);
});

// Scroll performance: on the list page the dark right area holds dozens of cards.
// A backdrop-filter on each card (or a full-screen one over a moving background)
// is re-blurred every frame and makes scrolling stutter on Windows Chrome.
const css = fs.readFileSync(path.join(root, 'assets/css/style.css'), 'utf8');
const rules = [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
  .map((m) => ({ selectors: m[1].split(',').map((s) => s.trim()), body: m[2] }));

test('cards and other repeated dark-area items do not use backdrop-filter', () => {
  const repeated = ['.card', '.badge-kind', '.copy-btn', '.step::before', '.search', '.layout::after'];
  for (const r of rules) {
    const hit = r.selectors.filter((s) => repeated.includes(s));
    if (hit.length) assert.ok(!/backdrop-filter/.test(r.body), `${hit.join(', ')} still has backdrop-filter`);
  }
});

test('the background drift animates transform, not background-position', () => {
  const kf = css.match(/@keyframes glass-drift\s*\{([\s\S]*?\})\s*\}/);
  assert.ok(kf, 'glass-drift keyframes missing');
  assert.ok(/transform/.test(kf[1]), 'glass-drift should move with transform');
  assert.ok(!/background-position/.test(kf[1]), 'glass-drift repaints the full screen every frame');
});
