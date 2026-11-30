/* ReF_Prompt shared DOM helpers: sidebar, copy buttons, mobile menu. */
(function (root) {
  'use strict';
  var C = root.RefCore;
  var esc = C.escapeHtml;

  function refs() { return root.REFERENCES || []; }

  function renderSidebar(el, opts) {
    opts = opts || {};
    var all = refs();
    var html = '<a class="logo" href="index.html">ReF<span>_</span>Prompt</a>';
    html += '<ul class="nav">';
    html += '<li class="nav-item' + (!opts.activeCat && !opts.activeId ? ' active' : '') + '">' +
      '<a href="list.html">전체<span class="nav-count">' + all.length + '</span></a></li>';
    C.CATEGORIES.forEach(function (cat) {
      var items = C.sortRecent(C.byCategory(all, cat.id));
      var active = opts.activeCat === cat.id;
      html += '<li class="nav-item' + (active ? ' active' : '') + '">' +
        '<a href="list.html?cat=' + encodeURIComponent(cat.id) + '">' + esc(cat.label) +
        '<span class="nav-count">' + items.length + '</span></a>';
      if (active && items.length) {
        html += '<ul class="nav-sub">';
        items.forEach(function (r) {
          html += '<li><a href="detail.html?id=' + encodeURIComponent(r.id) + '"' +
            (opts.itemsOpenModal ? ' data-ref-id="' + esc(r.id) + '"' : '') +
            (r.id === opts.activeId ? ' class="current"' : '') + '>' + esc(r.title) + '</a></li>';
        });
        html += '</ul>';
      }
      html += '</li>';
    });
    html += '</ul>';
    el.innerHTML = html;
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (root.navigator && navigator.clipboard && root.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function attachCopyButtons(rootEl) {
    var blocks = rootEl.querySelectorAll('pre.code');
    Array.prototype.forEach.call(blocks, function (pre) {
      if (pre.querySelector('.copy-btn')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = '복사';
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var code = pre.querySelector('code');
        copyText(code ? code.textContent : '').then(function (ok) {
          btn.textContent = ok ? '복사됨' : '복사 실패';
          btn.classList.toggle('copied', ok);
          setTimeout(function () {
            btn.textContent = '복사';
            btn.classList.remove('copied');
          }, 1500);
        });
      });
      pre.appendChild(btn);
    });
  }

  function initMobileMenu() {
    var btn = document.querySelector('.menu-btn');
    var side = document.querySelector('.sidebar');
    if (!btn || !side) return;
    btn.addEventListener('click', function () {
      var open = side.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  root.RefUI = {
    renderSidebar: renderSidebar,
    attachCopyButtons: attachCopyButtons,
    copyText: copyText,
    initMobileMenu: initMobileMenu
  };
})(this);
