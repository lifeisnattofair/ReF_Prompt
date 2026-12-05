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
  }
];
