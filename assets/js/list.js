/* ReF_Prompt list page: category list, integrated search results, instant filter. */
(function () {
  'use strict';
  var C = window.RefCore;
  var UI = window.RefUI;
  var all = window.REFERENCES || [];
  var params = new URLSearchParams(location.search);
  var cat = params.get('cat');
  var q = params.get('q') || '';

  var titleEl = document.getElementById('list-title');
  var input = document.getElementById('q');
  var cardsEl = document.getElementById('cards');
  var emptyEl = document.getElementById('empty');
  var countEl = document.getElementById('count');

  var base = all;
  var baseTitle = '전체';
  var badCat = false;
  if (cat !== null) {
    var label = C.categoryLabel(cat);
    if (label) {
      base = C.byCategory(all, cat);
      baseTitle = label;
    } else {
      base = [];
      baseTitle = '알 수 없는 유형';
      badCat = true;
    }
  }

  UI.renderSidebar(document.getElementById('sidebar'), { activeCat: badCat ? null : cat });
  UI.initMobileMenu();

  function setTitle(query) {
    var t = query.trim() && cat === null ? '"' + query.trim() + '" 검색 결과' : baseTitle;
    titleEl.textContent = t;
    document.title = t + ' | ReF_Prompt';
  }

  function render(query) {
    var list = C.search(base, query);
    cardsEl.innerHTML = list.map(function (r) { return C.cardHtml(r, query); }).join('');
    countEl.textContent = list.length ? list.length + '개' : '';
    if (!list.length) {
      emptyEl.hidden = false;
      emptyEl.innerHTML = badCat
        ? '없는 유형입니다. <a href="list.html">전체 보기</a>'
        : (query.trim() ? '검색 결과가 없습니다. ' : '아직 등록된 레퍼런스가 없습니다. ') + '<a href="list.html">전체 보기</a>';
    } else {
      emptyEl.hidden = true;
    }
    setTitle(query);
  }

  var modal = document.getElementById('prompt-modal');
  var lastToggle = null;

  function closeModal() {
    if (modal.open) modal.close();
  }

  cardsEl.addEventListener('click', function (ev) {
    var toggle = ev.target.closest('.card-toggle');
    if (!toggle) return;
    var ref = C.findById(all, toggle.closest('.card').getAttribute('data-id'));
    if (!ref) return;
    lastToggle = toggle;
    modal.innerHTML = '<div class="modal-body">' + C.promptModalHtml(ref) + '</div>';
    UI.attachCopyButtons(modal);
    modal.showModal();
    modal.querySelector('.copy-btn').focus();
  });

  modal.addEventListener('click', function (ev) {
    // backdrop click: the event target is the dialog itself, outside its content box
    if (ev.target === modal || ev.target.closest('.modal-close')) closeModal();
  });
  modal.addEventListener('close', function () {
    if (lastToggle) lastToggle.focus();
  });

  input.value = q;
  input.addEventListener('input', function () {
    render(input.value);
    var p = new URLSearchParams(location.search);
    if (input.value.trim()) p.set('q', input.value); else p.delete('q');
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  });

  render(q);
})();
