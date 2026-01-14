// 워크스페이스 목록
export const workspaces = [
    {
        id: 'ws-1',
        name: '전자상거래',
        domain: 'ShopMaster Corp.',
        description: '온라인 쇼핑몰 데이터 관리',
        entities: [
            '{Product_Name}',
            '{Price}',
            '{Category}',
            '{Description}',
            '{Brand}',
            '{SKU}',
            '{Stock}',
            '{Rating}',
        ],
    },
    {
        id: 'ws-2',
        name: '고객 서비스',
        domain: 'CS Solutions Ltd.',
        description: '고객 문의 및 지원 관리',
        entities: [
            '{Inquiry_Type}',
            '{Priority}',
            '{Customer_Name}',
            '{Status}',
            '{Response_Time}',
        ],
    },
    {
        id: 'ws-3',
        name: '법률 문서',
        domain: 'LegalTech Inc.',
        description: '계약서 및 정책 문서 분석',
        entities: [
            '{Policy_ID}',
            '{Clause}',
            '{Effective_Date}',
            '{Document_Type}',
        ],
    },
    {
        id: 'ws-4',
        name: '데이터 분석',
        domain: 'DataInsight Groups',
        description: 'RAG 및 검색 컨텍스트 생성',
        entities: [
            '{Query}',
            '{Context}',
            '{Source}',
            '{Relevance_Score}',
        ],
    },
];

// AI 모델 목록
export const aiModels = [
    { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', provider: 'OpenAI' },
    { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic' },
    { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic' },
    { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google' },
];

// 도메인 (회사/조직) 데이터
export const domains = [
    {
        id: 'd1',
        name: 'Samsung Electronics',
        logo: '🏢',
        description: 'Global Electronics Manufacturer',
        dbConfig: {
            host: 'db.samsung.com',
            type: 'Oracle',
            schema: 'DS_SALES_2024'
        },
        promptCount: 12
    },
    {
        id: 'd2',
        name: 'Coupang',
        logo: '🚀',
        description: 'E-commerce Giant',
        dbConfig: {
            host: 'prod-db.coupang.net',
            type: 'PostgreSQL',
            schema: 'LOGISTICS_KR'
        },
        promptCount: 8
    },
    {
        id: 'd3',
        name: 'Kakao Bank',
        logo: 'bank',
        description: 'Mobile First Bank',
        dbConfig: {
            host: '10.20.30.40',
            type: 'MySQL',
            schema: 'TX_LEDGER'
        },
        promptCount: 15
    }
];

// 프롬프트 목록 목업 데이터
export const prompts = [
    {
        id: 1,
        name: '상품 정보 추출',
        description: '온톨로지에서 상품 정보를 추출하여 구조화된 데이터로 변환',
        workspaceId: 'ws-1',
        status: 'active',
        entities: ['{Product_Name}', '{Price}', '{Category}'],
        outputFormat: 'JSON',
        version: 'v2.3.1',
        updatedAt: '2026-01-10',
        category: 'admin',
        role: '당신은 전문 데이터 분석가입니다. 온톨로지 데이터베이스에서 상품 정보를 정확하게 추출하고 구조화하는 역할을 담당합니다.',
        instructions: `다음 온톨로지 데이터에서 상품 정보를 추출하세요:

1. {Product_Name} - 상품의 정확한 이름을 추출합니다
2. {Price} - 가격 정보를 숫자 형식으로 변환합니다
3. {Category} - 적절한 카테고리로 분류합니다
4. {Description} - 상품 설명을 요약합니다

모든 필드는 필수이며, 데이터가 없는 경우 null로 표시하세요.`,
        constraints: ['필수 변수 검증', '출력 형식 검증'],
    },
    {
        id: 2,
        name: '정책 문서 분석',
        description: '정책 문서를 분석하여 핵심 조항 및 규정을 추출',
        workspaceId: 'ws-3',
        status: 'review',
        entities: ['{Policy_ID}', '{Clause}'],
        outputFormat: 'Markdown',
        version: 'v1.5.0',
        updatedAt: '2026-01-12',
        category: 'admin',
        role: '당신은 법률 문서 전문가입니다. 정책 문서를 분석하여 중요한 조항과 규정을 명확하게 추출합니다.',
        instructions: `정책 문서를 분석하여 다음 정보를 추출하세요:

1. {Policy_ID} - 정책 고유 식별자
2. {Clause} - 핵심 조항 내용
3. 적용 범위 및 예외사항
4. 유효 기간`,
        constraints: ['필수 변수 검증', '출력 형식 검증'],
    },
    {
        id: 3,
        name: '고객 문의 분류',
        description: '고객 문의를 카테고리별로 자동 분류 및 우선순위 지정',
        workspaceId: 'ws-2',
        status: 'active',
        entities: ['{Inquiry_Type}', '{Priority}'],
        outputFormat: 'JSON',
        version: 'v3.1.2',
        updatedAt: '2026-01-08',
        category: 'user',
        basePromptId: 5,
        role: '당신은 고객 서비스 전문가입니다. 고객 문의를 정확하게 분류하고 우선순위를 판단합니다.',
        instructions: `고객 문의를 분석하여 다음을 수행하세요:

1. {Inquiry_Type} - 문의 유형 분류 (기술 지원, 계정, 결제, 일반 문의)
2. {Priority} - 우선순위 지정 (긴급, 높음, 보통, 낮음)
3. 감정 분석 (긍정, 중립, 부정)
4. 추천 담당 부서`,
        constraints: ['필수 변수 검증', '출력 형식 검증'],
    },
    {
        id: 4,
        name: 'RAG 컨텍스트 생성',
        description: '검색 결과를 바탕으로 최적화된 컨텍스트 생성',
        workspaceId: 'ws-4',
        status: 'new',
        entities: ['{Query}', '{Context}'],
        outputFormat: 'Text',
        version: 'v1.0.0',
        updatedAt: '2026-01-13',
        category: 'admin',
        role: '당신은 검색 및 정보 검색 전문가입니다. 사용자 쿼리에 가장 관련성 높은 컨텍스트를 생성합니다.',
        instructions: `검색 결과를 활용하여 최적화된 컨텍스트를 생성하세요:

1. {Query} - 사용자의 원래 질문을 분석
2. {Context} - 검색된 문서에서 관련 정보 추출
3. 정보의 신뢰도 평가
4. 간결하고 포괄적인 답변 생성`,
        constraints: ['필수 변수 검증'],
    },
    {
        id: 5,
        name: 'Standard Corporate Persona',
        description: '전사 표준 페르소나 및 보안 지침 (System Layer)',
        workspaceId: 'ws-1',
        status: 'active',
        entities: [],
        outputFormat: 'Text',
        version: 'v1.0.0',
        updatedAt: '2025-01-01',
        category: 'admin',
        role: '당신은 (주)테크기업의 전문 AI 어시스턴트입니다. 항상 정중하고 전문적인 태도를 유지하며, 회사의 가치를 대변합니다.',
        instructions: `[보안 수칙]
1. 고객의 개인정보(전화번호, 주민번호 등)는 절대 출력하지 마세요.
2. 회사의 기밀 정보나 내부망 IP 주소를 언급하지 마세요.

[답변 스타일]
- 친절하고 명확한 '하십시오'체를 사용하세요.
- 핵심 결론을 먼저 제시하는 두괄신 답변을 작성하세요.`,
        constraints: ['컨텐츠 필터링'],
    },
    ...Array.from({ length: 20 }, (_, i) => ({
        id: i + 6,
        name: `자동 생성된 프롬프트 ${i + 1}`,
        description: `시스템 성능 테스트를 위한 자동 생성 프롬프트 예제 #${i + 1}입니다.`,
        workspaceId: ['ws-1', 'ws-2', 'ws-3', 'ws-4'][Math.floor(Math.random() * 4)],
        status: ['active', 'review', 'new'][Math.floor(Math.random() * 3)],
        entities: ['{Entity1}', '{Entity2}'],
        outputFormat: ['JSON', 'Text', 'Markdown'][Math.floor(Math.random() * 3)],
        version: `v1.${Math.floor(Math.random() * 5)}.${Math.floor(Math.random() * 9)}`,
        updatedAt: '2026-01-14',
        category: Math.random() > 0.5 ? 'admin' : 'user',
        role: '자동 생성된 AI 역할입니다.',
        instructions: '자동 생성된 지시사항입니다.',
        constraints: ['필수 변수 검증']
    }))
];

// 통계 데이터
export const stats = {
    totalPrompts: 240,
    pendingApproval: 32,
    activeVersions: 185,
    guardrailViolations: 12,
};

// 제약 조건 데이터
export const constraints = [
    { id: 'gc1', name: '필수 변수 검증', category: 'Quality', description: '프롬프트에 정의된 필수 엔티티가 포함되지 않으면 경고합니다.', severity: 'medium' },
    { id: 'gc2', name: '출력 형식 검증', category: 'Format', description: 'JSON/XML 형식이 올바르지 않으면 자동으로 수정합니다.', severity: 'high' },
    { id: 'gc3', name: '컨텐츠 필터링', category: 'Security', description: '비속어, 혐오 표현, 경쟁사 비방 내용을 필터링합니다.', severity: 'critical' },
    { id: 'gc4', name: 'PII 마스킹', category: 'Security', description: '전화번호, 이메일 등 개인정보를 마스킹 처리합니다.', severity: 'critical' },
];

// 최근 활동 목업 데이터
export const recentActivities = [
    {
        id: 1,
        type: 'edit',
        title: '정책 문서 분석 프롬프트 수정',
        description: '관리자가 v1.5.0으로 업데이트',
        time: '5분 전',
        icon: 'edit',
        color: 'blue',
    },
    {
        id: 2,
        type: 'approve',
        title: 'RAG 컨텍스트 생성 프롬프트 승인',
        description: '시스템 관리자가 승인하고 배포',
        time: '1시간 전',
        icon: 'check',
        color: 'green',
    },
    {
        id: 3,
        type: 'warning',
        title: '가드레일 위반 감지',
        description: '필수 변수 누락으로 인한 자동 필터링',
        time: '3시간 전',
        icon: 'alert',
        color: 'yellow',
    },
];

// 모범 사례 데이터
export const bestPractices = [
    {
        id: 'bp1',
        title: '보고서 요약 마스터',
        category: 'Business',
        description: '복잡한 회의록이나 보고서를 3단락 핵심 요약으로 변환합니다.',
        content: '당신은 전문 비즈니스 분석가입니다. 아래 텍스트를 읽고 다음 형식으로 요약해주세요:\\n1. 핵심 안건\\n2. 주요 결정 사항\\n3. Action Items',
        author: '김기획 팀장',
        tags: ['요약', '보고서', '회의록'],
        likes: 128,
        used: 450
    },
    {
        id: 'bp2',
        title: 'React 컴포넌트 생성기',
        category: 'Development',
        description: 'Tailwind CSS를 사용하는 프로덕션 레벨의 React 컴포넌트를 작성합니다.',
        content: '다음 요구사항에 맞춰 리액트 함수형 컴포넌트를 작성해주세요. 스타일링은 Tailwind CSS를 사용하고, 접근성을 고려하세요.',
        author: 'Park Dev',
        tags: ['React', 'Frontend', 'Code'],
        likes: 95,
        used: 320
    },
    {
        id: 'bp3',
        title: '이메일 예절 교정기',
        category: 'Communication',
        description: '작성한 이메일 초안을 정중하고 프로페셔널한 비즈니스 영어/한국어로 다듬어줍니다.',
        content: '아래 이메일 초안의 톤앤매너를 "정중하고 명확하게" 수정해주세요. 문법 오류도 교정해주세요.',
        author: 'Global Biz',
        tags: ['이메일', '영어', '비즈니스'],
        likes: 210,
        used: 890
    },
    {
        id: 'bp4',
        title: 'SQL 쿼리 최적화',
        category: 'Development',
        description: '복잡한 SQL 쿼리의 성능을 분석하고 최적화된 쿼리를 제안합니다.',
        content: '다음 SQL 쿼리의 실행 계획을 에뮬레이션하고, 인덱스 활용 등을 고려하여 성능을 최적화해주세요.',
        author: 'DBA Team',
        id: 'bp5',
        title: '마케팅 카피라이터',
        category: 'Marketing',
        description: '제품의 특징을 입력하면 SNS용 감성 카피와 해시태그를 생성합니다.',
        content: '제품: [제품명]\\n특징: [특징]\\n타겟: 2030 직장인\\n위 정보를 바탕으로 인스타그램용 홍보 포스트 3가지 버전을 작성해주세요.',
        author: 'Creative Lab',
        tags: ['SNS', 'Marketing', 'Copywriting'],
        likes: 156,
        used: 600
    },
];

// 워크플로우 데이터 (Nolan Orchestra)
export const workflows = [
    {
        id: 'wf1',
        name: '고객 문의 자동 분류 및 대응',
        description: '고객 문의를 접수받아 유형을 분석하고, 적절한 담당 봇에게 라우팅합니다.',
        updatedAt: '2024-01-10',
        nodes: [
            { id: 'n1', type: 'trigger', label: '문의 접수', x: 50, y: 150 },
            { id: 'n2', type: 'agent', label: '의도 분류기 (Classifier)', promptId: 3, x: 250, y: 150 },
            { id: 'n3', type: 'agent', label: '기술 지원 (Tech Support)', promptId: 1, x: 500, y: 50 },
            { id: 'n4', type: 'agent', label: '환불 상담 (Refund)', promptId: 2, x: 500, y: 250 },
        ],
        edges: [
            { id: 'e1', source: 'n1', target: 'n2' },
            { id: 'e2', source: 'n2', target: 'n3', label: 'Technical' },
            { id: 'e3', source: 'n2', target: 'n4', label: 'Billing' },
        ]
    }
];

// 사용 가능한 변수 목록
export const availableVariables = [
    '{Product_Name}',
    '{Price}',
    '{Category}',
    '{Description}',
    '{Brand}',
    '{SKU}',
    '{Stock}',
    '{Rating}',
    '{Policy_ID}',
    '{Clause}',
    '{Inquiry_Type}',
    '{Priority}',
    '{Query}',
    '{Context}',
];

// 출력 형식 템플릿 목록
export const outputFormats = [
    {
        id: 1,
        name: 'Standard JSON Response',
        type: 'JSON',
        description: '표준 API 응답을 위한 JSON 구조',
        schema: `{
  "status": "success",
  "data": {
    "key": "value"
  },
  "metadata": {
    "timestamp": "{timestamp}"
  }
}`,
        updatedAt: '2025-12-20'
    },
    {
        id: 2,
        name: 'Analysis Report (Markdown)',
        type: 'Markdown',
        description: '데이터 분석 보고서용 마크다운 형식',
        schema: `# Analysis Report

## Executive Summary
{summary}

## Key Findings
- Finding 1
- Finding 2

## Recommendations
1. Action item 1
2. Action item 2`,
        updatedAt: '2026-01-05'
    },
    {
        id: 3,
        name: 'SQL Query Format',
        type: 'Text',
        description: 'SQL 쿼리 생성용 템플릿',
        schema: `-- Generated SQL Query
SELECT * 
FROM {table_name}
WHERE {conditions}
LIMIT 100;`,
        updatedAt: '2026-01-10'
    },
    {
        id: 4,
        name: 'Weekly Business Report',
        type: 'Markdown',
        description: '주간 업무 실적 및 차주 계획 보고서 양식',
        schema: `# 주간 업무 보고서 ({Period})

## 1. 금주 주요 실적
### ✅ 완료된 업무
- {Completed_Task_1}: {Result_Description}
- {Completed_Task_2}: {Result_Description}

### 🚧 진행 중인 업무
- {Ongoing_Task_1}: {Status} (진척률: {Progress}%)

## 2. 이슈 및 특이사항
| 구분 | 내용 | 대응 방안 |
|:---:|:---|:---|
| {Issue_Type} | {Issue_Description} | {Solution} |

## 3. 차주 업무 계획
1. {Next_Week_Plan_1}
2. {Next_Week_Plan_2}

---
* 작성일: {Date}
* 부서: {Department}`,
        updatedAt: '2026-01-14'
    }
];

// 버전 히스토리 (확장)
export const detailedVersionHistory = {
    1: [ // 프롬프트 ID 1
        {
            version: 'v1.3',
            date: '2024-01-12',
            author: '김현업',
            description: '상품 설명 추출 로직 개선 - 더 자연스러운 표현 생성',
            current: true,
            tag: '운영배포',
            status: 'approved',
            changes: {
                added: ['상품의 핵심 특징을 3가지 이상 포함하세요'],
                removed: [],
                modified: [
                    {
                        old: '간단하게 설명하세요',
                        new: '고객이 이해하기 쉽게 자연스럽게 설명하세요'
                    }
                ]
            }
        },
        {
            version: 'v1.2',
            date: '2024-01-10',
            author: '박관리',
            description: '가격 형식 검증 강화',
            current: false,
            tag: null,
            status: 'approved',
            changes: {
                added: ['가격은 반드시 숫자로만 출력하세요'],
                removed: ['가격 정보를 포함하세요'],
                modified: []
            }
        },
        {
            version: 'v1.1',
            date: '2024-01-08',
            author: '김현업',
            description: '카테고리 분류 기준 변경',
            current: false,
            tag: null,
            status: 'approved',
            changes: {
                added: [],
                removed: [],
                modified: [
                    {
                        old: '대분류 > 중분류로 분류하세요',
                        new: '대분류 > 중분류 > 소분류 3단계로 분류하세요'
                    }
                ]
            }
        },
        {
            version: 'v1.0',
            date: '2024-01-05',
            author: '박관리',
            description: '초기 버전 생성',
            current: false,
            tag: '최초 배포',
            status: 'approved',
            changes: {
                added: ['프롬프트 초기 생성'],
                removed: [],
                modified: []
            }
        }
    ],
    2: [ // 프롬프트 ID 2
        {
            version: 'v2.1',
            date: '2024-01-11',
            author: '이법무',
            description: '정책 조항 추출 정확도 개선',
            current: true,
            tag: null,
            status: 'pending',
            changes: {
                added: ['조항 번호를 명확히 표기하세요'],
                removed: [],
                modified: []
            }
        },
        {
            version: 'v2.0',
            date: '2024-01-09',
            author: '이법무',
            description: '법률 용어 처리 개선',
            current: false,
            tag: '운영배포',
            status: 'approved',
            changes: {
                added: ['전문 법률 용어는 각주로 설명을 추가하세요'],
                removed: [],
                modified: []
            }
        }
    ]
}

// 기존 버전 히스토리 (하위호환) 목업 데이터
export const versionHistory = [
    {
        version: 'v2.3.1',
        date: '2026-01-10',
        description: '변수 추가: Description',
        current: true,
    },
    {
        version: 'v2.3.0',
        date: '2026-01-05',
        description: '출력 형식 개선',
        current: false,
    },
    {
        version: 'v2.2.0',
        date: '2025-12-28',
        description: '가드레일 규칙 추가',
        current: false,
    },
    {
        version: 'v2.1.0',
        date: '2025-12-15',
        description: '지시사항 명확화',
        current: false,
    },
    {
        version: 'v2.0.0',
        date: '2025-12-01',
        description: '메이저 업데이트',
        current: false,
    },
];

// 네비게이션 메뉴 구조
export const navigationMenu = [
    {
        section: 'main',
        items: [
            { id: 'dashboard', label: '대시보드', icon: 'home', path: '/' },
        ],
    },
    {
        section: '시스템 제어 (Admin)',
        items: [
            { id: 'domains', label: '도메인 관리', icon: 'globe', path: '/domains' },
            { id: 'db-connection', label: 'DB 연결 관리', icon: 'database', path: '/db-connection' },
            { id: 'ontology', label: '온톨로지 매핑', icon: 'code', path: '/' },
            { id: 'personas', label: '페르소나 관리', icon: 'smile', path: '/personas' },
            { id: 'output', label: '출력 형식 관리', icon: 'terminal', path: '/output-format' },
            { id: 'constraints', label: '제약 사항 설정', icon: 'sliders', path: '/constraints' },
        ],
    },
    {
        section: '비즈니스 운용 (User)',
        items: [
            { id: 'editor', label: '프롬프트 편집', icon: 'edit', path: '/' },
            { id: 'examples', label: '모범 사례', icon: 'file-text', path: '/examples' },
        ],
    },
    {
        section: '거버넌스',
        items: [
            { id: 'versions', label: '버전 관리', icon: 'clock', path: '/versions' },
            { id: 'approval', label: '승인 워크플로우', icon: 'check-circle', path: '/approval' },
            { id: 'workflow', label: '워크플로우 빌더', icon: 'git-merge', path: '/workflow' },
            { id: 'logs', label: '활동 로그', icon: 'activity', path: '/logs' },
            { id: 'guardrail', label: '가드레일 검사', icon: 'shield', path: '/guardrail' },
        ],
    },
];
