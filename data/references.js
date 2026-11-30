/* ReF_Prompt 레퍼런스 데이터. 등록, 수정은 .claude/skills/add-reference 절차를 따릅니다. */
window.REFERENCES = [
  {
    id: 'superpowers',
    kind: 'skill',
    categories: ['planning'],
    title: 'AI 기획 스킬',
    summary: 'AI가 설계→계획→테스트→리뷰 순서를 지키게 하는 스킬 모음',
    keywords: ['슈퍼파워', 'superpowers', 'brainstorming', '기획', '설계 문서', '구현 계획', 'TDD', '코드 리뷰'],
    source: { label: 'obra/superpowers', url: 'https://github.com/obra/superpowers' },
    group: 'obra/superpowers',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다. Claude 데스크톱 앱의 Code 탭이나 터미널의 claude 명령어 중 어느 쪽이든 됩니다.',
      '작업할 프로젝트 폴더가 하나 있으면 좋습니다. 빈 폴더여도 괜찮습니다.',
      'Superpowers는 Claude Code 플러그인이라 설치는 한 번만 하면 됩니다. 이미 설치했다면 2단계부터 보세요.'
    ],
    steps: [
      {
        title: '플러그인 설치',
        body: 'Claude Code 메시지 창에 아래 명령어를 입력하고 Enter를 누릅니다.\nAnthropic 공식 플러그인 마켓플레이스에서 Superpowers를 설치합니다.',
        code: '/plugin install superpowers@claude-plugins-official'
      },
      {
        title: '프로젝트 폴더를 지정하고 새 대화 시작',
        body: '작업할 폴더를 열고 새 대화를 시작합니다.\n데스크톱 앱에서는 폴더를 선택해 새 세션을 열고, 터미널에서는 해당 폴더로 이동한 뒤 claude를 실행합니다.\n설치 직후라면 새 대화를 열어야 스킬이 적용됩니다.'
      },
      {
        title: '만들고 싶은 것을 그대로 입력',
        body: '특별한 명령어 없이 요구사항을 평소처럼 적습니다.\nAI가 무언가를 만들려는 요청임을 알아채면 바로 코드를 쓰지 않고, brainstorming 스킬로 무엇을 왜 만들고 싶은지 질문부터 합니다.',
        code: '레퍼런스를 모아 두고 키워드로 검색하는 사이트를 만들고 싶어요.'
      },
      {
        title: '질문에 답하고 설계 문서 승인',
        body: 'AI가 한 번에 하나씩 질문하고, 이해한 내용을 짧게 나눠 되돌려 줍니다. 틀린 부분은 바로잡아 주세요.\n만드는 방식 몇 가지를 비교해 추천해 주면 하나를 고릅니다.\n규모가 있는 작업이면 설계 문서를 써서 보여 주는데, 읽어 보고 승인하면 다음 단계로 넘어갑니다.'
      },
      {
        title: '구현 계획 확인과 실행 방식 선택',
        body: '승인한 설계를 바탕으로 writing-plans 스킬이 작은 단위의 작업 목록(파일 경로, 테스트, 확인 방법 포함)을 만듭니다.\n계획을 읽어 보고 실행 방식을 고릅니다.\nSubagent-driven: 작업마다 새 에이전트가 구현하고 검토합니다. 가장 꼼꼼합니다.\n인라인 실행: 현재 대화에서 모든 작업을 하고 마지막에 전체를 한 번 검토합니다. 빠르고 비용이 적습니다.'
      },
      {
        title: '구현, 테스트, 리뷰, 마무리',
        body: '실행이 시작되면 test-driven-development 스킬에 따라 실패하는 테스트를 먼저 쓰고, 통과하는 코드를 쓰는 순서를 지킵니다.\n작업이 끝나면 코드 리뷰로 문제를 찾아 고치고, finishing-a-development-branch 스킬이 합치기, PR 만들기, 보관하기 중 어떻게 마무리할지 물어봅니다.'
      }
    ],
    tips: [
      '스킬은 상황에 맞춰 자동으로 실행되므로 스킬 이름을 외울 필요가 없습니다. 원하면 "brainstorming으로 진행해 줘"처럼 직접 부를 수도 있습니다.',
      '질문 없이 바로 만들고 싶을 때는 "질문 없이 바로 진행해 줘"라고 말하면 됩니다.',
      '세션이 이상하게 흘러갔다면 "figure out what went wrong with superpowers in this session"이라고 요청하면 diagnosing-superpowers 스킬이 원인을 분석해 줍니다.',
      'Superpowers 마켓플레이스를 쓰려면 /plugin marketplace add obra/superpowers-marketplace 후 /plugin install superpowers@superpowers-marketplace로 설치할 수도 있습니다.'
    ],
    prompt: null,
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'middle-dot-fix',
    kind: 'prompt',
    categories: ['planning'],
    title: '가운뎃점 보완',
    keywords: ['가운뎃점', 'AI 티', '문장 다듬기', '교정'],
    prompt: '·을 너무 많이 사용하면 AI 티가 납니다. , 또는 /, | 등으로 대체가 가능한 경우에는 고쳐 주세요. 다만 가운뎃점을 사용해야만 하는 경우가 있으면 그대로 둡니다.',
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  }
];
