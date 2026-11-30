/* ReF_Prompt home: chat-style search box and category chips. */
(function () {
  'use strict';
  var C = window.RefCore;
  var form = document.getElementById('ask');
  var input = document.getElementById('ask-q');

  document.getElementById('chips').innerHTML = C.CATEGORIES.map(function (c) {
    return '<a class="chip" href="list.html?cat=' + encodeURIComponent(c.id) + '">' + C.escapeHtml(c.label) + '</a>';
  }).join('');

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var q = input.value.trim();
    if (!q) {
      input.focus();
      return;
    }
    location.href = 'list.html?q=' + encodeURIComponent(q);
  });
})();
