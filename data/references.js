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
        title: '스킬 이름을 붙여 요구사항 입력',
        body: '이미 설치된 스킬이 많으면 Claude Code가 이 스킬을 쓰지 않을 수 있으니, 요청 앞에 superpowers의 brainstorming 스킬을 쓰라고 분명히 적습니다.\n그러면 바로 코드를 쓰지 않고, 무엇을 왜 만들고 싶은지 질문부터 합니다.',
        code: 'superpowers의 brainstorming 스킬을 사용해서 진행해줘. 레퍼런스를 모아 두고 키워드로 검색하는 사이트를 만들고 싶어요.'
      },
      {
        title: '질문에 답하고 설계 문서 승인',
        body: 'AI가 한 번에 하나씩 질문하고, 이해한 내용을 짧게 나눠 되돌려 줍니다. 틀린 부분은 바로잡아 주세요.\n만드는 방식 몇 가지를 비교해 추천해 주면 하나를 고릅니다.\n규모가 있는 작업이면 설계 문서를 써서 보여 주는데, 읽어 보고 승인하면 다음 단계로 넘어갑니다.'
      },
      {
        title: '구현 계획 확인과 실행 방식 선택',
        body: '승인한 설계를 바탕으로 writing-plans 스킬이 작은 단위의 작업 목록(파일 경로, 테스트, 확인 방법 포함)을 만듭니다. 계획 단계로 넘어가지 않으면 아래처럼 스킬 이름을 붙여 요청합니다.\n계획을 읽어 보고 실행 방식을 고릅니다.\nSubagent-driven: 작업마다 새 에이전트가 구현하고 검토합니다. 가장 꼼꼼합니다.\n인라인 실행: 현재 대화에서 모든 작업을 하고 마지막에 전체를 한 번 검토합니다. 빠르고 비용이 적습니다.',
        code: 'superpowers의 writing-plans 스킬로 승인한 설계의 구현 계획을 써줘.'
      },
      {
        title: '구현, 테스트, 리뷰, 마무리',
        body: '실행이 시작되면 test-driven-development 스킬에 따라 실패하는 테스트를 먼저 쓰고, 통과하는 코드를 쓰는 순서를 지킵니다.\n작업이 끝나면 코드 리뷰로 문제를 찾아 고치고, finishing-a-development-branch 스킬이 합치기, PR 만들기, 보관하기 중 어떻게 마무리할지 물어봅니다.'
      }
    ],
    tips: [
      '스킬이 자동으로 실행되기도 하지만, 다른 스킬이 많이 설치되어 있으면 건너뛰어질 수 있습니다. 단계마다 "superpowers의 ○○ 스킬로"처럼 이름을 붙여 요청하는 것이 확실합니다.',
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
  },
  {
    id: 'refero-styles',
    kind: 'site',
    categories: ['design'],
    title: 'UI 레퍼런스 md',
    summary: '실제 사이트의 UI 규칙을 DESIGN.md 파일로 정리',
    keywords: ['Refero Styles', 'DESIGN.md', 'UI 레퍼런스', '디자인 시스템', 'design tokens', 'Tailwind', '스타일 가이드'],
    source: { label: 'styles.refero.design', url: 'https://styles.refero.design/' },
    prerequisites: [
      '웹 브라우저만 있으면 둘러보고 복사할 수 있습니다. 스타일 페이지에서 로그인이나 결제 요구는 보이지 않았습니다.',
      '결과물을 적용할 Claude Code와 작업 중인 프로젝트 폴더가 있으면 좋습니다.'
    ],
    steps: [
      {
        title: '스타일 찾기',
        body: 'styles.refero.design에서 검색창에 브랜드 이름이나 분위기를 입력합니다.\n상단 카테고리 칩으로 좁히거나 Trending, Popular, Newest로 정렬해 둘러봅니다.'
      },
      {
        title: '스타일 페이지 살펴보기',
        body: '카드를 누르면 색상, 타이포그래피, 간격, 그림자, 컴포넌트 규칙, Do/Don\'t가 한 페이지에 정리되어 있습니다.\n상단 탭에서 Preview, DESIGN.md, Tailwind v4, CSS Variables, Design Tokens 형식을 바꿔 볼 수 있습니다.'
      },
      {
        title: 'DESIGN.md 복사',
        body: 'DESIGN.md 탭을 열고 Copy.md 버튼으로 전체 내용을 복사합니다. 색상 칩 옆의 Copy 버튼으로 값 하나만 복사할 수도 있습니다.'
      },
      {
        title: '프로젝트 폴더에 저장',
        body: '복사한 내용을 프로젝트 폴더 맨 위에 DESIGN.md라는 이름의 파일로 저장합니다.'
      },
      {
        title: 'Claude Code에 적용 요청',
        body: '프로젝트 폴더에서 Claude Code를 열고 DESIGN.md를 기준으로 만들어 달라고 요청합니다.',
        code: '프로젝트 루트의 DESIGN.md를 읽고, 그 안의 색상/타이포/간격/버튼 규칙만 따라서 랜딩 페이지의 헤더와 버튼 컴포넌트를 만들어줘. DESIGN.md에 없는 값은 임의로 만들지 말고 먼저 물어봐.'
      }
    ],
    tips: [
      'Tailwind를 쓰는 프로젝트면 Tailwind v4 탭의 테마 코드를 바로 복사해 쓰면 편합니다.',
      '스타일 페이지 아래쪽의 에이전트용 프롬프트 가이드에 요청 문장 예시가 있습니다.',
      '실제 브랜드의 디자인을 정리한 자료라, 그대로 베끼기보다 분위기와 규칙을 참고하는 용도로 쓰는 편이 안전합니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'texturelabs',
    kind: 'site',
    categories: ['design', 'image-gen'],
    title: '텍스처 레퍼런스',
    summary: '활용할 수 있을 만한 텍스처 이미지',
    keywords: ['Texturelabs', '텍스처', 'texture', '종이 질감', 'grunge', '배경 소스', '무료 소스', 'overlay'],
    source: { label: 'texturelabs.org', url: 'https://texturelabs.org/' },
    prerequisites: [
      '웹 브라우저. 둘러보기는 계정 없이 됩니다. 계정은 즐겨찾기와 유료 대량 다운로드에 쓰입니다.',
      '텍스처를 얹을 이미지 편집 도구(Photoshop, Figma 등)나 웹 프로젝트'
    ],
    steps: [
      {
        title: '분류에서 고르기',
        body: '첫 화면에서 Recommended, Newest, Most Popular로 정렬하거나 Paper, Grunge, Fabric, Wood, Sky 같은 카테고리와 컬렉션을 고릅니다.'
      },
      {
        title: '검색하기',
        body: '검색 대상을 Textures로 두고 paper, grunge처럼 영어 단어로 검색합니다.'
      },
      {
        title: '크기 골라 내려받기',
        body: '썸네일의 More details로 들어가면 small, med, large(일부는 x large) 크기를 고를 수 있습니다.\n대부분 JPG이고, 일부는 투명 배경 PNG입니다.'
      },
      {
        title: '웹 프로젝트에 적용',
        body: '내려받은 파일을 프로젝트 assets 폴더에 넣고 Claude Code에 요청합니다.',
        code: 'assets/texture-paper.jpg를 히어로 섹션 배경에 깔아줘. 불투명도 0.15, mix-blend-mode: multiply로 적용하고, 파일은 1600px 폭으로 줄여서 쓰자.'
      }
    ],
    tips: [
      'FAQ 기준으로 상업 프로젝트에 쓸 수 있고 저작자 표시도 필요 없습니다.',
      '텍스처 파일을 그대로 재배포하거나 판매하는 것, 텍스처 팩이나 템플릿으로 만들어 배포하는 것은 금지입니다. 공유할 때는 Texturelabs 페이지 링크를 주세요.',
      'large 파일은 웹에 그대로 쓰기엔 무거우니 줄여서 쓰세요.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'scroll-shaders',
    kind: 'site',
    categories: ['design'],
    title: '월페이퍼, 배경 레퍼런스',
    summary: '웹 히어로용 움직이는 셰이더 배경을 코드나 영상으로 받는 곳',
    keywords: ['Scroll Shaders', '셰이더', 'shader', 'WebGL', '배경', '월페이퍼', '히어로 섹션', 'MP4 루프'],
    source: { label: 'scrollshaders.com', url: 'https://scrollshaders.com/' },
    prerequisites: [
      'WebGL2를 지원하는 웹 브라우저',
      '미리보기는 무료지만, 코드나 영상 파일을 받으려면 유료 플랜 가입이 필요합니다.',
      'React 프로젝트 또는 일반 HTML 페이지'
    ],
    steps: [
      {
        title: '라이브러리 둘러보기',
        body: 'Shaders, Components, Stills 메뉴에서 움직이는 미리보기를 보고, 전체화면으로 열거나 색상 필터로 좁혀 봅니다. 여기까지는 가입 없이 됩니다.'
      },
      {
        title: '플랜 고르기',
        body: 'Sign in으로 계정을 만들고 Pricing에서 플랜을 고릅니다.\nMonthly 월 $29(새 항목 주 10개), Yearly $129, Lifetime $239(1회 결제)입니다. 환불이 되지 않으니 미리보기로 충분히 확인하세요.'
      },
      {
        title: '코드나 파일 받기',
        body: '항목 페이지에서 React .tsx 컴포넌트, HTML+JavaScript 코드, MP4(1080p/720p/480p), PNG 중 필요한 형식을 복사하거나 내려받습니다. three.js나 별도 설치는 필요 없습니다.'
      },
      {
        title: '히어로 뒤에 깔기',
        body: '부모 요소 크기에 맞춰 늘어나고 반복 재생됩니다. 받은 코드를 프로젝트에 넣고 Claude Code에 요청합니다.',
        code: 'ShaderBackground.tsx를 components 폴더에 추가하고, Hero 섹션의 부모를 position: relative로 바꿔 그 뒤에 깔아줘. 텍스트가 위에 오도록 z-index를 정리하고, 모션 줄이기 설정에서는 정지 화면이 나오게 해줘.'
      }
    ],
    tips: [
      '컴퓨터 바탕화면용 월페이퍼가 아니라 웹사이트 배경용입니다. 정지 이미지가 필요하면 Stills나 PNG를 받으세요.',
      '화면 밖에서는 자동으로 멈추고, 모션 줄이기 설정을 켠 사용자에게는 정지 화면이 보입니다.',
      '클라이언트 사이트나 광고에는 쓸 수 있지만, 셰이더 자체를 묶어서 재판매하거나 재배포하는 것은 금지입니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'hallmark',
    kind: 'skill',
    categories: ['design'],
    title: 'AI 디자인의 뻔함 줄이기',
    summary: 'AI 티가 나지 않는 웹페이지를 만들게 하는 디자인 스킬',
    keywords: ['Hallmark', '디자인 스킬', 'AI 슬롭', '랜딩페이지', '테마', 'redesign', 'audit', '스크롤'],
    source: { label: 'Nutlope/hallmark', url: 'https://github.com/Nutlope/hallmark' },
    group: 'Nutlope/hallmark',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'Node.js 18 이상(npx 명령에 필요)',
      '선택: 브라우저 검사용 puppeteer-core와 Chrome. 없어도 기본 검사는 동작합니다.'
    ],
    steps: [
      {
        title: '스킬 설치',
        body: '터미널에서 아래 명령을 실행합니다. -g를 붙이면 모든 프로젝트에서 쓸 수 있고, 빼면 현재 프로젝트에만 설치됩니다.',
        code: 'npx skills add nutlope/hallmark -g'
      },
      {
        title: '또는 플러그인으로 설치',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력해도 됩니다.',
        code: '/plugin marketplace add nutlope/hallmark\n/plugin install hallmark@hallmark'
      },
      {
        title: '프로젝트 폴더에서 요청',
        body: '웹사이트를 만들 폴더에서 Claude Code를 열고, 요청 앞에 /hallmark를 붙여 이 스킬을 쓰라고 분명히 지정합니다. 다른 스킬이 많이 설치되어 있으면 이름을 붙이지 않을 때 이 스킬이 쓰이지 않을 수 있습니다.',
        code: '/hallmark 동네 베이커리 소개 랜딩페이지를 만들어줘'
      },
      {
        title: '진행 과정',
        body: '프로젝트를 읽고 필요한 자료를 물어본 뒤 50개 테마 중 하나를 고릅니다.\n히어로 영역을 먼저 만들어 검토하고, 전체 페이지를 여러 화면 폭으로 검사합니다.'
      },
      {
        title: '기존 페이지 다듬기',
        body: '내용은 두고 디자인만 바꾸려면 redesign, 고치지 않고 점검만 받으려면 audit을 씁니다.',
        code: '/hallmark redesign ./index.html'
      }
    ],
    tips: [
      '정해진 테마 없이 새로 설계하고 싶으면 custom으로 요청하세요.',
      '스크롤 연출이 필요하면 스크롤 스토리를 요청하세요. 스킬 안에 스크롤 연출 참고 문서가 들어 있습니다.',
      '접근성 문제, 지어낸 사실, 깨진 모바일 화면은 통과시키지 않는 기준으로 막혀 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'oil-ui',
    kind: 'skill',
    categories: ['design'],
    title: '디자인 시안 비교',
    summary: '서로 다른 디자인 시안 3개를 만들어 한 페이지에서 비교',
    keywords: ['Oil UI', 'oil-ui', '디자인 시안', '시안 비교', 'UI/UX', '디자인 방향', '반응형'],
    source: { label: 'oil-oil/oil-ui', url: 'https://github.com/oil-oil/oil-ui' },
    group: 'oil-oil/oil-ui',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'Node.js(npx 명령에 필요), Python 3(버전 확인 기능에 필요)'
    ],
    steps: [
      {
        title: '스킬 설치',
        body: '터미널에서 아래 명령을 실행합니다. 별도 설정은 없습니다.',
        code: 'npx skills add oil-oil/oil-ui'
      },
      {
        title: '프로젝트 폴더 열기',
        body: '시안을 만들 프로젝트 폴더에서 Claude Code를 엽니다. 브랜드 자료, 스크린샷, 기존 코드가 있으면 함께 주고, 없어도 시작할 수 있습니다.'
      },
      {
        title: '시안 비교 요청',
        body: '요청 앞에 oil-ui를 쓰라고 이름을 붙이고, 방향이 서로 다르게 나오도록 분명히 요청합니다. 다른 스킬이 많이 설치되어 있으면 이름을 붙이지 않을 때 이 스킬이 쓰이지 않을 수 있습니다.',
        code: 'oil-ui로 이 수업 예약 서비스의 디자인 방향을 몇 가지 탐색해줘. 타이포그래피, 색, 구도가 서로 다른 디자인 3개를 만들어서 비교 페이지에 올려줘.'
      },
      {
        title: '비교 페이지에서 고르기',
        body: '현재 버전이 기준으로 맨 앞에 나옵니다. 데스크톱과 모바일 보기를 바꾸고, 실제 크기로 보고, 방향키로 넘겨 본 뒤 마음에 드는 시안의 Select를 누릅니다.'
      },
      {
        title: '선택 결과 이어서 진행',
        body: 'Select를 누르면 복사되는 프롬프트를 Claude Code에 붙여 넣으면 그 방향으로 이어서 작업합니다. 중간 후보는 .oil-ui 폴더에 쌓입니다.'
      }
    ],
    tips: [
      '비교 대상은 HTML 파일, 이미지, 실행 중인 로컬 개발 서버 모두 됩니다.',
      '코드는 건드리지 않고 검토만 받고 싶으면 "파일은 건드리지 말고 무엇을 바꿀지 설명해줘"라고 요청하세요.',
      '모션 효과용 스킬도 따로 있습니다: npx skills add oil-oil/oil-ui --full-depth --skill oil-motion-effect',
      '유료 Pro 버전과 오픈소스 버전은 함께 설치하지 말라고 안내되어 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'graphify',
    kind: 'skill',
    categories: ['planning'],
    title: '프로젝트→지식그래프',
    summary: '코드, 문서, PDF 폴더를 질문할 수 있는 지식그래프로 변환',
    keywords: ['Graphify', '지식그래프', 'knowledge graph', '코드베이스 분석', '프로젝트 이해', 'Obsidian', '토큰 절약'],
    source: { label: 'Graphify-Labs/graphify', url: 'https://github.com/Graphify-Labs/graphify' },
    group: 'Graphify-Labs/graphify',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'Python 3.10 이상과 uv 또는 pipx',
      'Windows에서 graphify 명령을 찾지 못하면 Python Scripts 폴더를 PATH에 추가하세요.'
    ],
    steps: [
      {
        title: '설치',
        body: '터미널에서 아래 두 줄을 차례로 실행합니다. 패키지 이름은 y가 두 개인 graphifyy이고, 명령어는 graphify입니다.',
        code: 'uv tool install graphifyy\ngraphify install'
      },
      {
        title: '설치가 안 될 때',
        body: 'PATH 문제나 externally-managed-environment 오류가 나면 pipx로 설치합니다.',
        code: 'pipx install graphifyy'
      },
      {
        title: '그래프 만들기',
        body: '분석할 프로젝트 폴더에서 Claude Code를 열고 아래 명령을 입력합니다.',
        code: '/graphify .'
      },
      {
        title: '그래프에 질문하기',
        body: '연결 관계를 묻거나, 두 요소 사이 경로를 찾거나, 특정 요소를 설명하게 할 수 있습니다.',
        code: '/graphify query "로그인과 결제는 어떻게 연결돼?"'
      },
      {
        title: '결과 읽기',
        body: '결과는 graphify-out 폴더에 생깁니다.\ngraph.html은 클릭과 검색이 되는 시각화, GRAPH_REPORT.md는 핵심 요소와 의외의 연결, 추천 질문을 정리한 보고서입니다.'
      },
      {
        title: '바뀐 부분만 갱신',
        body: '--update는 바뀐 파일만 다시 분석합니다. hook install을 하면 커밋할 때마다 그래프를 자동으로 다시 만듭니다.',
        code: '/graphify . --update'
      }
    ],
    tips: [
      '--mode deep을 붙이면 추론한 연결까지 더 적극적으로 찾습니다.',
      '--wiki, --svg, --graphml, --neo4j 옵션으로 다른 형식으로 내보낼 수 있습니다.',
      '논문이나 글 주소는 /graphify add 주소 로 그래프에 추가합니다.',
      '서버 없이 내 컴퓨터에서 실행됩니다. 문서와 이미지 분석에는 Claude 토큰이 쓰일 수 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'orca',
    kind: 'skill',
    categories: ['planning'],
    title: '코딩 에이전트 여러 개를 동시에 돌려서 결과 비교',
    summary: '작업 공간을 나눠 여러 에이전트를 동시에 돌리고 결과를 비교하는 데스크톱 앱',
    keywords: ['오르카', 'Orca', '병렬 에이전트', '멀티 에이전트', 'worktree', 'Claude Code', 'Codex', 'diff 리뷰'],
    source: { label: 'stablyai/orca', url: 'https://github.com/stablyai/orca' },
    group: 'stablyai/orca',
    prerequisites: [
      'Claude Code 스킬이 아니라 데스크톱 앱입니다. Windows, macOS, Linux를 지원합니다.',
      'Claude Code나 Codex 같은 코딩 에이전트가 1개 이상 설치되어 있어야 합니다.',
      'Git(작업 공간을 나누는 데 쓰입니다)'
    ],
    steps: [
      {
        title: '앱 설치',
        body: 'Windows는 orca.dev/download에서 설치 파일을 받습니다. macOS는 Homebrew로 설치할 수 있습니다(이름이 같은 다른 앱이 있어 전체 이름을 써야 합니다).',
        code: 'brew install --cask stablyai/orca/orca'
      },
      {
        title: '저장소 열고 에이전트 지정',
        body: '앱에서 작업할 Git 저장소를 열고 사용할 코딩 에이전트를 고릅니다. Chat 화면과 Terminal 화면 중 편한 쪽을 씁니다.'
      },
      {
        title: '여러 에이전트 동시에 실행',
        body: '작업마다 서로 분리된 작업 공간(worktree)이 만들어져 에이전트끼리 파일이 엉키지 않습니다. 같은 요청을 여러 에이전트에 보내 결과를 나란히 비교할 수 있습니다.'
      },
      {
        title: '결과 비교와 피드백',
        body: '화면을 나눠 에이전트, 터미널, 변경 내용(diff)을 나란히 봅니다. 바뀐 줄에 코멘트를 달면 그 에이전트에게 피드백으로 전달됩니다.'
      }
    ],
    tips: [
      '큰 작업은 에이전트 하나에 맡기고, 그 에이전트가 일을 쪼개 다른 에이전트를 띄우게 할 수도 있습니다.',
      '전용 비교 화면이 있는 것은 아니고, 작업 공간 분리와 diff 보기로 비교하는 방식입니다.',
      '모바일 앱을 데스크톱과 연결하면 휴대폰에서 진행 상황을 보고 지시할 수 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'dual-brain',
    kind: 'skill',
    categories: ['planning'],
    title: '교차 검토',
    summary: '큰 그림과 세부를 맡은 두 리뷰어가 작업을 교차 검토하는 스킬',
    keywords: ['Dual Brain', 'dual-brain', '교차 검토', '코드 리뷰', '설계 검토', '서브에이전트', '리뷰어'],
    source: { label: 'sleeplesshan/dual-brain', url: 'https://github.com/sleeplesshan/dual-brain' },
    group: 'sleeplesshan/dual-brain',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'Git(저장소를 내려받을 때 필요)'
    ],
    steps: [
      {
        title: '스킬 내려받기',
        body: 'Claude Code의 개인 스킬 폴더에 저장소를 그대로 내려받습니다. 이 프로젝트에서만 쓰려면 경로를 .claude/skills/dual-brain으로 바꿉니다. SKILL.md와 references 폴더가 함께 있어야 합니다.',
        code: 'git clone https://github.com/sleeplesshan/dual-brain.git ~/.claude/skills/dual-brain'
      },
      {
        title: '새 대화에서 요청',
        body: 'Claude Code를 새로 열고 요청에 dual-brain을 써 달라고 적습니다.',
        code: 'dual-brain을 써서 인증 코드를 리팩터링하고 호환성을 검증해줘.'
      },
      {
        title: '두 리뷰어의 역할',
        body: 'Right Brain은 큰 그림(전체 동작, 경계, 대안)을, Left Brain은 세부(구현 약속, 실패 경로, 호환성)를 봅니다.\n리뷰어는 근거가 있는 지적만 돌려주고, 파일 수정은 메인 에이전트만 합니다.'
      },
      {
        title: '결과 읽기',
        body: '근거와 영향이 분명한 지적만 반영됩니다. 지적할 게 없다는 결과도 정상입니다.\n프로젝트별 기억은 .dual-brain/MEMORY.md에 쌓입니다.'
      }
    ],
    tips: [
      '위험한 마이그레이션처럼 큰 변경은 두 리뷰어를 차례로 돌려 달라고(two sequential reviewers) 요청하세요.',
      '채팅만 하는 상황에서는 분석과 수정 제안만 하고 파일은 저장하지 않습니다.',
      '이 저장소는 사용 중인 도구의 설정을 몰래 바꾸지 않는다고 밝히고 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'motion-prompt',
    kind: 'skill',
    categories: ['video', 'design'],
    title: '모션 프롬프트',
    summary: '모션, 카메라, UI 효과 264개를 번호로 골라 적용하는 라이브러리',
    keywords: ['Motion Prompt', '모션', '모션그래픽', '카메라 워크', 'UI 효과', 'Remotion', 'motion graphics'],
    source: { label: 'showheyohtaki/motion-prompt', url: 'https://github.com/showheyohtaki/motion-prompt' },
    group: 'showheyohtaki/motion-prompt',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'Node.js 18 이상',
      '효과를 넣을 영상이나 웹 프로젝트 폴더'
    ],
    steps: [
      {
        title: '플러그인 설치',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력합니다. 터미널에서 npx skills add showheyohtaki/motion-prompt 로 설치해도 됩니다.',
        code: '/plugin marketplace add showheyohtaki/motion-prompt\n/plugin install motion-prompt@motion-prompt'
      },
      {
        title: '갤러리 열기',
        body: '효과를 넣을 프로젝트 폴더에서 Claude Code를 열고, motion-prompt라는 이름을 넣어 요청합니다(다른 스킬이 많으면 이름이 없을 때 쓰이지 않을 수 있습니다). 브라우저에 효과 갤러리가 열리면 마음에 드는 샘플의 Send to AI를 누릅니다.',
        code: 'motion-prompt 라이브러리를 열어줘'
      },
      {
        title: '번호로 바로 요청',
        body: '갤러리의 번호를 알면 바로 요청할 수 있습니다. 번호의 코드와 사양(타이밍, 이징)을 가져와 프로젝트 방식(Canvas, Remotion, CSS/SVG, Lottie 등)으로 옮겨 줍니다.',
        code: 'motion-prompt 스킬로 #012와 #045를 우리 인트로 장면에 적용해줘'
      },
      {
        title: '결과 확인',
        body: '시작, 중간, 끝 프레임을 점검하고 사용한 번호와 바뀐 부분을 보고해 줍니다.'
      }
    ],
    tips: [
      '영상 생성 AI용으로는 코드 대신 사양을 바탕으로 한 텍스트 프롬프트를 만들어 달라고 할 수 있습니다.',
      '효과 이름 목록은 영어, 일본어 등으로 제공됩니다(한국어 목록은 없음).',
      'MIT 라이선스로 상업 이용이 가능하며, 효과 코드 첫 줄의 저작권 표기는 지워지지 않게 두세요.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  },
  {
    id: 'korean-report-skills',
    kind: 'skill',
    categories: ['planning'],
    title: '한국어 보고서 스킬',
    summary: '한국어 보고서 문체 교정과 HTML, PDF 조판을 돕는 스킬 2종',
    keywords: ['Korean Report', '한국어 보고서', '문체 교정', '보고서', '제안서', 'HTML 보고서', 'PDF'],
    source: { label: 'JangHyun-bin/korean-report-skills', url: 'https://github.com/JangHyun-bin/korean-report-skills' },
    group: 'JangHyun-bin/korean-report-skills',
    prerequisites: [
      'Claude Code가 설치되어 있어야 합니다.',
      'HTML 보고서를 만들려면 Node.js 20 이상, 문체 검사와 PDF까지 하려면 Python 3.11 이상이 필요합니다.'
    ],
    steps: [
      {
        title: '플러그인 설치',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력합니다. 문체를 다듬는 korean-report-style과 문서를 만드는 korean-report-doc 두 스킬이 함께 설치됩니다.',
        code: '/plugin marketplace add JangHyun-bin/korean-report-skills\n/plugin install korean-report@korean-report-skills'
      },
      {
        title: '실행 환경 준비',
        body: 'HTML이나 PDF로 뽑을 때만 필요합니다. 터미널에서 차례로 실행합니다.',
        code: 'npm install katex\npython3 -m pip install kiwipiepy playwright\npython3 -m playwright install chromium'
      },
      {
        title: '보고서 만들기',
        body: '자료가 있는 폴더에서 Claude Code를 열고, korean-report-doc 스킬을 쓰라고 이름을 붙여 요청합니다(다른 스킬이 많으면 이름이 없을 때 쓰이지 않을 수 있습니다). 세로 문서(paper)나 가로 슬라이드(deck) 형태의 HTML로 만들어 줍니다.',
        code: 'korean-report-doc 스킬로 이 자료를 진행현황 보고서 한국어 HTML로 만들어줘. PDF도 같이 뽑아줘'
      },
      {
        title: '문체 다듬기',
        body: '이미 쓴 글을 보고서 문체로 바꾸고, 번호와 상호참조도 점검합니다.',
        code: 'korean-report-style 스킬로 report.md를 보고서 문체로 다듬고 번호와 상호참조도 점검해줘'
      },
      {
        title: '최종 검토',
        body: '쪽 나눔, 번호, 상호참조는 마지막에 직접 한 번 더 확인하세요.'
      }
    ],
    tips: [
      'HTML을 요청하지 않으면 기존 마크다운 형식은 그대로 두고 내용만 다듬습니다.',
      '두 스킬을 함께 쓰면 문장과 디자인을 한 번에 잡을 수 있습니다.',
      'Codex, Cursor, OpenCode에서는 npx korean-report-skills 로 설치할 수 있습니다.'
    ],
    createdAt: '2026-11-30',
    updatedAt: '2026-11-30'
  }
];
