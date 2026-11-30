const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const C = require('../assets/js/core.js');

const root = path.join(__dirname, '..');
const dataFile = path.join(root, 'data', 'references.js');
const source = fs.readFileSync(dataFile, 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);
const refs = sandbox.window.REFERENCES;

test('REFERENCES is a non-empty array', () => {
  assert.ok(Array.isArray(refs));
  assert.ok(refs.length > 0);
});

test('every entry passes validate()', () => {
  for (const ref of refs) {
    assert.deepEqual(C.validate(ref), [], `entry ${ref && ref.id}`);
  }
});

test('ids are unique', () => {
  const ids = refs.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every step image file exists', () => {
  for (const ref of refs) {
    for (const step of ref.steps || []) {
      if (step.image) assert.ok(fs.existsSync(path.join(root, step.image)), `${ref.id}: ${step.image}`);
    }
  }
});

test('data file does not use fetch', () => {
  assert.ok(!source.includes('fetch('));
});

test('superpowers seed entry matches the spec', () => {
  const sp = C.findById(refs, 'superpowers');
  assert.ok(sp);
  assert.equal(sp.kind, 'skill');
  assert.equal(sp.title, 'AI 기획 스킬');
  assert.equal(sp.summary, 'AI가 설계→계획→테스트→리뷰 순서를 지키게 하는 스킬 모음');
  assert.ok(sp.keywords.includes('슈퍼파워'));
  assert.deepEqual([...sp.categories], ['planning']);
  assert.equal(sp.steps[0].code, '/plugin install superpowers@claude-plugins-official');
  assert.equal(sp.source.url, 'https://github.com/obra/superpowers');
});

test('middle-dot prompt seed entry exists', () => {
  const md = C.findById(refs, 'middle-dot-fix');
  assert.ok(md);
  assert.equal(md.kind, 'prompt');
  assert.ok(md.prompt.startsWith('·을 너무 많이 사용하면 AI 티가 납니다.'));
});
