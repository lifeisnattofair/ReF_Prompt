/* ReF_Prompt core: pure functions for search, filtering, validation and card markup.
   Loaded by <script> in the browser (window.RefCore) and by require() in Node tests. */
(function (root) {
  'use strict';

  var CATEGORIES = [
    { id: 'design', label: '디자인' },
    { id: 'planning', label: '기획' },
    { id: 'video', label: '영상' },
    { id: 'image-gen', label: '이미지 생성' }
  ];

  // tip: know-how / comparisons that are not a site, repo or single prompt
  // case: someone else's real-world example (how it works, results, an optional prompt to apply it)
  var KINDS = { site: 'Site', skill: 'Git skill', prompt: 'Prompt', tip: 'Tip', case: 'Case' };
  var STEPS_TITLE = { tip: '한눈에 정리', case: '작동 방식' };
  var TIPS_TITLE = { case: '결과와 시사점' };

  var WEIGHTS = { title: 8, keywords: 5, summary: 3, body: 1 };

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function categoryLabel(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i].label;
    }
    return null;
  }

  function sortRecent(refs) {
    return refs.slice().sort(function (a, b) {
      var da = a.updatedAt || '';
      var db = b.updatedAt || '';
      if (da !== db) return da < db ? 1 : -1;
      return String(a.title).localeCompare(String(b.title));
    });
  }

  function byCategory(refs, catId) {
    if (!categoryLabel(catId)) return [];
    return refs.filter(function (r) {
      return (r.categories || []).indexOf(catId) !== -1;
    });
  }

  function findById(refs, id) {
    for (var i = 0; i < refs.length; i++) {
      if (refs[i].id === id) return refs[i];
    }
    return null;
  }

  function sameGroup(refs, ref) {
    if (!ref || !ref.group) return [];
    return refs.filter(function (r) {
      return r.group === ref.group && r.id !== ref.id;
    });
  }

  function fieldsOf(ref) {
    var body = [];
    (ref.steps || []).forEach(function (s) {
      body.push(s.title, s.body, s.code);
    });
    body = body.concat(ref.prerequisites || [], ref.tips || []);
    body.push(ref.prompt, ref.source && ref.source.label);
    function low(parts) {
      return parts.filter(function (p) { return p != null; }).join(' ').toLowerCase();
    }
    return {
      title: low([ref.title]),
      keywords: low(ref.keywords || []),
      summary: low([ref.summary]),
      body: low(body)
    };
  }

  function search(refs, query) {
    var terms = String(query == null ? '' : query).trim().toLowerCase().split(/\s+/).filter(Boolean);
    var recent = sortRecent(refs);
    if (!terms.length) return recent;
    var scored = [];
    recent.forEach(function (ref, order) {
      var f = fieldsOf(ref);
      var score = 0;
      var allFound = terms.every(function (t) {
        var found = false;
        Object.keys(WEIGHTS).forEach(function (k) {
          if (f[k].indexOf(t) !== -1) {
            score += WEIGHTS[k];
            found = true;
          }
        });
        return found;
      });
      if (allFound) scored.push({ ref: ref, score: score, order: order });
    });
    scored.sort(function (a, b) {
      return b.score - a.score || a.order - b.order;
    });
    return scored.map(function (s) { return s.ref; });
  }

  function highlight(text, query) {
    var src = String(text == null ? '' : text);
    var terms = String(query == null ? '' : query).trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return escapeHtml(src);
    var lower = src.toLowerCase();
    var marks = new Array(src.length);
    terms.forEach(function (t) {
      var from = 0;
      var at;
      while ((at = lower.indexOf(t, from)) !== -1) {
        for (var i = at; i < at + t.length; i++) marks[i] = true;
        from = at + t.length;
      }
    });
    var out = '';
    var open = false;
    for (var i = 0; i < src.length; i++) {
      if (marks[i] && !open) { out += '<mark>'; open = true; }
      if (!marks[i] && open) { out += '</mark>'; open = false; }
      out += escapeHtml(src[i]);
    }
    if (open) out += '</mark>';
    return out;
  }

  // kindOnly: list cards show just Site / Git skill / Prompt; the dialog and detail page add category badges.
  function badgesHtml(ref, kindOnly) {
    var html = '<span class="badge badge-kind badge-' + escapeHtml(ref.kind) + '">' + escapeHtml(KINDS[ref.kind] || ref.kind) + '</span>';
    if (!kindOnly) (ref.categories || []).forEach(function (c) {
      var label = categoryLabel(c);
      if (label) html += '<span class="badge badge-cat">' + escapeHtml(label) + '</span>';
    });
    return '<div class="badges">' + html + '</div>';
  }

  // Summary to show for an item. A prompt item's summary is shown only when it says
  // something other than the prompt itself.
  function shownSummary(ref) {
    var s = typeof ref.summary === 'string' ? ref.summary.trim() : '';
    if (!s) return '';
    if (ref.kind === 'prompt' && s === String(ref.prompt || '').trim()) return '';
    return s;
  }

  // Every card opens the same detail dialog; data-ref-id is what the page listens for.
  function cardHtml(ref, query) {
    var id = escapeHtml(ref.id);
    var summary = shownSummary(ref);
    return '<article class="card" data-id="' + id + '" data-kind="' + escapeHtml(ref.kind) + '">' +
      '<button type="button" class="card-toggle" data-ref-id="' + id + '" aria-haspopup="dialog">' +
      '<span class="card-head"><span class="card-title">' + highlight(ref.title, query) + '</span>' + badgesHtml(ref, true) + '</span>' +
      (summary ? '<span class="card-desc">' + highlight(summary, query) + '</span>' : '') +
      '</button>' +
      '</article>';
  }

  function multiline(s) { return escapeHtml(s).replace(/\n/g, '<br>'); }
  function codeBlock(s) { return '<pre class="code"><code>' + escapeHtml(s) + '</code></pre>'; }
  function section(title, inner) { return '<section class="section"><h2>' + escapeHtml(title) + '</h2>' + inner + '</section>'; }
  function listItems(items) {
    return '<ul>' + items.map(function (t) { return '<li>' + multiline(t) + '</li>'; }).join('') + '</ul>';
  }

  // Full content of one reference, shared by the dialog and detail.html.
  function detailBodyHtml(ref, all) {
    var html = badgesHtml(ref);
    html += '<h1 class="detail-title">' + escapeHtml(ref.title) + '</h1>';
    var summary = shownSummary(ref);
    if (summary) html += '<p class="lead">' + multiline(summary) + '</p>';
    if (ref.source && isHttpUrl(ref.source.url)) {
      html += '<a class="source-link" href="' + escapeHtml(ref.source.url) + '" target="_blank" rel="noopener">↗ ' +
        escapeHtml(ref.source.label || ref.source.url) + '</a>';
    }
    if (ref.kind === 'prompt' && ref.prompt) {
      html += section('프롬프트', '<div class="prompt-block">' + codeBlock(ref.prompt) + '</div>');
    }
    if (ref.prerequisites && ref.prerequisites.length) html += section('시작하기 전에', listItems(ref.prerequisites));
    if (ref.steps && ref.steps.length) {
      html += section(STEPS_TITLE[ref.kind] || '사용 방법', '<ol class="steps">' + ref.steps.map(function (s) {
        var inner = '<h3>' + escapeHtml(s.title) + '</h3><p>' + multiline(s.body) + '</p>';
        if (s.link && isHttpUrl(s.link.url)) {
          inner += '<a class="step-link" href="' + escapeHtml(s.link.url) + '" target="_blank" rel="noopener">↗ ' +
            escapeHtml(s.link.label || s.link.url) + '</a>';
        }
        if (s.image) inner += '<img src="' + escapeHtml(s.image) + '" alt="' + escapeHtml(s.title) + '" loading="lazy">';
        if (s.code) inner += codeBlock(s.code);
        return '<li class="step">' + inner + '</li>';
      }).join('') + '</ol>');
    }
    // keyword tags sit right above the tips (or at the end when there are none)
    if (ref.keywords && ref.keywords.length) {
      html += '<div class="tags tags-bottom">' + ref.keywords.map(function (k) {
        return '<a class="tag" href="list.html?q=' + encodeURIComponent(k) + '">#' + escapeHtml(k) + '</a>';
      }).join('') + '</div>';
    }
    if (ref.tips && ref.tips.length) html += section(TIPS_TITLE[ref.kind] || '활용 팁', listItems(ref.tips));
    if (ref.kind === 'case' && ref.prompt) {
      html += section('응용 프롬프트', '<div class="prompt-block">' + codeBlock(ref.prompt) + '</div>');
    }
    var related = sameGroup(all || [], ref);
    if (related.length) {
      html += section('같은 저장소의 다른 스킬', '<ul class="related">' + related.map(function (r) {
        return '<li><a href="detail.html?id=' + encodeURIComponent(r.id) + '" data-ref-id="' + escapeHtml(r.id) + '">' +
          escapeHtml(r.title) + '</a></li>';
      }).join('') + '</ul>');
    }
    return html;
  }

  // Masonry order: item i goes to column i % n, so reading left to right follows the list order
  // while each column keeps its own height.
  function toColumns(items, n) {
    var cols = [];
    for (var c = 0; c < n; c++) cols.push([]);
    items.forEach(function (item, i) { cols[i % n].push(item); });
    return cols;
  }

  function isHttpUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url);
  }

  function validate(ref) {
    var errors = [];
    if (!ref || typeof ref !== 'object') return ['항목이 객체가 아닙니다'];
    if (typeof ref.id !== 'string' || !/^[a-z0-9-]+$/.test(ref.id)) errors.push('id는 영문 소문자, 숫자, 하이픈만 가능합니다');
    if (!Object.prototype.hasOwnProperty.call(KINDS, ref.kind)) errors.push('kind가 올바르지 않습니다');
    if (typeof ref.title !== 'string' || !ref.title.trim()) errors.push('title이 필요합니다');
    if (!Array.isArray(ref.categories) || !ref.categories.length) {
      errors.push('categories가 1개 이상 필요합니다');
    } else {
      ref.categories.forEach(function (c) {
        if (!categoryLabel(c)) errors.push('알 수 없는 유형: ' + c);
      });
    }
    if (!Array.isArray(ref.keywords)) errors.push('keywords는 배열이어야 합니다');
    if (typeof ref.updatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(ref.updatedAt)) errors.push('updatedAt은 YYYY-MM-DD 형식이어야 합니다');
    if (ref.kind === 'prompt') {
      if (typeof ref.prompt !== 'string' || !ref.prompt.trim()) errors.push('prompt 항목에는 prompt 본문이 필요합니다');
    } else if (typeof ref.summary !== 'string' || !ref.summary.trim()) {
      errors.push('summary가 필요합니다');
    }
    if (ref.source != null && ref.source.url != null && !isHttpUrl(ref.source.url)) {
      errors.push('source.url은 http:// 또는 https://로 시작해야 합니다');
    }
    if (ref.steps != null) {
      if (!Array.isArray(ref.steps)) {
        errors.push('steps는 배열이어야 합니다');
      } else {
        ref.steps.forEach(function (s, i) {
          if (!s || !s.title || !s.body) errors.push('steps[' + i + ']에 title과 body가 필요합니다');
          if (s && s.link != null && !isHttpUrl(s.link.url)) {
            errors.push('steps[' + i + '].link.url은 http:// 또는 https://로 시작해야 합니다');
          }
          if (s && s.image != null && !/^images\/[a-z0-9-]+\/[^:\\]+$/.test(s.image)) {
            errors.push('steps[' + i + '].image는 images/<id>/파일 형식의 상대 경로여야 합니다');
          }
        });
      }
    }
    return errors;
  }

  var api = {
    CATEGORIES: CATEGORIES,
    KINDS: KINDS,
    escapeHtml: escapeHtml,
    categoryLabel: categoryLabel,
    sortRecent: sortRecent,
    byCategory: byCategory,
    findById: findById,
    sameGroup: sameGroup,
    search: search,
    highlight: highlight,
    badgesHtml: badgesHtml,
    cardHtml: cardHtml,
    detailBodyHtml: detailBodyHtml,
    toColumns: toColumns,
    isHttpUrl: isHttpUrl,
    validate: validate
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RefCore = api;
})(this);
