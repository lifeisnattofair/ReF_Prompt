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

  UI.renderSidebar(document.getElementById('sidebar'), { activeCat: badCat ? null : cat, itemsOpenModal: true });
  UI.initMobileMenu();

  function setTitle(query) {
    var t = query.trim() && cat === null ? '"' + query.trim() + '" 검색 결과' : baseTitle;
    titleEl.textContent = t;
    document.title = t + ' | ReF_Prompt';
  }

  // Masonry: 3 columns on PC, 2 on tablet, 1 on mobile; each column has its own height.
  var wide = window.matchMedia('(min-width: 1200px)');
  var mid = window.matchMedia('(min-width: 768px)');
  function columnCount() { return wide.matches ? 3 : mid.matches ? 2 : 1; }
  var lastQuery = q;

  function render(query) {
    lastQuery = query;
    var list = C.search(base, query);
    cardsEl.innerHTML = C.toColumns(list, columnCount()).map(function (col) {
      return '<div class="cards-col">' + col.map(function (r) { return C.cardHtml(r, query); }).join('') + '</div>';
    }).join('');
    // search results show no count; category/all lists do
    countEl.textContent = list.length && !query.trim() ? list.length + '개' : '';
    countEl.hidden = !countEl.textContent;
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

  function openModal(ref) {
    modal.innerHTML = '<button type="button" class="modal-close" aria-label="닫기">✕</button>' +
      '<div class="modal-body detail-body">' + C.detailBodyHtml(ref, all) + '</div>';
    UI.attachCopyButtons(modal);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    modal.querySelector('.modal-close').focus();
  }

  // Cards, sidebar item links and "same repo" links all carry data-ref-id and open the dialog.
  document.addEventListener('click', function (ev) {
    var trigger = ev.target.closest('[data-ref-id]');
    if (!trigger) return;
    var ref = C.findById(all, trigger.getAttribute('data-ref-id'));
    if (!ref) return;
    ev.preventDefault();
    if (!modal.contains(trigger)) lastToggle = trigger;
    openModal(ref);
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

  // Re-deal the cards only when the column count actually changes (resize, rotation, zoom).
  window.addEventListener('resize', function () {
    if (cardsEl.querySelectorAll('.cards-col').length !== columnCount()) render(lastQuery);
  });

  render(q);
})();
