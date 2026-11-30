---
name: add-reference
description: ReF_Prompt 사이트에 레퍼런스를 등록, 수정, 삭제할 때 사용. "레퍼런스 등록", "레퍼런스 추가", "레퍼런스 수정", "레퍼런스 삭제" 요청이나 프롬프트, Git skill, 사이트를 아카이브에 올려 달라는 요청에 사용.
---

# 레퍼런스 등록, 수정, 삭제

ReF_Prompt는 공개 사이트입니다. 처음 보는 사람도 설치부터 따라 할 수 있게 쓰고, 사용자가 확인하기 전에는 절대 GitHub에 올리지 않습니다.

데이터는 `data/references.js`의 `window.REFERENCES` 배열 하나에 있습니다. 스키마는 `docs/superpowers/specs/2026-11-30-ref-prompt-design.md` 5.3절을 따릅니다.

## 1. 입력 받기

사용자에게서 다음을 받습니다. 이미 말한 것은 다시 묻지 말고, 빠진 것만 묻습니다.

- 제목, 간단 소개(카드에 2줄까지 보임), 키워드
- 사용 방식(짧아도 됨)
- 원본 주소(Git 저장소, 사이트). 단순 프롬프트면 프롬프트 본문

## 2. 원본을 읽고 내용 채우기

- 원본(README, 공식 문서, 사이트)을 직접 읽고 `prerequisites`, `steps`, `tips`를 씁니다. 설치 단계부터, 명료하게.
- 원본에서 확인한 사실만 씁니다. 추정한 부분은 따로 기록해 두었다가 5단계에서 알립니다.
- 사용자가 준 내용(명령어 등)과 원본이 다르면 **임의로 고치지 않고** 기록해 두었다가 5단계에서 어느 쪽으로 할지 묻습니다.
- `kind`: `site` 사이트 / `skill` Git skill / `prompt` 단순 프롬프트
- `categories`: `design`, `planning`, `video`, `image-gen` 중 1개 이상. 여러 개 가능.
- `id`: 영문 소문자, 숫자, 하이픈. 기존 id와 겹치지 않게.
- 한 저장소에 스킬이 여러 개라 나눠 등록하면 같은 `group` 값(예: `owner/repo`)을 줍니다.
- 단순 프롬프트는 `title`, `categories`, `keywords`, `prompt`만 있으면 됩니다.
- `createdAt`, `updatedAt`은 오늘 날짜 `YYYY-MM-DD`.

**문구 규칙:** 가운뎃점(·)을 남발하지 않습니다. 쉼표, `/`, `|`로 바꿀 수 있으면 바꿉니다. 원본이 쓰는 고유 표기는 그대로 둡니다.

## 3. 스크린샷

- 쓸 수 있는 것: (a) 사용자가 붙여 준 캡처, (b) 브라우저 도구로 직접 찍은 원본 사이트나 Claude Code 화면.
- **원본 README나 사이트에 있는 이미지 파일을 내려받아 쓰지 않습니다.**
- 저장 위치: `images/<id>/step<N>.png`, 해당 step의 `image`에 경로를 넣습니다.
- 사진이 없으면 그 단계는 글로만 씁니다.

## 4. 데이터 반영

- 등록: `data/references.js` 배열에 항목을 추가합니다.
- 수정: 해당 항목을 고치고 `updatedAt`을 오늘로 바꿉니다.
- 삭제: 사용자에게 어떤 항목을 지우는지 다시 확인한 뒤 배열에서 빼고, `images/<id>/` 폴더도 지웁니다.
- `index.html`, `list.html`, `detail.html` 안의 `?v=` 값을 모두 같은 새 값(예: 오늘 날짜 + 알파벳)으로 바꿉니다. 방문자 브라우저가 예전 데이터를 캐시에서 쓰지 않게 하기 위해서입니다.
- 실행: `node --test tests/` → 모두 통과해야 합니다. 실패하면 고치고 다시 실행합니다.

## 5. 미리보기와 확인

1. 미리보기 서버를 띄웁니다. 데스크톱 앱이면 `.claude/launch.json`의 `ref-prompt` 설정으로 브라우저 창을 열고, 아니면 `node scripts/serve.js`를 백그라운드로 실행합니다. 그다음 `http://localhost:8787/detail.html?id=<id>`를 열어 보여 줍니다(프롬프트면 `list.html`에서 카드도). 브라우저 도구가 없으면 사용자에게 이 주소를 열어 보라고 안내합니다.
2. 다음을 나눠서 보고합니다.
   - 원본에서 확인한 사실
   - Claude가 추정하거나 덧붙인 부분
   - 사용자 입력과 원본이 다른 점(있으면 어느 쪽으로 할지 질문)
3. "공개 사이트라 누구나 볼 수 있습니다. 회사 내부 정보 등 공개하면 안 되는 내용이 있나요?"라고 묻습니다.

사용자가 이 미리보기에 명시적으로 승인하기 전에는 `git add`, `commit`, `push`를 하지 않습니다.

## 6. 게시 (사용자 승인 후에만)

```
git add data/references.js index.html list.html detail.html
git add -A images/<id>                 # 이 항목의 스크린샷 폴더가 있을 때만
git commit -m "content: add <id>"      # 수정은 update, 삭제는 remove
git push
```

- 명령이 하나라도 실패하면 다음 명령으로 넘어가지 말고 멈춰서 오류를 사용자에게 알립니다.

push 후 1~2분 뒤 GitHub Pages 주소에서 반영됐는지 확인하고 링크를 알려 줍니다.
