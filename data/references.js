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
        link: { label: 'styles.refero.design 바로가기', url: 'https://styles.refero.design/' },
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
        link: { label: 'texturelabs.org 바로가기', url: 'https://texturelabs.org/' },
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
        link: { label: 'scrollshaders.com 바로가기', url: 'https://scrollshaders.com/' },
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
    keywords: ['Graphify', '지식그래프', '지식 지도', '지식지도', 'knowledge map', 'knowledge graph', '코드베이스 분석', '프로젝트 이해', 'Obsidian', '토큰 절약'],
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
    updatedAt: '2026-12-06'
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
        link: { label: 'Orca 다운로드 바로가기', url: 'https://orca.dev/download' },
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
  },
  {
    id: 'tooooools',
    kind: 'site',
    categories: ['design', 'image-gen'],
    title: '그림이나 사진을 넣으면 그래픽 이펙트로 변경',
    summary: '사진을 넣으면 디더링, 점묘, 하프톤 같은 그래픽 효과로 바꿔 주는 무료 도구',
    keywords: ['상업적 이용 가능', '가입 없음', '포스터', '그래픽', '무채색', '심플', 'Tooooools', '투툴즈', '디더링', 'dithering', '점묘', 'stippling', '하프톤', 'halftone', 'ASCII', 'CRT', '이미지 효과', '사진 필터', '포스터 만들기', 'poster'],
    source: { label: 'tooooools.app', url: 'https://www.tooooools.app/' },
    prerequisites: [
      '웹 브라우저만 있으면 됩니다. 가입이나 결제 안내가 없습니다.',
      '변환할 .jpg, .png 이미지 또는 .mp4 영상'
    ],
    steps: [
      {
        title: '사이트 열고 효과 고르기',
        link: { label: 'tooooools.app 바로가기', url: 'https://www.tooooools.app/' },
        body: '첫 화면에서 Effects(디더링, 점묘, 도트, 패턴, CRT, ASCII 등)나 Animate(slide, stack) 도구를 고릅니다.'
      },
      {
        title: '이미지 올리기',
        body: '업로드 버튼이나 Ctrl+O로 .jpg, .png, .mp4 파일을 올립니다.'
      },
      {
        title: '효과 조절',
        body: '캔버스 크기, 블러, 그레인, 감마, 블랙/화이트 포인트, 임계값(Threshold)을 조절합니다. 임계값과 블랙/화이트 포인트로 명암부터 맞추면 결과가 또렷해집니다.'
      },
      {
        title: '내보내기',
        body: 'Export canvas 버튼이나 Ctrl+S로 저장합니다.'
      },
      {
        title: '포스터에 활용',
        body: '저장한 이미지를 프로젝트 폴더에 넣고 Claude Code에 요청합니다.',
        code: 'poster.png(tooooools로 만든 이미지)를 배경으로, 무채색 미니멀 포스터 HTML 한 장을 만들어줘. 제목은 가운데 큰 고딕, 여백은 넉넉하게.'
      }
    ],
    tips: [
      '개인, 상업 용도 모두 무료이고 출처 표기는 필수가 아닙니다(표기하면 환영한다고 안내).',
      '더 많은 효과는 화면의 More effects 링크(effect.app, 외부 사이트)에 있습니다.',
      '이미지가 서버로 올라가는지는 안내가 없으니 민감한 사진은 주의하세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'tailwindcss',
    kind: 'site',
    categories: ['design'],
    title: '유틸리티를 최우선으로 고려한 css 프레임워크',
    summary: '클래스 이름만으로 화면을 꾸미는 CSS 프레임워크, Tailwind CSS',
    keywords: ['사용자 정의 인터페이스', '테일윈드', 'Tailwind', 'Tailwind CSS', 'tailwindcss', '태일윈드', 'utility-first', '유틸리티 퍼스트', 'CSS 프레임워크', 'css framework', 'Vite', 'Play CDN', '반응형', '다크모드'],
    source: { label: 'tailwindcss.com', url: 'https://tailwindcss.com/docs/installation' },
    prerequisites: [
      'Node.js와 npm(Vite로 설치할 때)',
      '빠르게 시험만 해 볼 때는 브라우저만 있으면 됩니다(Play CDN).'
    ],
    steps: [
      {
        title: '프로젝트 만들기',
        body: '기존 Vite 프로젝트가 있으면 건너뜁니다.',
        code: 'npm create vite@latest my-project\ncd my-project'
      },
      {
        title: 'Tailwind 설치',
        link: { label: 'Tailwind 설치 문서 바로가기', url: 'https://tailwindcss.com/docs/installation' },
        code: 'npm install tailwindcss @tailwindcss/vite',
        body: 'Tailwind와 Vite 플러그인을 함께 설치합니다.'
      },
      {
        title: '플러그인 등록',
        body: 'vite.config.ts에 플러그인을 추가합니다.',
        code: 'import { defineConfig } from "vite"\nimport tailwindcss from "@tailwindcss/vite"\n\nexport default defineConfig({\n  plugins: [tailwindcss()],\n})'
      },
      {
        title: 'CSS에 불러오기',
        body: 'CSS 파일 맨 위에 아래 한 줄을 넣고, 그 CSS를 HTML에 연결한 뒤 npm run dev로 실행합니다.',
        code: '@import "tailwindcss";'
      },
      {
        title: 'Claude Code에 요청',
        body: 'Tailwind를 쓰라고 이름을 붙여 요청합니다.',
        code: 'Tailwind CSS v4(@tailwindcss/vite)를 설치하고, 모바일 우선 반응형 카드 3개짜리 랜딩 섹션을 Tailwind 유틸리티 클래스만으로 만들어줘. 다크모드도 지원해줘.'
      }
    ],
    tips: [
      '설치 없이 시험하려면 HTML에 <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script> 한 줄을 넣습니다. 공식 문서상 개발과 시제품용이고, 실제 서비스용은 아닙니다.',
      '빌드 도구 없이 쓰려면 Tailwind CLI도 있습니다: npm install tailwindcss @tailwindcss/cli',
      'Next.js, Nuxt 같은 프레임워크별 설치 안내는 공식 문서의 Framework Guides에 있습니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'free-ai',
    kind: 'site',
    categories: ['image-gen', 'video', 'planning'],
    title: '무료 AI 도구',
    summary: '채팅, 이미지, 동영상, 코드 AI를 하루 무료 한도 안에서 쓰는 모음 사이트',
    keywords: ['검색', '이미지', '동영상', '코드', '업로드', 'Free.ai', 'free ai', '무료 AI', '무료 AI 도구', 'AI 모음', '이미지 생성', '영상 생성', 'TTS', '번역', '챗봇'],
    source: { label: 'free.ai', url: 'https://free.ai/' },
    prerequisites: [
      '웹 브라우저',
      '더 많이 쓰려면 이메일 인증(카드 등록 불필요)'
    ],
    steps: [
      {
        title: '도구 고르기',
        link: { label: 'free.ai 바로가기', url: 'https://free.ai/' },
        body: '채팅, 이미지, 동영상, 음성, 코드, 번역 등 필요한 도구를 고릅니다. 가입 없이 하루 6,000 토큰까지 쓸 수 있다고 안내합니다.'
      },
      {
        title: '입력하거나 파일 올리기',
        body: '프롬프트를 쓰거나 이미지, 오디오, 영상, PDF, 문서 파일을 올립니다.'
      },
      {
        title: '한도 늘리기',
        body: '이메일 인증을 하면 하루 30,000 토큰으로 늘어납니다. 토큰은 24시간마다 초기화됩니다.'
      }
    ],
    tips: [
      '무료 계정의 동영상 생성은 이틀에 1개(1개에 30,000 토큰)로 제한됩니다.',
      '일부 요청은 OpenAI, fal.ai 같은 외부 업체 모델로 전달된다고 개인정보 정책에 적혀 있습니다. 민감한 정보는 넣지 마세요.',
      '무료 한도와 요금(월 $5부터)은 자주 바뀔 수 있으니 사이트에서 확인하세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'liquid-glass-design',
    kind: 'site',
    categories: ['design'],
    title: '리퀴드 글래스',
    summary: '리퀴드 글래스 느낌의 UI를 적용하기 위한 레퍼런스 사이트',
    keywords: ['아이폰 스타일', '유리', '리퀴드 글래스', '리퀴드글래스', 'liquid glass', '글래스모피즘', 'glassmorphism', 'frosted glass', '유리 효과', '블러 UI', '애플 스타일', 'iOS', '굴절', '스타일 프롬프트'],
    source: { label: 'liquidglassdesign.com', url: 'https://liquidglassdesign.com/' },
    prerequisites: [
      '웹 브라우저(가입 없이 볼 수 있습니다)',
      '적용할 프로젝트와 Claude Code'
    ],
    steps: [
      {
        title: '갤러리 둘러보기',
        link: { label: 'liquidglassdesign.com 바로가기', url: 'https://liquidglassdesign.com/' },
        body: '첫 화면에서 All, UI Design, Art, Video로 걸러 원하는 분위기를 찾습니다.'
      },
      {
        title: '스타일 프롬프트 복사',
        link: { label: 'Prompts 페이지 바로가기', url: 'https://liquidglassdesign.com/prompts' },
        body: 'Prompts 메뉴의 카드에서 Copy를 눌러 프롬프트를 복사합니다. 이미지 생성용 표기(Negative, --ar 등)가 섞여 있으니 코드에 쓸 때는 색, 블러, 테두리 같은 묘사만 골라 씁니다.'
      },
      {
        title: 'Claude Code에 적용 요청',
        body: '복사한 프롬프트를 붙여 넣고 요청합니다.',
        code: '아래 리퀴드 글래스 스타일을 참고해서 지금 프로젝트의 카드와 버튼에 유리 느낌(반투명 배경, backdrop-filter blur, 얇은 밝은 테두리, 안쪽 하이라이트, 부드러운 그림자)을 입혀줘. 글자 대비는 유지하고, backdrop-filter를 지원하지 않는 브라우저에서는 불투명 배경으로 보이게 해줘.\n\n[복사한 프롬프트]'
      },
      {
        title: '진짜 굴절 효과가 필요하면',
        link: { label: 'samasante/liquid-glass 바로가기', url: 'https://github.com/samasante/liquid-glass' },
        body: 'Resources 메뉴의 Real liquid glass for the web(React 컴포넌트, MIT)은 뒤의 화면을 실제로 굴절시킵니다.',
        code: 'https://github.com/samasante/liquid-glass 의 README를 읽고, 우리 React 프로젝트에 설치해서 히어로 섹션 위에 렌즈 효과를 올려줘.'
      }
    ],
    tips: [
      'Resources 메뉴에 Apple Human Interface Guidelines와 iOS/iPadOS 27 Figma 키트 링크가 있습니다.',
      '갤러리 작품마다 출처가 다르니 그대로 가져다 쓰기보다 분위기 참고용으로 쓰세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'penpot',
    kind: 'skill',
    categories: ['design'],
    title: '오픈소스 기반 자체 호스팅 최적화 디자인 플랫폼',
    summary: '내 서버에 설치할 수 있고, MCP로 Claude와 연결되는 오픈소스 디자인 도구',
    keywords: ['개방형 표준 지원', 'MCP 서버', 'Penpot', '펜팟', '오픈소스 디자인', '디자인 플랫폼', '자체 호스팅', '셀프호스팅', 'Docker', '피그마 대안', 'Figma 대안', 'MCP', '디자인 협업', '디자인 투 코드'],
    source: { label: 'penpot/penpot', url: 'https://github.com/penpot/penpot' },
    group: 'penpot/penpot',
    prerequisites: [
      'Penpot 계정(클라우드 design.penpot.app 또는 직접 설치한 서버)',
      'Claude Code',
      '직접 설치하려면 Docker 환경'
    ],
    steps: [
      {
        title: 'Penpot 준비',
        link: { label: 'Penpot 클라우드 바로가기', url: 'https://design.penpot.app/' },
        body: '클라우드는 design.penpot.app에서 바로 씁니다. 내 서버에 설치하려면 penpot.app/self-host 안내에 따라 Docker 등으로 설치합니다.'
      },
      {
        title: 'Claude Code에 Penpot MCP 추가',
        body: '터미널에서 실행합니다. 직접 설치한 서버라면 주소의 design.penpot.app 부분을 내 도메인으로 바꿉니다.',
        code: 'claude mcp add --transport http penpot https://design.penpot.app/mcp/stream'
      },
      {
        title: '로그인 승인',
        body: 'Claude Code에서 /mcp를 입력하고 penpot을 고른 뒤 Authenticate를 눌러, 열리는 브라우저에서 접근을 승인합니다.',
        code: '/mcp'
      },
      {
        title: '디자인 파일 연결',
        body: 'Penpot에서 디자인 파일을 열고 툴바의 MCP, Connect를 누릅니다. 승인만으로는 파일이 자동으로 연결되지 않습니다.'
      },
      {
        title: 'Penpot MCP로 요청',
        body: '처음에는 읽기만 하는 요청으로 연결을 확인합니다.',
        code: 'Penpot MCP로 지금 연결된 디자인 파일의 페이지 목록을 보여줘. 그다음 첫 페이지의 보드 구조를 요약해줘.'
      }
    ],
    tips: [
      '로그인 방식이 막힌 서버는 계정의 Integrations, MCP Server에서 키를 만들어 연결합니다. 키는 한 번만 보여 줍니다.',
      '내 컴퓨터에서 MCP를 띄우는 방식(npx @penpot/mcp@stable)도 있으며, 이때는 Penpot 플러그인 창을 열어 둬야 연결이 유지됩니다.',
      'MPL-2.0 라이선스의 오픈소스입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'radix-primitives',
    kind: 'skill',
    categories: ['design'],
    title: '오픈소스 UI 컴포넌트 라이브러리',
    summary: '접근성을 갖춘, 스타일 없는 React UI 부품 모음 Radix Primitives',
    keywords: ['Radix', 'Radix UI', 'Radix Primitives', '래딕스', '라딕스', '오픈소스 UI', 'UI 컴포넌트', '컴포넌트 라이브러리', '접근성', 'accessibility', 'headless UI', '헤드리스', '디자인 시스템', '모달', '팝오버', 'React'],
    source: { label: 'radix-ui/primitives', url: 'https://github.com/radix-ui/primitives' },
    group: 'radix-ui/primitives',
    prerequisites: [
      'Node.js와 React 프로젝트'
    ],
    steps: [
      {
        title: '설치',
        body: '패키지 하나로 모든 부품을 씁니다.',
        code: 'npm install radix-ui@latest'
      },
      {
        title: '부품 불러와 쓰기',
        body: '스타일이 없는 부품이라 모양은 직접 입힙니다. 키보드 조작, 포커스 이동, 스크린 리더용 속성은 자동으로 들어갑니다.',
        code: 'import { Popover } from "radix-ui";\n\n<Popover.Root>\n  <Popover.Trigger>More info</Popover.Trigger>\n  <Popover.Portal>\n    <Popover.Content>내용<Popover.Arrow /></Popover.Content>\n  </Popover.Portal>\n</Popover.Root>'
      },
      {
        title: 'Claude Code에 요청',
        body: 'Radix를 쓰라고 이름을 붙여 요청합니다.',
        code: 'Radix UI Primitives(radix-ui 패키지)의 Dialog로 로그인 모달을 만들어줘. 스타일은 Tailwind로 입히고, 키보드와 포커스 동작이 유지되는지 확인해줘.'
      }
    ],
    tips: [
      '입력창 같은 컨트롤에는 라벨을 꼭 달아야 스크린 리더가 제대로 읽습니다(Label 부품 제공).',
      '기존 프로젝트에 부품 하나씩 점진적으로 들일 수 있습니다.',
      '문서: radix-ui.com/primitives/docs'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'lucide',
    kind: 'skill',
    categories: ['design'],
    title: '오픈소스 아이콘 라이브러리',
    summary: '선 굵기가 일정한 무료 SVG 아이콘 모음 Lucide',
    keywords: ['루시드', 'SVG', '벡터', 'Lucide', 'lucide-react', '아이콘', 'icon', '아이콘 라이브러리', '오픈소스 아이콘', '무료 아이콘', 'SVG 아이콘', '벡터 아이콘', '라인 아이콘', '아이콘 검색'],
    source: { label: 'lucide-icons/lucide', url: 'https://github.com/lucide-icons/lucide' },
    group: 'lucide-icons/lucide',
    prerequisites: [
      'React 프로젝트 또는 일반 HTML/JS 프로젝트',
      'npm(CDN으로만 쓸 때는 필요 없음)'
    ],
    steps: [
      {
        title: '아이콘 찾기',
        link: { label: 'Lucide 아이콘 검색 바로가기', url: 'https://lucide.dev/icons/' },
        body: 'lucide.dev/icons에서 검색해 아이콘 이름을 확인합니다. 이름을 정확히 알려 주면 Claude가 실수하지 않습니다.'
      },
      {
        title: 'React에서 쓰기',
        body: '설치한 뒤 필요한 아이콘만 불러옵니다. 색은 기본적으로 글자 색을 따라갑니다.',
        code: 'npm install lucide-react'
      },
      {
        title: '일반 HTML/JS에서 쓰기',
        body: '<i data-lucide="menu"></i>처럼 자리를 두고, 스크립트에서 쓰는 아이콘만 그립니다.',
        code: 'npm install lucide'
      },
      {
        title: 'Claude Code에 요청',
        code: 'Lucide(lucide-react)를 설치하고, 헤더 메뉴에 Menu, Search, User 아이콘을 size 20, strokeWidth 1.5로 넣어줘.',
        body: 'Lucide를 쓰라고 이름을 붙여 요청합니다.'
      }
    ],
    tips: [
      '쓰는 아이콘만 불러오면 용량이 작아집니다. 전체 아이콘 세트를 불러오면 모두 포함됩니다.',
      'CDN(unpkg.com/lucide@latest)을 실제 서비스에 쓸 때는 버전을 고정하세요.',
      'ISC 라이선스로 개인, 상업 용도 모두 무료입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'motion',
    kind: 'skill',
    categories: ['design'],
    title: '모션 라이브러리',
    summary: 'React, Vue, JavaScript용 GPU 가속 애니메이션 라이브러리 Motion',
    keywords: ['모션', 'API', 'GPU 가속', '리액트', '뷰', '자바스크립트', 'Motion', 'motion.dev', 'Framer Motion', '프레이머 모션', '애니메이션', '애니메이션 라이브러리', 'React', 'Vue', 'JavaScript', '스크롤 애니메이션', '스프링', '제스처'],
    source: { label: 'motiondivision/motion', url: 'https://github.com/motiondivision/motion' },
    group: 'motiondivision/motion',
    prerequisites: [
      'Node.js와 React, Vue 또는 일반 JavaScript 프로젝트'
    ],
    steps: [
      {
        title: '설치',
        body: 'React와 JavaScript는 motion, Vue는 motion-v를 설치합니다.',
        code: 'npm install motion'
      },
      {
        title: '가장 간단한 사용',
        body: 'React는 motion/react에서, 일반 JavaScript는 motion에서 불러옵니다.',
        code: 'import { motion } from "motion/react"\n\n<motion.div animate={{ x: 100 }} />'
      },
      {
        title: 'Claude Code에 요청',
        body: 'Motion을 쓰라고 이름을 붙여 요청합니다.',
        code: 'Motion 라이브러리(motion 패키지, motion/react)로 카드 목록이 스크롤에 맞춰 아래에서 위로 부드럽게 나타나게 해줘. 모션 줄이기 설정에서는 애니메이션을 끄고.'
      }
    ],
    tips: [
      'Framer Motion이 이름을 바꾼 것입니다. 예전 코드는 import 경로를 framer-motion에서 motion/react로 바꿉니다.',
      '제스처, 스프링, 레이아웃 전환, 스크롤 연동, 타임라인을 지원합니다.',
      'AI용 문서 색인 motion.dev/llms.txt를 Claude에게 참고 문서로 주면 정확도가 올라갑니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'magicui',
    kind: 'skill',
    categories: ['design'],
    title: '애니메이션, 효과 UI 라이브러리',
    summary: '복사해서 쓰는 애니메이션 React 컴포넌트 모음 Magic UI',
    keywords: ['오픈소스', '모션', '디테일', 'Magic UI', 'magicui', '매직UI', '매직 UI', '애니메이션 UI', '효과 UI', 'shadcn', 'shadcn/ui', '랜딩페이지', '텍스트 애니메이션', '배경 효과', 'React', 'Tailwind'],
    source: { label: 'magicuidesign/magicui', url: 'https://github.com/magicuidesign/magicui' },
    group: 'magicuidesign/magicui',
    prerequisites: [
      'Node.js와 React 또는 Next.js 프로젝트',
      'shadcn/ui 설정(설치 방법이 shadcn/ui와 같습니다)'
    ],
    steps: [
      {
        title: 'shadcn 준비',
        body: '프로젝트에서 한 번만 실행합니다.',
        code: 'pnpm dlx shadcn@latest init'
      },
      {
        title: '컴포넌트 추가',
        link: { label: 'Magic UI 컴포넌트 목록 바로가기', url: 'https://magicui.design/docs' },
        body: '원하는 컴포넌트를 magicui.design/docs에서 고르고 이름을 바꿔 추가합니다. 코드가 프로젝트 안으로 복사됩니다.',
        code: 'pnpm dlx shadcn@latest add @magicui/globe'
      },
      {
        title: 'Claude Code에 요청',
        body: 'Magic UI를 쓰라고 이름을 붙여 요청합니다.',
        code: 'Magic UI의 Blur Fade 텍스트 애니메이션을 shadcn CLI로 추가해서 히어로 제목에 적용해줘.'
      }
    ],
    tips: [
      'npm 패키지가 아니라 코드를 프로젝트에 복사해 넣는 방식이라 자유롭게 고칠 수 있습니다.',
      'MCP로 쓰려면 components.json에 "registries": {"@magicui": "https://magicui.design/r/{name}.json"}을 넣고 shadcn MCP 서버(npx shadcn@latest mcp)를 등록합니다.',
      'MIT 라이선스, 무료입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'iterm2-color-schemes',
    kind: 'skill',
    categories: ['design'],
    title: '색상 구성표',
    summary: '터미널과 에디터용 색 테마 1000여 종 모음',
    keywords: ['컬러', '색조합', '색상 구성표', 'color scheme', '컬러 팔레트', 'color palette', 'iTerm2', '아이텀', '터미널 테마', 'terminal theme', '다크 테마', 'Ghostty', 'Windows Terminal', 'hex', 'terminalthemes'],
    source: { label: 'mbadolato/iTerm2-Color-Schemes', url: 'https://github.com/mbadolato/iTerm2-Color-Schemes' },
    group: 'mbadolato/iTerm2-Color-Schemes',
    prerequisites: [
      '웹 브라우저(둘러보기)',
      '터미널에서 미리 보려면 Git과 Python 3'
    ],
    steps: [
      {
        title: '웹에서 둘러보기',
        link: { label: 'terminalthemes.com 바로가기', url: 'https://terminalthemes.com/' },
        body: 'terminalthemes.com(베타)이나 저장소 README의 스크린샷 목록에서 마음에 드는 테마 이름을 찾습니다.'
      },
      {
        title: '저장소 받기',
        code: 'git clone https://github.com/mbadolato/iTerm2-Color-Schemes',
        body: '테마 파일을 직접 쓰거나 미리 보려면 내려받습니다.'
      },
      {
        title: '터미널에서 미리 보기',
        body: '지금 터미널 색은 바꾸지 않고 팔레트와 샘플 화면만 보여 줍니다. 여러 개를 넣으면 화살표로 넘겨 봅니다.',
        code: 'python3 tools/preview_theme.py -s "Dracula" "Molokai"'
      },
      {
        title: '색을 디자인에 쓰기',
        body: 'yaml 폴더의 테마 파일에서 색 값을 가져와 웹 팔레트로 씁니다.',
        code: 'iTerm2-Color-Schemes 저장소의 yaml/Dracula.yml 색 값을 읽어서, 우리 사이트 CSS 변수(배경, 글자, 포인트 색 5개)로 정리해줘.'
      }
    ],
    tips: [
      'iTerm2, Ghostty, Windows Terminal, VS Code, Vim 등 여러 프로그램용 파일이 함께 들어 있습니다.',
      '테마마다 라이선스가 다릅니다. 상업 용도라면 licenses.yml에서 확인하세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'playwright',
    kind: 'skill',
    categories: ['planning'],
    title: '여러 브라우저에서 실제 사용자 흐름 테스트',
    summary: 'Chrome, Firefox, Safari 엔진에서 사용자 동작을 자동으로 테스트하는 도구',
    keywords: ['웹테스트', '테스트 자동화', 'Playwright', '플레이라이트', 'E2E', 'end-to-end', '브라우저 자동화', '크로스 브라우저', 'Chromium', 'Firefox', 'WebKit', 'codegen', 'Playwright MCP', 'UI 테스트', 'QA'],
    source: { label: 'microsoft/playwright', url: 'https://github.com/microsoft/playwright' },
    group: 'microsoft/playwright',
    prerequisites: [
      'Node.js(MCP 서버는 20 이상)',
      '테스트할 웹 프로젝트 폴더'
    ],
    steps: [
      {
        title: '설치',
        body: '프로젝트 폴더에서 실행하면 설정 파일과 예제 테스트, 브라우저가 함께 설치됩니다.',
        code: 'npm init playwright@latest'
      },
      {
        title: '동작 녹화로 테스트 만들기',
        body: '브라우저가 열리고, 직접 클릭하고 입력하는 대로 테스트 코드가 만들어집니다.',
        code: 'npx playwright codegen localhost:3000'
      },
      {
        title: '테스트 실행',
        body: '설정된 브라우저들에서 동시에 실행됩니다. 실패하면 npx playwright show-trace로 과정을 되짚어 봅니다.',
        code: 'npx playwright test'
      },
      {
        title: 'Claude Code에 Playwright MCP 연결',
        body: '연결하면 Claude가 직접 브라우저를 열어 확인할 수 있습니다.',
        code: 'claude mcp add playwright npx @playwright/mcp@latest'
      },
      {
        title: 'Playwright로 요청',
        body: 'Playwright를 쓰라고 이름을 붙여 요청합니다.',
        code: 'Playwright MCP로 localhost:3000을 열어서 회원가입부터 로그인까지 흐름을 확인하고, 같은 흐름을 Playwright 테스트 코드로 만들어줘.'
      }
    ],
    tips: [
      'Playwright MCP는 스크린샷 대신 화면 구조(접근성 트리)로 페이지를 읽습니다.',
      '실제 흐름은 codegen으로 먼저 녹화하고 Claude에게 코드 정리를 맡기면 편합니다.',
      'Apache-2.0 라이선스입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'diagram-design',
    kind: 'skill',
    categories: ['design', 'planning'],
    title: '다이어그램 에이전트 스킬',
    summary: '구조도, 순서도 등 52종 다이어그램을 HTML로 그려 주는 스킬',
    keywords: ['아키텍처', '구조도', '순서도', '사분면 표', '다이어그램', 'diagram', 'diagram-design', '플로우차트', 'flowchart', '시퀀스 다이어그램', '간트 차트', '조직도', '타임라인', 'Mermaid', 'draw.io', '시스템 구성도'],
    source: { label: 'cathrynlavery/diagram-design', url: 'https://github.com/cathrynlavery/diagram-design' },
    group: 'cathrynlavery/diagram-design',
    prerequisites: [
      'Claude Code',
      'Node.js(npx 설치에 필요)',
      'PNG/PDF로 내보낼 때만 Python과 Playwright'
    ],
    steps: [
      {
        title: '스킬 설치',
        body: 'Claude Code 메시지 창에 두 줄을 한 줄씩 차례로 입력합니다. 터미널에서 npx skills add cathrynlavery/diagram-design 로 설치해도 됩니다.',
        code: '/plugin marketplace add cathrynlavery/diagram-design\n/plugin install diagram-design@diagram-design'
      },
      {
        title: '스킬 이름을 넣어 요청',
        body: '다른 스킬이 많이 설치되어 있으면 이름을 붙이지 않을 때 쓰이지 않을 수 있으니, diagram-design을 꼭 적습니다.',
        code: 'diagram-design 스킬로 우리 앱의 아키텍처 다이어그램을 만들어줘. 프론트엔드, 백엔드, 데이터베이스, Redis 캐시를 넣어줘.'
      },
      {
        title: '첫 사용 때 스타일 정하기',
        body: '새 프로젝트에서는 기본 색과 폰트를 바꿀지 먼저 묻습니다. 웹사이트 주소나 디자인 토큰을 주거나 기본값을 고릅니다.'
      },
      {
        title: '결과 확인과 내보내기',
        body: '기본 결과는 그림이 안에 들어 있는 HTML 파일 하나입니다. 요청하면 SVG, PNG로도 내보냅니다.'
      },
      {
        title: '기존 도식 가져오기',
        body: 'Mermaid, draw.io, Excalidraw, PlantUML 도식을 가져와 같은 스타일로 다시 그립니다.',
        code: '/diagram-design:import-mermaid'
      }
    ],
    tips: [
      '구조도, 순서도, 시퀀스, 사분면, 간트, 조직도, 타임라인, ER 등 52종을 지원합니다.',
      'MIT 라이선스입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'obsidian-skills',
    kind: 'skill',
    categories: ['planning'],
    title: 'md 파일을 기기에 로컬로 저장해서 개인 지식 베이스를 구축하는 노트 앱',
    summary: '에이전트를 변경해도 쌓아둔 지식 베이스를 유지함',
    keywords: ['옵시디언', '마크다운', '그래프 뷰', '무한 캔버스', 'Obsidian', 'obsidian-skills', '지식 베이스', '개인 지식관리', 'PKM', '세컨드 브레인', '노트 앱', '위키링크', 'JSON Canvas', 'vault'],
    source: { label: 'obsidianmd/obsidian-skills', url: 'https://github.com/obsidianmd/obsidian-skills' },
    group: 'obsidianmd/obsidian-skills',
    prerequisites: [
      'Obsidian 앱(obsidian.md에서 따로 내려받기)',
      'Claude Code',
      '노트를 담을 폴더(vault)'
    ],
    steps: [
      {
        title: 'Obsidian 설치와 vault 만들기',
        link: { label: 'Obsidian 다운로드 바로가기', url: 'https://obsidian.md/' },
        body: 'obsidian.md에서 앱을 설치하고 vault(노트 폴더)를 만듭니다. 노트는 내 컴퓨터에 일반 .md 파일로 저장되어, 에이전트를 바꿔도 그대로 남습니다.'
      },
      {
        title: '스킬 설치',
        body: 'Claude Code 메시지 창에 두 줄을 한 줄씩 차례로 입력합니다. obsidian 플러그인 안에 스킬 7종이 함께 설치됩니다.',
        code: '/plugin marketplace add obsidianmd/obsidian-skills\n/plugin install obsidian@obsidian-skills'
      },
      {
        title: '노트 만들기 요청',
        body: 'vault 폴더에서 Claude Code를 열고 스킬 이름을 넣어 요청합니다.',
        code: 'obsidian-markdown 스킬로 오늘 회의 내용을 위키링크와 callout이 들어간 노트로 만들어줘.'
      },
      {
        title: '캔버스 만들기 요청',
        body: '무한 캔버스에 펼칠 .canvas 파일도 만들 수 있습니다.',
        code: 'json-canvas 스킬로 프로젝트 구조를 .canvas 파일로 만들어줘.'
      }
    ],
    tips: [
      '스킬 7종: obsidian-markdown(노트), obsidian-bases(데이터 보기), json-canvas(캔버스), obsidian-cli, obsidian-headless(앱 없이 동기화), defuddle(웹 페이지를 깔끔한 마크다운으로), knap(데이터로 노트 일괄 생성).',
      '그래프 뷰와 무한 캔버스는 Obsidian 앱의 기능이고, 스킬은 그 형식의 파일을 만들어 줍니다.',
      '업데이트: claude plugin update obsidian@obsidian-skills'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'heretic',
    kind: 'skill',
    categories: ['planning'],
    title: 'AI 언어모델의 제한을 풀어주는 도구',
    summary: '공개 AI 모델의 가중치를 고쳐 거절 응답을 줄이는 Python 도구(설명만 기재)',
    keywords: ['Heretic', 'heretic', '헤레틱', '거부 표시 억제', '검열 제거', '유머', '아첨', '응답 길이', 'abliteration', '어블리터레이션', '오픈 웨이트', 'open-weight', 'LLM', '언어모델'],
    source: { label: 'p-e-w/heretic', url: 'https://github.com/p-e-w/heretic' },
    group: 'p-e-w/heretic',
    prerequisites: [
      'Claude Code 스킬이 아니라, 내려받은 공개 모델(오픈 웨이트)의 가중치를 직접 고치는 Python 명령줄 도구입니다.',
      'Claude, GPT 같은 서비스형 모델에는 적용할 수 없습니다. 가중치를 직접 가진 모델에만 동작합니다.',
      'Python 3.10 이상, PyTorch 2.6 이상, GPU가 필요합니다(예: 4B 모델 기준 RTX 3090에서 30~40분).'
    ],
    tips: [
      '기본 목적은 모델의 거절 응답을 없애는 것(검열 제거)이고, 설정에 따라 상투적 표현, 유머, 아첨, 감정 표현, 응답 길이도 조절 대상으로 삼을 수 있습니다.',
      '학습 없이 가중치의 특정 방향을 제거하는 방식(directional ablation)이라, 결과 모델은 안전 장치가 약해집니다. 공개, 배포 전에 각 모델의 라이선스와 이용 정책을 확인하세요.',
      '저장소는 2026-11-28에 보관(읽기 전용) 처리되어 더 이상 업데이트되지 않습니다. 라이선스는 AGPL-3.0입니다.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'claude-chief-of-staff',
    kind: 'site',
    categories: ['planning'],
    title: '업무에서 클로드가 능동적인 에이전트 역할을 하게 하는 방법',
    summary: '폴더 하나와 규칙 몇 줄로 Claude Code를 먼저 챙겨 주는 업무 비서로 만들기',
    keywords: ['능동형 에이전트', '능동적 에이전트', '참모장', '비서', 'chief of staff', 'Claude Duet', '아침 브리핑', '모닝 브리핑', '업무 자동화', '예약 실행', '작업 스케줄러', 'cron', '권한 설정', 'settings.json', 'CLAUDE.md', '메모리', '서브에이전트', '에이전트'],
    source: { label: 'X @mika_systems 게시글', url: 'https://x.com/mika_systems/article/2113284235268087850' },
    prerequisites: [
      'Claude Code가 설치되고 로그인되어 있어야 합니다.',
      '메일, 캘린더를 연결하려면 해당 서비스의 MCP 커넥터(처음엔 읽기 권한만)',
      '핵심 원칙: 읽기, 정리, 메모는 혼자 하고 보고 / 답장, 일정 변경 등 밖으로 나가는 일은 준비만 하고 내 승인 대기 / 결제, 삭제, 비밀 정보는 절대 금지'
    ],
    steps: [
      {
        title: '전용 폴더 만들기',
        body: '데이터베이스나 서버 없이 폴더 하나에 모든 것을 둡니다. PowerShell에서 실행한 뒤 Claude Code가 열리면 /model에서 쓸 모델을 고릅니다.\nmemory/people(사람별 메모), memory/projects(프로젝트 상태), inbox(미분류 자료), briefs(날짜별 브리핑), .claude/commands(반복 작업), .claude/agents(역할별 도우미)로 나뉩니다.',
        code: '$base = "$HOME\\chief-of-staff"\n"memory\\people","memory\\projects","inbox","briefs",".claude\\commands",".claude\\agents" | ForEach-Object { New-Item -ItemType Directory -Force -Path "$base\\$_" }\ncd $base\nclaude'
      },
      {
        title: 'CLAUDE.md로 한 번만 업무 인수인계',
        body: 'Claude Code는 대화를 시작할 때마다 CLAUDE.md를 읽습니다. 나는 누구인지, 일하는 방식, 승인 없이 절대 하지 말 것을 짧게 적습니다. 매번 읽히는 파일이라 모호한 줄은 빼고 짧게 씁니다.',
        code: '# 업무 비서\n\n## 나\n- 이름/하는 일: [한 줄]\n- 자주 일하는 사람: [3~5명, 각자 memory/people에 파일 있음]\n\n## 일하는 방식\n- 작업 전에 memory/를 먼저 읽고, 이미 적힌 것은 다시 묻지 않는다\n- 결정, 이름, 마감, 약속은 대화가 끝나기 전에 memory/에 기록한다\n- 메모끼리 내용이 다르면 임의로 고르지 말고 알려 준다\n- 확인하지 못한 내용은 "미확인"으로 표시한다\n\n## 내 승인 없이 절대 하지 않는 것\n- 내 이름으로 무엇이든 보내기\n- 돈 쓰기, 유료 서비스 시작\n- inbox/ 밖의 파일 삭제\n- 회의 수락, 거절, 일정 변경'
      },
      {
        title: '사람, 프로젝트별 메모 만들기',
        body: '사람마다 memory/people/이름.md, 프로젝트마다 memory/projects/이름.md를 둡니다. 처음 몇 개만 손으로 쓰면, 그 뒤로는 CLAUDE.md 규칙에 따라 Claude가 직접 채웁니다. 이후 "지혜 님에게 약속한 것 중 늦은 게 있어?"처럼 물으면 메모를 근거로 답합니다.',
        code: '# 지혜, 제휴팀장\n\n## 지키지 않은 약속\n- 금요일까지 가격표 자료 보내기 (11/27 약속)\n\n## 최근 대화\n- 12월 시범 운영 희망, 법무 검토 먼저 필요\n\n## 참고\n- 짧은 메일 선호, 오전 11시 전 통화 싫어함'
      },
      {
        title: '아침 브리핑 명령 만들기',
        body: '.claude/commands/morning-brief.md 파일을 만들면 /morning-brief로 실행할 수 있습니다. 메일과 캘린더는 claude mcp add로 연결하되 처음엔 읽기 권한만 줍니다.',
        code: '---\ndescription: 캘린더, 받은편지함, 메모로 아침 브리핑 작성\n---\n오늘 날짜로 briefs/YYYY-MM-DD.md에 브리핑을 쓰고 보여줘.\n\n1. 오늘 회의: 참석자, 지난번에 내가 약속한 것(memory/people), 준비물\n2. 받은편지함: 내 결정이나 답장이 필요한 것만 한 줄씩, 최신순\n3. 3일 안에 마감인 약속\n4. 충돌: 서로 다른 메모, 겹치는 일정\n5. 내 결정을 기다리는 일이 있으면 질문 하나\n\n필요하면 답장 초안을 써 두되, 보내지는 마.'
      },
      {
        title: '권한 규칙 먼저 정하기',
        body: '자리를 비운 동안 돌리기 전에 꼭 먼저 합니다. .claude/settings.json에서 allow(혼자 실행), ask(내 승인 대기), deny(차단)를 나눕니다. 메일 보내기, 일정 변경 도구는 ask에, 결제와 삭제 도구는 deny에 넣고, allow에는 절대 넣지 않습니다.',
        code: '{\n  "permissions": {\n    "allow": ["Read", "Edit(memory/**)", "Edit(inbox/**)", "Edit(briefs/**)"],\n    "ask": ["Bash", "WebFetch"],\n    "deny": ["Read(./.env)", "Edit(CLAUDE.md)"]\n  }\n}'
      },
      {
        title: '자리를 비워도 돌아가게 예약',
        body: 'claude -p는 대화창 없이 작업 하나를 실행하고 끝냅니다. --permission-mode dontAsk를 붙이면 승인이 필요한 동작은 실행되지 않고 거절되므로, 보내기 같은 일은 브리핑에 "할 일"로만 남습니다. 예약 시간에 컴퓨터가 켜져 있어야 하고, 실제로 맡기기 전에 한 번 직접 돌려 briefs/ 결과를 확인합니다.',
        code: 'schtasks /create /tn "MorningBrief" /sc weekly /d MON,TUE,WED,THU,FRI /st 07:00 /tr "cmd /c cd /d %USERPROFILE%\\chief-of-staff && claude -p /morning-brief --permission-mode dontAsk"'
      },
      {
        title: '역할별 도우미(서브에이전트) 두기',
        body: '한 대화가 모든 일을 하면 결정이 섞이고 잊힙니다. .claude/agents/에 한 가지 일만 하는 도우미를 만듭니다. 처음엔 메일 분류, 회의 준비, 약속 기록, 메모 점검(오래되거나 서로 다른 메모 찾기) 정도면 충분합니다. 메모를 쓰는 도우미와 점검하는 도우미는 따로 두세요.',
        code: '---\nname: inbox-triage\ndescription: 새 메시지를 답장 필요, 결정 필요, 나중에 읽기, 무시로 분류\ntools: Read, Edit\n---\n너는 메시지를 분류만 한다. 답장하거나 보내지 않는다.\n메시지마다 한 줄, 라벨 하나, 이유 하나.\nmemory/people에 있는 사람이 보낸 것은 맨 위로.'
      }
    ],
    tips: [
      '처음부터 다 연결하지 마세요. 1주차: CLAUDE.md, memory, /morning-brief를 손으로 실행 / 2주차: 예약 실행 / 3주차: 메일 연결(보내기는 ask) / 4주차: 첫 서브에이전트.',
      '처음 설정은 이렇게 맡겨도 됩니다: "이 폴더를 읽고, 내 업무와 자주 만나는 사람, 묻지 않고 절대 하면 안 되는 일에 대해 짧은 질문 10개로 인터뷰해줘. 그다음 CLAUDE.md와 memory/people 첫 파일들을 써서 저장 전에 보여줘."',
      '하루 마무리 요청: "오늘 결정한 것, 약속한 것, 아직 열린 일을 memory/에 저장하고 내일 할 일을 세 줄로 알려줘."',
      'CLAUDE.md 수정 금지 규칙은 파일 편집 도구만 막습니다. 셸 명령과 설정 변경도 승인 대상으로 두고, /permissions로 최종 규칙을 확인하세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'claude-video-tools',
    kind: 'tip',
    categories: ['video'],
    title: 'Claude로 영상 만들 때 도구 고르기',
    summary: '결과물의 차이는 프롬프트가 아니라 Claude에게 어떤 도구로 만들게 하느냐에 있습니다',
    keywords: ['영상 제작', '영상 만들기', '애니메이션', '모션그래픽', 'Python', '파이썬', 'matplotlib', '그래프 애니메이션', '도표', 'Remotion', '리모션', '템플릿 영상', '영상 대량 생성', 'Three.js', '쓰리js', '3D', 'WebGL', '인터랙티브', 'Blender', '블렌더', '렌더링', '조명', 'PowerPoint 같은 영상'],
    prerequisites: [
      '같은 요청이라도 Claude가 어떤 도구로 만드느냐에 따라 애니메이션 영화처럼도, PowerPoint처럼도 보입니다. 만들고 싶은 결과에 맞는 도구를 요청에 직접 적으세요.',
      '각 도구는 내 컴퓨터에 설치되어 있어야 합니다(Python, Node.js, Blender 등). Claude Code에 설치부터 맡겨도 됩니다.'
    ],
    steps: [
      {
        title: 'Python: 그래프와 도표 애니메이션',
        body: '단순한 2D 도형을 움직이는 데 적합합니다. 데이터가 변하는 그래프, 도표, 설명용 다이어그램 애니메이션에 이상적입니다.',
        code: 'Python(matplotlib 애니메이션)으로 월별 매출이 막대그래프로 하나씩 올라오는 10초짜리 MP4를 만들어줘. 데이터는 sales.csv를 써줘.'
      },
      {
        title: 'Remotion: 깔끔한 벡터 애니메이션, 대량 생성',
        body: 'React 코드로 영상을 만드는 도구라 결과가 깔끔합니다. 같은 템플릿에 내용만 바꿔 영상 100개를 뽑아야 한다면 이것을 고르세요.',
        code: 'Remotion으로 제목, 부제, 로고가 차례로 등장하는 15초 인트로 템플릿을 만들고, titles.json의 항목마다 영상을 한 개씩 렌더링해줘.'
      },
      {
        title: 'Three.js: 브라우저에서 실시간 3D',
        body: '브라우저에서 바로 돌아가는 3D 장면입니다. 게임이나 마우스로 조작하는 인터랙티브 장면에 적합합니다. 영상 파일이 필요하면 화면 녹화를 따로 해야 합니다.',
        code: 'Three.js로 천천히 회전하는 행성과 별 배경이 있는 인터랙티브 3D 장면을 만들어줘. 마우스로 시점을 돌릴 수 있게 하고, 브라우저에서 바로 열 수 있는 HTML 하나로.'
      },
      {
        title: 'Blender: 실제 조명 계산, 가장 예쁜 결과',
        body: '빛을 실제처럼 계산해 가장 사실적이고 예쁩니다. 대신 렌더링이 느려서 프레임당 20초 정도 걸릴 수 있습니다(장면과 컴퓨터 성능에 따라 다름). Claude는 Blender용 Python 스크립트를 써서 실행합니다.',
        code: 'Blender Python 스크립트로 유리 구슬이 나무 테이블 위를 굴러가는 5초 장면을 만들고, blender -b로 백그라운드 렌더링해서 MP4로 저장해줘. 먼저 저해상도로 미리보기부터.'
      }
    ],
    tips: [
      '고르는 기준: 데이터 설명은 Python / 같은 형식 대량 생산은 Remotion / 조작 가능한 3D는 Three.js / 한 편의 고품질 장면은 Blender.',
      '요청할 때 "영상 만들어줘"가 아니라 "Remotion으로", "Blender로"처럼 도구 이름을 꼭 넣으세요.',
      'Blender는 오래 걸리므로 저해상도, 짧은 구간으로 먼저 확인한 뒤 최종 렌더링을 맡기세요.'
    ],
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'tone-report-style',
    kind: 'prompt',
    categories: ['planning'],
    title: '문체 수정',
    keywords: ['문체 수정', '문체', '톤', '보고서 톤', '브리핑 톤', '건조한 문장', '비유 제거', '에세이 표현', '글 다듬기', '교정', 'AI 티', '보고서'],
    prompt: '비유적이거나 에세이 같은 표현을 모두 빼고, 건조하고 명확한 보고서·브리핑 톤으로 전면 수정해 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'large-brainstorm',
    kind: 'prompt',
    categories: ['planning'],
    title: '브레인스토밍',
    keywords: ['브레인스토밍', 'brainstorming', '대규모 브레인스토밍', '아이디어', '아이디어 발상', '서브 에이전트', 'subagent', 'haiku', '병렬', '상위 20건', '아이디어 선별', '기획'],
    prompt: '대규모 브레인 스토밍을 진행하고 싶습니다. 목표: {주제}에 어떤 아이디어를 낼 수 있을지? 서브 에이전트(모델은 haiku 5.5 low)를 이용해서 분야별로 아이디어를 300개씩 내게 하고, 거기에서 당신이 상위 20건을 뽑아서 알려 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'release-quality-mockup',
    kind: 'prompt',
    categories: ['design'],
    title: '퀄리티 높은 시안 생성',
    keywords: ['시안', '디자인 시안', '퀄리티', '완성도', '출시 수준', '프로덕션 레벨', 'AI slop', 'AI 슬롭', 'AI 티', '반응형', 'HTML 시안', '프로토타입', '디자인 요소', '가독성', '심미성'],
    prompt: '시안은 완성 전의 프로토타입 같은 느낌이 아니라, 바로 출시 가능한 레벨의 디자인과 완성도를 갖춰야 합니다. AI slop 느낌을 줄이고, 필요할 경우 반응형으로 시안(html)을 작업합니다. 디자인 요소는 단순히 선과 도형을 조합해서 생성하는 게 아니라 하나씩 특성, 용도, 가독성, 심미성 등을 고려해서 작업합니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'whitespace-rule',
    kind: 'prompt',
    categories: ['design'],
    title: '여백 보완',
    keywords: ['여백', '여백 보완', '빈 공간', '공백', '세컨더리 라벨', '불필요한 설명', '채우기 방지', '공통 규칙', 'CLAUDE.md', '레이아웃', 'whitespace'],
    prompt: '여백에 대한 보완을 요청했을 때 불필요한 설명이나 세컨더리 라벨으로 빈 공간을 채우려고 하는 경우가 발생하지 않도록 공통 규칙에 넣어 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'human-readability',
    kind: 'prompt',
    categories: ['design'],
    title: '가독성',
    keywords: ['가독성', 'readability', '시각 보완', '사람 기준', '기계적 통일성', '통일성', '디자인 판단', '레이아웃', '타이포그래피', '정렬'],
    prompt: '시각적인 부분을 보완할 때에는 기계적 통일성보다는 사람 기준에서의 가독성을 기준으로 판단합니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-line',
    kind: 'prompt',
    categories: ['design'],
    title: 'AI slop line',
    keywords: ['AI slop', 'AI 슬롭', 'AI slop line', 'AI 티', '포인트 컬러', '두꺼운 선', '강조선', '액센트 바', 'accent bar', '시선 분산', '도형', '카드 디자인'],
    prompt: '도형 옆에 포인트 컬러로 두꺼운 선 배치하는 것 → AI티가 많이 나고, 시선이 분산됩니다. 제거',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'no-mechanical-links',
    kind: 'prompt',
    categories: ['design', 'planning'],
    title: '기계적 연결 방지',
    keywords: ['기계적 연결', '페이지 연결', '목차', '과도한 매칭', '상호 링크', 'AI 티', 'AI스러움', 'PPT', '문서 구성', '웹 문서', '슬라이드'],
    prompt: '페이지 연결은 목차로 충분합니다. 페이지 간 연결 또는 과도한 매칭은 ai스러우니 최대한 지양해 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ppt-layout-variety',
    kind: 'prompt',
    categories: ['design', 'planning'],
    title: 'PPT에서 반복되는 포맷 방지',
    keywords: ['PPT', '파워포인트', '슬라이드', '프레젠테이션', '반복 포맷', '레이아웃 다양화', '배치', '핵심 문장', '큰 글씨', '포트폴리오', '자기소개', '역량', '포부', '스킬'],
    prompt: '모든 페이지에서 동일한 포맷을 사용할 필요는 없습니다. 필요한 경우, 또는 시각적으로 부족한 부분을 보완해야 하는 경우 다른 배치를 고려해 주세요.(예: 페이지의 핵심인 나의 역량, 포부, 스킬 등을 한 문장으로 전달하고 싶을 경우 해당 문장을 정돈해서 우측 영역의 상단, 중앙, 하단에 큰 글씨로 표시함 등)',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'dash-fix',
    kind: 'prompt',
    categories: ['planning'],
    title: '대시 보완',
    keywords: ['대시', 'dash', 'em dash', '엠대시', '줄표', '하이픈', 'hyphen', '문장 부호', 'AI 티', '교정', '문장 다듬기'],
    prompt: '\'—\' 대신 \'-\'를 사용합니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'live-site-extension',
    kind: 'prompt',
    categories: ['design', 'planning'],
    title: '공개된 운영 사이트의 디자인 변경',
    keywords: ['운영 사이트', '기존 사이트', '디자인 변경', '사이트 디자인 변경', '사이트 수정', '사이트 보완', '메뉴 추가', '페이지 추가', '프로토타입', '단독 HTML', '목업', 'mockup', 'GNB', '디자인 일관성', '홈페이지 리뉴얼', '기획 시안'],
    prompt: '{URL} 이 홈페이지의 기존 디자인, 구조를 그대로 사용하되, 요구사항을 반영한 메뉴/페이지를 추가하고 싶습니다. 사이트에서 html, css 등 작업에 필요한 파일을 내려받고, 최종 작업물은 단독으로 동작하는 html 형태의 프로토타입으로 만들어 주세요. 단, 실행했을 때 실제 사이트처럼 보이도록 ‘목업 데이터입니다.’ 등의 설명이나 별도의 설명용 UI는 넣지 않습니다. GNB 메뉴는 추가하는 메뉴만 연결합니다.(기존 메뉴는 필요 이상으로 연결하지 않음, 기존 페이지를 표시해야 할 경우 데이터는 확인에 필요한 정도로만 목업에 포함시킴) 신규로 추가하는 페이지의 버튼, 폰트 등은 기존의 디자인과 일관성을 유지하되, 요구사항에 따라 보완해 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-ban-patterns',
    kind: 'prompt',
    categories: ['design'],
    title: 'AI 단골 패턴 금지',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '그라데이션', '보라 그라데이션', '그라데이션 글자', '아이콘 원', '이모지', '둥근 모서리', '그림자', '3열 카드', '배지', '디자인 금지 목록'],
    prompt: '다음은 사용하지 마세요: 보라/파랑 그라데이션 배경, 그라데이션 글자, 색 원 안에 든 아이콘, 이모지 아이콘, 모든 요소에 같은 둥근 모서리와 그림자, 의미 없는 3열 기능 카드, 화면마다 반복되는 알약 모양 배지. 꼭 필요하다면 왜 필요한지 먼저 설명해 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-real-references',
    kind: 'prompt',
    categories: ['design'],
    title: '실제 레퍼런스로 방향 잡기',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '레퍼런스', '벤치마킹', '디자인 방향', '실제 서비스', '근거', '타이포', '색', '레이아웃', '사진'],
    prompt: '디자인을 시작하기 전에 같은 분야에서 디자인이 좋은 실제 서비스 2~3개를 골라, 각각에서 가져올 요소(타이포, 색, 레이아웃, 사진 쓰는 방식)를 한 줄씩 정리한 뒤 그 근거로 작업해 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-real-copy',
    kind: 'prompt',
    categories: ['design', 'planning'],
    title: '실제 내용으로 채우기',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '카피', '문구', 'UX 라이팅', '가짜 후기', '지어낸 숫자', '일반적인 문구', '플레이스홀더', '구체적인 내용'],
    prompt: '"혁신적인", "~의 힘을 경험하세요" 같은 일반적인 문구, 지어낸 숫자, 가짜 후기는 쓰지 마세요. 내용이 없으면 비워 두고 무엇이 필요한지 표시해 주세요. 문구는 이 서비스에만 해당하는 구체적인 내용으로 씁니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-color-restraint',
    kind: 'prompt',
    categories: ['design'],
    title: '색 절제',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '색', '컬러', '포인트 컬러', '색 절제', '장식 색', '색조합', '팔레트', 'CTA'],
    prompt: '색은 배경, 글자, 포인트 1개를 기본으로 하고, 포인트 색은 사용자가 꼭 눌러야 하는 곳에만 씁니다. 장식용 색은 넣지 않습니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-typography-hierarchy',
    kind: 'prompt',
    categories: ['design'],
    title: '타이포로 위계 만들기',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '타이포', '타이포그래피', '위계', '정보 위계', '글자 크기', '굵기', '간격', '박스 남용', '구분선'],
    prompt: '박스, 선, 배경색으로 영역을 나누기 전에 글자 크기, 굵기, 간격만으로 위계가 보이게 먼저 정리해 주세요. 상자는 그래도 구분이 안 될 때만 추가합니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-section-rhythm',
    kind: 'prompt',
    categories: ['design'],
    title: '리듬 변주',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '리듬', '섹션 구성', '반복 레이아웃', '카드 3개', '배치', '레이아웃 다양화', '랜딩페이지', '큰 이미지', '숫자 강조'],
    prompt: '모든 섹션이 "제목 + 설명 + 카드 3개" 구조로 반복되지 않게 해 주세요. 내용의 성격에 따라 큰 이미지, 긴 글, 표, 숫자 하나 강조처럼 배치를 바꿉니다.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'ai-slop-self-review',
    kind: 'prompt',
    categories: ['design'],
    title: '완성 후 자체 점검',
    keywords: ['AI slop', 'AI 슬롭', 'AI 티', '자체 점검', '셀프 리뷰', '검수', '체크리스트', '디자인 리뷰', '수정', '그라데이션', '반복 카드'],
    prompt: '완성한 뒤 스스로 AI가 만든 티가 나는 부분(그라데이션, 반복 카드, 장식용 아이콘, 일반적인 문구, 과한 둥근 모서리와 그림자)을 찾아 목록으로 보여 주고, 하나씩 고친 결과를 다시 보여 주세요.',
    createdAt: '2026-12-01',
    updatedAt: '2026-12-01'
  },
  {
    id: 'concat',
    kind: 'skill',
    categories: ['video'],
    title: '오픈소스 영상 편집기',
    summary: '워터마크, 가입, 구독료 없이 내 컴퓨터에서만 돌아가는 무료 캡컷 대안. 자동 자막, 음성 분리, 배경 제거, MCP 서버 포함',
    keywords: [
      '캡컷 대안', '워터마크 없음', '가입 없음', '구독료 없음', '영상 서버 업로드 없음', '자동 자막', '음성 분리', '배경 제거', '4K 내보내기', '안드로이드 지원', 'MCP 서버 포함',
      'Concat', '콘캣', '캡컷', 'CapCut', 'CapCut alternative', '오픈소스 영상 편집기', '영상 편집기', '동영상 편집', '무료 영상 편집', 'video editor', '무료', '오프라인', '로컬',
      '자막', 'auto captions', '음성 추출', '보컬 분리', 'voice isolation', '노이즈 제거', '누끼', '배경 지우기', 'background removal', '크로마키', '그린스크린',
      'TTS', '음성 합성', '음성 복제', 'voice cloning', '키프레임', '전환 효과', '4K', '안드로이드', 'Android', 'Windows', 'macOS', 'Linux',
      'MCP', 'Claude Code', 'AI 에이전트 영상 편집', '영상 자동화', '쇼츠', 'Shorts', '릴스', 'Reels', '틱톡', 'TikTok', '유튜브'
    ],
    source: { label: 'jub0t/Concat', url: 'https://github.com/jub0t/Concat' },
    group: 'jub0t/Concat',
    prerequisites: [
      'Claude Code 스킬이 아니라 영상 편집 앱입니다. Windows(x86_64), macOS(Intel, Apple silicon), Linux, Android를 지원합니다.',
      '가입이나 결제 없이 바로 씁니다. 영상은 서버로 올라가지 않고 내 컴퓨터에서만 처리됩니다.',
      'AI 에이전트로 편집하려면(5단계부터) Claude Code가 설치되어 있어야 합니다.'
    ],
    steps: [
      {
        title: '설치 파일 받기',
        link: { label: 'Concat Releases 바로가기', url: 'https://github.com/jub0t/Concat/releases' },
        body: 'Releases 페이지의 최신 버전에서 내 기기에 맞는 파일을 받습니다.\nWindows: windows-x86_64-setup.exe 또는 .msi | macOS: macos-arm64.dmg(Apple silicon) 또는 macos-x86_64.dmg(Intel) | Linux: .deb, .rpm, .AppImage | Android: android-arm64.apk\n어떤 파일인지 헷갈리면 공식 사이트(concatapp.com)가 내 기기에 맞는 파일을 골라 줍니다.'
      },
      {
        title: '처음 실행할 때 경고 넘기기',
        body: '아직 코드 서명이 안 된 빌드라 처음 실행할 때 경고가 뜰 수 있습니다.\nWindows SmartScreen이 막으면 "추가 정보" → "실행"을 누릅니다.\nmacOS가 열지 않으면 터미널에 아래 명령을 입력합니다.',
        code: 'xattr -dr com.apple.quarantine /Applications/Concat.app'
      },
      {
        title: 'AI 모델 한 번만 내려받기',
        body: '자동 자막, 음성, 배경 제거에 쓰는 AI 모델은 설정(Settings)에서 한 번 내려받습니다. 그다음부터는 인터넷 없이도 동작합니다.'
      },
      {
        title: '영상 편집하고 내보내기',
        body: '영상을 끌어다 놓고 자르면 됩니다. 자동 자막, 음성 분리(목소리와 음악/잡음 나누기), 배경 제거, 크로마키, 키프레임, 100개 이상의 효과와 전환을 쓸 수 있습니다.\n내보내기는 H.264, HEVC, AV1 형식으로 최대 4K 60fps까지 됩니다. 워터마크는 붙지 않습니다.'
      },
      {
        title: 'Claude Code에 MCP 서버 연결',
        body: '앱 안에 MCP 서버가 들어 있어 따로 설치할 것이 없습니다. 터미널에서 아래 명령으로 Claude Code에 연결합니다(macOS 경로 예시).\nWindows는 경로를 C:\\Users\\<사용자 이름>\\AppData\\Local\\Programs\\Concat\\concat.exe(모든 사용자용 설치나 .msi는 C:\\Program Files\\Concat\\concat.exe)로, Linux(.deb, .rpm)는 /usr/bin/concat으로 바꿉니다.',
        code: 'claude mcp add concat -- /Applications/Concat.app/Contents/MacOS/concat --mcp',
        link: { label: 'Concat MCP 설정 문서 바로가기', url: 'https://github.com/jub0t/Concat/blob/main/docs/MCP.md' }
      },
      {
        title: 'MCP 이름을 붙여 편집 요청',
        body: 'Claude Code에서 "concat MCP로"처럼 이름을 붙여 요청합니다. 다른 도구가 많이 연결되어 있으면 이름이 없는 요청에는 Concat을 쓰지 않을 수 있습니다.\n에이전트는 프로젝트 만들기, 영상 불러오기, 자르기, 자막과 제목 넣기, 효과, 내보내기까지 할 수 있습니다.',
        code: 'concat MCP로 새 프로젝트를 만들고 바탕화면의 interview.mp4를 불러와서 앞뒤 3초를 잘라내고, 자막을 넣은 뒤 1080p MP4로 내보내 줘. 작업이 끝나면 미리보기 프레임 한 장을 보여 줘.'
      }
    ],
    tips: [
      '아직 베타 버전이라 다듬어지지 않은 부분이 있을 수 있습니다. 문제를 찾으면 GitHub Issues에 알려 달라고 안내되어 있습니다.',
      '에이전트는 자기 프로젝트를 따로 만들어 편집합니다. 앱 창에 열어 둔 프로젝트는 건드리지 않고, 파일은 내 사용자 폴더 안에만 씁니다.',
      '앱을 켜 둔 채 에이전트를 쓰려면 앱의 Settings > Automation > Scripts and apps를 켭니다. 꺼져 있으면 창 없이 따로 실행됩니다.',
      '텍스트를 음성으로 바꾸기(TTS)와 목소리 복제는 데스크톱 버전에서 됩니다.',
      'AGPL-3.0 오픈소스입니다. 쇼츠, 릴스, 틱톡, 유튜브 영상, 튜토리얼, 팟캐스트 클립 편집에 맞춰져 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'ppt-production-rules',
    kind: 'prompt',
    categories: ['design', 'planning'],
    title: '실무용 Claude Code PPT 제작 규칙 프롬프트',
    keywords: [
      'PPT', '파워포인트', 'PowerPoint', '슬라이드', '프레젠테이션', '발표자료', '보고서 PPT', '실무', '제작 규칙', '규칙 목록', 'Claude Code',
      '도형', '이미지 한 장 금지', '구성 먼저', '목차', '핵심 메시지', '한 문장', '흐름도', '공정표', '그래프', '표', '레이아웃', '레이아웃 다양화', '20%',
      '글자 수', '220자', '400자', '글자 넘침', '자동 점검', '스크린샷', '로고', '가짜 화면', '구분선', '부제', '따옴표', '숫자 카드', '번호 표기', 'AI 티', 'AI slop'
    ],
    prompt: '[PPT 제작 규칙]\n- 이미지 한 장으로 만들지 않고 PowerPoint 도형과 글자로 구성, 이미지 생성은 그림과 도표에만 사용\n- 먼저 제목만 있는 전체 구성을 잡은 뒤 본문 내용 작성\n- 한 장마다 핵심 메시지를 한 문장으로 먼저 적고 그에 맞는 형태(흐름도, 공정표, 그래프, 표 등) 선택\n- 같은 레이아웃 형태는 전체의 20%를 넘지 않게 제한\n- 글자는 한 장 220자 이내, 표가 있는 페이지만 400자 이내\n- 표지와 구분 페이지를 제외하면 그림, 사진, 로고, 그래프 중 하나는 반드시 포함\n- 글자와 표만 있는 페이지는 3장 연속 금지\n- 번호는 01, 02처럼 앞에 0을 붙이지 않음\n- 왼쪽 세로선이나 불필요한 구분선 금지\n- 제목 바로 아래 같은 말을 풀어 쓴 한 줄 부제 금지\n- 강조용 따옴표 금지\n- 큰 숫자 카드만 가로로 나열하는 페이지 금지\n- 화면과 로고는 미리 모아둔 실제 스크린샷과 로고 사용, 상자나 선으로 가짜 화면 그리기 금지\n- 완성 후 글자 넘침과 글자 수를 자동 점검해 오류 0건이 될 때까지 수정\n- 수정 요청을 받으면 같은 실수를 반복하지 않도록 이 규칙 목록에 한 줄 추가',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'logo-letter-product',
    kind: 'prompt',
    categories: ['design', 'image-gen'],
    title: '로고용 프롬프트',
    summary: '브랜드 이름 속 한 글자를 파는 제품 모양으로 바꿔 로고를 만드는 프롬프트',
    keywords: [
      '로고', '디자인', '로고 디자인', 'logo', 'logo design', '브랜드 로고', '브랜딩', 'BI', '워드마크', 'wordmark', '레터링', '타이포 로고', '타이포그래피',
      '글자 모양', '제품 모양', '한 글자', '글자 바꾸기', '심볼', '로고 프롬프트', '이미지 생성', '가게 로고', '상호', '간판', '스티커'
    ],
    prompt: '이름 속 한 글자를 제품 모양으로 바꿔줘',
    steps: [
      {
        title: '참고 이미지 1: 스티커형 브랜드 로고',
        body: '과자 브랜드 kriks는 i의 점을 쿠키로, 출판사 dora는 글자 위를 펼친 책과 잎으로 바꿨습니다.',
        image: 'images/logo-letter-product/step1.webp'
      },
      {
        title: '참고 이미지 2: CORKS FRESH MARKET',
        body: 'CORKS의 O를 병 모양으로 바꿨습니다.',
        image: 'images/logo-letter-product/step2.png'
      },
      {
        title: '참고 이미지 3: 마켓, 농장, 빵집',
        body: 'CHRISTMAS MARKET의 A를 초가 든 등으로, FARM의 A 안쪽을 우유병으로, 한글 빵의 ㅇ을 식빵 모양으로 바꿨습니다.',
        image: 'images/logo-letter-product/step3.png'
      }
    ],
    tips: [
      '브랜드 이름과 파는 제품을 함께 적고, 바꿀 글자까지 정해 주면 결과가 더 안정적입니다. 예: "CORKS의 O를 와인병 모양으로 바꿔줘"',
      '참고 이미지의 출처 표기는 @nono_ai_archive입니다(이미지 안 표기 기준).'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'korean-privacy-terms',
    kind: 'skill',
    categories: ['planning'],
    title: '한국 법령 기반 약관 생성',
    summary: '몇 가지 질문에 답하면 한국 법령에 맞는 개인정보처리방침, 이용약관, 동의 모달을 Next.js 프로젝트에 만들어 주는 스킬',
    keywords: [
      '개인정보처리방침', '이용약관', '개인정보보호',
      '개인정보 처리방침', '약관', '약관 생성', '약관 자동 생성', '서비스 약관', '쇼핑몰 약관', '회원가입 약관', '동의서', '회원가입 동의', '동의 모달', '쿠키 배너', '쿠키 동의',
      'privacy policy', 'terms of service', '개인정보보호법', 'PIPA', '약관규제법', '전자상거래법', 'GDPR', 'CCPA', 'APPI', '법령', '법률', '컴플라이언스',
      'korean-privacy-terms', 'privacy-terms', 'privacy-kr', '스페시아이', 'kimlawtech', 'Next.js', 'Claude Code'
    ],
    source: { label: 'kimlawtech/korean-privacy-terms', url: 'https://github.com/kimlawtech/korean-privacy-terms' },
    group: 'kimlawtech/korean-privacy-terms',
    prerequisites: [
      'Claude Code와 Git이 설치되어 있어야 합니다.',
      '결과물을 넣을 Next.js 13 이상(App Router 권장) + Tailwind CSS 프로젝트. shadcn/ui와 MDX는 없으면 자동으로 설치해 줍니다.'
    ],
    steps: [
      {
        title: '스킬 설치',
        body: '터미널에서 아래 명령을 차례로 실행합니다. 저장소를 받은 뒤 하위 스킬 7개(privacy-terms, privacy-kr 등)를 Claude Code에 등록합니다.\nWindows는 Git Bash에서 실행합니다.',
        code: 'mkdir -p ~/.claude/skills\ncd ~/.claude/skills\ngit clone https://github.com/kimlawtech/korean-privacy-terms.git\nfor s in privacy-terms privacy-kr privacy-eu privacy-us privacy-jp privacy-global privacy-global-jp; do\n  ln -sf ~/.claude/skills/korean-privacy-terms/skills/$s ~/.claude/skills/$s\ndone'
      },
      {
        title: '한국 서비스면 privacy-kr로 바로 시작',
        body: 'Next.js 프로젝트 폴더에서 Claude Code를 열고 스킬 이름을 붙여 요청합니다. 다른 스킬이 많이 설치되어 있으면 이름이 없는 요청에는 이 스킬이 쓰이지 않을 수 있습니다.',
        code: '/privacy-kr 이 프로젝트에 개인정보처리방침과 이용약관 페이지를 만들어줘'
      },
      {
        title: '대상 국가가 여러 곳이면 privacy-terms로 시작',
        body: '진입점 스킬을 부르면 번호 메뉴가 나오고, 고른 번호에 맞는 하위 스킬로 넘어갑니다. 한국+EU는 privacy-global, 한국+일본은 privacy-global-jp, EU만은 privacy-eu, 미국만은 privacy-us, 일본만은 privacy-jp입니다.',
        code: '/privacy-terms'
      },
      {
        title: '인터뷰에 답하기',
        body: '처음 3문항(대상 사용자, 해외 주력 지역, 운영 주체 소재지)으로 적용할 법과 언어가 정해지고, 그다음에는 필요한 질문만 이어집니다. 평균 10분 안에 끝난다고 안내되어 있습니다.'
      },
      {
        title: '결과 확인과 변호사 검토',
        body: '처리방침, 약관 페이지(예: /privacy, /terms)와 회원가입 동의 모달, 쿠키 동의 배너 같은 컴포넌트가 프로젝트에 들어갑니다.\n만들어진 문서는 참고용 초안이라 실제 서비스에 쓰기 전에 변호사 검토를 받으라고 원본에 명시되어 있습니다.'
      }
    ],
    tips: [
      '서비스 유형(SaaS, 쇼핑몰, 커뮤니티, 블로그, 핀테크, AI 서비스)에 따라 조항이 달라집니다.',
      '14세 미만, AI 자동화 결정, 해외사업자, 맞춤형 광고, 민감정보, 전송요구권 섹션은 해당할 때만 만들어집니다.',
      '개인정보 처리방침 작성지침(2025.4.21)과 개정 개인정보보호법(2026.3 공포, 2026.9.11 시행)을 반영했다고 안내되어 있습니다.',
      '"쿠키 배너 추가해줘", "회원가입 동의 모달 설치해줘"처럼 필요한 부분만 따로 요청할 수도 있습니다.',
      'OpenAI Codex CLI에도 같은 방식으로 설치할 수 있습니다(경로만 ~/.codex/skills/).'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'motionsites-web-builder',
    kind: 'skill',
    categories: ['design'],
    title: 'AI 생성 디자인 개선 스킬',
    summary: '흔한 AI 레이아웃 대신 실제 완성 디자인을 골라 내 브랜드로 바꾸고, 스크린샷으로 확인해 고치는 랜딩 페이지 스킬',
    keywords: [
      '랜딩 페이지', '배경 영상', 'UI',
      '랜딩페이지', 'landing page', '히어로', 'hero section', '히어로 영상', '배경 동영상', 'background video', '영상 배경', '웹사이트', '홈페이지', '포트폴리오', '리디자인', '웹 디자인',
      'AI 디자인 개선', 'AI 티', 'AI slop', '어워드', '시네마틱', '모션', '애니메이션', '리퀴드 글래스', 'Three.js', '3D', '스크롤 인터랙션',
      'MotionSites', '모션사이트', 'motionsites-web-builder', 'Lovable', 'Bolt', 'v0', 'Cursor', '프롬프트', 'Claude Code'
    ],
    source: { label: 'Motionsites-AI/claude-skill', url: 'https://github.com/Motionsites-AI/claude-skill' },
    group: 'Motionsites-AI/claude-skill',
    prerequisites: [
      'Claude Code, 또는 코드 실행을 켠 Claude.ai/Claude 데스크톱',
      '선택: 결과를 스크린샷으로 보고 고치는 단계는 Playwright가 있으면 가장 잘 동작합니다(Python 필요).'
    ],
    steps: [
      {
        title: '플러그인 설치 (Claude Code)',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력합니다.\nGitHub SSH 키가 없어 첫 줄이 실패하면 /plugin marketplace add https://github.com/Motionsites-AI/claude-skill.git 으로 바꿔 입력합니다.',
        code: '/plugin marketplace add Motionsites-AI/claude-skill\n/plugin install motionsites-web-builder@motionsites'
      },
      {
        title: 'Claude.ai나 데스크톱 앱에서 쓰려면',
        link: { label: '최신 릴리스 바로가기', url: 'https://github.com/Motionsites-AI/claude-skill/releases/latest' },
        body: '최신 릴리스에서 motionsites-web-builder.zip을 받은 뒤, Claude에서 Customize → Skills → + → Create skill → Upload a skill로 올리고 스킬을 켭니다. 설정(Settings → Capabilities)에서 코드 실행이 켜져 있어야 합니다.'
      },
      {
        title: '선택: 스크린샷 확인 도구 설치',
        body: '스킬이 만든 화면을 직접 찍어 보고 고치는 단계에 씁니다. 터미널에서 실행합니다.',
        code: 'pip install playwright && python -m playwright install chromium'
      },
      {
        title: '스킬 이름을 붙여 요청',
        body: '만들 페이지와 분위기를 적고 스킬 이름을 붙여 요청합니다. 다른 디자인 스킬이 많이 설치되어 있으면 이름이 없는 요청에는 이 스킬이 쓰이지 않을 수 있습니다.\n기존 프로젝트(React, Next, Vite 등) 안에서는 그 구조에 맞춰 만들고, 프로젝트가 없으면 어디서나 열리는 index.html 하나로 만듭니다.',
        code: 'motionsites-web-builder 스킬로 수면 측정 반지 브랜드의 랜딩 페이지 히어로를 만들어줘. 분위기는 차분하고 고급스럽게, 배경은 어두운 영상으로.'
      },
      {
        title: '이미 만든 페이지 개선',
        body: '지금 사이트를 보여 주고 다듬어 달라고 하면, 어울리는 디자인 하나를 골라 그 구조와 모션을 가져오고 문구, 색, 이미지는 내 브랜드에 맞게 바꿉니다. 마지막에 스크린샷을 보고 어색한 부분을 한 번 고칩니다.',
        code: 'motionsites-web-builder 스킬로 지금 이 프로젝트의 메인 페이지를 수상작 수준으로 다듬어줘. 어떤 디자인을 참고했는지 알려줘.'
      }
    ],
    tips: [
      '엄선한 디자인 16개, 무료 히어로 배경 영상 76개, 코드가 포함된 기법 55개 이상(리퀴드 글래스, 단어별 블러 제목, 스크롤 스토리, Three.js 3D 등)이 들어 있습니다.',
      '코드 대신 Lovable, Bolt, v0, Cursor 등에 붙여 넣을 프롬프트를 달라고 할 수도 있습니다. 예: "Lovable 프롬프트로 써줘"',
      '스킬에 든 디자인과 영상은 무료 샘플입니다. 전체 라이브러리와 MotionSites MCP는 유료 플랜(MotionSites Unlimited)입니다.',
      '스킬 안내문과 코드는 MIT, 예시 프롬프트와 영상은 MotionSites 저작물이며 이 스킬로 만드는 사이트에는 쓸 수 있다고 안내되어 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'scrolltide',
    kind: 'site',
    categories: ['design'],
    title: 'UI 인사이트용 사이트',
    summary: '스크롤에 따라 움직이는 웹사이트 템플릿, 컴포넌트, 셰이더 배경을 모아 보고 AI용 프롬프트로 복사하는 라이브러리',
    keywords: [
      '인터랙션', '홈페이지', '디자인',
      'Scrolltide', '스크롤타이드', 'UI 인사이트', 'UI 레퍼런스', '웹 디자인 레퍼런스', '인터랙티브', 'interaction', '스크롤 인터랙션', '스크롤 애니메이션', 'scroll-driven', '모션',
      '랜딩페이지', '랜딩 페이지', '히어로', 'hero section', '포트폴리오', '쇼핑몰', '3D 웹사이트', 'Three.js', 'WebGL', 'GSAP', '셰이더', 'shader', '배경 애니메이션',
      '컴포넌트', '버튼', '카드', '푸터', '가격표', '대시보드', 'UI 화면', '웹사이트 프롬프트', '템플릿', 'Claude', 'Cursor', 'v0'
    ],
    source: { label: 'scrolltide.co', url: 'https://www.scrolltide.co/' },
    prerequisites: [
      '웹 브라우저만 있으면 둘러볼 수 있습니다.',
      '템플릿 177개 중 8개는 무료이고, 나머지 프롬프트를 복사하려면 유료 플랜이 필요합니다.'
    ],
    steps: [
      {
        title: '라이브러리 둘러보기',
        link: { label: 'Scrolltide 바로가기', url: 'https://www.scrolltide.co/' },
        body: '메인 화면에서 종류별 묶음을 훑어봅니다. 템플릿(랜딩 페이지, 히어로, 포트폴리오, 쇼핑몰, 3D 웹사이트), 컴포넌트(버튼, 카드, 내비게이션, 입력창, 로딩), 셰이더 배경, 섹션(기능 소개, 가격표, 문의, 푸터), 앱 화면(대시보드 등)이 나뉘어 있습니다.\n카드의 Preview로 움직임을 보고 인터랙션 아이디어를 얻습니다.'
      },
      {
        title: '템플릿 설명에서 연출 읽기',
        body: '템플릿 페이지마다 스크롤하면 무엇이 어떻게 움직이는지 한 문단으로 적혀 있고, 쓰인 기술(react, threejs, webgl 등)이 태그로 붙어 있습니다. 유료 템플릿도 이 설명은 볼 수 있어 인터랙션 아이디어를 모으기 좋습니다.'
      },
      {
        title: '무료 템플릿 프롬프트 복사',
        link: { label: '무료 템플릿 바로가기', url: 'https://www.scrolltide.co/free' },
        body: '무료 템플릿 8개(Otis, SELENE, NAÏADE, Glacier, Fluxora, Visor, Monsoon, Aurora)는 템플릿 페이지의 Copy the prompt 버튼으로 프롬프트를 복사할 수 있습니다.'
      },
      {
        title: 'Claude Code에 붙여 넣기',
        body: '복사한 프롬프트를 Claude Code(또는 Cursor, v0)에 붙여 넣고, 문구와 배경 영상을 내 브랜드에 맞게 바꿔 달라고 덧붙입니다.',
        code: '아래 프롬프트로 히어로 섹션을 만들어줘. 브랜드 이름과 문구는 우리 서비스에 맞게 바꾸고, 배경 영상은 자리만 잡아 둬.\n\n(여기에 복사한 프롬프트 붙여 넣기)'
      }
    ],
    tips: [
      '유료 플랜은 월간($39, 주당 새 템플릿 10개 제한), 연간($144), 평생($299, 1회 결제)이 있고 환불이 안 된다고 안내되어 있습니다(2026-12-06 확인). 3D, 앱 화면, 셰이더 배경, MCP는 연간과 평생 플랜에만 들어 있습니다.',
      '매주 금요일 새 템플릿이 올라옵니다.',
      '무료 템플릿 안내에는 배경 영상을 가장 먼저 바꾸라고 적혀 있습니다. 흔한 스톡 영상을 쓰면 나머지 연출이 살지 않는다는 이유입니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'ming-design-layer',
    kind: 'site',
    categories: ['design', 'image-gen'],
    title: '사진 요소 분리',
    summary: '포스터, 제품 사진, 캐릭터 그림을 올리면 요소별로 따로 고칠 수 있는 투명 PNG 레이어로 나눠 주는 무료 웹 도구',
    keywords: [
      '디자인', 'UI',
      '사진 요소 분리', '요소 분리', '레이어 분리', '레이어 나누기', '이미지 분해', 'layer decomposition', 'RGBA', '투명 PNG', '투명 배경', '누끼', '배경 제거', '오브젝트 분리',
      'PSD', '포토샵 레이어', '편집 가능한 레이어', '포스터', '제품 사진', '캐릭터', '캐릭터 리깅', '파츠 분리', '바운딩 박스',
      'Ming Image', 'Ming Layer Studio', 'Design-Layer', 'inclusionAI', 'Hugging Face', '허깅페이스', 'Space', 'AI 이미지'
    ],
    source: { label: 'Hugging Face Space', url: 'https://huggingface.co/spaces/inclusionAI/Ming-Image-0.2-Design-Layer' },
    prerequisites: [
      '웹 브라우저만 있으면 됩니다. 설치는 필요 없습니다.',
      'Hugging Face의 무료 GPU(ZeroGPU)에서 돌아가서, 사람이 몰리면 기다리거나 사용량 제한에 걸릴 수 있습니다.'
    ],
    steps: [
      {
        title: 'Space 열기',
        link: { label: 'Ming Layer Studio 바로가기', url: 'https://huggingface.co/spaces/inclusionAI/Ming-Image-0.2-Design-Layer' },
        body: 'Hugging Face Space 페이지를 엽니다. 화면 이름은 Ming Layer Studio입니다.\n처음이면 오른쪽 STARTING POINTS의 예시(크리스마스 포스터 디자인 레이어, 캐릭터 11개 파츠, 바운딩 박스)를 눌러 어떻게 나뉘는지 먼저 봅니다.'
      },
      {
        title: '이미지 올리기',
        body: 'INPUT IMAGE에 PNG, JPEG, WebP 파일을 끌어다 놓습니다. 긴 쪽이 1600px보다 크면 줄여서 처리하고, 결과는 원본 비율을 유지합니다.'
      },
      {
        title: '레이어 수와 설명 정하기',
        body: 'LAYER SPECIFICATION을 비워 두면 레이어 수(1~12, 기본 5)만큼 알아서 나눕니다.\n원하는 요소가 있으면 레이어마다 무엇을 뽑을지 적습니다. 이때는 설명 안의 Number of layers: 줄이 레이어 수를 정합니다. 영역을 직접 지정하려면 0~999 좌표의 바운딩 박스를 씁니다.'
      },
      {
        title: '품질 설정하고 실행',
        body: 'Working resolution은 512(가장 빠름) 또는 1024(고품질) 중에 고릅니다. 나머지는 권장값(12 steps, CFG 2.0) 그대로 두고 Decompose into layers를 누릅니다.'
      },
      {
        title: '레이어 내려받기',
        body: '결과 화면의 LAYERS에서 레이어마다 투명 배경 PNG로 내려받습니다. 피그마나 포토샵에 겹쳐 놓고 요소별로 옮기거나 고칠 수 있습니다. 이전 결과는 HISTORY에 남습니다.'
      }
    ],
    tips: [
      '포스터를 다시 편집하거나, 캐릭터 그림을 팔, 다리, 얼굴처럼 앞뒤 순서대로 나눠 움직이는 데(리깅) 쓰기 좋습니다.',
      '상단 Workflow 탭에서는 같은 기능을 노드 방식 화면으로 쓸 수 있습니다.',
      '같은 결과를 다시 얻으려면 Seed의 무작위 옵션을 끄고 숫자를 고정합니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'android-phone-agent',
    kind: 'prompt',
    categories: ['planning'],
    title: 'AI 자동화',
    summary: '안 쓰는 안드로이드 폰을 PC에 USB로 연결해, AI 에이전트가 ADB로 폰 앱을 직접 확인하고 누르게 하는 방법과 작업 지침',
    keywords: [
      '피클',
      'AI 자동화', '자동화', '폰 자동화', '모바일 자동화', '앱 자동화', '휴대폰 조작', '폰 연결', '안드로이드', 'Android', '공기계', '안 쓰는 폰',
      'ADB', 'adb devices', 'Android Debug Bridge', 'SDK Platform-Tools', '플랫폼 도구', 'USB 디버깅', '개발자 옵션', '빌드번호',
      '에이전트', 'AI 에이전트', 'Claude Code', '작업 지침', '안전 수칙', '앱 조회', '초안 작성', '쿠팡', '네이버', '카카오', '틱톡'
    ],
    prompt: '[폰 연결 앱 작업 지침]\n\n연결\nPC에 USB로 연결된 안드로이드 폰을 ADB로 조작한다.\n화면 미러링 창은 띄우지 않고, 화면 구조와 캡처로 상태를 확인한 뒤 누른다.\n\n작업 순서\nadb devices로 폰 연결과 화면 잠금 해제부터 확인한다.\n요청받은 앱을 열고 지금 화면이 뭔지 먼저 확인한다.\n요청받은 것(조회, 초안 작성, 목록 확인)만 한다.\n확인용 캡처는 임시 폴더에만 저장하고, 작업 끝나면 지웠는지 알려준다.\n\n절대 금지\n내 허락 없이 메시지 전송, 글 발행, 댓글, 신청 취소, 결제, 개인정보 변경을 하지 않는다.\n비밀번호, 인증번호, 대화 내용은 밖으로 보내거나 다른 파일에 적지 않는다.\n같은 조작이 2번 연속 실패하면 다시 시도하지 말고, 지금 화면과 이유를 알려주고 멈춘다.',
    steps: [
      {
        title: '개발자 옵션 켜기',
        body: '폰의 설정 → 휴대전화 정보 → 빌드번호를 7번 연달아 누릅니다. 기종에 따라 빌드번호가 "소프트웨어 정보" 안에 있을 수 있습니다.'
      },
      {
        title: 'USB 디버깅 켜기',
        body: '설정에 새로 생긴 개발자 옵션에 들어가 USB 디버깅을 켭니다.'
      },
      {
        title: 'PC에 ADB 설치',
        link: { label: 'SDK Platform-Tools 다운로드 바로가기', url: 'https://developer.android.com/tools/releases/platform-tools?hl=ko' },
        body: 'ADB는 구글이 만든 폰 연결 도구입니다. 공식 페이지에서 내 PC(Windows, Mac)용 SDK Platform-Tools zip을 받아 압축을 풉니다.\n설치가 어려우면 에이전트에게 맡겨도 됩니다.',
        code: 'ADB 없으면 설치해 줘'
      },
      {
        title: 'USB로 연결하고 허용',
        body: '폰을 USB로 PC에 꽂고, 폰 화면에 뜨는 USB 디버깅 "허용"을 누릅니다. 화면 미러링 프로그램은 필요 없습니다. 에이전트가 폰 화면의 구조를 글자로 읽고 누릅니다.'
      },
      {
        title: '지침 붙여 넣고 연결 확인',
        body: '위의 프롬프트(폰 연결 앱 작업 지침)를 쓰던 에이전트에 그대로 붙여 넣은 뒤 아래처럼 물어봅니다. 기기가 보이면 준비 끝입니다.',
        code: '폰 연결됐는지 확인해 줘'
      },
      {
        title: '"폰으로" 작업 맡기기',
        body: '원래 쓰던 요청 끝에 "폰으로 해줘"를 붙이면 에이전트가 PC 대신 폰 앱에서 작업합니다. 같은 방식으로 다른 앱도 쓸 수 있습니다.',
        code: '폰으로 해줘. 쿠팡 앱에서 장바구니 목록만 확인해서 상품명과 가격을 정리해 줘.'
      }
    ],
    tips: [
      '무작정 자동 클릭을 돌리면 앱에서 제재를 받을 수 있습니다. 조회와 초안 작성까지만 맡기고, 전송, 발행, 결제는 꼭 직접 확인한 뒤에 하세요.',
      '각 앱의 이용약관이 자동화를 금지하는지 먼저 확인하세요. 앱이 자동화를 막는 방식은 언제든 바뀔 수 있습니다.',
      '작업이 끝나면 확인용 캡처를 지웠는지 에이전트에게 다시 물어보세요.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'rederive',
    kind: 'skill',
    categories: ['planning'],
    title: 'AI가 작성한 코드 리뷰',
    summary: '코드를 설명해 주는 대신, 각 부분을 어떻게 만들지 질문해서 내가 직접 정답(설계 이유)을 찾게 하는 스킬',
    keywords: [
      '개발자', '코드 리뷰',
      'rederive', '리디라이브', 'code review', 'AI가 짠 코드', 'AI가 작성한 코드', '코드 이해', '코드 설명', '설계 결정', '설계 이유', '아키텍처 이해',
      '면접', '기술 면접', '코딩 면접', '포트폴리오 설명', '코드베이스 학습', '오픈소스 공부', '질문으로 배우기', '소크라테스식 질문', '학습', '공부',
      'Claude Code', 'Codex', 'Cursor', 'npx skills'
    ],
    source: { label: 'EricJujianZou/rederive', url: 'https://github.com/EricJujianZou/rederive' },
    group: 'EricJujianZou/rederive',
    prerequisites: [
      'Claude Code(또는 Codex, Cursor 등 스킬을 지원하는 코딩 에이전트)',
      'git, bash, python3. 설치 명령에 npx를 쓰므로 Node.js도 필요합니다.'
    ],
    steps: [
      {
        title: '스킬 설치',
        body: '프로젝트 폴더의 터미널에서 실행합니다. 프로젝트에 있는 에이전트 폴더마다 스킬이 들어갑니다. 모든 프로젝트에서 쓰려면 끝에 -g를 붙입니다.',
        code: 'npx skills add EricJujianZou/rederive'
      },
      {
        title: '또는 Claude Code 플러그인으로 설치',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력해도 됩니다.',
        code: '/plugin marketplace add EricJujianZou/rederive\n/plugin install rederive@rederive'
      },
      {
        title: '/rederive로 시작',
        body: '스킬 이름으로 바로 부릅니다. 다른 스킬이 많으면 이름 없는 요청에는 쓰이지 않을 수 있어서, 항상 /rederive로 시작합니다.\n지금 폴더의 저장소, 다른 폴더, GitHub 주소 모두 됩니다. 주소를 주면 현재 폴더에 받아 옵니다.',
        code: '/rederive\n/rederive ~/code/myapp\n/rederive https://github.com/expressjs/express'
      },
      {
        title: '질문에 답하며 설계를 다시 찾기',
        body: '내 저장소면 왜 만들었는지부터 묻고, 남의 저장소면 원래 풀려던 문제를 내고 어떻게 풀지 묻습니다. 그동안 뒤에서 코드와 커밋을 읽어 만드는 순서대로 5~10개 문제를 준비합니다.\n막히면 "모르겠어", "건너뛸래", "처음부터 다시"처럼 편하게 말하면 됩니다. 막히면 선택지를 좁혀 주고, 두 번 연속 틀리면 문제를 그림으로 그려 주겠다고 제안합니다.'
      },
      {
        title: '실제 코드 위치 확인',
        body: '문제 하나가 끝날 때마다 그 설계가 들어 있는 파일, 함수, 커밋을 읽을 순서대로 알려 줍니다. 코드는 보여 주지 않으니 직접 열어 읽습니다.'
      }
    ],
    tips: [
      '정답이 담긴 .rederive/map.md는 끝날 때까지 열지 마세요.',
      '어디서 막혔고 무엇을 혼자 알아냈는지 .rederive/log.md에 남습니다. 끝나고 읽으면 더 연습할 부분이 보입니다.',
      'AI로 만든 프로젝트를 면접이나 회사에서 설명해야 할 때, 또는 공부하고 싶은 오픈소스를 이해할 때 쓰기 좋습니다.',
      '.rederive/ 폴더는 git 커밋에 섞이지 않고, 모든 내용이 내 컴퓨터에만 남습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'prompt-symbols',
    kind: 'tip',
    categories: ['planning', 'design', 'video', 'image-gen'],
    title: 'AI 요청 기호',
    summary: '#, <>, [], - 기호로 AI에게 보내는 요청의 구분, 예시, 선택지, 나열을 알아보기 쉽게 표시하는 방법',
    keywords: [
      'AI 요청 기호', '프롬프트 기호', '프롬프트 작성법', '프롬프트 구조', '요청 잘하는 법', '기호', '특수문자', '마크다운', 'markdown',
      '#', '<>', '[]', '-', '샵', '꺾쇠', '대괄호', '하이픈', '구분', '예시', '본보기', '선택지', '후보', '나열', '목록',
      'XML 태그', 'XML tags', 'Claude', 'ChatGPT', 'Claude Code'
    ],
    steps: [
      {
        title: '# 이야기의 구분',
        body: '"여기서부터 다른 이야기"라는 걸 AI가 이해하기 쉽게 합니다.',
        code: '# 배경\n신규 카페 오픈 홍보 글이 필요해.\n\n# 요청\n인스타그램용 글 3개를 써 줘.'
      },
      {
        title: '<> 문장을 감싸기',
        body: '본보기가 되는 문장과 요청을 구분합니다.',
        code: '아래 문장의 말투를 참고해 줘.\n<오늘도 한 잔의 여유를 드릴게요.>'
      },
      {
        title: '[] 고를 후보',
        body: '선택지나 범위를 모아서 전달합니다.',
        code: '분위기는 [따뜻함, 미니멀, 빈티지] 중에서 골라 줘.'
      },
      {
        title: '- 나열하기',
        body: '조건이나 절차가 빠지는 일이 줄어듭니다.',
        code: '- 매장 위치 넣기\n- 오픈 날짜 넣기\n- 마지막 줄에 해시태그 5개'
      }
    ],
    tips: [
      '기호는 정해진 문법이 아니라 AI가 내용을 나눠 읽게 돕는 표시입니다. 한 요청 안에서는 같은 기호를 같은 뜻으로만 쓰세요.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'memory-cleanup',
    kind: 'prompt',
    categories: ['planning'],
    title: '컨텍스트 정리용 프롬프트',
    keywords: [
      '웹 메모리 정리', '웹 메모리', '컨텍스트 정리', '컨텍스트', 'context', '메모리 정리', '메모리', 'memory', '기억 정리', '메모리 삭제', '오래된 메모리', '충돌', '중복', '정리',
      'Claude 메모리', 'ChatGPT 메모리', 'Claude Code', 'CLAUDE.md', '맞춤 설정', '대청소'
    ],
    prompt: '내 메모리에 저장된 내용 전부 확인해서, 너무 오래됐거나 지금 상황과 안 맞고 쓸데없는 메모리, 서로 충돌하는 내용은 싹 조사해서 지워줘. 지우기 전에 목록부터 보여줘.',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'stuck-summary',
    kind: 'prompt',
    categories: ['planning'],
    title: '작업이 막힐 경우',
    keywords: [
      '작업이 막힐 경우', '막힐 때', '막혔을 때', '작업 정리', '진행 상황 정리', '중간 정리', '요약', '5줄 요약', '확정된 내용', '남은 할 일', '할 일 정리', 'TODO',
      '대화가 길어질 때', '컨텍스트 정리', '새 대화', '인수인계', '헛돌 때', 'Claude', 'Claude Code', 'ChatGPT'
    ],
    prompt: '지금까지 확정된 내용과 남은 할 일만 5줄로 요약해 줘.',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'claude-config-audit',
    kind: 'prompt',
    categories: ['planning'],
    title: '전수조사 프롬프트',
    keywords: [
      '전수조사', '전수 조사', '설정 정리', '지침 정리', '규칙 정리', '메모리 정리', '자동 메모리', 'auto memory', '컨텍스트 정리', '토큰 절약', '토큰 다이어트',
      'CLAUDE.md', 'AGENTS.md', '스킬', 'skills', '낡은 규칙', '만료된 규칙', '충돌', '중복', '통합', '장황한 내용', '최적화', '대청소',
      'Claude Code', 'Codex', '프로젝트 설정'
    ],
    prompt: '이 프로젝트의 CLAUDE.md, AGENTS.md, 스킬, 그리고 모든 자동 메모리 파일(~/.claude/projects/*/memory/ 포함)을 전수조사해 줘.\n1. 현재 코드베이스와 안 맞거나 만료된 낡은 규칙\n2. 서로 충돌하거나 중복되는 지침\n3. 불필요하게 토큰만 잡아먹는 장황한 내용\n이걸 전부 찾아서 삭제, 통합할 목록을 먼저 보고하고, 핵심만 남긴 깔끔한 구조로 최적화해 줘.',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'scrolltide-ai-studio',
    kind: 'skill',
    categories: ['design'],
    title: '스크롤 사이트 UI',
    summary: '스크롤하면 카메라가 움직이고, 장면이 갈라지고, 길이 그려지는 웹사이트를 실제 Scrolltide 완성작 코드에서 시작해 만들어 주는 무료 스킬',
    keywords: [
      '랜딩 페이지', '인터랙티브', '웹 디자인', '사이트',
      '스크롤 사이트', '스크롤 사이트 UI', '스크롤 인터랙티브', '스크롤 인터랙션', '스크롤 애니메이션', 'scroll animation', 'scroll-driven', '인터랙션', 'interactive', '랜딩페이지', 'landing page',
      '패럴랙스', 'parallax', '스크롤 필름', '프레임 시퀀스', '경로 그리기', '히어로', '히어로 영상', 'WebGL', '웹사이트', '홈페이지', '포트폴리오', '쇼핑몰',
      'Scrolltide', '스크롤타이드', 'scrolltide-ai-studio', 'AI Studio', 'Lovable', 'Bolt', 'v0', 'Cursor', 'Claude Code', 'Playwright'
    ],
    source: { label: 'scrolltide/ai-studio-skill', url: 'https://github.com/scrolltide/ai-studio-skill' },
    group: 'scrolltide/ai-studio-skill',
    prerequisites: [
      'Claude Code, 또는 코드 실행을 켠 Claude.ai/Claude 데스크톱',
      '선택: 스크롤 구간별 스크린샷 확인에는 Node.js와 Playwright가 필요합니다.'
    ],
    steps: [
      {
        title: '플러그인 설치 (Claude Code)',
        body: 'Claude Code 메시지 창에 아래 두 줄을 한 줄씩 차례로 입력합니다. 다른 Scrolltide 스킬을 이미 설치했다면 첫 줄은 건너뜁니다(같은 마켓플레이스를 씁니다).',
        code: '/plugin marketplace add scrolltide/ai-studio-skill\n/plugin install ai-studio@scrolltide'
      },
      {
        title: 'Claude.ai나 데스크톱 앱에서 쓰려면',
        link: { label: 'scrolltide-ai-studio.zip 받기', url: 'https://github.com/scrolltide/ai-studio-skill/releases/latest/download/scrolltide-ai-studio.zip' },
        body: 'zip 파일을 받은 뒤 Claude에서 Customize → Skills → Upload a skill로 올립니다. 코드 실행이 켜져 있어야 합니다.'
      },
      {
        title: '선택: 스크린샷 확인 도구 설치',
        body: '프로젝트마다 한 번 실행합니다. 스킬이 스크롤 0, 25, 50, 75, 100% 지점을 PC와 휴대폰 화면으로 찍어 확인하는 데 씁니다.',
        code: 'npm i -D playwright && npx playwright install chromium'
      },
      {
        title: '스킬 이름을 붙여 요청',
        body: '무엇을 만들지와 스크롤할 때 일어날 장면 하나를 적고, 스킬 이름을 붙여 요청합니다. 다른 디자인 스킬이 많이 설치되어 있으면 이름이 없는 요청에는 이 스킬이 쓰이지 않을 수 있습니다.',
        code: 'scrolltide-ai-studio 스킬로 제네바 시계 공방 랜딩 페이지를 만들어줘. 스크롤하면 카메라가 작업대에서 시계 무브먼트 안으로 들어가게.'
      },
      {
        title: '결과 확인',
        body: '스킬은 무료 완성작 9개 중 가장 가까운 것을 골라 먼저 그대로 돌려 본 뒤, 문구, 색, 글꼴, 이미지를 내 것으로 바꿉니다. 스크롤 구간별 스크린샷을 보고 오류, 가로 스크롤, 글꼴, 영상 문제를 고친 다음, 결과 프로젝트와 배포 전에 바꿔야 할 것을 알려 줍니다.'
      }
    ],
    tips: [
      '무료 완성작 9개: NAÏADE(481프레임 스크롤 필름 쇼핑몰), SELENE(6겹 패럴랙스, 스스로 그려지는 경로), Otis(잡아당기는 WebGL 얼굴), Visor, Fluxora, Aurora, Monsoon, Glacier, Drop a Line(WebGL 문의 푸터)',
      '코드 대신 Lovable, Bolt, v0, Cursor, Windsurf에 붙여 넣을 프롬프트를 달라고 할 수도 있습니다.',
      '같은 회사의 무료 스킬이 더 있습니다: Components(인터랙티브 컴포넌트), Shaders(WebGL 배경), Sections(푸터, 가격표), UI(대시보드, 앱 화면)',
      '스킬 안내문과 코드는 MIT, 완성작과 그 에셋은 Scrolltide 저작물입니다. 내 사이트와 클라이언트 사이트에는 쓸 수 있지만 템플릿으로 다시 배포하면 안 됩니다.',
      '전체 라이브러리와 Scrolltide MCP는 유료 플랜입니다. 사이트 둘러보기는 "UI 인사이트용 사이트" 항목을 참고하세요.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'ui-size-hierarchy',
    kind: 'prompt',
    categories: ['design'],
    title: 'UI 중요도 분산',
    summary: '같은 요소라도 중요도에 따라 크기에 차이를 주면 시선이 흩어지지 않고 핵심에 모이는 디자인',
    keywords: [
      '포스터', '디자인',
      'UI 중요도 분산', '중요도', '위계', '시각적 위계', '정보 위계', 'visual hierarchy', '크기 차이', '크기 대비', '강약', '시선 집중', '시선 분산',
      '타이틀', '제목 크게', '사진 크게', '설명', '로고 작게', '레이아웃', '배치', '전단지', '메뉴판', '배너', '상세페이지', 'SNS 카드', '광고', 'UI'
    ],
    prompt: '타이틀+사진은 가장 크게\n설명은 조금 더 작게\n로고는 가장 작게',
    steps: [
      {
        title: '참고 이미지: 소금빵 포스터 전후 비교',
        body: '왼쪽(BEFORE)은 제목, 사진, 설명, 로고가 비슷한 크기라 시선이 흩어집니다. 오른쪽(AFTER)은 같은 요소로 ① 타이틀+사진을 가장 크게, ② 설명을 조금 더 작게, ③ 로고를 가장 작게 넣었습니다.',
        image: 'images/ui-size-hierarchy/step1.webp'
      }
    ],
    tips: [
      '요소를 바꾸지 않아도 크기 차이만으로 핵심 내용에 자연스럽게 시선이 모여 훨씬 깔끔해집니다.',
      'AI에게 포스터나 화면을 요청할 때 이 세 줄을 함께 붙이면, 모든 요소가 비슷한 크기로 나오는 것을 막을 수 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'east-asian-graphics-archive',
    kind: 'site',
    categories: ['design'],
    title: '그래픽 디자인 아카이빙 사이트',
    summary: '한국, 중국, 일본 등 동아시아 디자이너와 브랜드의 포스터, 패키지, 타이포그래피를 모아 둔 무료 그래픽 디자인 아카이브',
    keywords: [
      '그래픽 디자인 아카이빙', '그래픽 디자인', '디자인 아카이브', '아카이브', 'archive', 'East Asian Graphics Archive', 'EAGA', '동아시아 그래픽',
      '포스터', '포스터 레퍼런스', '패키지 디자인', '패키지', '타이포그래피', '한글 타이포', '한글 디자인', '편집 디자인', '전시 포스터', '연하장', '설날', '새해',
      '레퍼런스', '디자인 레퍼런스', '영감', 'inspiration', '한국 디자인', '중국 디자인', '일본 디자인', '대만 디자인', '디자이너', '디자인 스튜디오', '무드보드'
    ],
    source: { label: 'eastasiangraphicsarchive.com', url: 'https://eastasiangraphicsarchive.com/' },
    prerequisites: [
      '웹 브라우저만 있으면 됩니다. 가입 없이 볼 수 있습니다.',
      '사이트는 영어로 되어 있습니다. 작품 제목은 원래 언어(한글, 한자, 일본어)도 함께 적혀 있습니다.'
    ],
    steps: [
      {
        title: '아카이브 둘러보기',
        link: { label: 'East Asian Graphics Archive 바로가기', url: 'https://eastasiangraphicsarchive.com/' },
        body: '첫 화면에 작품이 이미지로 쭉 나열되고, 카드마다 작품명, 디자이너(연도), 지역이 적혀 있습니다.\n위쪽 Language Filter로 작품에 쓰인 언어(Chinese, English, Japanese, Korean, Thai, Vietnamese)별로 좁혀 봅니다. 한글 디자인만 보려면 Korean을 누릅니다.'
      },
      {
        title: '작품 상세 보기',
        body: '카드를 누르면 작품 설명, 제작 연도, 매체(디지털, 인쇄 등), 쓰인 언어, 지역이 나옵니다. View Source로 원래 출처에 갈 수 있고, Next로 다음 작품을 넘겨 봅니다.'
      },
      {
        title: '주제별 컬렉션 보기',
        link: { label: 'Collections 바로가기', url: 'https://eastasiangraphicsarchive.com/collections/' },
        body: '작품은 주제별 컬렉션으로 묶여 공개됩니다. 예를 들어 6번째 컬렉션 Tangible Delights(2025년 5월)는 과자, 음료, 생활용품 같은 동아시아 브랜드의 패키지를 모았습니다.'
      },
      {
        title: '디자이너, 스튜디오 찾기',
        link: { label: 'Creative Index 바로가기', url: 'https://eastasiangraphicsarchive.com/creative-index/' },
        body: 'Creative Index에서 디자이너, 디자인 스튜디오, 브랜드를 이름, 유형, 지역별 표로 볼 수 있습니다. 마음에 드는 작업을 한 사람의 다른 작품을 찾을 때 씁니다.'
      }
    ],
    tips: [
      '2023년에 시작한 아카이브로, 동아시아(주로 중국, 한국, 일본)와 그 디아스포라 디자이너의 현대 그래픽 작업을 모읍니다.',
      'About 페이지 아래 Resources에 다른 비서구권 디자인 아카이브(Adocs Korea, Gurafiku, Hong Kong Graphic Archive 등) 목록이 있어 레퍼런스를 더 넓히기 좋습니다.',
      '작품은 각 디자이너의 저작물입니다. 분위기와 구성을 참고하는 용도로 쓰고 그대로 베끼지 않는 편이 안전합니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'swarm-rebuild',
    kind: 'site',
    categories: ['design', 'video'],
    title: '멀티플레이어 커서가 화면 재구성',
    summary: '아무 웹페이지나 백지로 지운 뒤, 여러 명의 커서가 상자를 그리고 글자를 치며 화면을 다시 만들어 가는 모습을 보여 주는 크롬 확장 프로그램',
    keywords: [
      '크롬 확장', 'UI',
      '크롬 확장 프로그램', 'Chrome extension', '크롬', 'Chrome', 'Swarm Rebuild', '스웜 리빌드', '멀티플레이어 커서', '커서', 'cursor', '화면 재구성', '웹페이지 재구성',
      '디자인 과정', '빌드 애니메이션', '화면 녹화', '데모 영상', '포트폴리오 영상', 'SNS 영상', '쇼츠', '릴스', '웹사이트 소개', '웹 구조 교육', '피그마 느낌', '재미'
    ],
    source: { label: 'Chrome 웹 스토어', url: 'https://chromewebstore.google.com/detail/swarm-rebuild/aiphljhjngikffkplkdikhbiiaolhfeo' },
    prerequisites: [
      'Chrome(또는 크롬 확장을 지원하는 브라우저). 가입은 필요 없습니다.',
      'chrome:// 페이지, 크롬 웹 스토어, 브라우저 기본 PDF 뷰어에서는 동작하지 않습니다.'
    ],
    steps: [
      {
        title: '확장 프로그램 설치',
        link: { label: 'Swarm Rebuild 설치 페이지 바로가기', url: 'https://chromewebstore.google.com/detail/swarm-rebuild/aiphljhjngikffkplkdikhbiiaolhfeo' },
        body: '크롬 웹 스토어에서 "Chrome에 추가(Add to Chrome)"를 누릅니다. 툴바의 퍼즐 아이콘에서 고정해 두면 쓰기 편합니다.'
      },
      {
        title: '아무 페이지에서 실행',
        body: '원하는 웹페이지를 열고 툴바 아이콘을 누르거나 Alt+Shift+S를 누릅니다. 페이지가 백지로 사라지고, 이름이 붙은 커서들이 모여 상자를 그리고, 글자를 치고, 테두리를 긋고, 이미지를 드러내며 원래 모습대로 다시 만듭니다.'
      },
      {
        title: '속도와 녹화 옵션',
        body: '1, 2, 3 키로 만드는 속도(1×, 2×, 3×)를 바꿉니다. T를 누르면 커서 속도에 맞춰 자동으로 스크롤해서 화면 녹화하기 좋습니다. 직접 스크롤하면 커서들이 따라오고, 빨리 내릴수록 커서가 늘어납니다.'
      },
      {
        title: '끝내기와 다시 보기',
        body: '다 만들어지면 L(Go live)로 원래 페이지로 돌아갑니다. R은 처음부터 다시, M은 소리 끄기, Esc나 아이콘을 다시 누르면 언제든 끝납니다.'
      }
    ],
    tips: [
      '내가 만든 웹사이트를 소개하는 영상, 데모, SNS 게시물을 만들 때 쓰기 좋습니다. 웹페이지가 상자, 글자, 이미지로 이루어진다는 걸 보여 주는 교육용으로도 쓸 수 있습니다.',
      '타자 소리, 클릭 소리, 피아노 소리가 브라우저에서 바로 만들어집니다. 녹화할 때 소리를 쓰지 않으려면 M으로 끕니다.',
      '눈으로 보는 재구성이라, 진행 중에는 페이지 애니메이션이 멈추고 첫 화면에서 먼 동영상이나 캔버스는 빈 자리로 보입니다.',
      '스토어 설명에 따르면 데이터를 수집하거나 서버로 보내지 않고, 누른 탭에서만 동작합니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'learn-your-way',
    kind: 'case',
    categories: ['planning', 'image-gen'],
    title: 'AI로 교과서를 학생 맞춤형으로 재구성한 사례 (Google Learn Your Way)',
    summary: 'Google Research가 교과서 PDF를 학생의 학년과 관심사에 맞게 다시 쓰고, 몰입형 글, 퀴즈, 슬라이드, 오디오 수업, 마인드맵으로 바꿔 보여 준 연구 실험. 60명 대상 비교 실험에서 3~5일 뒤 기억 점수가 78% 대 67%였습니다.',
    keywords: [
      'Learn Your Way', '런 유어 웨이', 'Google', '구글', 'Google Research', 'Google Labs', 'LearnLM', 'Gemini', '제미나이',
      '교육', '에듀테크', 'edtech', 'AI 교육', '교과서', 'textbook', '개인화', '맞춤형 학습', 'personalization', '학습 자료',
      '자료 변환', '콘텐츠 재구성', '멀티모달', '이중 부호화', 'dual coding', '마인드맵', '퀴즈', '슬라이드', '오디오 수업', '팟캐스트',
      '교안', '강의 자료', '온보딩 자료', '사내 교육', '사례', '케이스 스터디', 'case study'
    ],
    source: { label: 'Google Research 블로그 (2025-09-16)', url: 'https://research.google/blog/learn-your-way-reimagining-textbooks-with-generative-ai/' },
    steps: [
      {
        title: '학년과 관심사 고르기',
        link: { label: 'Learn Your Way 바로가기', url: 'https://learnyourway.withgoogle.com/' },
        body: '학생이 자기 학년과 관심사(스포츠, 음악, 음식 등)를 고릅니다. 출발점은 교과서 PDF입니다.'
      },
      {
        title: '원문을 학년에 맞게 다시 쓰고 예시를 바꾸기',
        body: '다루는 범위는 그대로 두고 난이도만 학년에 맞춥니다. 그다음 일반적인 예시를 학생 관심사에 맞는 예시로 바꿉니다. 이렇게 만든 글이 이후 모든 형식의 바탕이 되어 개인화가 끝까지 이어집니다.'
      },
      {
        title: '여러 형식으로 동시에 만들기',
        body: '같은 내용을 여러 형식으로 오가며 보면 이해가 단단해진다는 이중 부호화(dual coding) 이론을 따릅니다. 마인드맵, 타임라인은 Gemini로 바로 만들고, 내레이션 슬라이드처럼 복잡한 것은 여러 AI 에이전트를 엮은 단계별 흐름으로 만듭니다. 교육용 그림은 일반 이미지 모델로 부족해서 따로 미세조정한 모델을 썼습니다.'
      },
      {
        title: '학생에게 보이는 5가지 형식',
        body: '몰입형 글(이미지와 중간 질문이 섞인 짧은 단락), 단원별 퀴즈, 슬라이드와 내레이션, 오디오 수업(AI 교사와 학생의 대화로, 학생의 오해를 교사가 바로잡는 장면 포함), 마인드맵. 퀴즈에서 틀린 부분은 다시 볼 곳으로 안내합니다.'
      }
    ],
    tips: [
      '비교 실험: 시카고 지역 15~18세 학생 60명을 무작위로 나눠, 최대 40분 동안 같은 교과서 내용을 Learn Your Way와 일반 PDF 리더로 공부하게 했습니다.',
      '결과: 바로 본 시험에서 평균 9% 높았고, 3~5일 뒤 기억 시험은 78% 대 67%였습니다. "시험 보기가 편해졌다"는 응답은 100% 대 70%, "앞으로도 쓰고 싶다"는 93% 대 67%였습니다.',
      '전문가 평가: OpenStax 교재 10종을 바꿔 교육 전문가 3명이 정확성, 포괄성 등을 평가했고 모든 기준에서 평균 0.85 이상이었습니다.',
      '아직 Google Labs의 연구 실험이며, 공개된 것은 예시 수업 몇 개입니다. 실험 규모(60명, 한 주제)도 작으니 수치는 참고용으로 봅니다.',
      '내 작업에 가져올 점: (1) 원문을 먼저 대상에 맞게 한 번 다시 쓰고 그 글로 다른 형식을 만들기, (2) 같은 내용을 글, 그림, 퀴즈, 음성 등 여러 형식으로 주고 고르게 하기, (3) 퀴즈로 약한 곳을 찾아 다시 보게 하기.'
    ],
    prompt: `아래 자료를 [대상: 예) 입사 1주차 신입, 중학교 2학년]에게 맞게 바꿔 줘.
  대상의 관심사: [예) 게임, 요리]
  
  1. 다루는 범위는 그대로 두고, 대상 수준에 맞는 말로 다시 써 줘.
  2. 일반적인 예시는 대상의 관심사에 맞는 예시로 바꿔 줘.
  3. 1~2번 결과를 바탕으로 다음을 만들어 줘.
     - 짧은 단락으로 나눈 본문(단락마다 확인 질문 1개)
     - 단원별 퀴즈 5문항(정답과 해설 포함)
     - 핵심 개념 마인드맵(들여쓰기 목록)
     - 선생님과 학생이 나누는 5분 분량 대화 대본(학생이 흔히 하는 오해 1개를 선생님이 바로잡는 장면 포함)
  
  [자료 붙여넣기]`,
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'elicit',
    kind: 'site',
    categories: ['planning'],
    title: '논문 검색과 핵심 결과 표 정리 (Elicit)',
    summary: '1억 3,800만 편 넘는 학술 논문을 질문으로 검색하고, 논문마다 핵심 결과를 뽑아 표와 보고서로 정리해 주는 연구용 AI. 논문을 하나씩 열어 읽던 일을 줄여 줍니다.',
    keywords: [
      'Elicit', '엘리싯', '일리싯', '연구 AI', 'AI 리서치', 'research', '리서치', '논문', '논문 검색', '학술 검색', 'paper search', '학술 논문',
      '문헌 조사', '문헌 검토', '선행 연구', 'literature review', '체계적 문헌고찰', 'systematic review', '데이터 추출', '핵심 결과', '요약', '표 정리',
      '근거', '인용', '출처', '임상시험', '보고서', '연구 보고서', '대학원', '논문 작성', '기획 근거', '시장 조사', '자료 조사'
    ],
    source: { label: 'Elicit', url: 'https://elicit.com/' },
    prerequisites: [
      '회원가입이 필요합니다. 무료 플랜이 있고, 더 강력한 기능은 유료 플랜입니다.',
      '화면과 결과는 영어 중심입니다. 질문도 영어로 쓰는 편이 검색이 잘 됩니다.'
    ],
    steps: [
      {
        title: '가입하고 시작하기',
        link: { label: 'Elicit 바로가기', url: 'https://elicit.com/' },
        body: '사이트에서 Sign up으로 가입합니다.'
      },
      {
        title: '연구 질문으로 논문 찾기',
        body: '키워드가 아니라 궁금한 질문을 문장으로 씁니다(예: "Does remote work affect employee productivity?"). 의미 기반 검색이라 정확한 키워드를 몰라도 관련 논문이 나옵니다. 학술 논문 1억 3,800만 편과 임상시험 54만 5,000건을 검색합니다.'
      },
      {
        title: '표로 핵심 결과 뽑기',
        body: '찾은 논문들에서 뽑고 싶은 항목(연구 대상, 표본 수, 주요 결과 등)을 열로 정하면 논문마다 내용을 채운 표가 만들어집니다. AI가 쓴 내용에는 원문 문장 단위 인용이 붙어서 바로 확인할 수 있습니다.'
      },
      {
        title: '보고서로 정리하고 저장하기',
        body: 'Reports로 질문에 대한 인용 포함 연구 요약을 만들 수 있고, 어떤 논문과 어떤 정보를 넣을지 고칠 수 있습니다. 찾은 자료는 Library에 모아 다음 작업에 다시 씁니다.'
      }
    ],
    tips: [
      '수십 편을 훑어 "결과만" 비교해야 할 때 특히 좋습니다. 한 번에 최대 1,000편을 찾고 2만 개 데이터 포인트까지 분석한다고 안내합니다.',
      '체계적 문헌고찰의 선별과 데이터 추출을 자동화할 수 있고, 공식 사이트에 따르면 최대 80% 시간을 줄였다는 사용자 보고가 있습니다.',
      'AI가 뽑은 값은 인용된 원문 문장을 눌러 꼭 확인합니다. 논문이나 보고서에 쓸 숫자는 원문 대조가 필수입니다.',
      'Routines로 주제를 등록해 두면 새로 나온 연구를 찾아 정리해 줍니다(유료 기능일 수 있음).'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'qwen-chat',
    kind: 'site',
    categories: ['planning', 'image-gen', 'video'],
    title: '무료로 쓰는 올인원 AI 챗봇 (Qwen)',
    summary: '알리바바 클라우드의 Qwen 모델로 만든 AI 어시스턴트. 글쓰기, 코딩, 웹페이지 만들기, 심층 조사, 이미지와 영상 생성까지 한곳에서 무료로 써 볼 수 있습니다.',
    keywords: [
      'Qwen', '큐웬', '첸', '퀜', '치엔', '通义千问', '통이첸원', 'Qwen Chat', 'Qwen Studio', '큐웬 스튜디오', 'Alibaba', '알리바바', '중국 AI',
      'AI 챗봇', '챗봇', 'chatbot', '무료', '무료 AI', '무료 챗봇', 'ChatGPT 대안', '챗GPT 대안', '올인원', '글쓰기', '코딩', '웹 개발', 'Web Dev', '웹페이지 생성',
      '이미지 생성', '이미지 편집', '영상 생성', '비디오 생성', '심층 조사', 'Deep Research', '딥 리서치', '검색', '멀티모달', '문서 요약', 'API'
    ],
    source: { label: 'Qwen', url: 'https://qwen.ai/' },
    prerequisites: [
      '웹, iOS, Android, macOS, Windows에서 쓸 수 있습니다. 기록 저장 등을 위해 로그인이 필요할 수 있습니다.',
      '중국 기업(알리바바 클라우드) 서비스입니다. 회사 내부 자료나 개인정보는 넣기 전에 이용 정책을 확인합니다.'
    ],
    steps: [
      {
        title: '채팅 열기',
        link: { label: 'Qwen 채팅 바로가기', url: 'https://chat.qwen.ai/' },
        body: '웹에서 바로 열거나, qwen.ai 아래쪽 "Qwen 사용해 보기"에서 휴대폰, 데스크톱 앱을 받습니다.'
      },
      {
        title: '입력창 아래에서 기능 고르기',
        body: '보통 대화(글쓰기, 코딩, 요약) 외에 공식 사이트가 소개하는 검색, 웹 개발, 산출물, 심층 조사, 이미지 생성, 비디오 생성 기능이 있습니다. 하고 싶은 일에 맞는 것을 누르고 요청을 씁니다.'
      },
      {
        title: '결과 다듬기',
        body: '웹 개발은 원하는 화면을 말로 설명하면 동작하는 웹페이지 코드를 만들어 보여 줍니다. 이미지 생성은 새로 만들기뿐 아니라 올린 이미지 수정, 스타일 바꾸기도 됩니다. 마음에 들 때까지 이어서 고쳐 달라고 요청합니다.'
      }
    ],
    tips: [
      '여러 AI 도구를 나눠 쓰던 일(글, 코드, 이미지, 영상)을 한 화면에서 먼저 시험해 보기 좋습니다.',
      '심층 조사(Deep Research)는 여러 단계로 웹을 검색해 보고서로 정리해 줍니다. 긴 조사를 맡길 때 씁니다.',
      '사진, 차트, 오디오, 영상을 올려 내용을 해석하게 할 수도 있습니다.',
      '개발에 붙여 쓰려면 OpenAI API와 같은 형식의 Qwen API가 따로 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'ai-ui-design-team',
    kind: 'case',
    categories: ['design', 'planning'],
    title: 'AI를 또 하나의 디자인 팀으로 쓰는 UI 디자인 사례',
    summary: 'Figma로 관리하던 디자인 가이드와 레거시 디자인 시스템을 AI가 읽기 쉬운 공통 문서로 바꾸고, 디자인 담당 AI와 개발 담당 AI가 같은 문서와 기획 spec을 보게 한 팀의 작업 방식. 디자이너는 피드백, 세밀한 조정, 최종 결정을 맡습니다.',
    keywords: [
      'AI 디자인', 'UI 디자인', 'UI', 'UX', '디자인 시스템', 'design system', '디자인 가이드', '레거시 디자인 시스템', '디자인 토큰', 'design token',
      '컬러', '텍스트 스타일', '타이포그래피', '컴포넌트', 'component', '파츠', '공통 문서', 'AI가 읽는 문서', '규칙 문서', '약속',
      '디자이너 개발자 협업', '디자인 핸드오프', 'handoff', '개발 전달', 'Figma', '피그마', '피그마 없이', 'spec', '스펙 문서', '기획서', 'Flow', '플로우 코드', '화면 정의서',
      '앱 서비스', '버전 관리', '일관성', '충돌', 'conflict', '디자인 AI', '개발 AI', '에이전트 협업', 'CLAUDE.md', '사례', '케이스 스터디', 'case study'
    ],
    steps: [
      {
        title: '팀의 "약속"을 AI가 읽는 공통 문서로 옮기기',
        body: '어떤 상황에 어떤 컬러와 텍스트 스타일을 쓰는지, 어떤 파츠가 모여 어떤 컴포넌트가 되고 그 컴포넌트를 어디에 쓰는지를 팀 저장소에 AI가 읽기 쉬운 문서로 저장합니다. 세세한 예외와 분기 사항까지 적어 둡니다.'
      },
      {
        title: '디자인 AI와 개발 AI가 같은 문서를 보기',
        body: '이 공통 문서를 디자인 담당 AI와 개발 담당 AI가 함께 보고, 항상 최신 내용으로 공유합니다. 그래서 Figma 같은 협업 도구를 거치지 않아도 디자이너의 의도가 개발 쪽에 그대로 전달됩니다.'
      },
      {
        title: '기획 spec과 Flow 코드를 함께 보게 하기',
        body: 'AI들이 기획팀이 운영하는 spec 문서도 보게 합니다. 기존 Figma 가이드 내용과 Flow별 코드를 붙여, 어떤 Flow의 어떤 화면, 어떤 기능인지 AI가 바로 알게 합니다. 과거 버전부터 지금, 앞으로 만들 버전까지 규칙을 벗어나지 않고, 예전에 만든 영역과 생길 수 있는 충돌을 미리 찾습니다.'
      },
      {
        title: '디자이너는 피드백과 결정만',
        body: 'AI가 디자인한 결과에 디자이너가 피드백을 주고, 세밀하게 조정한 뒤 최종 결정만 해서 개발 담당 AI에게 보냅니다.'
      }
    ],
    tips: [
      '전환한 뒤에는 새 spec 디자인을 시작하거나 기존 디자인을 개선할 때, 적은 노력으로 결과를 시뮬레이션해 보고 성과를 측정해 볼 수 있다고 합니다.',
      '핵심은 도구가 아니라 문서입니다. 사람끼리 말로만 지키던 규칙(컬러, 스타일, 컴포넌트 조합, 예외)을 글로 써 두어야 AI도 같은 팀원처럼 지킵니다.',
      'Flow마다 코드(예: 화면 ID)를 붙여 두면 AI에게 "어느 화면 이야기인지"를 짧고 정확하게 가리킬 수 있습니다.',
      '구체적인 도구 이름, 문서 형식, 수치 성과는 원문에 나오지 않습니다.'
    ],
    prompt: `우리 팀 디자인 가이드를 AI가 읽기 쉬운 공통 문서로 바꿔 줘.
  아래 자료(디자인 가이드, 컴포넌트 목록, 기획 spec)를 읽고 다음 순서로 정리해 줘.
  
  1. 컬러: 토큰 이름, 값, 쓰는 상황, 쓰면 안 되는 상황
  2. 텍스트 스타일: 이름, 크기/굵기/줄간격, 쓰는 자리
  3. 컴포넌트: 어떤 파츠로 이루어지는지, 상태(기본, 눌림, 비활성 등), 어느 화면에서 쓰는지
  4. 예외와 분기: 위 규칙을 깨도 되는 경우와 그 이유
  5. Flow 코드표: Flow 코드, 화면 이름, 기능, 해당 화면이 쓰는 컴포넌트
  
  자료끼리 서로 다르거나 빠진 부분은 고치지 말고 맨 끝에 "확인 필요" 목록으로 따로 적어 줘.
  
  [자료 붙여넣기]`,
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'allo-font',
    kind: 'site',
    categories: ['design'],
    title: '굵기와 둥글기를 조절하는 무료 오픈소스 폰트 (Allo)',
    summary: 'Inter 4.1에서 출발해 모든 글자를 다시 그린 영문 가변 서체. 굵기(100~900), 둥글기(0~100), 광학 크기를 조절할 수 있고, SIL OFL이라 상업용으로도 무료입니다.',
    keywords: [
      'Inter 기반', '베리어블 서체', '굵기, 둥글기 조절', '굵기 조절', '둥글기 조절', 'OFL', '상업용 무료',
      'Allo', '알로', 'Allo font', 'Josh Puckett', '폰트', '서체', 'font', 'typeface', '오픈소스 폰트', '무료 폰트', 'free font', '상업용 폰트', '상업적 이용',
      'Inter', '인터', '가변 폰트', '가변 서체', '베리어블 폰트', 'variable font', 'weight', 'roundness', '라운드 폰트', '둥근 폰트', '광학 크기', 'optical size',
      'SIL Open Font License', '산세리프', 'sans-serif', '영문 폰트', 'UI 폰트', '웹폰트', 'webfont', 'woff2', 'npm', '로고', '포스터', '앱 디자인', '타이포그래피'
    ],
    source: { label: 'Allo', url: 'https://allo.joshpuckett.me/' },
    prerequisites: [
      '라틴 문자와 키릴 문자 등 70개 넘는 언어를 지원합니다. 한글은 들어 있지 않아서, 한글은 다른 폰트와 섞어 씁니다.'
    ],
    steps: [
      {
        title: '사이트에서 미리 써 보기',
        link: { label: 'Allo 바로가기', url: 'https://allo.joshpuckett.me/' },
        body: '사이트에서 글자를 직접 입력하고 굵기와 둥글기를 끌어서 바꿔 볼 수 있습니다. 둥글기는 0이 각진 모양, 50이 기본(친근한 모양), 100이 가장 둥근 모양입니다.'
      },
      {
        title: '내려받아 컴퓨터에 설치',
        link: { label: 'Allo 다운로드(zip)', url: 'https://allo.joshpuckett.me/downloads/Allo-1.2.3.zip' },
        body: 'zip(약 6MB)을 풀면 fonts/otf에 굵기 9종과 각각의 기울임꼴(18개), fonts/variable에 가변 폰트(Allo Variable)가 있습니다. Windows는 파일을 선택하고 오른쪽 클릭 → 설치, Mac은 더블클릭 → 설치. 피그마 등 가변 폰트를 지원하는 앱에서는 Allo Variable을 쓰면 둥글기까지 조절됩니다.'
      },
      {
        title: '웹사이트에 쓰기',
        body: 'npm 프로젝트면 아래처럼 설치하고, 앱 시작 파일에 import "allo-font"; 를 한 번 넣은 뒤 CSS에서 글꼴을 지정합니다. 둥글기는 font-variation-settings로 바꿉니다. npm 없이 쓰려면 zip의 fonts/webfonts에 있는 woff2 파일을 @font-face로 연결합니다.',
        code: 'npm i allo-font\n\n/* CSS */\nbody { font-family: "Allo", system-ui, sans-serif; }\n.round { font-variation-settings: "ROND" 100; }'
      }
    ],
    tips: [
      '개인, 상업 용도 모두 무료입니다(앱, 웹사이트, 인쇄, 영상, 로고, 제품). 다만 폰트 파일만 따로 파는 것은 안 되고, 파일을 같이 배포할 때는 OFL.txt를 함께 넣습니다.',
      '광학 크기는 브라우저에서 글자 크기에 맞춰 자동으로 바뀝니다. 작은 본문은 읽기 쉽게, 큰 제목은 촘촘하게 보입니다.',
      '숫자 폭이 같은 표 숫자(tabular figures), 분수, 화살표(->를 치면 →), 아이콘 기호, 대체 글자(stylistic sets)가 들어 있어 UI와 대시보드에 쓰기 좋습니다.',
      '웹에서 용량을 줄이려면 둥글기를 50으로 고정한 allo-font/friendly(약 절반 크기)를 import합니다.',
      '원본 소스와 이슈는 GitHub(joshpuckett/allo)에 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'recollect',
    kind: 'site',
    categories: ['design', 'planning'],
    title: '여러 플랫폼 북마크를 한곳에 모으는 큐레이션 앱 (Recollect)',
    summary: '링크, 이미지, 영상, 문서를 한 번에 저장하고, X(트위터)와 인스타그램 북마크까지 가져와 무드보드처럼 모아 보는 북마크 큐레이션 서비스. 무료로 북마크와 컬렉션을 무제한 만들 수 있습니다.',
    keywords: [
      '무료', '트위터', '인스타그램', '핀터레스트', 'MCP',
      'Recollect', '리콜렉트', '북마크', 'bookmark', '북마크 관리', '북마크 정리', '큐레이션', 'curation', '레퍼런스 수집', '레퍼런스 정리', '자료 수집', '스크랩',
      '무드보드', 'moodboard', '영감', 'X', 'X 북마크', '트위터 북마크', 'Twitter', '인스타 저장', 'Instagram', 'Pinterest', '저장한 게시물',
      'Raindrop', '레인드롭', '레인드롭 대안', '크롬 확장', 'Chrome extension', 'iOS', 'Android', '컬렉션', '공유 컬렉션', '자동 분류', '자동 태그',
      'AI 요약', '이미지 텍스트 검색', 'OCR', '스크린샷 검색', '색으로 검색', '비슷한 이미지 검색'
    ],
    source: { label: 'Recollect', url: 'https://recollect.so/' },
    prerequisites: [
      '회원가입(로그인)이 필요합니다. 무료 플랜과 Pro 플랜(월 $4.99 / 연 $49.99)이 있습니다.'
    ],
    steps: [
      {
        title: '앱 또는 확장 프로그램 설치',
        link: { label: 'Recollect 크롬 확장 바로가기', url: 'https://chromewebstore.google.com/detail/recollect-%E2%80%94-save-anything/hghngcbiflcoekclkkealmlbginmloef' },
        body: 'PC는 크롬 확장, 휴대폰은 iOS(App Store)나 Android(Google Play) 앱을 설치합니다. 웹에서는 app.recollect.so로 로그인합니다.'
      },
      {
        title: '한 번에 저장하기',
        link: { label: 'Recollect 웹 앱 바로가기', url: 'https://app.recollect.so' },
        body: '브라우저, 휴대폰, 태블릿 어디서든 버튼 한 번으로 링크, 이미지, 영상, 문서를 저장합니다. 지금 보는 주소를 추가하거나 파일, 링크를 끌어다 놓아도 됩니다.'
      },
      {
        title: 'X, 인스타그램 북마크 가져오기',
        body: 'Sync Twitter, Sync Instagram으로 X와 인스타그램에 저장해 둔 북마크를 가져옵니다. 무료 플랜은 연결 이후 새로 저장한 것을 계속 동기화하고, 예전 기록 전체와 폴더를 가져오는 것은 Pro 기능입니다. Raindrop이나 CSV 북마크도 가져올 수 있습니다(Pro).'
      },
      {
        title: '컬렉션으로 모아 보고 검색하기',
        body: '컬렉션을 한 번 정해 두거나 X, 인스타그램 폴더를 가져오면 새 항목이 알아서 분류됩니다. AI 요약, 이미지 속 글자 인식, 사람/사물/장소/색 기준 자동 태그로 나중에 찾기 쉽습니다(자동 분류, 요약, 태그는 Pro 기능).'
      }
    ],
    tips: [
      '무료 플랜: X, 인스타그램 북마크 동기화, 북마크와 컬렉션 무제한, 공유/공개 컬렉션, iOS, iPad, Android 앱, AI 정리 300개까지.',
      'Pro: 예전 북마크 기록 전체 가져오기, Raindrop/Chrome 가져오기, 색으로 검색, 비슷한 이미지 검색, 이미지 속 글자 검색, 자동 분류, 전체 자동 요약, 자동 태그.',
      '디자인 레퍼런스를 SNS 여기저기에 저장해 두고 못 찾을 때, 한곳에 무드보드로 모아 보기 좋습니다. 공개 컬렉션으로 팀과 공유할 수도 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'saaspo',
    kind: 'site',
    categories: ['design'],
    title: 'SaaS 랜딩 페이지 디자인 모음 (Saaspo)',
    summary: '잘 만든 SaaS 웹사이트의 랜딩 페이지, 가격 페이지, 히어로 섹션 등을 골라 모아 둔 디자인 영감 사이트. 페이지 종류와 분야별 필터로 원하는 레퍼런스를 빨리 찾습니다.',
    keywords: [
      '웹 디자인', 'UI',
      'Saaspo', '사스포', 'SaaS', '사스', 'SaaS 랜딩 페이지', '랜딩 페이지', '랜딩페이지', 'landing page', '홈페이지', '웹사이트', '웹사이트 디자인', 'web design',
      '디자인 영감', 'inspiration', '레퍼런스', '디자인 레퍼런스', '갤러리', '가격 페이지', '요금제 페이지', 'pricing page', '히어로 섹션', 'hero section', '첫 화면',
      'OG 이미지', '썸네일', '다크 모드', 'dark mode', 'AI SaaS', '스타트업', 'B2B', 'Framer', 'Webflow', 'Next.js', '섹션 구성', '페이지 구조'
    ],
    source: { label: 'Saaspo', url: 'https://saaspo.com/' },
    prerequisites: [
      '둘러보기는 가입 없이 됩니다. 보드 저장, 사이트 제출 등은 무료 가입이 필요하고, 일부 기능은 유료(Pro)입니다.'
    ],
    steps: [
      {
        title: '사이트 열고 페이지 종류 고르기',
        link: { label: 'Saaspo 바로가기', url: 'https://saaspo.com/' },
        body: '위쪽 필터에서 Landing pages, Pricing pages, Hero sections, AI SaaS websites, OG Images, Dark mode websites 중 필요한 것을 고릅니다.'
      },
      {
        title: '분야와 제작 도구로 좁혀 보기',
        body: '카드마다 분야(AI, 금융, 개발 도구 등)와 만든 도구(Framer, Webflow, Next.js 등)가 붙어 있습니다. 마음에 드는 카드를 누르면 페이지 전체 화면을 볼 수 있습니다.'
      },
      {
        title: '단계에 맞게 쓰기',
        body: '디자인 초반에는 Landing pages로 전체 분위기를 보고, 구조를 짤 때는 Pricing pages처럼 페이지 종류별 필터로 비슷한 페이지가 어떻게 구성됐는지 비교합니다.'
      }
    ],
    tips: [
      '클라이언트 작업에도 참고용으로 써도 된다고 안내하지만, 디자인을 그대로 베끼지는 말라고 합니다.',
      '아래쪽 메뉴에 MCP, Boards 항목이 있어 AI 도구 연결이나 모아 보기 기능을 제공합니다(자세한 내용은 사이트에서 확인).',
      '내 서비스를 올리고 싶으면 무료 가입 후 제출할 수 있습니다. 무료는 답변까지 1~2개월 걸릴 수 있습니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'app-store-compliance',
    kind: 'skill',
    categories: ['planning'],
    title: '앱 제출 전 심사 거절 원인 미리 점검 (App Store Compliance)',
    summary: 'App Store와 Google Play 심사에서 자주 거절되는 원인 128가지와 해결법을 정리하고, 내 앱 폴더를 스캔해 제출 전에 위험을 알려 주는 점검 도구이자 AI 코딩 도구용 스킬. 승인을 보장하지는 않습니다.',
    keywords: [
      '앱스토어', '플레이스토어', '개인정보', '권한', '결제 정책',
      'App Store', '애플 앱스토어', 'Google Play', '구글 플레이', '플레이 스토어', '앱 심사', '심사 거절', '리젝', 'rejection', '앱 제출', '출시 전 점검', '제출 전 테스트',
      'iOS', '안드로이드', 'Android', 'Xcode', 'Expo', 'React Native', 'Flutter', '개인정보 처리', 'privacy manifest', '프라이버시 매니페스트', 'Data safety', '데이터 보안 섹션',
      '앱 권한', 'permission', '인앱 결제', 'in-app purchase', 'IAP', '결제', '데모 계정', '계정 삭제', '이의 신청', 'appeal', '규제', 'EU AI Act', 'DSA', 'COPPA', '연령 제한',
      'Claude Code', '스킬', 'skill', '훅', 'hook', '/app-store-audit', 'app-store-compliance'
    ],
    source: { label: 'GitHub mjmirza/app-store-compliance', url: 'https://github.com/mjmirza/app-store-compliance' },
    prerequisites: [
      'git과 bash가 필요합니다. Windows는 Git Bash에서 실행합니다.',
      'iOS(Xcode 프로젝트) 또는 Android 앱 폴더. Expo 앱은 app.json도 읽습니다.'
    ],
    steps: [
      {
        title: '한 번만 점검하기 (설치 없음)',
        link: { label: 'App Store Compliance 저장소 바로가기', url: 'https://github.com/mjmirza/app-store-compliance' },
        body: '두 명령으로 끝납니다. 첫 줄은 점검 자료를 내려받고, 둘째 줄은 내 앱을 스캔합니다. 앱에 아무것도 설치하거나 바꾸지 않습니다. 경로는 내 앱 폴더로만 바꿉니다(터미널에 폴더를 끌어다 놓아도 됩니다).',
        code: 'git clone https://github.com/mjmirza/app-store-compliance ~/repositories/app-store-compliance\nbash ~/repositories/app-store-compliance/agent-os/hooks/app-store-compliance-guard.sh "/path/to/your/app"'
      },
      {
        title: '결과 읽기',
        body: 'BLOCKED는 치명적인 거절 위험이 있다는 뜻입니다. [CRITICAL] 줄 아래 fix. 줄대로 고치고 다시 실행합니다. CLEAR는 코드에서 치명적 위험이 없다는 뜻일 뿐 승인이 아니므로, 체크리스트(docs/PRE-SUBMISSION-CHECKLIST.md)로 계정과 스토어 정보도 확인합니다. Rule pack STALE이 보이면 git pull로 규칙을 갱신합니다.'
      },
      {
        title: 'Claude Code에 플러그인으로 설치',
        body: '제출 명령을 실행할 때마다 자동으로 점검하게 하려면 플러그인으로 설치합니다(Claude Code 2.1.275 이상). 점검 훅과 스킬이 함께 들어가며, 설치 후 Claude Code를 다시 시작합니다. 다른 도구(Codex, Gemini CLI, Cursor 등)는 저장소의 scripts/install.sh --tool <이름>을 씁니다.',
        code: '/plugin install app-store-compliance --marketplace mjmirza/app-store-compliance'
      },
      {
        title: '스킬 이름을 넣어 점검 요청',
        body: '설치된 스킬이 많으면 이름을 붙이지 않은 요청에는 이 스킬이 쓰이지 않을 수 있습니다. 슬래시 명령이나 스킬 이름을 넣어 요청합니다.',
        code: '/app-store-compliance:app-store-audit\n\n또는: app-store-compliance 스킬로 이 앱을 App Store와 Google Play 제출 전에 점검해 줘. 치명/높음/중간 순으로 정리하고, 개인정보 매니페스트, 데모 계정, 인앱 결제, 권한, 계정 삭제를 꼭 확인해 줘.'
      }
    ],
    tips: [
      '최근 거절 원인 1, 2위로 꼽는 두 가지를 먼저 봅니다: 실제 서버에 연결된 데모 계정, 그리고 앱이 실제로 하는 일(모든 SDK 포함)과 일치하는 개인정보 신고.',
      '이미 거절당했다면 docs/MISTAKE-PATTERNS.md의 이의 신청(appeal) 가이드부터 봅니다. 개발자가 아니면 체크리스트 문서만 따라가도 됩니다.',
      '스캔은 개발자 계정 상태, 약관 동의, 패키지명 등록처럼 콘솔 안의 상태는 볼 수 없습니다. 이 부분은 체크리스트로 사람이 확인합니다.',
      'EU AI Act, DSA, COPPA, 연령 관련 법 등 117개 규제 마감일을 추적해 출시 지역에 맞는 것을 알려 줍니다.',
      '웹 문서로 읽으려면 mjmirza.github.io/app-store-compliance 에서 볼 수 있습니다. 라이선스는 OpenRoots ORA 2.3입니다.'
    ],
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'award-quality-loop',
    kind: 'prompt',
    categories: ['design'],
    title: '수상작 기준으로 디자인을 반복 개선하게 하는 문장',
    summary: 'Claude Code나 Codex로 디자인이 뛰어난 웹사이트를 한 번에 만들고 싶을 때, 요청 마지막에 붙이는 문장. 수상작 수준을 기준으로 직접 화면을 보고 고치기를 반복하게 합니다.',
    keywords: [
      '웹 디자인', 'UI',
      '디자인 개선', '디자인 퀄리티', '퀄리티 업', '고퀄리티', '웹사이트 제작', '홈페이지 제작', '랜딩 페이지', 'Claude Code', '클로드 코드', 'Codex', '코덱스',
      'awwwards', '어워즈', 'Webby Awards', '웨비 어워드', 'FWA', '수상작', '어워드', '반복 개선', '자체 검토', '셀프 리뷰', '화면 확인', '스크린샷 확인',
      '여백', '가독성', '타이포그래피', '모바일', '스마트폰', '반응형', 'responsive', '마지막 문장', '프롬프트 끝'
    ],
    prompt: 'awwwards, Webby Awards, FWA에서 수상을 노릴 수 있는 퀄리티를 기준으로 삼아 주세요. 직접 화면을 확인하고, 그 기준에 못 미치는 부분을 고친 뒤 다시 확인하세요. 기준에 도달할 때까지 이 개선을 반복해 주세요. 여백의 처리 방식, 글자의 가독성, 스마트폰 너비에서의 레이아웃도 점검 대상입니다.',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'motion-ffmpeg-frames',
    kind: 'prompt',
    categories: ['design', 'video'],
    title: '모션 구현 프롬프트 (ffmpeg로 프레임 분석)',
    summary: '따라 만들고 싶은 사이트나 영상의 모션을 AI가 ffmpeg로 프레임 단위로 쪼개 보고, 같은 움직임을 만드는 법을 배우게 하는 요청. {사이트 등 정보} 자리에 참고할 사이트 주소나 영상 파일을 넣습니다.',
    keywords: [
      '모션', '모션 구현', '모션 따라 만들기', '애니메이션', 'animation', '인터랙션', '인터랙티브', '스크롤 애니메이션', '트랜지션', 'transition', '마이크로 인터랙션',
      'ffmpeg', 'FFmpeg', '에프에프엠펙', '프레임', '프레임 분석', '프레임 추출', '화면 녹화', '영상 분석', '레퍼런스 분석', '모션 분석',
      '웹 디자인', 'UI', 'CSS 애니메이션', 'GSAP', 'Framer Motion', 'Claude Code', '클로드 코드', 'Codex'
    ],
    prompt: '{사이트 등 정보}\n“ffmpeg”로 프레임을 분석하게 해서, 이런 모션 만드는 법을 배우세요.',
    createdAt: '2026-12-06',
    updatedAt: '2026-12-06'
  },
  {
    id: 'design-copy-devtools',
    kind: 'prompt',
    categories: ['design'],
    title: '디자인 카피 프롬프트 (실제 스타일 값을 DESIGN.md로 뽑아 똑같이 만들기)',
    summary: 'AI에게 디자인을 따라 해 달라고 할 때 스크린샷이나 URL만 주지 말고, Chrome DevTools MCP로 실제 CSS 값을 뽑아 DESIGN.md로 정리하게 한 뒤 그 문서로 다시 만들고 스크린샷을 비교해 맞추게 하는 방법.',
    keywords: [
      'UI', '사이트',
      '디자인 카피', '디자인 복제', '디자인 따라 하기', '디자인 따라하기', '클론', 'clone', '웹사이트 클론', '똑같이 만들기', '레퍼런스 구현', '퍼블리싱',
      'Chrome DevTools MCP', '크롬 개발자 도구', 'DevTools', '데브툴', 'chrome-devtools-mcp', 'MCP', 'Claude Code', '클로드 코드',
      'getComputedStyle', '계산된 스타일', 'CSS 추출', '스타일 추출', 'DESIGN.md', '디자인 문서', '디자인 시스템', '디자인 토큰',
      '폰트', '색상', 'hex', '16진수 색상', '크기', '간격', '여백', '모서리 둥글기', 'border-radius', '그림자', 'box-shadow',
      '스크린샷 비교', '픽셀 비교', '반복 수정', '웹 디자인', '홈페이지', '랜딩 페이지'
    ],
    prerequisites: [
      'Claude Code, Node.js(LTS), Chrome(최신 안정 버전)이 필요합니다.',
      '다른 사람의 사이트는 구조와 스타일을 배우는 참고용으로만 쓰고, 로고, 문구, 이미지를 그대로 가져다 공개하지 않습니다.'
    ],
    steps: [
      {
        title: 'Claude Code에 Chrome DevTools MCP 설치',
        link: { label: 'Chrome DevTools MCP 저장소 바로가기', url: 'https://github.com/ChromeDevTools/chrome-devtools-mcp' },
        body: '터미널에서 아래 명령을 한 번 실행하고 Claude Code를 다시 시작합니다. AI가 실제 Chrome을 열어 페이지를 보고, 스크립트를 실행하고, 스크린샷을 찍을 수 있게 됩니다.',
        code: 'claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest'
      },
      {
        title: '실제 스타일 값을 DESIGN.md로 뽑기',
        body: '[URL]에 따라 할 사이트 주소를 넣어 요청합니다. 스크린샷만 보면 AI가 색, 크기, 간격을 눈대중으로 짐작하지만, getComputedStyle은 브라우저가 실제로 적용한 값을 그대로 돌려줍니다. 요청문은 위 프롬프트를 복사해서 씁니다.'
      },
      {
        title: 'DESIGN.md로 다시 만들고 스크린샷으로 맞추기',
        body: '같은 대화에서 이어서 요청합니다. 원본과 새 페이지를 둘 다 찍어 비교하며 다른 부분을 고치게 합니다.',
        code: '이 DESIGN.md만 사용해서 페이지를 다시 만들고, 둘 다 스크린샷을 찍어서 똑같아질 때까지 수정해 주세요.'
      }
    ],
    tips: [
      'DESIGN.md는 남겨 두면 다음 페이지를 만들 때도 같은 규칙으로 쓸 수 있는 작은 디자인 시스템 문서가 됩니다.',
      '제목, 버튼, 카드, 배경 외에 내비게이션, 입력창, 푸터처럼 필요한 요소를 더 적어도 됩니다.',
      'MCP 설치 명령은 공식 저장소의 Claude Code 안내를 따랐습니다. 플러그인으로 설치하려면 /plugin marketplace add ChromeDevTools/chrome-devtools-mcp 후 /plugin install chrome-devtools-mcp@chrome-devtools-plugins 를 씁니다.'
    ],
    prompt: '[URL]을 열고, 제목, 버튼, 카드, 배경에 getComputedStyle을 실행한 다음, 폰트, 16진수 색상, 크기, 간격, 모서리 둥글기, 그림자를 정확히 담은 DESIGN.md를 보내줘',
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'ai-game-dev-roadmap',
    kind: 'tip',
    categories: ['planning', 'image-gen', 'video'],
    title: 'AI로 인디 게임 만들기 전체 구조 (11단계 로드맵)',
    summary: 'AI로 독립(인디) 게임을 직접 만들고 싶은데 어디서부터 시작할지 모를 때 따라가는 작업 지도. 기획부터 아트, 3D, 애니메이션, 프로그래밍, 연출, 타격감, 사운드, 스테이지, 테스트, 출시까지 11단계로 나눴습니다.',
    keywords: [
      '게임', '게임 개발', 'AI 게임 개발', 'AI Game Dev', '인디 게임', '독립 게임', 'indie game', '게임 제작', '1인 개발', '게임 기획', '로드맵', '체크리스트', '작업 구조',
      '코어 루프', 'Core Loop', '프로토타입', 'GDD', '기획서', '밸런스', '버티컬 슬라이스', 'Vertical Slice',
      '컨셉 아트', '원화', '캐릭터 시트', '픽셀 아트', '스프라이트', 'Sprite Sheet', '타일셋', 'Tileset', '게임 UI', 'HUD', 'LoRA', '스타일 일관성',
      '3D 모델링', '3D 생성', 'Tripo', 'Meshy', 'Rodin', '리토폴로지', 'Retopo', 'UV', 'PBR', '노멀 베이크', 'LOD',
      '리깅', 'Auto Rigging', 'Mixamo', '리타게팅', '모션 캡처', '블렌드 트리', '립싱크', 'Lip Sync',
      'Unity', '유니티', 'Unreal', '언리얼', 'Godot', '고도', 'WebGL', 'Claude Code', 'Codex', 'FSM', '행동 트리', '넷코드', 'Netcode', 'MCP',
      '셰이더', 'Shader', 'HLSL', 'VFX', '이펙트', '파티클', '조명', 'GI', '후처리', 'Post Processing', '카툰 렌더링',
      '타격감', '손맛', 'Game Feel', '게임 필', '히트스톱', 'Hitstop', '카메라 셰이크', '애니메이션 캔슬', '래그돌', 'Ragdoll', '입력 버퍼',
      '효과음', 'SFX', 'BGM', '배경음악', '성우', 'TTS', '음성 복제', '공간 오디오',
      '레벨 디자인', '스테이지', 'PCG', '절차적 생성', '던전 생성', '세계관', '대화 트리', '멀티 엔딩', 'AI NPC', 'AI Director', '튜토리얼',
      'QA', '자동 테스트', '최적화', 'Profiler', '프로파일러', '현지화', 'L10n', '번역', '핫픽스',
      'Steam', '스팀', '스팀 페이지', '캡슐 이미지', '트레일러', '예고편', '숏폼', '데모', 'Next Fest', '위시리스트', 'Wishlist', '스트리머', '마케팅', '수익화', '인앱 결제', 'DLC', '이식'
    ],
    steps: [
      {
        title: '01 기획과 핵심 설계',
        body: '핵심 플레이 루프(Core Loop) → 최소한으로 플레이 가능한 프로토타입 → 기획안과 시스템 문서(GDD) → 경쟁작 메커니즘과 잔존율 분석 → 수치 모델과 경제 밸런스표 → 아트와 플레이 스타일 기준(Vertical Slice).'
      },
      {
        title: '02 2D 아트와 인터페이스 에셋',
        body: '컨셉 원화와 분위기 설정, 캐릭터 삼면도와 표정, 의상 교체 스탠딩 일러스트, 픽셀 아트와 프레임별 스프라이트 시트(Sprite Sheet), 장면 레이어 분리와 이어 붙여도 티 나지 않는(seamless) 텍스처, 타일셋(Tileset), 게임 UI와 아이콘, 체력바(UI / HUD). 참고 이미지나 LoRA로 스타일을 고정해 일관성을 지킵니다.'
      },
      {
        title: '03 3D 모델링과 머티리얼 파이프라인',
        body: '이미지나 텍스트로 3D 모델 생성(Tripo / Meshy / Rodin) → 자동 토폴로지 정리(Retopo) → UV 전개와 PBR 텍스처 생성 → 하이폴리 노멀을 로우폴리에 굽기(Normal Bake) → 거리별 정밀도 최적화(LOD). 장면과 소품은 일괄 생성합니다.'
      },
      {
        title: '04 캐릭터 애니메이션과 본',
        body: '자동 리깅과 웨이트 페인팅(Auto Rigging), 모션 라이브러리 옮기기와 리타게팅(Mixamo / Retarget), 카메라 한 대로 찍은 영상을 3D 모션 캡처로 변환, 블렌드 트리와 애니메이션 상태 머신(Blend Tree), 천과 머리카락 물리 시뮬레이션, 얼굴 캡처와 립싱크(Lip Sync).'
      },
      {
        title: '05 엔진 구조와 AI 프로그래밍',
        body: '엔진 선택(Unity / Unreal / Godot / WebGL), 에이전트 보조 개발(Claude Code / Codex 등), 캐릭터 제어와 유한 상태 머신(FSM / 행동 트리), 인벤토리, 저장, 데이터 테이블(JSON / ScriptableObject), 온라인 동기화와 상태 롤백(Netcode), 엔진 MCP로 장면 자동 구축.'
      },
      {
        title: '06 화면 연출과 시각 효과',
        body: '노드 기반 또는 코드 셰이더(Shader / HLSL), 파티클과 스킬 이펙트(VFX), 동적 조명과 그림자, 전역 조명(GI), 후처리 색보정, 블룸, 피사계 심도(Post Processing), 볼류메트릭 안개, 물, 날씨, 스타일라이즈드 렌더링(카툰 3D를 2D처럼 / 픽셀화).'
      },
      {
        title: '07 손맛, 타격감, 상호작용 (Game Feel)',
        body: '히트스톱(Hitstop), 카메라 셰이크와 동적 초점(Camera Shake), 공격 선딜, 후딜, 캔슬 프레임(Animation Cancel), 물리 피격 반응과 래그돌(Ragdoll), 파편, 검기 잔상, 피격 시 하얗게 번쩍임, 컨트롤러 진동과 입력 버퍼(Input Buffer).'
      },
      {
        title: '08 오디오, 음악, 성우',
        body: '상호작용과 환경 효과음 생성(SFX), 상황에 따라 바뀌는 배경음악(Adaptive BGM), 여러 감정의 캐릭터 음성과 음성 복제(TTS), 공간 오디오와 거리 감쇠, 믹싱과 음량 통일.'
      },
      {
        title: '09 스테이지, 서사, AI 네이티브 플레이',
        body: '스테이지 동선, 유도, 긴장과 휴식의 리듬 곡선, 절차적 맵과 던전 생성(PCG), 세계관, 대화 트리, 다중 엔딩 스크립트, 기억하는 AI NPC와 실시간 자유 대화, 동적 스토리 디렉터(AI Director), 부담 없는 초보자 튜토리얼 스테이지.'
      },
      {
        title: '10 테스트, 최적화, 엔지니어링',
        body: 'AI 봇 자동 플레이로 버그 찾기, 프레임레이트, 드로우 콜, 메모리 점검(Profiler), 빌드 용량 줄이기와 여러 플랫폼 대응, 다국어 자동 현지화와 교정(L10n), 크래시 로그 수집과 핫픽스.'
      },
      {
        title: '11 출시, 해외 진출, 수익화',
        body: 'Steam 스토어 페이지 캡슐 이미지와 비주얼 패키징, 실제 플레이 예고편과 숏폼 영상, 체험판과 신작 행사로 위시리스트 모으기(Wishlist), 해외 크리에이터와 스트리머에게 키 배포, 커뮤니티 피드백 반영과 업데이트 로그, 일회성 구매, 인앱 결제, DLC, 다른 플랫폼 이식.'
      }
    ],
    tips: [
      '처음부터 11단계를 다 하려 하지 말고, 01의 핵심 루프와 프로토타입으로 "재미있는지"부터 확인한 뒤 필요한 단계만 골라 진행합니다.',
      '단계 이름을 그대로 AI에게 주면 됩니다. 예: "Godot로 2D 액션 게임을 만들고 있어. 07 타격감 단계의 히트스톱과 카메라 셰이크를 넣어 줘."',
      '02, 03의 에셋 생성 도구는 상업용 사용 조건(라이선스)을 출시 전에 꼭 확인합니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'claude-mem',
    kind: 'skill',
    categories: ['planning'],
    title: '세션이 바뀌어도 작업을 기억하는 메모리 플러그인 (claude-mem)',
    summary: 'Claude Code 옆에서 다른 AI가 작업 내용을 짧은 메모로 정리해 두고, 다음 세션을 시작할 때 그 프로젝트의 중요한 메모를 자동으로 넣어 주는 플러그인. 같은 파일을 다시 읽거나 이미 고친 실수를 반복하는 일을 줄여 줍니다.',
    keywords: [
      'claude-mem', '클로드 멤', 'Claude Mem', '메모리', 'memory', '기억', '장기 기억', '영구 메모리', 'persistent memory', '세션 기억', '세션 간 기억', '맥락 유지', '컨텍스트 유지',
      '컨텍스트', 'context', '토큰 절약', '작업 기록', '작업 요약', '세션 요약', '이전 작업 찾기', '지난 작업', '메모 검색', 'mem-search', 'learn-codebase', '코드베이스 학습',
      'Claude Code', '클로드 코드', '플러그인', 'plugin', '스킬', 'skill', '훅', 'hook', 'MCP', 'Codex', 'Cursor', 'OpenCode', '에이전트', '바이브 코딩', '개발 생산성'
    ],
    source: { label: 'GitHub thedotmack/claude-mem', url: 'https://github.com/thedotmack/claude-mem' },
    group: 'thedotmack/claude-mem',
    prerequisites: [
      'Node.js 20.19 이상(20.x) 또는 22.12 이상, 플러그인을 지원하는 최신 Claude Code. Bun과 uv는 없으면 자동으로 설치됩니다.',
      '설치 중 브라우저 로그인 화면이 나옵니다. 메모 정리 AI로 "claude-mem observer"를 고르면 결제 수단을 입력하는 30일 무료 체험이 시작되고, 체험이 끝나면 구독하지 않는 한 내 Anthropic 요금제로 돌아갑니다. 내 OpenRouter, Gemini 키나 Anthropic 요금제를 고를 수도 있습니다.'
    ],
    steps: [
      {
        title: '설치',
        link: { label: 'claude-mem 저장소 바로가기', url: 'https://github.com/thedotmack/claude-mem' },
        body: '터미널에서 아래 명령을 실행합니다. 설치 프로그램이 PC에 있는 에이전트를 찾아 어디에 설치할지 묻습니다. 끝나면 Claude Code를 다시 시작합니다. Windows에서 npm을 찾지 못하면 Node.js를 설치하고 터미널을 다시 엽니다.',
        code: 'npx claude-mem install'
      },
      {
        title: '또는 Claude Code 안에서 플러그인으로 설치',
        body: 'Claude Code 입력창에서 차례로 실행하고 Claude Code를 다시 시작합니다. npm install -g claude-mem은 라이브러리만 설치되고 플러그인이 등록되지 않으니 쓰지 않습니다.',
        code: '/plugin marketplace add thedotmack/claude-mem\n/plugin install claude-mem'
      },
      {
        title: '평소처럼 작업하기',
        body: '따로 할 일은 없습니다. AI가 읽고, 고치고, 실행한 내용이 메모로 쌓이고, 세션이 끝나면 요약이 만들어집니다. 같은 프로젝트에서 두 번째 세션부터 이전 메모 목록이 자동으로 들어갑니다.'
      },
      {
        title: '처음부터 저장소 전체를 기억시키기 (선택)',
        body: '두 번째 세션까지 기다리지 않고 저장소 전체를 먼저 익히게 하려면 learn-codebase 스킬을 부릅니다. 보통 저장소 기준 5분쯤 걸립니다.',
        code: '/learn-codebase'
      },
      {
        title: '스킬 이름을 넣어 지난 작업 찾기',
        body: '설치된 스킬이 많으면 이름을 붙이지 않은 요청에는 이 스킬이 쓰이지 않을 수 있습니다. mem-search 스킬 이름을 넣어 요청합니다. 목록 → 앞뒤 흐름 → 필요한 메모만 자세히, 3단계로 찾아서 토큰을 아낍니다.',
        code: 'claude-mem의 mem-search 스킬로 지난번에 로그인 버그를 어떻게 고쳤는지 찾아 줘.'
      }
    ],
    tips: [
      '기억은 내 PC의 ~/.claude-mem 폴더에 저장됩니다. 클라우드 동기화는 직접 켤 때만 동작합니다.',
      '익명 사용 통계가 기본으로 켜져 있습니다. 끄려면 npx claude-mem telemetry disable 을 실행합니다.',
      'AI가 읽고 실행한 내용이 기록되므로, 비밀번호나 키처럼 남기면 안 되는 내용은 <private>...</private>로 감싸면 저장, 검색, 동기화에서 빠집니다.',
      '훅이 claude-mem 명령을 찾지 못한다는 오류가 나면 npx claude-mem doctor 로 점검합니다.',
      'Codex, Cursor, OpenCode 등 다른 에이전트도 지원합니다(npx claude-mem install --ide <이름>). 이미 쌓인 메모리를 정리하고 싶을 때는 "메모리 정리" 프롬프트를 함께 참고합니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'liquid-glass-ui',
    kind: 'site',
    categories: ['design'],
    title: '리퀴드 글래스 React 컴포넌트 (Liquid Glass UI)',
    summary: '버튼, 탭, 슬라이더, 스위치, 메뉴, 대화상자 등을 물방울처럼 휘고 번지는 유리 질감으로 그려 주는 React 컴포넌트 모음. WebGL2로 그리며, 파일을 내 프로젝트에 복사해 쓰는 방식이고 MIT 라이선스입니다.',
    keywords: [
      '유리 질감', 'UI',
      '리퀴드 글래스', 'Liquid Glass', 'Liquid Glass UI', '글래스모피즘', 'glassmorphism', '유리 효과', '글래스 효과', '유리 버튼', 'iOS 26',
      'React', '리액트', 'Next.js', 'Vite', 'Tailwind', '테일윈드', 'shadcn', '컴포넌트', 'component', 'UI 컴포넌트', 'UI 키트', 'WebGL', 'WebGL2', '셰이더',
      '버튼', '탭', '슬라이더', '스위치', '체크박스', '셀렉트', '드롭다운', '메뉴', '팝오버', '검색창', '입력창', '대화상자', '모달', '아코디언', '토스트', '날짜 선택',
      '인터랙션', '마이크로 인터랙션', '애니메이션', '웹 디자인', '앱 디자인', '오픈소스', 'MIT'
    ],
    source: { label: 'Liquid Glass UI 문서', url: 'https://liquidglass.onemorethink.dev/docs' },
    prerequisites: [
      'React 19 프로젝트(Next.js 15 이상, Vite 등), Tailwind CSS v4, 소스 폴더를 가리키는 @/ import 별칭(shadcn 기본값).',
      'WebGL2를 지원하는 최신 브라우저에서 유리 효과가 보입니다. 지원하지 않으면 일반 CSS 모양으로 표시됩니다.'
    ],
    steps: [
      {
        title: '문서에서 컴포넌트 둘러보기',
        link: { label: 'Liquid Glass UI 문서 바로가기', url: 'https://liquidglass.onemorethink.dev/docs' },
        body: '첫 화면에서 각 컴포넌트를 직접 눌러 보고 끌어 볼 수 있습니다. 버튼은 포인터 아래서 부풀고, 탭은 선택 표시가 렌즈처럼 지나가며, 셀렉트는 목록이 버튼에서 물방울처럼 늘어났다 끊어집니다.'
      },
      {
        title: 'shadcn CLI로 설치',
        body: '프로젝트 폴더에서 아래 명령을 실행하면 모든 컴포넌트가 components/liquid-glass/에 들어갑니다. 컴포넌트 하나만 필요하면 그 컴포넌트 문서 페이지에 있는 명령을 씁니다. 공식 안내대로 shadcn 버전을 고정해서 씁니다(@latest 아님).',
        code: 'npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json'
      },
      {
        title: '또는 파일을 직접 복사',
        link: { label: 'GitHub 컴포넌트 폴더 바로가기', url: 'https://github.com/bilalgursen/liquid-glass/tree/main/src/components/liquid-glass' },
        body: '저장소의 src/components/liquid-glass/ 폴더를 내 프로젝트의 components/liquid-glass/로 복사합니다. npm 패키지나 CSS 파일은 따로 필요 없습니다(일부 컴포넌트는 @ui-sdk/core, @ui-sdk/react, three가 필요).'
      },
      {
        title: '화면에 쓰기',
        body: '불러와서 감싸기만 하면 됩니다. 색과 모양은 className, bg-*, text-* 같은 클래스로 바꿉니다.',
        code: "import { GlassButton } from '@/components/liquid-glass'\n\nexport function Hero() {\n  return <GlassButton material=\"tinted\" className=\"bg-sky-500 text-white\">Get started</GlassButton>\n}"
      }
    ],
    tips: [
      '단 하나의 규칙: 파일을 고치지 말고 그대로 복사합니다. 유리 모양은 셰이더 상수와 스프링 값에서 나오므로, 바꾸고 싶으면 props와 클래스 이름으로만 바꿉니다.',
      'AI에게 맡길 때는 llms.txt 주소(https://liquidglass.onemorethink.dev/llms.txt)를 함께 주면, 엔진을 다시 짜지 말고 공식 명령으로 설치하라는 규칙까지 읽고 작업합니다.',
      '화면 전체를 만들 때 공식 권장: 패널은 일반 요소로 두고 유리는 버튼 같은 조작 요소에만 씁니다. 한 줄 높이는 40 또는 48px, 유리 버튼끼리는 8px 이상 띄웁니다. 아이콘은 들어 있지 않아 따로 설치합니다(예시는 Hugeicons).',
      '다크 모드는 주변 배경색과 요소 색을 읽어 자동으로 맞춥니다. 움직임 줄이기 설정이 켜져 있으면 애니메이션이 멈춥니다.',
      '움직이는 동안에만 그리고 멈추면 렌더링을 완전히 쉬어서, 가만히 있을 때는 부담이 없습니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'anthropic-frontend-design',
    kind: 'skill',
    categories: ['design'],
    title: '앤트로픽 공식 웹 디자인 규칙 (frontend-design 스킬)',
    summary: 'Anthropic이 공개한 Claude용 디자인 스킬. 코드를 쓰기 전에 색, 글꼴, 레이아웃 설계안부터 만들고, 크림+주황 배경이나 똑같은 둥근 카드 같은 "AI가 만든 티 나는" 기본값을 걸러 낸 뒤 만들게 합니다.',
    keywords: [
      'frontend-design', '프론트엔드 디자인', 'Anthropic', '앤트로픽', '공식 스킬', 'anthropics/skills', 'example-skills', 'Claude Code', '클로드 코드', '스킬', 'skill', '플러그인',
      '웹 디자인', 'UI', '디자인 규칙', '디자인 가이드', 'AI 티', 'AI 느낌 없애기', 'AI스러운 디자인', '템플릿 같은 디자인', '뻔한 디자인', '디자인 퀄리티',
      '설계안', '디자인 토큰', '컬러 팔레트', 'hex', '폰트', '타이포그래피', '와이어프레임', 'ASCII 와이어프레임', '레이아웃',
      '크림 배경', '#F4F1EA', '#D97757', '테라코타', 'SaaS 카드', '그라데이션', '아이브로우', 'eyebrow', '대문자 라벨', '화살표', '가운뎃점',
      '모션', '페이드 인', '애니메이션 절제', '포인트 하나', 'UX 라이팅', 'UX writing', '마이크로카피', '버튼 문구', '사용자 언어', '랜딩 페이지', '홈페이지'
    ],
    source: { label: 'GitHub anthropics/skills (frontend-design)', url: 'https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md' },
    group: 'anthropics/skills',
    prerequisites: [
      'Claude Code. Claude.ai 유료 플랜에는 이 예시 스킬들이 이미 들어 있습니다.'
    ],
    steps: [
      {
        title: '스킬 저장소를 마켓플레이스로 추가',
        link: { label: 'anthropics/skills 저장소 바로가기', url: 'https://github.com/anthropics/skills' },
        body: 'Claude Code 입력창에서 실행합니다.',
        code: '/plugin marketplace add anthropics/skills'
      },
      {
        title: 'frontend-design이 들어 있는 플러그인 설치',
        body: 'frontend-design은 example-skills 플러그인에 들어 있습니다(canvas-design, theme-factory, webapp-testing 등과 함께). 설치 후 Claude Code를 다시 시작합니다.',
        code: '/plugin install example-skills@anthropic-agent-skills'
      },
      {
        title: '스킬 이름을 넣어 요청',
        body: '설치된 스킬이 많으면 이름을 붙이지 않은 요청에는 이 스킬이 쓰이지 않을 수 있습니다. 공식 안내도 스킬 이름을 말해서 부르라고 합니다. 요청하면 먼저 설계안(색 4~6개, 글꼴 역할, ASCII 와이어프레임, 원칙)을 보여 주고, 뻔한 부분을 고친 뒤 코드를 씁니다.',
        code: 'frontend-design 스킬로 동네 빵집 예약 페이지를 만들어 줘. 코드 쓰기 전에 설계안부터 보여 줘.'
      }
    ],
    tips: [
      '코드 전에 설계안 먼저: 색은 이름 붙인 hex 4~6개, 글꼴과 역할, 한 문장 설명과 ASCII 와이어프레임으로 레이아웃(정렬 포함), 이 페이지만의 원칙.',
      '설계안에 흔한 AI 기본값이 보이면 고치고 무엇을 왜 바꿨는지 말한 뒤 코딩합니다. 예: 크림 배경(#F4F1EA 근처)+세리프+테라코타 포인트(#D97757 근처), 거의 검정 배경+형광 초록이나 주홍 포인트 하나, 신문처럼 가는 선과 빽빽한 단, 똑같은 둥근 카드와 같은 회색 그림자, 장식용 그라데이션. 단, 의뢰서가 그 스타일을 원하면 그대로 따릅니다.',
      '피할 글자 처리: 제목 속 한 단어만 기울임, 굵게, 다른 색으로 강조하기, 대문자 라벨, 내용 위에 붙는 불필요한 작은 라벨(eyebrow), 버튼과 링크 뒤 → 붙이기, A · B · C처럼 가운뎃점으로 잇기. 01 / 02 / 03 번호는 내용이 진짜 순서일 때만 씁니다.',
      '모션은 아껴서: 섹션마다 반복되는 페이드+슬라이드 등장, 모든 카드의 호버 효과는 AI가 만든 티가 납니다. 한 번의 잘 짜인 순간이 낫고, 사용자가 누르거나 펼칠 때 무엇이 바뀌었는지 보여 주는 모션은 괜찮습니다. 과감함은 한 곳에만 쓰고 나머지는 조용하게 둡니다.',
      '문구는 사용자 말로: "제출" 대신 "변경사항 저장", "웹훅 설정" 대신 "알림 관리". 버튼이 "게시"면 완료 메시지도 "게시됨"처럼 같은 말을 씁니다. 오류 메시지는 사과하지 말고 무엇이 잘못됐고 어떻게 고치는지 알려 줍니다.',
      '기본 품질: 모바일 대응, 키보드 포커스 표시, 움직임 줄이기 설정 존중, 접근성. 스크린샷을 찍어 스스로 검토하고, "나가기 전에 거울을 보고 액세서리 하나를 빼라"는 샤넬의 조언처럼 장식 하나를 덜어 냅니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'apple-design-resources',
    kind: 'site',
    categories: ['design'],
    title: 'Apple 공식 디자인 리소스 (UI 키트, 서체, 아이콘, 제품 베젤)',
    summary: 'Apple이 제공하는 iPhone, iPad, Mac, Apple Watch, Vision Pro 앱 디자인용 공식 자료 모음. Figma/Sketch UI 키트, 앱 아이콘 템플릿, SF Pro 등 시스템 서체, SF Symbols, Icon Composer, 기기 베젤 이미지를 내려받을 수 있습니다.',
    keywords: [
      '애플', '아이폰', '맥북', '아이패드',
      'Apple', 'Apple Developer', '애플 디자인', 'iPhone', 'iPad', 'Mac', '맥', 'MacBook', 'Apple Watch', '애플워치', 'Vision Pro', '비전 프로', 'Apple TV',
      'iOS', 'iPadOS', 'macOS', 'watchOS', 'visionOS', 'tvOS', 'iOS 27', 'HIG', '휴먼 인터페이스 가이드라인', 'Human Interface Guidelines',
      'UI 키트', 'UI kit', '디자인 템플릿', 'Figma', '피그마', 'Sketch', '스케치', '앱 디자인', '모바일 앱 디자인', 'UI', '목업', 'mockup',
      '앱 아이콘', '앱 아이콘 템플릿', 'Icon Composer', '아이콘 컴포저', 'Liquid Glass', '리퀴드 글래스', 'SF Symbols', '아이콘', '심볼',
      'SF Pro', 'SF Compact', 'SF Mono', 'New York', '샌프란시스코 폰트', 'San Francisco', '애플 폰트', '시스템 서체', '폰트',
      '베젤', '제품 베젤', '기기 프레임', 'device frame', '스크린샷 목업', '앱 스토어 스크린샷', 'Apple Pay', 'Apple로 로그인', 'Sign in with Apple', '위젯', '실시간 현황'
    ],
    source: { label: 'Apple 디자인 리소스', url: 'https://developer.apple.com/kr/design/resources/' },
    steps: [
      {
        title: '플랫폼별 UI 키트 받기',
        link: { label: 'Apple 디자인 리소스 바로가기', url: 'https://developer.apple.com/kr/design/resources/' },
        body: '맨 위 메뉴에서 iOS 및 iPadOS, macOS, tvOS, watchOS, visionOS 중 하나를 고르고 Figma 또는 Sketch UI 키트를 받습니다. 현재 버전은 iOS 27, iPadOS 27, macOS 27 등입니다. iOS 및 iPadOS에는 앱 아이콘 템플릿(Figma, Sketch, Photoshop, Illustrator)도 있습니다.'
      },
      {
        title: '시스템 서체와 SF Symbols 받기',
        body: '서체 영역에서 SF Pro(iOS, iPadOS, macOS, tvOS 시스템 서체), SF Compact(watchOS), SF Mono(코드용), New York(읽기용 세리프) 등을 받습니다. SF Symbols는 San Francisco 서체와 맞춰 그린 7,000개 넘는 기호 모음으로, 9가지 굵기와 3가지 크기를 지원합니다(macOS Sonoma 이후 필요).'
      },
      {
        title: 'Icon Composer로 앱 아이콘 만들기',
        body: '도구 영역의 Icon Composer로 iPhone, iPad, Mac, Apple Watch용 Liquid Glass 여러 겹 아이콘을 한 디자인으로 만들고, 마케팅용 평면 버전도 내보낼 수 있습니다(macOS Sequoia 이후 필요). 이 도구들은 Mac 전용입니다.'
      },
      {
        title: '기능별 템플릿과 제품 베젤',
        body: '기술 영역에는 Apple Pay, Apple로 로그인 버튼, 실시간 현황, 메시지, 지갑, TipKit 같은 기능별 템플릿이 있습니다. 제품 베젤 영역에서는 최신 iPhone, iPad, MacBook, Apple Watch 등의 프레임 이미지(Photoshop, PNG)를 받아 화면 캡처를 끼워 넣을 수 있습니다.'
      }
    ],
    tips: [
      'Figma만 쓴다면 UI 키트와 기능별 템플릿 중 "Figma" 표시가 있는 것만 받으면 됩니다. tvOS와 일부 템플릿은 Sketch 파일만 있습니다.',
      '앱 디자인 규칙은 같은 메뉴의 HIG(Human Interface Guidelines)에서 함께 봅니다.',
      '제품 베젤을 마케팅 자료에 쓸 때는 Apple의 마케팅 리소스와 아이덴티티 지침을 먼저 확인하라고 안내합니다. 서체도 내려받을 때 나오는 사용 조건을 확인합니다.',
      '앱 마케팅용 Apple Pay, Apple 지갑, Apple Music 등의 배지와 로고는 페이지 맨 아래 "Apple 배지 및 로고 보기"에 있습니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'agent-setup-guide',
    kind: 'tip',
    categories: ['planning'],
    title: 'AI 에이전트를 잘 쓰는 법 (브리프, 메모리, 스킬, 평가)',
    summary: '같은 모델을 써도 결과가 다른 건 모델을 둘러싼 셋업 차이라는 관점의 가이드 요약(Greg Isenberg). 브리프 쓰는 법, 메모리 폴더, 나만의 스킬, 평가로 테스트하기, 안목 파일, 여러 에이전트 돌리기, 도구 연결과 예약까지 7단계로 정리했습니다.',
    keywords: [
      'AI 에이전트', '에이전트', 'agent', 'AI 활용', 'AI 잘 쓰는 법', '에이전트 셋업', '작업 시스템', '워크플로', 'workflow', 'Claude Code', '클로드 코드', 'Codex', 'Grok Bot', 'Greg Isenberg', '그렉 아이젠버그',
      '브리프', 'brief', '프롬프트 템플릿', '목표 맥락 완료 기준', '질문 먼저', '반대 의견', '음성 입력',
      '메모리', '메모리 폴더', 'brain', 'AGENTS.md', 'CLAUDE.md', 'me.md', 'voice.md', 'facts.md', 'decisions.md', 'inbox.md', 'handoff.md', '인수인계', '컨텍스트 부패', 'context rot', '새 세션', '서브에이전트',
      '스킬', 'skill', 'SKILL.md', '스킬 만들기', '나만의 스킬', '반복 업무', '업무 자동화',
      '평가', 'eval', 'evals', '테스트', '채점', 'LLM 심판', 'LLM as a judge', '통과율', '자동 개선', '카파시', 'Karpathy',
      '안목', 'taste', 'taste.md', '취향', '검토 에이전트', '주도성', '불편 목록',
      '병렬 에이전트', '멀티 에이전트', 'git worktree', '워크트리', '백로그', '모델 선택', '사용 한도',
      'MCP', '커넥터', '아침 브리핑', '야간 리뷰', 'dreaming', '루틴', '예약 작업', '자동화', '생산성'
    ],
    steps: [
      {
        title: '0. 에이전트가 일할 곳 정하기',
        body: '내 컴퓨터 폴더에서 도는 도구(Claude Code, Codex 등: 파일을 직접 보고 git으로 관리 가능)와 클라우드에서 계속 도는 봇(Grok Bot 등: 노트북을 덮어도 동작) 중 매일 열 도구를 고릅니다. 무엇을 고르든 메모리, 스킬, 평가는 일반 텍스트 파일로 따로 보관해 다른 도구로 옮길 수 있게 합니다.'
      },
      {
        title: '1. 신입 직원에게 하듯 브리핑하기',
        body: '한 줄 요청 대신 같은 형식의 브리프를 씁니다. 핵심은 마지막 줄: 시작 전에 질문하게 하면 고치기 쉬울 때 빈틈이 드러납니다. 큰 일은 계획을 먼저 받아 승인하고, 스타일이 중요하면 좋아하는 예시와 싫어하는 예시를 하나씩 보여 줍니다. 타이핑보다 말로 불러 주면 맥락이 더 담기고, 에이전트는 동의하는 경향이 있으니 "네 프로젝트라면 뭘 다르게 하겠어?"처럼 반대 의견을 요청합니다. 결과가 빗나가면 결과물이 아니라 브리프를 고쳐 다시 돌립니다.',
        code: '목표: [원하는 것과 그게 중요한 이유]\n맥락: [누구를 위한 것인지, 이미 있는 것, 먼저 읽을 파일]\n완료 기준: [결과물, 형식, 분량]\n피할 것: [전에 본 실수, 이미 시도했다가 안 된 것]\n검수: [보여 주기 전에 확인할 방법]\n시작하기 전에 불분명한 점을 최대 다섯 개 질문해 줘.'
      },
      {
        title: '2. 메모리 폴더 만들기',
        body: '메모리는 에이전트가 작업 전에 읽는 텍스트 파일 폴더입니다. 예: AGENTS.md(규칙, Claude Code는 CLAUDE.md), me.md(나와 결정 방식), voice.md(글투와 예시), facts.md(말해도 되는 사실), decisions.md(무엇을 언제 왜 결정했는지), people/, projects/. 규칙에는 "작업 전 읽기, 삭제 금지, 새 사실엔 날짜, 서로 다르면 묻기, 모르면 추측 말고 묻기"를 넣습니다. 처음엔 에이전트에게 한 번에 한 질문씩 인터뷰하게 해서 채우고, 작업이 끝날 때마다 배운 것을 날짜와 함께 추가하게 합니다. 파일은 한 페이지 안으로, 매주 낡거나 어긋난 내용을 점검합니다. 세션이 길어져 답이 흐려지면(context rot) 인수인계 문서를 쓰게 하고 새 세션에서 이어 갑니다.',
        code: '새 세션에서 이어서 할 거야. handoff.md를 한 페이지 안으로 써 줘: 결정한 것과 이유, 끝난 것과 남은 것, 중요한 파일, 시도했지만 안 된 것.'
      },
      {
        title: '3. 나만의 스킬 쓰기',
        body: '스킬은 한 가지 일을 위한 한 페이지 지침서입니다. 빈 페이지에서 쓰지 말고, 에이전트와 일을 한 번 맞게 끝낸 뒤 그 과정을 스킬로 적게 합니다. 맨 위 설명(description)에 실제로 요청할 때 쓰는 말을 넣어야 에이전트가 알아서 꺼내 씁니다. 틀릴 때마다 고친 내용을 "피할 실수"에 한 줄씩 추가하고, 규칙마다 이유를 적으면 처음 보는 상황에서도 바르게 판단합니다. 스킬 하나에는 일 하나만, "완료된 모습"도 적습니다. 이전 대화 없는 새 세션에서 스킬만으로 해내면 완성입니다.',
        code: '방금 한 작업을 스킬로 만들어 줘. 언제 쓰는지, 순서대로 된 단계, 끝내기 전 확인할 것, 오늘 내가 고쳐 준 실수를 모두 넣고 한 페이지 안으로 skills/[이름]/SKILL.md에 저장해.'
      },
      {
        title: '4. 평가(eval)로 테스트하기',
        body: '평가는 정답을 아는 일을 주고 결과를 채점하는 시험입니다. 먼저 최근 세션 30개쯤을 직접 읽고 통과/실패와 실패 이유를 적으면 반복되는 실패 4~5가지가 보입니다. 과거 실제 사례 20개쯤을 사례마다 폴더(요청, 실제로 보낸 좋은 결과, 왜 좋았는지)로 모으고, 3분의 1은 어려운 사례로 넣습니다. 채점은 점수(1~5점) 대신 예/아니오 질문 3~6개로, 작업한 모델과 다른 모델을 심판으로 씁니다. 심판은 내가 직접 채점한 10개와 비교해 맞춰 둡니다. 스킬을 하나 바꾸고 다시 돌려 통과율이 오를 때만 유지합니다. 사례마다 3번 돌려 편차를 보고, 비용과 시간도 함께 적고, 튜닝 중에 보지 않는 사례 5개를 따로 남겨 진짜 나아졌는지 확인합니다.'
      },
      {
        title: '4-1. 개선 루프를 에이전트에게 맡기기',
        body: '테스트를 믿을 수 있으면 에이전트가 혼자 스킬을 고치게 할 수 있습니다(카파시가 학습 코드 개선에 쓴 방식과 같음). 핵심은 범위를 좁히는 것: 고칠 수 있는 파일은 스킬 하나, 개선할 숫자는 통과율 하나. 사례와 채점기는 잠가서 시험을 쉽게 만드는 꼼수를 막고, 마지막에 따로 남긴 사례로 확인합니다.',
        code: 'skills/[이름]/SKILL.md만 고칠 수 있어. 사례와 채점기는 건드리지 마.\n최대 20번 반복: 평가 실행 → 가장 흔한 실패 하나 고르기 → 작은 변경 하나 → 다시 평가, 오르면 커밋하고 아니면 되돌리기 → log.md에 한 줄 기록.\n통과율 95%면 멈추고, 따로 남긴 사례 5개 결과를 보고해.'
      },
      {
        title: '5. 안목과 주도성 기르기',
        body: 'taste.md에 좋아하는 작업 5개와 싫어하는 작업 5개(각각 이유 한 줄), 항상 원하는 것, 늘 잘라 내는 것을 적습니다. 무언가를 거절할 때마다 이유를 한 줄 추가하고, 같은 것을 여러 버전 만들게 해서 고른 뒤 탈락 이유를 적으면 빨리 쌓입니다. 이 파일을 검토 에이전트에게 주고 "출고 / 수정 / 다시"만 판정하게 합니다. 주도성은 일하며 짜증 난 일을 목록으로 적고 매주 가장 시간을 잡아먹은 것 하나를 에이전트로 해결하는 습관으로 기릅니다. "안 돼요"가 나오면 다른 방법 세 가지를 묻고, AGENTS.md에 혼자 해도 되는 일과 반드시 물어야 하는 일(돈, 고객에게 나가는 일)을 적어 둡니다.'
      },
      {
        title: '6. 에이전트 여러 개 돌리기',
        body: '서로 의존하지 않는 작업 2~3개로 시작합니다. 코드는 git worktree로 각자 별도 사본에서 작업하게 하고, 다른 회사 모델로 도는 검토 에이전트가 taste와 평가 기준으로 먼저 확인한 뒤 나에게는 요약만 오게 합니다. 끝이 명확하고 평가가 있는 일이 병렬에 맞고, 판단이 많은 일은 직접 앉아서 합니다. 진행 상황은 로그로 남겨 하루 두 번 몰아서 보고, 써 둔 브리프는 백로그 폴더에 쌓아 둡니다. 계획과 검토는 강한 모델, 중간 작업은 빠르고 저렴한 모델을 씁니다. 사용 한도에 걸리면 에이전트가 한도를 기다리는지 나를 기다리는지 먼저 봅니다.',
        code: 'git worktree add ../myapp-pricing-page -b pricing-page\ngit worktree add ../myapp-onboarding -b onboarding'
      },
      {
        title: '7. 도구를 연결하고 일정에 올리기',
        body: '이메일, 캘린더부터 읽기 전용으로 하나씩 연결하고(MCP 커넥터 등), 연결할 때마다 작은 테스트를 합니다. 일을 손으로 한 번 하고 → 스킬로 저장하고 → 그 스킬을 예약 작업에 올리는 순서가 잘 통합니다. 첫 루틴으로는 초안만 쓰는 아침 브리핑(답장 필요한 메일과 초안, 오늘 회의와 준비 사항, 밀린 일), 두 번째로는 그날 세션을 읽고 메모리와 스킬 변경안을 따로 폴더에 제안하는 야간 리뷰가 좋습니다. 새 루틴은 처음 2주쯤 초안 모드로 두고, 비밀번호와 카드 번호는 채팅에 넣지 않으며, 보내기, 결제, 삭제는 먼저 묻게 합니다.'
      }
    ],
    tips: [
      '지름길: 에이전트에게 셋업을 같이 하자고 합니다. brain/ 폴더와 기본 파일 만들기 → AGENTS.md 규칙 쓰기 → 인터뷰로 me/voice/facts 채우기 → 가장 싫은 주간 업무를 같이 해 보고 스킬로 저장 → 과거 예시 10개로 평가 만들기 → 평가 한 번 실행 → taste.md 쓰기 → 가능하면 아침 브리핑과 야간 리뷰 예약. "한 단계씩, 내 답을 기다렸다가 다음으로"라고 덧붙입니다.',
      '딱 하나만 한다면 오늘 메모리 폴더를 만듭니다. 나머지가 전부 쉬워집니다.',
      '모든 단계는 결국 같은 일입니다. 머릿속에만 있던 원하는 것, 아는 것, 일하는 방식, 좋은 것의 기준을 에이전트가 읽을 수 있는 파일로 꺼내 두는 것. 파일은 도구보다 오래 남아 더 좋은 모델이 나와도 그대로 씁니다.',
      '같은 말을 에이전트에게 두 번 하고 있다면 메모리 폴더에 뭔가 빠져 있다는 신호입니다. 자꾸 다시 쓰는 브리프는 스킬로 만들 후보입니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'juice-design-model',
    kind: 'site',
    categories: ['design'],
    title: '디자인 모델 Juice',
    summary: 'Claude Code 같은 코딩 에이전트로 작업하면서 디자인만 Juice에게 맡기는 방식. 요청을 보내면 레이아웃, 글꼴, 색, 문구, 사진까지 정해진 완성 HTML 페이지가 돌아오고, 에이전트는 그 디자인을 그대로 살려 개발합니다. 코딩 에이전트의 플러그인으로 쓸 수 있습니다.',
    keywords: [
      '디자인',
      'Juice', '주스', 'Juice-1', 'tryjuice', '디자인 모델', 'AI 디자인', 'AI 디자이너', '디자인 AI', 'taste model', '안목 모델', '디자인 위임', '디자인 맡기기',
      'Claude Code', '클로드 코드', 'Codex', 'Cursor', 'Antigravity', 'ChatGPT', 'Claude', '플러그인', 'plugin', 'MCP', '스킬', 'skill', '코딩 에이전트',
      '웹 디자인', 'UI', '랜딩 페이지', '홈페이지', '웹앱', '앱 화면', '모바일 앱', '대시보드', '이메일 디자인', '슬라이드', 'PPT', '피피티', '발표 자료', '피치덱', 'PDF', 'HTML', '시안', '디자인 시안', 'API'
    ],
    source: { label: 'Juice', url: 'https://tryjuice.ai/' },
    prerequisites: [
      'Juice 계정(브라우저 로그인). 생성할 때 크레딧이 쓰이며, 크레딧이 떨어지면 결제 페이지에서 충전해야 합니다.',
      'Claude Code, Codex, Cursor 같은 코딩 에이전트. Claude 웹/데스크톱 앱이나 ChatGPT에서도 쓸 수 있습니다.'
    ],
    steps: [
      {
        title: '사이트에서 먼저 써 보기',
        link: { label: 'Juice 바로가기', url: 'https://tryjuice.ai/' },
        body: 'Landing page, Web app, Mobile, Slides 중 하나를 고르고 원하는 화면을 문장으로 적은 뒤 Generate를 누릅니다. 이미지를 첨부할 수 있고, 다른 사람이 만든 결과는 Explore에서 보고 프롬프트를 재사용할 수 있습니다.'
      },
      {
        title: 'Claude Code에 연결',
        link: { label: 'Juice 에이전트 연결 안내 바로가기', url: 'https://tryjuice.ai/platform' },
        body: '터미널에서 아래 명령으로 Juice MCP 서버를 추가합니다. 처음 Juice를 부를 때 브라우저가 열리고 로그인 한 번으로 연결되며, API 키는 필요 없습니다. 스킬까지 함께 설치하려면 공식 사이트 Platform → CLI Agents 탭의 안내문을 에이전트에 붙여 넣거나, 한 줄 설치 스크립트(curl -fsSL https://tryjuice.ai/platform/plugins/juice/install.sh | sh)를 씁니다. 설치 후 Claude Code를 다시 시작합니다.',
        code: 'claude mcp add --transport http juice https://api.tryjuice.ai/mcp'
      },
      {
        title: 'Juice 이름을 넣어 디자인 요청',
        body: '평소처럼 개발을 시키면서 디자인이 필요한 부분에 "Juice로"라고 붙입니다. 요청은 짧게 내 말 그대로 쓰고, 실제 이름, 가격, 날짜 같은 사실만 넣습니다. 한 화면은 1~3분쯤 걸립니다. 다른 방향을 비교하고 싶으면 시안 여러 개(최대 4개)를 달라고 합니다.',
        code: 'Juice로 우리 동네 빵집 랜딩 페이지 디자인을 받아서, 그 디자인 그대로 Next.js로 만들어 줘. 가게 이름은 "온기 베이커리"야.'
      },
      {
        title: '받은 디자인으로 개발',
        body: 'Juice의 결과는 "디자이너가 준 파일"처럼 다룹니다. 에이전트는 글꼴, 색, 간격, 문구, 사진을 바꾸지 않고 그대로 옮기며, 링크, 폼, 데이터 연결만 합니다. 화면이 여러 개면 가장 디자인이 중요한 화면 하나만 Juice로 받고, 나머지 화면은 그 페이지의 디자인 규칙으로 에이전트가 만듭니다.'
      }
    ],
    tips: [
      '디자인은 Juice, 개발은 Claude Code로 역할을 나누는 방식입니다. 결과를 바꾸고 싶으면 손으로 고치지 말고 바꿀 부분만 말하거나, 새 방향이 필요하면 Juice에 다시 요청합니다.',
      '로고, 제품 사진, 스크린샷은 요청에 첨부(최대 4장)하고 어디에 쓸지 말해 줍니다.',
      'Claude 웹/데스크톱 앱에서는 Platform 페이지에서 Claude 플러그인을 내려받아 Plugins → Add → Upload plugin으로 올립니다. 이미지가 안 보이면 Claude 설정 → Capabilities → Additional allowed domains에 *.tryjuice.ai를 추가합니다.',
      '결과 페이지에 내가 주지 않은 가격, 이름, 날짜가 들어 있으면 실제 정보로 바꿔야 합니다.',
      '개발용 API도 있어(API 키 발급) 서버나 스크립트에서 요청을 보내고 완성 HTML을 받을 수 있습니다.',
      '발표 자료와 문서에도 씁니다. Slides 탭이 있고, 결과는 항상 HTML 한 장이라 PPT 파일이 바로 나오지는 않습니다. HTML로 작업해 PDF로 저장하는 방식이면 그대로 이어 쓰기 좋고, .pptx가 꼭 필요하면 Juice 디자인을 방향으로 삼아 에이전트에게 pptx로 다시 만들게 합니다. 여러 장이면 대표 한 장만 Juice로 받고 나머지는 그 스타일로 만들게 하며, 수치와 이름은 직접 넣고 결과에서 다시 확인합니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  },
  {
    id: 'gestalt-agent-tools',
    kind: 'site',
    categories: ['planning'],
    title: 'AI 에이전트 도구를 한곳에서 관리하는 서버 (Gestalt)',
    summary: 'API, MCP 서버, GraphQL, 직접 만든 코드 같은 여러 도구를 내 서버 한 곳에 모아, Claude Code, Codex, Cursor가 같은 방식으로 쓰게 해 주는 오픈소스 플랫폼. 로그인, 키 보관, 권한 관리, 기록까지 내가 관리하는 환경에서 처리합니다. 아직 알파 단계입니다.',
    keywords: [
      'Gestalt', '게슈탈트', '게슈탈트 AI', 'gestaltd', 'Gestalt AI', 'Valon', '에이전트 도구 관리', '도구 관리', 'tool management', 'MCP 게이트웨이', 'MCP gateway', 'MCP 서버 관리',
      'MCP', 'API', 'OpenAPI', 'REST', 'GraphQL', 'CLI', '통합', 'integration', '연동', '커넥터', 'AI 에이전트', '에이전트', 'agent', '에이전트 인프라',
      'Claude Code', '클로드 코드', 'Codex', 'Cursor', '셀프 호스팅', 'self-hosted', '오픈소스', 'Apache 2.0',
      '인증', 'OAuth', '키 관리', '비밀 관리', 'secrets', '토큰', '권한', 'RBAC', '감사 로그', 'audit log', '보안', '사내 도입', '팀 도구', '워크플로', 'Docker', 'Helm'
    ],
    source: { label: 'Gestalt 문서', url: 'https://gestaltd.ai/' },
    prerequisites: [
      '터미널을 쓰는 개발자용 도구입니다. 설치 스크립트(sh)와 Homebrew 안내는 macOS, Linux 기준입니다.',
      '아직 알파 단계라 설정 방법과 API가 버전마다 바뀔 수 있습니다. 실무 도입 전에 최신 문서를 확인합니다.'
    ],
    steps: [
      {
        title: '서버와 CLI 설치',
        link: { label: 'Gestalt GitHub 저장소 바로가기', url: 'https://github.com/valon-technologies/gestalt' },
        body: '서버(gestaltd)와 명령줄 도구(gestalt)를 설치합니다. Homebrew를 쓰면 brew tap valon-technologies/gestalt 후 brew install로 설치할 수도 있습니다.',
        code: 'curl -fsSL https://gestaltd.ai/install-gestaltd.sh | sh\ncurl -fsSL https://gestaltd.ai/install-gestalt.sh | sh'
      },
      {
        title: '서버 실행',
        body: '설정 파일이 없으면 ~/.gestaltd/config.yaml을 만들고, 내장 저장소(SQLite)와 기본 화면, 연습용 HTTPBin 앱을 켠 채 http://localhost:8080 에서 시작합니다.',
        code: 'gestaltd'
      },
      {
        title: 'CLI로 연결해 보기',
        body: '다른 터미널에서 CLI를 서버에 연결하고, 앱 목록을 보고, 연습용 앱의 기능을 한 번 실행해 봅니다.',
        code: 'gestalt init\ngestalt app list\ngestalt app invoke httpbin get_ip'
      },
      {
        title: 'Claude Code에 MCP로 연결',
        body: 'Gestalt에 등록한 도구가 하나의 MCP 주소(http://localhost:8080/mcp)로 모입니다. Claude Code에 이 주소를 한 번만 추가하면 그 뒤로 등록하는 도구를 모두 쓸 수 있습니다. 로그인이 필요한 앱은 Gestalt 화면이나 CLI에서 먼저 연결해 둡니다.',
        code: 'claude mcp add --transport http gestalt http://localhost:8080/mcp'
      }
    ],
    tips: [
      '도구마다 Claude Code, Codex, Cursor에 따로따로 연결하고 키를 나눠 보관하던 일을 서버 한 곳으로 모으는 용도입니다. 팀이나 회사에서 같은 도구를 여러 사람과 에이전트가 쓸 때 특히 쓸모 있습니다.',
      '필요한 기능만 골라 붙이는 방식(Terraform provider처럼)입니다. 내 PC에서는 로그인, 권한 없이 가볍게 돌리고, 운영할 때 인증, 키 암호화 보관, 토큰 갱신, 역할별 권한(RBAC), 감사 로그를 추가합니다.',
      'SaaS가 아니라 내가 관리하는 서버에 설치하는 오픈소스(Apache 2.0)라 데이터와 키를 직접 갖습니다. 운영 배포는 Docker와 Helm 안내가 있습니다.',
      '에이전트 실행 공간(런타임), 워크플로, 에이전트 기능은 아직 알파라 안정적이지 않다고 공식 문서가 밝힙니다.',
      '혼자 몇 개의 MCP만 쓰는 경우라면 Claude Code에 직접 연결하는 편이 더 간단합니다.'
    ],
    createdAt: '2026-12-11',
    updatedAt: '2026-12-11'
  }
];
