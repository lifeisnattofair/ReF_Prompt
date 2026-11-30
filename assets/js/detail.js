/* ReF_Prompt detail page. */
(function () {
  'use strict';
  var C = window.RefCore;
  var UI = window.RefUI;
  var esc = C.escapeHtml;
  var all = window.REFERENCES || [];
  var id = new URLSearchParams(location.search).get('id');
  var ref = id ? C.findById(all, id) : null;
  var el = document.getElementById('detail');

  UI.renderSidebar(document.getElementById('sidebar'), {
    activeCat: ref && ref.categories ? ref.categories[0] : null,
    activeId: ref ? ref.id : null
  });
  UI.initMobileMenu();

  if (!ref) {
    document.title = '찾을 수 없음 | ReF_Prompt';
    el.innerHTML = '<h1>찾을 수 없는 레퍼런스입니다</h1>' +
      '<p class="lead">주소가 바뀌었거나 삭제된 항목일 수 있습니다.</p>' +
      '<a class="source-link" href="list.html">전체 목록 보기</a>';
    return;
  }

  function text(s) { return esc(s).replace(/\n/g, '<br>'); }
  function codeBlock(s) { return '<pre class="code"><code>' + esc(s) + '</code></pre>'; }
  function section(title, inner) { return '<section class="section"><h2>' + esc(title) + '</h2>' + inner + '</section>'; }

  document.title = ref.title + ' | ReF_Prompt';
  var backCat = ref.categories && ref.categories[0];
  var html = '<a class="back" href="list.html' + (backCat ? '?cat=' + encodeURIComponent(backCat) : '') + '">← ' +
    esc(backCat ? C.categoryLabel(backCat) : '전체') + '</a>';
  html += '<div style="margin-top:16px">' + C.badgesHtml(ref) + '</div>';
  html += '<h1>' + esc(ref.title) + '</h1>';
  var showSummary = ref.summary && !(ref.kind === 'prompt' && ref.summary.trim() === String(ref.prompt || '').trim());
  if (showSummary) html += '<p class="lead">' + text(ref.summary) + '</p>';
  if (ref.keywords && ref.keywords.length) {
    html += '<div class="tags">' + ref.keywords.map(function (k) {
      return '<a class="tag" href="list.html?q=' + encodeURIComponent(k) + '">#' + esc(k) + '</a>';
    }).join('') + '</div>';
  }
  if (ref.source && C.isHttpUrl(ref.source.url)) {
    html += '<a class="source-link" href="' + esc(ref.source.url) + '" target="_blank" rel="noopener">↗ ' +
      esc(ref.source.label || ref.source.url) + '</a>';
  }

  if (ref.kind === 'prompt') {
    html += section('프롬프트', '<div class="prompt-block">' + codeBlock(ref.prompt) + '</div>');
  }

  if (ref.prerequisites && ref.prerequisites.length) {
    html += section('시작하기 전에', '<ul>' + ref.prerequisites.map(function (p) { return '<li>' + text(p) + '</li>'; }).join('') + '</ul>');
  }

  if (ref.steps && ref.steps.length) {
    html += section('사용 방법', '<ol class="steps">' + ref.steps.map(function (s) {
      var inner = '<h3>' + esc(s.title) + '</h3><p>' + text(s.body) + '</p>';
      if (s.image) inner += '<img src="' + esc(s.image) + '" alt="' + esc(s.title) + '" loading="lazy">';
      if (s.code) inner += codeBlock(s.code);
      return '<li class="step">' + inner + '</li>';
    }).join('') + '</ol>');
  }

  if (ref.tips && ref.tips.length) {
    html += section('활용 팁', '<ul>' + ref.tips.map(function (t) { return '<li>' + text(t) + '</li>'; }).join('') + '</ul>');
  }

  var related = C.sameGroup(all, ref);
  if (related.length) {
    html += section('같은 저장소의 다른 스킬', '<ul class="related">' + related.map(function (r) {
      return '<li><a href="detail.html?id=' + encodeURIComponent(r.id) + '">' + esc(r.title) + '</a> <span class="nav-count">' + esc(r.summary || '') + '</span></li>';
    }).join('') + '</ul>');
  }

  el.innerHTML = html;
  UI.attachCopyButtons(el);
})();
