# ReF_Prompt

자주 쓰는 프롬프트, Git skill, 레퍼런스 사이트를 한곳에 모아 두고 키워드로 찾아 바로 복사하는 아카이브입니다. 처음 보는 사람도 설치부터 따라 할 수 있게 사용법을 단계별로 적어 둡니다.

**사이트: https://lifeisnattofair.github.io/ReF_Prompt/**

- 유형: 디자인 / 기획 / 영상 / 이미지 생성 (한 항목이 여러 유형에 속할 수 있음)
- 종류: 사이트 / Git skill / 프롬프트

## 로컬에서 보기

`index.html`을 더블클릭하면 브라우저에서 열립니다. 서버나 설치가 필요 없습니다.

주소창 기반으로 확인하고 싶으면 `node scripts/serve.js`를 실행한 뒤 `http://localhost:8787/`을 엽니다.

## 레퍼런스 등록하기

1. 이 폴더(`ReF_Prompt`)를 프로젝트 폴더로 지정해 Claude Code를 엽니다.
2. "레퍼런스 등록해 줘"라고 말하고 제목, 간단 소개, 키워드, 사용 방식, 원본 주소를 적습니다.
3. Claude가 원본을 읽고 단계별 안내를 작성해 미리보기를 보여 줍니다.
4. 확인하면 GitHub에 올라가고 사이트에 반영됩니다.

자세한 절차는 [.claude/skills/add-reference/SKILL.md](.claude/skills/add-reference/SKILL.md)에 있습니다.

## 구조

| 경로 | 내용 |
|---|---|
| `index.html` | 메인(검색창) |
| `list.html` | 목록, 검색 결과 |
| `detail.html?id=…` | 상세 |
| `data/references.js` | 레퍼런스 데이터 |
| `assets/js/core.js` | 검색, 필터, 검증 로직 |
| `images/<id>/` | 상세 스크린샷 |

## 테스트

Node.js만 있으면 됩니다(추가 설치 없음).

```
node --test tests/
```

## 출처

메인 배경 사진: [Chulpan Gallyamova](https://unsplash.com/@leitar), [Unsplash](https://unsplash.com/photos/WYwoGMpdBPw) (Unsplash License)
