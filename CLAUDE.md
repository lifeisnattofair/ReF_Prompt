# ReF_Prompt 작업 안내 (Claude Code용)

프롬프트, Git skill, 사이트, 노하우(Tip)를 키워드로 찾아 바로 복사하는 공개 아카이브.

- 사이트: https://lifeisnattofair.github.io/ReF_Prompt/
- 저장소: https://github.com/lifeisnattofair/ReF_Prompt (main 브랜치 루트를 GitHub Pages로 게시, push하면 1~2분 뒤 반영)
- 설계 문서(결정 사항 전체, 반드시 먼저 읽기): `docs/superpowers/specs/2026-11-30-ref-prompt-design.md`
- 레퍼런스 등록/수정/삭제 절차: `.claude/skills/add-reference/SKILL.md` ("레퍼런스 등록" 요청이면 이 절차를 따른다)

## 구조

- `index.html` 메인(인트로 + 사진 배경 + 검색창), `list.html` 목록/검색 결과(카드 클릭 시 상세 모달), `detail.html?id=` 공유용 상세
- `data/references.js` 모든 레퍼런스(`window.REFERENCES`). 종류 `site` / `skill`(GitHub 저장소) / `prompt` / `tip`, 유형 `design` / `planning` / `video` / `image-gen`(여러 개 가능)
- `assets/js/core.js` 검색, 검증, HTML 생성(순수 함수, 테스트 대상) / `ui.js` 사이드바, 복사 버튼 / `list.js`, `detail.js`, `index.js`, `intro.js`
- `assets/css/style.css` 리퀴드 글래스 테마 / `tests/` Node 내장 테스트 / `scripts/serve.js` 미리보기 서버

## 작업 규칙

- 빌드 도구, npm 의존성, 프레임워크 금지. 기본 HTML/CSS/JS만.
- 로직 변경은 테스트 먼저(실패 확인 → 구현 → 통과). 실행: `node --test tests/`
- `index.html`, `list.html`, `detail.html`의 모든 `?v=` 값은 파일을 바꿀 때마다 같은 새 값으로 올린다(브라우저 캐시 때문. 테스트가 세 파일 값이 같은지 검사).
- 미리보기: `node scripts/serve.js` 후 http://localhost:8787/
- 화면 변경(UI)은 확인 후 바로 배포해도 된다. 레퍼런스 내용 추가/수정은 미리보기를 보여 주고, 사용자가 "게시"/"등록"이라고 하면 커밋하고 push한다.
- 커밋 메시지 끝에 Co-Authored-By 줄을 붙인다. 작성자는 저장소 로컬 git 설정(GitHub noreply 이메일)을 그대로 쓴다.

## 사용자 선호 (콘텐츠)

- 가운뎃점(·)은 쓰지 않는다. 쉼표, `/`, `|`로 대신한다(사용자가 준 프롬프트 원문은 그대로 둔다).
- 키워드(태그)가 가장 중요하다. 사용자가 준 태그는 빠짐없이 넣고, 한글/영문 이름, 표기 차이, 비슷한 말, 쓰임새까지 넣은 뒤 `RefCore.search`로 실제 검색되는지 확인한다.
- 처음 보는 사람도 따라 할 수 있게 설치부터 쓴다. Git skill은 "설치 → 스킬 이름을 명시한 요청"까지 쓴다(이름이 없으면 다른 스킬에 밀려 쓰이지 않을 수 있음).
- 사이트로 가라는 단계에는 `link: { label, url }` 바로가기를 넣는다.
- 원본에서 확인한 사실만 쓰고, 추정한 부분과 사용자 입력과 다른 부분은 미리보기 때 따로 알린다.
- 답변은 한국어로, 짧고 명료하게.

## 남은 일

- 보류 2건(사용자에게 올바른 주소를 받아야 함): "스크롤 인터랙티브 웹사이트 UI #인터랙티브 #스크롤"(받은 주소가 hallmark와 같았음), "프로덕트 매니저 스킬"(받은 주소가 motion-prompt와 같았음, 이 저장소에는 PM 스킬 없음)
- 미뤄 둔 작은 개선: iPhone Safari 대체 복사(`setSelectionRange`), 복사 버튼 연타 시 "복사됨" 표시가 일찍 사라짐, 파일을 더블클릭해서 열었을 때의 실제 복사 테스트

## 환경 메모 (이 PC)

- Windows. Git, GitHub CLI(`gh`)는 winget으로 설치됨. PowerShell에서 git이 안 잡히면 `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`
- `gh`의 GitHub 로그인은 Claude 계정과 별개라 계정을 바꿔도 유지된다. push가 실패하면 `gh auth status`로 확인한다.
- `.superpowers/`는 작업용 임시 폴더(git 제외).
