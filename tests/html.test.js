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
