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
  assert.deepEqual(C.KINDS, { site: 'Site', skill: 'Git skill', prompt: 'Prompt', tip: 'Tip', case: 'Case' });
});

test('case entries validate with a summary, show the Case badge and case section titles', () => {
  const cs = { id: 'k', kind: 'case', title: '교과서 재구성 사례', summary: '요약', keywords: ['교육'], categories: ['planning'],
    updatedAt: '2026-12-06', steps: [{ title: '관심사 묻기', body: 'b' }], tips: ['결과 하나'], prompt: '내 자료를 바꿔 줘' };
  assert.deepEqual(C.validate(cs), []);
  assert.ok(C.validate({ ...cs, summary: '' }).length >= 1);
  assert.ok(C.cardHtml(cs).includes('>Case<'));
  const html = C.detailBodyHtml(cs, [cs]);
  assert.ok(html.includes('작동 방식'), 'steps are titled 작동 방식');
  assert.ok(html.includes('결과와 시사점'), 'tips are titled 결과와 시사점');
  assert.ok(html.includes('응용 프롬프트') && html.includes('내 자료를 바꿔 줘'), 'optional prompt is shown with a copy block');
  assert.ok(!html.includes('사용 방법') && !html.includes('활용 팁'));
});

test('tip entries validate with a summary and show the Tip badge', () => {
  const tip = { id: 't', kind: 'tip', title: '도구 고르기', summary: '요약', keywords: ['영상'], categories: ['video'], updatedAt: '2026-12-01',
    steps: [{ title: 'Remotion', body: '벡터 애니메이션' }] };
  assert.deepEqual(C.validate(tip), []);
  assert.ok(C.validate({ ...tip, summary: '' }).length >= 1);
  assert.ok(C.cardHtml(tip).includes('>Tip<'));
  assert.ok(C.detailBodyHtml(tip, [tip]).includes('<h3>Remotion</h3>'));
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
  assert.ok(html.includes('<span class="card-desc">문장 &lt;교정&gt;</span>'));
});

test('detailBodyHtml shows a prompt summary only when it differs from the prompt', () => {
  assert.ok(!C.detailBodyHtml(B, refs).includes('class="lead"'));
  assert.ok(!C.detailBodyHtml({ ...B, summary: B.prompt }, refs).includes('class="lead"'));
  assert.ok(C.detailBodyHtml({ ...B, summary: '요약' }, refs).includes('<p class="lead">요약</p>'));
});

test('every card kind opens a dialog and none links to a page', () => {
  for (const ref of [A, B, Cc]) {
    const html = C.cardHtml(ref);
    assert.ok(html.includes('aria-haspopup="dialog"'), ref.id);
    assert.ok(html.includes('data-ref-id="' + ref.id + '"'), ref.id);
    assert.ok(!html.includes('detail.html'), ref.id);
    assert.ok(!html.includes('card-expand'), ref.id);
  }
});

test('detailBodyHtml for a prompt escapes title and shows keywords and the prompt block', () => {
  const html = C.detailBodyHtml({ ...B, title: '<b>t</b>' }, refs);
  assert.ok(html.includes('&lt;b&gt;t&lt;/b&gt;'));
  assert.ok(!html.includes('<b>t</b>'));
  assert.ok(html.includes('#가운뎃점'));
  assert.ok(html.includes('<pre class="code"><code>a &lt; b &amp; &quot;c&quot;</code></pre>'));
});

test('detailBodyHtml for a skill shows steps, code, tips and same-group items', () => {
  const g1 = { ...A, id: 'g1', group: 'x/y', tips: ['팁 하나'], prerequisites: ['준비 하나'],
    steps: [{ title: '설치', body: '줄1\n줄2', code: 'npx a <b>' }], source: { label: 'x/y', url: 'https://github.com/x/y' } };
  const g2 = { ...A, id: 'g2', group: 'x/y', title: '형제 스킬' };
  const html = C.detailBodyHtml(g1, [g1, g2]);
  assert.ok(html.includes('시작하기 전에') && html.includes('준비 하나'));
  assert.ok(html.includes('<h3>설치</h3>'));
  assert.ok(html.includes('줄1<br>줄2'));
  assert.ok(html.includes('<code>npx a &lt;b&gt;</code>'));
  assert.ok(html.includes('활용 팁') && html.includes('팁 하나'));
  assert.ok(html.includes('data-ref-id="g2"') && html.includes('형제 스킬'));
  assert.ok(html.includes('href="https://github.com/x/y"'));
});

test('detailBodyHtml places keyword tags right above the tips section', () => {
  const r = { ...A, keywords: ['슈퍼파워'], tips: ['팁 하나'], steps: [{ title: '설치', body: 'b' }] };
  const html = C.detailBodyHtml(r, [r]);
  const tags = html.indexOf('class="tags');
  assert.ok(tags !== -1, 'tags present');
  assert.ok(tags > html.indexOf('사용 방법'), 'tags after steps');
  assert.ok(tags < html.indexOf('활용 팁'), 'tags before tips');
  assert.ok(tags > html.indexOf('detail-title'), 'tags not at the top');
});

test('detailBodyHtml still shows keyword tags when there are no tips', () => {
  assert.ok(C.detailBodyHtml(B, [B]).includes('#가운뎃점'));
});

test('detailBodyHtml renders a step shortcut link under the step body', () => {
  const r = { ...A, steps: [{ title: '사이트 열기', body: '들어갑니다', link: { label: 'tooooools.app 바로가기', url: 'https://www.tooooools.app/' } }] };
  const html = C.detailBodyHtml(r, [r]);
  assert.ok(html.includes('class="step-link" href="https://www.tooooools.app/" target="_blank" rel="noopener"'));
  assert.ok(html.includes('tooooools.app 바로가기'));
  assert.ok(html.indexOf('step-link') > html.indexOf('들어갑니다'));
});

test('step links must be http(s)', () => {
  const bad = { ...A, steps: [{ title: 't', body: 'b', link: { label: 'x', url: 'javascript:alert(1)' } }] };
  assert.ok(C.validate(bad).length >= 1);
  assert.ok(!C.detailBodyHtml(bad, [bad]).includes('javascript:'));
});

test('detailBodyHtml never renders a non-http source link', () => {
  const html = C.detailBodyHtml({ ...A, source: { label: 'x', url: 'javascript:alert(1)' } }, refs);
  assert.ok(!html.includes('javascript:'));
});

test('cardHtml shows only the kind badge, no category badges', () => {
  const html = C.cardHtml(A);
  assert.ok(html.includes('Git skill'));
  assert.ok(!html.includes('badge-cat'));
  assert.ok(!html.includes('디자인'));
});

test('detailBodyHtml still shows category badges', () => {
  const html = C.detailBodyHtml(A, refs);
  assert.ok(html.includes('badge-cat'));
  assert.ok(html.includes('디자인'));
});

test('toColumns deals items left to right across columns (masonry order)', () => {
  assert.deepEqual(C.toColumns([1, 2, 3, 4, 5, 6, 7], 3), [[1, 4, 7], [2, 5], [3, 6]]);
  assert.deepEqual(C.toColumns([1, 2], 3), [[1], [2], []]);
  assert.deepEqual(C.toColumns([1, 2, 3], 1), [[1, 2, 3]]);
  assert.deepEqual(C.toColumns([], 2), [[], []]);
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
