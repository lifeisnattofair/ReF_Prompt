# ReF_Prompt Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 프롬프트, Git skill, 사이트 레퍼런스를 키워드로 찾고 바로 복사/따라 할 수 있는 정적 아카이브 사이트 ReF_Prompt를 만들어 GitHub Pages에 공개한다.

**Architecture:** 빌드 없는 정적 사이트. HTML 3장(`index.html`, `list.html`, `detail.html`)이 `<script>`로 `data/references.js`(전역 `window.REFERENCES`)와 순수 함수 모음 `assets/js/core.js`(전역 `RefCore`, Node에서는 `module.exports`)를 읽고, 페이지별 얇은 스크립트가 DOM을 그린다. 로직은 전부 `core.js`에 두어 Node 내장 테스트 러너로 검증하고, 화면은 브라우저로 확인한다.

**Tech Stack:** HTML, CSS, 바닐라 JS(ES2017, 모듈 없음), Node 내장 `node --test`(테스트 전용, 의존성 0개), Google Fonts Inter, jsDelivr Pretendard, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-11-30-ref-prompt-design.md`

## Global Constraints

- 프레임워크, 빌드 도구, npm 의존성 금지. 테스트도 Node 내장 기능만.
- `file://`로 더블클릭해서 열어도 모든 기능 동작(데이터는 `fetch` 금지, `<script src>`로 로드).
- 모든 경로는 상대 경로(`/ReF_Prompt/` 하위 경로 배포 대비). 절대 경로 `/assets/...` 금지.
- 폰트: `font-family: "Inter", "Pretendard", system-ui, sans-serif;`
- 유형 4개 고정: `design` 디자인, `planning` 기획, `video` 영상, `image-gen` 이미지 생성.
- 종류 3개: `site` 사이트, `skill` Git skill, `prompt` 프롬프트.
- 모든 항목은 `categories` 1개 이상 필수. 여러 개 가능.
- 데이터 문자열은 화면에 넣을 때 반드시 `RefCore.escapeHtml`을 거친다.
- 사이트 문구에서 가운뎃점(·) 남발 금지. 쉼표, `/`, `|`로 대체 가능하면 대체.
- 메인 배경: Unsplash `photo-1617867543960-e05792418f5c`, 흐림 0px, 로컬 파일로 저장. 메인 외 페이지는 흰 바탕, 장식 최소.
- 카드 1행 2개(768px 미만은 1열), 카드에 사진 없음, 설명 최대 2줄 말줄임.
- 원본 README/사이트의 이미지 파일을 내려받아 쓰지 않는다. 스크린샷은 사용자 캡처나 직접 촬영만.
- 외부 공개(저장소 생성, push, Pages 활성화)는 사용자 확인 후에만.

## Review Focus

1. **빈 검색어 / 공백만 입력** → 오류 없이 전체 목록(최신순). → Task 1 `search` 테스트
2. **특수문자가 든 검색어**(`(`, `+`, `*`, `<script>`) → 정규식 오류 없이 글자 그대로 검색, 하이라이트도 이스케이프. → Task 1 `search`, `highlight` 테스트
3. **프롬프트 본문에 `<`, `&`, 따옴표** → 화면에 글자 그대로 보이고 복사도 원문 그대로. → Task 1 `cardHtml` 테스트, Task 4 브라우저 확인
4. **`file://`로 열어 클립보드 API가 막힌 경우** → 대체 복사 방식으로 복사됨. → Task 3 브라우저 확인
5. **잘못된 주소 파라미터**(`?cat=없는값`, `?id=없는값`, 파라미터 없음) → 빈 화면이 아닌 안내 문구와 돌아갈 링크. → Task 1 `byCategory`/`findById` 테스트, Task 4, 5 브라우저 확인

---

## File Structure

| 파일 | 책임 |
|---|---|
| `assets/js/core.js` | 상수, 검색, 필터, 검증, HTML 문자열 생성(순수 함수) |
| `data/references.js` | `window.REFERENCES = [...]` 레퍼런스 데이터 |
| `assets/js/ui.js` | 공통 DOM: 사이드바, 복사 버튼, 모바일 메뉴 |
| `assets/js/list.js`, `detail.js`, `index.js` | 페이지별 초기화 |
| `assets/css/style.css` | 디자인 토큰과 공통/페이지 스타일 |
| `assets/img/main-bg.jpg` | 메인 배경 |
| `tests/core.test.js`, `tests/data.test.js` | Node 테스트 |
| `.claude/skills/add-reference/SKILL.md` | 등록/수정/삭제 절차 |
| `README.md`, `.gitignore` | 안내, `.superpowers/` 제외 |

---

### Task 0: 개발 환경 준비 (사용자 승인 필요)

**Files:** Create `.gitignore`

- [ ] **Step 1:** 사용자에게 Git for Windows와 GitHub CLI 설치 허락을 받는다. 허락 시 실행:
  `winget install --id Git.Git -e` / `winget install --id GitHub.cli -e`
- [ ] **Step 2:** 새 PowerShell에서 확인. Run: `git --version; gh --version` Expected: 두 버전 출력. (설치 직후 PATH 갱신이 안 되면 `C:\Program Files\Git\cmd\git.exe` 전체 경로 사용)
- [ ] **Step 3:** `C:\Users\최지수\ReF_Prompt`에서 `git init -b main`. `.gitignore`에 `.superpowers/` 한 줄.
- [ ] **Step 4:** Commit: `git add .gitignore docs; git commit -m "docs: add ReF_Prompt design and plan"`

### Task 1: core.js 순수 로직

**Files:**
- Create: `assets/js/core.js`
- Test: `tests/core.test.js`

**Interfaces:**
- Produces (전역 `RefCore`, Node에서는 `require('../assets/js/core.js')`):
  - `CATEGORIES: {id: string, label: string}[]` — 위 4개, 이 순서
  - `KINDS: {site: '사이트', skill: 'Git skill', prompt: '프롬프트'}`
  - `escapeHtml(s: string): string` — `& < > " '` 치환
  - `sortRecent(refs): Ref[]` — `updatedAt` 내림차순, 같으면 `title` 오름차순, 새 배열
  - `byCategory(refs, catId: string): Ref[]` — 모르는 id면 `[]`
  - `findById(refs, id: string): Ref | null`
  - `sameGroup(refs, ref): Ref[]` — `group`이 같고 자기 자신 제외, `group` 없으면 `[]`
  - `search(refs, query: string): Ref[]` — 아래 알고리즘
  - `highlight(text: string, query: string): string` — 이스케이프된 텍스트에서 검색어(대소문자 무시)를 `<mark>`로 감쌈
  - `validate(ref): string[]` — 오류 메시지 배열, 정상이면 `[]`
  - `cardHtml(ref, query?: string): string` — 목록 카드 HTML

- [ ] **Step 1: 실패하는 테스트 작성** (`node:test`, `node:assert/strict`). 픽스처 3개: A(`skill`, title "AI 기획 스킬", keywords ["슈퍼파워"], categories ["planning","design"], updatedAt "2026-11-30", steps 본문에 "brainstorming"), B(`prompt`, title "가운뎃점 보완", prompt "a < b & \"c\"", categories ["planning"], updatedAt "2026-11-29"), C(`site`, title "슈퍼 사이트", summary "AI", categories ["video"], updatedAt "2026-11-28").
  - `search(refs, "")`, `search(refs, "   ")` → ids `[A,B,C]`
  - `search(refs, "슈퍼파워")` → `[A]`
  - `search(refs, "brainstorming")` → `[A]` (본문 검색)
  - `search(refs, "AI 기획")` → `[A]` (AND: C는 "기획" 없음)
  - `search(refs, "슈퍼")` → `[C, A]` (C 제목 일치 8점 > A 키워드 일치 5점)
  - `search(refs, "(+*")`, `search(refs, "<script>")` → 예외 없이 `[]`
  - `byCategory(refs, "planning")` → `[A,B]`; `byCategory(refs, "nope")` → `[]`
  - `findById(refs, "zzz")` → `null`
  - `escapeHtml('<a href="x">&\'')` → `'&lt;a href=&quot;x&quot;&gt;&amp;&#39;'`
  - `highlight("a<b AI", "ai")` → `'a&lt;b <mark>AI</mark>'`; `highlight("x", "(")` 예외 없음
  - `cardHtml(B)`에 `a &lt; b &amp; &quot;c&quot;` 포함, `<script` 미포함; `cardHtml(A)`에 `Git skill`, `기획`, `디자인` 포함
  - `validate({...A, categories: []})` → 길이 ≥1; `validate({...A, categories: ["nope"]})` → 길이 ≥1; `validate(B without prompt)` → 길이 ≥1; `validate(A)` → `[]`; `id`가 `/^[a-z0-9-]+$/` 아니면 오류
- [ ] **Step 2:** Run: `node --test tests/` Expected: FAIL (모듈 없음)
- [ ] **Step 3: `core.js` 구현.** IIFE + `if (typeof module === 'object' && module.exports) module.exports = api; else root.RefCore = api;`.
  `search` 알고리즘(정규식 금지, `toLowerCase()` + `includes`):
  ```
  terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if no terms → sortRecent(refs)
  fields(ref) = { title:8, keywords(join ' '):5, summary:3,
                  body(steps title/body/code, prerequisites, tips, prompt, source.label join ' '):1 }
  score = Σ_term Σ_field (field contains term ? weight : 0)
  keep ref only if every term appears in at least one field
  sort by score desc, then sortRecent order
  ```
  `validate` 규칙: `id`, `kind`(KINDS 키), `title`, `categories`(1개 이상, 모두 CATEGORIES id), `keywords`(배열), `updatedAt`(`YYYY-MM-DD`) 필수. `kind==='prompt'`면 `prompt` 문자열 필수, 아니면 `summary` 필수. `steps` 있으면 각 항목 `title`, `body` 필수.
  `cardHtml`: `<article class="card" data-id data-kind>` 안에 배지(종류 + 유형 라벨들), 제목, `.card-desc`(일반: summary, prompt: prompt 본문). prompt 카드는 `<button class="card-toggle" aria-expanded="false">` 와 숨겨진 `.card-expand`(키워드 태그 + `<pre class="code"><code>` 전문)를 포함. 일반 카드는 `<a href="detail.html?id=…">`로 감쌈. `query`가 있으면 제목/설명에 `highlight` 적용.
- [ ] **Step 4:** Run: `node --test tests/` Expected: 모든 테스트 PASS
- [ ] **Step 5:** Commit `feat: add core search and render logic`

### Task 2: 데이터 파일과 초기 항목

**Files:**
- Create: `data/references.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Consumes: `RefCore.validate`, `RefCore.CATEGORIES`
- Produces: `window.REFERENCES: Ref[]` (스펙 5.3 스키마 그대로)

- [ ] **Step 1: 테스트 작성.** `vm.runInNewContext(fs.readFileSync('data/references.js'), {window: {}})`로 로드.
  - 모든 항목 `validate(ref)` → `[]` (실패 시 id와 메시지 출력)
  - `id` 중복 없음
  - `steps[].image`가 있으면 그 파일이 실제로 존재
  - 파일에 `fetch(` 없음
  - id `superpowers` 존재, `kind==='skill'`, `title==='AI 기획 스킬'`, `summary==='AI가 설계→계획→테스트→리뷰 순서를 지키게 하는 스킬 모음'`, `keywords` 에 `'슈퍼파워'` 포함, `steps[0].code==='/plugin install superpowers@claude-plugins-official'`
- [ ] **Step 2:** Run: `node --test tests/` Expected: data 테스트 FAIL
- [ ] **Step 3: 데이터 작성.**
  - `superpowers`: `categories: ["planning"]`, `source: {label: "obra/superpowers", url: "https://github.com/obra/superpowers"}`, `group: "obra/superpowers"`. 원본 README(로컬 사본: 설치된 superpowers 플러그인 폴더의 `README.md`, 또는 GitHub)를 읽고 작성: prerequisites(Claude Code 설치, 확인 방법), steps(1. 플러그인 설치 명령어 / 2. 프로젝트 폴더 지정 후 Claude Code 열기 / 3. 요구사항 입력하면 brainstorming이 질문을 시작 / 4. 설계 문서 승인 / 5. 구현 계획 확인과 실행 방식 선택 / 6. 리뷰와 마무리), tips 2~4개. 처음 보는 사람이 따라 할 수 있게, 명료하게. README에 없는 사실은 쓰지 않는다. 이미지 없음.
  - `middle-dot-fix`: `kind: "prompt"`, `categories: ["planning"]`, title "가운뎃점 보완", keywords ["가운뎃점", "AI 티", "문장 다듬기"], prompt: `·을 너무 많이 사용하면 AI 티가 납니다. , 또는 /, | 등으로 대체가 가능한 경우에는 고쳐 주세요. 다만 가운뎃점을 사용해야만 하는 경우가 있으면 그대로 둡니다.`
  - 두 항목 모두 `createdAt`/`updatedAt` `"2026-11-30"`.
- [ ] **Step 4:** Run: `node --test tests/` Expected: 전부 PASS
- [ ] **Step 5:** Commit `feat: add reference data with seed entries`

### Task 3: 공통 스타일, 사이드바, 복사 버튼

**Files:**
- Create: `assets/css/style.css`, `assets/js/ui.js`

**Interfaces:**
- Consumes: `RefCore.CATEGORIES`, `RefCore.byCategory`, `RefCore.escapeHtml`, `window.REFERENCES`
- Produces (전역 `RefUI`):
  - `renderSidebar(el: Element, opts: {activeCat?: string, activeId?: string}): void` — 로고(`index.html`), "전체"(`list.html`), 유형 4개(`list.html?cat=…`, 항목 수 표시). `activeCat` 유형은 펼쳐져 그 유형 항목 제목 링크(`detail.html?id=…`) 표시. 유형 제목을 누르면 해당 목록으로 이동.
  - `attachCopyButtons(root: Element): void` — `root` 안 모든 `pre.code`에 "복사" 버튼 추가. 클릭 시 `copyText(code.textContent)` 후 1.5초간 "복사됨".
  - `copyText(text: string): Promise<boolean>` — `navigator.clipboard.writeText` 시도, 실패/미지원이면 숨긴 `textarea` + `document.execCommand('copy')`.
  - `initMobileMenu(): void` — 768px 미만에서 햄버거 버튼으로 사이드바 토글.

- [ ] **Step 1:** `style.css` 작성. `:root` 토큰(배경 오프화이트 `#FBFAF6` 계열, 글자 `#1F2121` 계열, 포인트 청록 `#20808D` 계열, 테두리 `#E5E3DD` 계열, 반경 12px 등 **[빌더 조정 가능]**). Inter(Google Fonts `<link>`), Pretendard(`https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css`). 레이아웃: 사이드바 260px + 본문. `.cards` 그리드 2열 / `@media (max-width: 767px)` 1열. `.card-desc` 2줄 말줄임(`-webkit-line-clamp: 2`). 긴 단어 `overflow-wrap: anywhere`. `pre.code` 위치 relative, 복사 버튼 오른쪽 위. `mark` 연한 청록 배경.
- [ ] **Step 2:** `ui.js` 구현.
- [ ] **Step 3: 브라우저 확인**은 Task 4에서 `list.html`과 함께 한다(이 Task는 단독 화면이 없음). Commit `feat: add shared styles, sidebar and copy button`

### Task 4: 목록 페이지

**Files:**
- Create: `list.html`, `assets/js/list.js`

**Interfaces:**
- Consumes: `RefCore.search/byCategory/sortRecent/cardHtml/CATEGORIES`, `RefUI.*`, `window.REFERENCES`

- [ ] **Step 1:** `list.html`: `<aside id="sidebar">`, 상단 `<input id="q" type="search" placeholder="이 페이지에서 검색">`, 제목 `<h1 id="list-title">`, `<div id="cards" class="cards">`, `<p id="empty" hidden>`. 스크립트 순서: `data/references.js`, `assets/js/core.js`, `assets/js/ui.js`, `assets/js/list.js`.
- [ ] **Step 2:** `list.js`:
  - `?cat=` 유효 → 기본 집합 `byCategory`, 제목 = 유형 라벨. `?cat=` 무효 → 제목 "알 수 없는 유형", 빈 안내 + 전체 보기 링크.
  - `?q=` → 기본 집합 전체, 입력창에 q 채움, 제목 `"<q>" 검색 결과`.
  - 없음 → 전체, 제목 "전체".
  - `input` 이벤트마다 `search(기본집합, 입력값)` → `cardHtml(ref, 입력값)`으로 다시 그림, 주소창 `q`를 `history.replaceState`로 갱신.
  - 결과 0개 → `#empty` "검색 결과가 없습니다" + `list.html` 링크.
  - prompt 카드 토글 클릭 → `.card-expand` 표시, `aria-expanded` 토글, 펼친 부분에 `attachCopyButtons`.
- [ ] **Step 3: 브라우저 확인** (`file://` 로 직접 열기, 그리고 로컬 서버 둘 다):
  - `list.html` 2개 카드 2열 / `list.html?cat=planning` 2개 / `?cat=video` 0개 안내 / `?cat=nope` 안내와 링크
  - 입력창에 `brainstorming` → Superpowers 카드만, `(+*` → 오류 없이 0개 안내
  - 가운뎃점 카드 펼치기 → 복사 → 메모장에 붙여 넣어 원문과 같음(`file://`에서도)
  - 사이드바 "기획" 펼침과 항목 링크, 창 폭 375px에서 1열과 햄버거 메뉴
  - 콘솔 오류 0개
- [ ] **Step 4:** Commit `feat: add list page with instant search`

### Task 5: 상세 페이지

**Files:**
- Create: `detail.html`, `assets/js/detail.js`

**Interfaces:**
- Consumes: `RefCore.findById/sameGroup/escapeHtml/KINDS/CATEGORIES`, `RefUI.*`

- [ ] **Step 1:** `detail.html`: 사이드바 + `<main id="detail">`. 스크립트 순서는 Task 4와 같고 마지막만 `detail.js`.
- [ ] **Step 2:** `detail.js` 렌더 순서(스펙 5.4): 배지(종류, 유형들) → 제목(`document.title`도 `제목 | ReF_Prompt`) → 설명 → 키워드 태그(`list.html?q=키워드` 링크) → 원본 링크(새 탭, `rel="noopener"`) → "시작하기 전에" → "사용 방법"(`<ol>`, 단계마다 제목, 본문(줄바꿈은 `<br>`), 이미지(`loading="lazy"`, alt=단계 제목), `pre.code`) → "활용 팁" → "같은 저장소의 다른 스킬". 비어 있는 섹션은 통째로 생략. `kind==='prompt'`는 배지, 제목, 키워드, 프롬프트 `pre.code`만. 사이드바는 첫 유형을 `activeCat`, 현재 id를 `activeId`. 끝에 `attachCopyButtons`.
  - id 없음/무효 → "찾을 수 없는 레퍼런스입니다" + `list.html` 링크.
- [ ] **Step 3: 브라우저 확인:** `detail.html?id=superpowers` 전 섹션 표시, 설치 명령어 복사 결과가 정확히 `/plugin install superpowers@claude-plugins-official` / `?id=middle-dot-fix` 단순 배치 / `?id=zzz`와 파라미터 없음 안내 / 키워드 태그 클릭 시 검색 결과 / 콘솔 오류 0개.
- [ ] **Step 4:** Commit `feat: add detail page`

### Task 6: 메인 페이지

**Files:**
- Create: `index.html`, `assets/js/index.js`, `assets/img/main-bg.jpg`

- [ ] **Step 1: 배경 이미지.** `https://unsplash.com/photos/WYwoGMpdBPw` 페이지에서 촬영자 이름과 프로필 주소를 확인. `https://images.unsplash.com/photo-1617867543960-e05792418f5c?w=2000&q=75&fm=jpg`을 `assets/img/main-bg.jpg`로 저장(사용자에게 파일명, 출처 알리고 내려받기). 500KB 넘으면 `w=1600`으로 다시.
- [ ] **Step 2:** `index.html`: 전체 화면 배경(`background: url(assets/img/main-bg.jpg) center/cover`, 흐림 없음), 가운데 로고 `ReF_Prompt`, `<form id="ask">` 안 `<input name="q" placeholder="무엇을 찾으세요? 예: 슈퍼파워" autofocus>`와 전송 버튼. 입력창은 `backdrop-filter: blur(...)` + 흰 반투명 + 얇은 흰 테두리(글자 대비 확보). 아래 유형 칩 4개(`list.html?cat=…`). 오른쪽 아래 작은 글씨 `Photo by <촬영자> on Unsplash`(링크). 사이드바 없음.
- [ ] **Step 3:** `index.js`: submit 시 값을 trim, 비어 있으면 이동하지 않고 입력창에 포커스 유지; 있으면 `location.href = 'list.html?q=' + encodeURIComponent(q)`.
- [ ] **Step 4: 브라우저 확인:** 배경 선명하게 보임, 로고/입력 글자 잘 읽힘, `슈퍼파워` 입력 후 Enter → Superpowers 결과, 빈 입력 Enter → 이동 없음, 칩 이동, 375px 폭에서 깨짐 없음. 사용자에게 스크린샷 보여 주고 확인.
- [ ] **Step 5:** Commit `feat: add main page with background search`

### Task 7: 등록 스킬과 README

**Files:**
- Create: `.claude/skills/add-reference/SKILL.md`, `README.md`

- [ ] **Step 1:** `SKILL.md` frontmatter: `name: add-reference`, `description: ReF_Prompt에 레퍼런스를 등록, 수정, 삭제할 때 사용. "레퍼런스 등록", "레퍼런스 추가", "레퍼런스 수정" 요청에 사용.` 본문은 스펙 5.7 절차 그대로:
  1. 입력 받기(제목, 소개, 키워드, 사용 방식, 원본 주소; 빠진 것만 질문)
  2. 원본 읽고 prerequisites/steps/tips 작성, kind와 categories 추정, id 생성
  3. 사용자 입력과 원본이 다르면 임의로 고치지 말고 기록해 두었다가 5에서 질문
  4. `data/references.js`에 추가(수정이면 `updatedAt` 갱신), 스크린샷은 사용자 캡처 또는 브라우저 도구로 직접 촬영만, `images/<id>/stepN.png`. 원본 이미지 파일 내려받기 금지
  5. `node --test tests/` 통과 확인 → `detail.html?id=<id>` 미리보기 → 원본 확인 사실과 추정 부분 구분해 보고, 차이점 질문, 공개되면 안 되는 내용 있는지 질문
  6. 사용자 승인 후에만 `git add` → `git commit -m "content: add <id>"` → `git push`
  - 문구 규칙: 가운뎃점 남발 금지, 처음 보는 사람 기준, 명료하게.
- [ ] **Step 2:** `README.md`: 사이트 소개, 로컬에서 보는 법(`index.html` 더블클릭), 등록 방법(프로젝트 폴더에서 Claude Code 열고 "레퍼런스 등록해 줘"), 테스트 실행(`node --test tests/`), 배경 사진 출처.
- [ ] **Step 3: 확인:** 이 폴더에서 새 Claude Code 세션이 스킬 목록에 `add-reference`를 보여 주는지 사용자와 확인(또는 다음 등록 때 확인).
- [ ] **Step 4:** Commit `docs: add registration skill and README`

### Task 8: GitHub 공개 배포 (사용자 승인 필요)

- [ ] **Step 1:** 사용자에게 `gh auth login` 직접 실행을 요청하고 완료를 기다린다. Run: `gh auth status` Expected: 로그인 계정 표시.
- [ ] **Step 2:** 저장소 이름(기본 `ReF_Prompt`)과 공개 여부를 사용자에게 최종 확인. 승인 후 `gh repo create ReF_Prompt --public --source . --push`.
- [ ] **Step 3:** Pages 활성화: `gh api -X POST repos/{owner}/ReF_Prompt/pages -f "source[branch]=main" -f "source[path]=/"`.
- [ ] **Step 4: 확인:** `gh api repos/{owner}/ReF_Prompt/pages` 의 `status`가 `built`가 될 때까지(보통 1~2분) 한 번 기다린 뒤 `https://<owner>.github.io/ReF_Prompt/` 를 브라우저로 열어 메인 → 검색 → 상세 → 복사 흐름과 배경 이미지, 폰트 로드 확인.
- [ ] **Step 5:** 사이트 주소를 README에 추가, commit `docs: add site url`, push.
