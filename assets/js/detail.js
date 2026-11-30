/* ReF_Prompt detail page: shareable single-reference page (cards open the same content in a dialog). */
(function () {
  'use strict';
  var C = window.RefCore;
  var UI = window.RefUI;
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

  document.title = ref.title + ' | ReF_Prompt';
  var backCat = ref.categories && ref.categories[0];
  var backLabel = (backCat && C.categoryLabel(backCat)) || '전체';
  el.innerHTML = '<a class="back" href="list.html' + (backCat ? '?cat=' + encodeURIComponent(backCat) : '') + '">← ' +
    C.escapeHtml(backLabel) + '</a><div class="detail-body">' + C.detailBodyHtml(ref, all) + '</div>';
  UI.attachCopyButtons(el);
})();
