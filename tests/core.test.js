const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/js/core.js');

const A = {
  id: 'a', kind: 'skill', title: 'AI 기획 스킬', summary: '설계 순서를 지키게 함',
  keywords: ['슈퍼파워'], categories: ['planning', 'design'], updatedAt: '2026-11-30',
  steps: [{ title: '설치', body: 'brainstorming 스킬이 시작됩니다' }]
};
const B = {
  id: 'b', kind: 'prompt', title: '가운뎃점 보완', keywords: ['가운뎃점'],
  categories: ['planning'], updatedAt: '2026-11-29', prompt: 'a < b & "c"'
};
const Cc = {
  id: 'c', kind: 'site', title: '슈퍼 사이트', summary: 'AI', keywords: [],
  categories: ['video'], updatedAt: '2026-11-28'
};
const refs = [Cc, B, A];
const ids = (list) => list.map((r) => r.id);

test('CATEGORIES has the four fixed categories in order', () => {
  assert.deepEqual(C.CATEGORIES.map((c) => c.id), ['design', 'planning', 'video', 'image-gen']);
  assert.deepEqual(C.CATEGORIES.map((c) => c.label), ['디자인', '기획', '영상', '이미지 생성']);
});

test('KINDS labels', () => {
  assert.deepEqual(C.KINDS, { site: '사이트', skill: 'Git skill', prompt: '프롬프트' });
});

test('empty or blank query returns all, most recent first', () => {
  assert.deepEqual(ids(C.search(refs, '')), ['a', 'b', 'c']);
  assert.deepEqual(ids(C.search(refs, '   ')), ['a', 'b', 'c']);
});

test('search matches keywords', () => {
  assert.deepEqual(ids(C.search(refs, '슈퍼파워')), ['a']);
});

test('search matches step body text', () => {
  assert.deepEqual(ids(C.search(refs, 'brainstorming')), ['a']);
});

test('search requires every term (AND)', () => {
  assert.deepEqual(ids(C.search(refs, 'AI 기획')), ['a']);
});

test('search ranks title match above keyword match', () => {
  assert.deepEqual(ids(C.search(refs, '슈퍼')), ['c', 'a']);
});

test('search is case-insensitive', () => {
  assert.deepEqual(ids(C.search(refs, 'BRAINSTORMING')), ['a']);
});

test('search treats regex characters and markup literally', () => {
  assert.deepEqual(C.search(refs, '(+*'), []);
  assert.deepEqual(C.search(refs, '<script>'), []);
});

test('search finds prompt body text', () => {
  assert.deepEqual(ids(C.search(refs, '"c"')), ['b']);
});

test('byCategory filters, unknown category gives empty', () => {
  assert.deepEqual(ids(C.byCategory(refs, 'planning')).sort(), ['a', 'b']);
  assert.deepEqual(C.byCategory(refs, 'nope'), []);
});

test('findById returns null when missing', () => {
  assert.equal(C.findById(refs, 'a'), A);
  assert.equal(C.findById(refs, 'zzz'), null);
});

test('sameGroup excludes self and needs a group', () => {
  const g1 = { ...A, id: 'g1', group: 'x/y' };
  const g2 = { ...A, id: 'g2', group: 'x/y' };
  assert.deepEqual(ids(C.sameGroup([g1, g2, A], g1)), ['g2']);
  assert.deepEqual(C.sameGroup([g1, g2, A], A), []);
});

test('escapeHtml escapes five characters', () => {
  assert.equal(C.escapeHtml('<a href="x">&\''), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
});

test('highlight escapes and marks matches case-insensitively', () => {
  assert.equal(C.highlight('a<b AI', 'ai'), 'a&lt;b <mark>AI</mark>');
  assert.equal(C.highlight('x', '('), 'x');
  assert.equal(C.highlight('a<b', ''), 'a&lt;b');
});

test('prompt card hides description when there is no separate summary', () => {
  const html = C.cardHtml(B);
  assert.ok(!html.includes('card-desc'));
  assert.ok(!html.includes('a &lt; b'));
  assert.ok(html.includes('card-toggle'));
});

test('prompt card hides description when summary equals the prompt', () => {
  assert.ok(!C.cardHtml({ ...B, summary: B.prompt }).includes('card-desc'));
});

test('prompt card shows a separate summary, escaped', () => {
  const html = C.cardHtml({ ...B, summary: '문장 <교정>' });
  assert.ok(html.includes('<p class="card-desc">문장 &lt;교정&gt;</p>'));
});

test('promptModalHtml shows summary only when it differs from the prompt', () => {
  assert.ok(!C.promptModalHtml(B).includes('modal-desc'));
  assert.ok(!C.promptModalHtml({ ...B, summary: B.prompt }).includes('modal-desc'));
  assert.ok(C.promptModalHtml({ ...B, summary: '요약' }).includes('<p class="modal-desc">요약</p>'));
});

test('prompt card opens a dialog instead of expanding inline', () => {
  const html = C.cardHtml(B);
  assert.ok(!html.includes('card-expand'));
  assert.ok(html.includes('aria-haspopup="dialog"'));
});

test('promptModalHtml escapes and includes title, keywords, prompt block and close button', () => {
  const html = C.promptModalHtml({ ...B, title: '<b>t</b>' });
  assert.ok(html.includes('&lt;b&gt;t&lt;/b&gt;'));
  assert.ok(html.includes('#가운뎃점'));
  assert.ok(html.includes('<pre class="code"><code>a &lt; b &amp; &quot;c&quot;</code></pre>'));
  assert.ok(html.includes('modal-close'));
  assert.ok(!html.includes('detail.html'));
  assert.ok(!html.includes('<b>t</b>'));
});

test('cardHtml shows kind and category badges and links to detail', () => {
  const html = C.cardHtml(A);
  assert.ok(html.includes('Git skill'));
  assert.ok(html.includes('기획'));
  assert.ok(html.includes('디자인'));
  assert.ok(html.includes('detail.html?id=a'));
});

test('validate accepts good entries', () => {
  assert.deepEqual(C.validate(A), []);
  assert.deepEqual(C.validate(B), []);
});

test('validate rejects non-http source urls', () => {
  assert.deepEqual(C.validate({ ...A, source: { label: 'x', url: 'https://github.com/a/b' } }), []);
  assert.ok(C.validate({ ...A, source: { label: 'x', url: 'javascript:alert(1)' } }).length >= 1);
  assert.ok(C.validate({ ...A, source: { label: 'x', url: ' JavaScript:alert(1)' } }).length >= 1);
});

test('validate requires step images to be relative paths under images/', () => {
  assert.deepEqual(C.validate({ ...A, steps: [{ title: 't', body: 'b', image: 'images/a/step1.png' }] }), []);
  assert.ok(C.validate({ ...A, steps: [{ title: 't', body: 'b', image: 'javascript:alert(1)' }] }).length >= 1);
  assert.ok(C.validate({ ...A, steps: [{ title: 't', body: 'b', image: 'https://evil.example/x.png' }] }).length >= 1);
});

test('validate rejects bad entries', () => {
  assert.ok(C.validate({ ...A, categories: [] }).length >= 1);
  assert.ok(C.validate({ ...A, categories: ['nope'] }).length >= 1);
  const { prompt, ...noPrompt } = B;
  assert.ok(C.validate(noPrompt).length >= 1);
  assert.ok(C.validate({ ...A, id: 'Bad Id' }).length >= 1);
  assert.ok(C.validate({ ...A, updatedAt: '2026/11/30' }).length >= 1);
  assert.ok(C.validate({ ...A, steps: [{ title: 'x' }] }).length >= 1);
});
