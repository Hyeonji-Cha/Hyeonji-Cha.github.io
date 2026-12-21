// 포트폴리오 공통 정보. 문구를 바꿀 때는 이 파일과 src/content/projects/*.md 만 수정하면 됩니다.

export const profile = {
  name: '차현지',
  nameEn: 'HYEONJI CHA',
  role: 'Data Engineer',
  headline: '신호를 그대로 믿지 않고, 믿을 수 있는 데이터를 만듭니다.',
  tagline: '수정일보다 데이터를 확인하고, 모델 결과의 출처까지 기록합니다.',
  intro:
    '공공 API 수집부터 Bronze · Silver · Gold, 운영 모니터링까지 매일 돌아가는 파이프라인을 만들었습니다. 원천이 주는 신호도 검증 대상이라는 기준으로, 믿고 쓸 수 있는 데이터를 만듭니다.',
  email: 'viphj98@naver.com',
  github: 'https://github.com/Hyeonji-Cha',
  blog: 'https://chacha-datalab.tistory.com/',
  talk: 'https://www.youtube.com/live/xBl8QkcN6NU',
  keyStack: ['Python', 'SQL', 'Airflow', 'Spark', 'Kafka', 'Iceberg', 'AWS EKS', 'PostgreSQL'],
};

/** 상단 핵심 수치 3개 — 프로젝트 셋에서 하나씩 */
export const headlineMetrics = [
  { value: '최우수상', label: '최종 프로젝트 Re:봄', note: 'SK planet AI 데이터 엔지니어 과정 기업 매칭 발표회' },
  { value: '4.2%', label: '바뀐 데이터만 골라 처리', note: 'Re:봄 · 하루 18,344건 중 내용이 바뀐 777건' },
  { value: '1인', label: '외부 고객과 지표 정의부터 분석까지', note: 'Pandok · 실제 Steam 게임 개발자와 협업' },
];

/** 나는 어떤 사람인가 — 첫 화면 아래에 1인칭으로 */
export const about = [
  '경영정보학을 전공하며 데이터를 "쓰는 쪽"에서 출발했고, 클라우드 과정에서 인프라를 익힌 뒤 지금은 그 사이를 잇는 파이프라인을 만듭니다.',
  '프로젝트를 할 때마다 가장 먼저 묻는 것은 "이 숫자를 믿어도 되는가"입니다. 원천이 주는 신호, 팀원이 넘겨준 필드, 모델이 만든 결과까지 확인할 수 있는 형태로 남기는 일을 좋아합니다.',
];

/** 이런 엔지니어입니다 — 성향 3가지, 각각 실제 장면과 근거 (본문은 두 문장 이내) */
export const traits = [
  {
    title: '신호를 그대로 믿지 않습니다',
    story: 'Re:봄 EDA에서 이상한 수치를 보고 공공 API의 수정일을 의심했고, 내용 해시를 비교하는 방식으로 바꿨습니다. 교육 전에도 퍼널 전환율 80~90%를 "좋은 결과"가 아니라 이상치로 봤습니다.',
    proof: { value: '76.7%', label: '수정일로는 놓쳤을 사진 변경' },
    links: [{ label: 'Re:봄 증분 수집', href: 'projects/rebom/#contribution-1' }],
  },
  {
    title: '숫자의 기준부터 맞춥니다',
    story: '게임 개발자의 "더 좋은 선택"이라는 말을 선택 이후의 킬 수와 생존 시간으로 함께 정의했습니다. 팀에서는 코드보다 데이터 계약을 먼저 써서 같은 필드를 같은 뜻으로 읽게 했습니다.',
    proof: { value: '3개', label: '개발자의 질문을 계산 가능한 지표로' },
    links: [
      { label: 'Pandok 지표 정의', href: 'projects/pandok/#contribution-1' },
      { label: 'Re:봄 데이터 계약', href: 'projects/rebom/#contribution-2' },
    ],
  },
  {
    title: '틀린 숫자는 내보내지 않습니다',
    story: '옷쿼리에서 Silver 금액이 맞지 않으면 그 범위의 Gold 집계를 보류하게 했습니다. 확인이 필요한 건은 자동으로 넘기지 않고, 운영자가 아침에 한 번 보고 판단하게 모았습니다.',
    proof: { value: '09:20', label: '매일 한 번 보는 운영 요약' },
    links: [
      { label: '옷쿼리 집계 보류', href: 'projects/clothes-query/#contribution-2' },
      { label: 'Re:봄 하루 요약', href: 'projects/rebom/#contribution-4' },
    ],
  },
];

/** 함께 일한 동료의 평가 (최종 프로젝트 동료 평가, 원문 그대로) */
export const peerReview = {
  quote: '팀원 간 소통이 원활하게 잘 되도록 노력하고, 설계 단계에서부터 많은 고민을 하는 모습이 좋았습니다.',
  source: '최종 프로젝트 동료 평가',
};

/** 데이터 엔지니어 역량 — 각 역량을 직접 보여준 프로젝트만 표시 (팀원 담당 부분은 제외) */
export const projectsShort = ['Re:봄', '옷쿼리', 'Pandok', '재깍오픈'] as const;
export const competencies = [
  {
    name: '증분 수집 · 변경 감지',
    can: '바뀐 데이터만 골라 처리하고, 사라진 데이터와 늦게 온 데이터까지 다룹니다.',
    evidence: 'API 총건수 대조 · 사라진 공고 재조회 후 보류 · 늦게 도착한 종료 이벤트로 Run 재복원',
    tools: 'Python, SHA-256, Kinesis, Iceberg',
    in: ['Re:봄', 'Pandok'],
  },
  {
    name: '데이터 품질 · 계약',
    can: '필드의 뜻과 검사 규칙을 먼저 합의하고, 어긋나면 다음 단계로 넘기지 않습니다.',
    evidence: 'data_contract 문서 · format_rules.yaml · 결제 지문 · Gateway와 Lambda의 이중 계약 검증',
    tools: 'YAML 규칙, 건수 · 합계 대조',
    in: ['Re:봄', '옷쿼리', 'Pandok'],
  },
  {
    name: '레이어 설계 · 지표 모델링',
    can: '원본 보존부터 분석용 테이블까지 계층을 나누고, 질문을 계산 가능한 지표로 바꿉니다.',
    evidence: '실행별 Bronze manifest · Silver 검사 · 분석용 Gold A · Run · 진행 · 아이템 · 선택 관점의 Gold',
    tools: 'Spark, Iceberg, Athena, Snowflake',
    in: ['Re:봄', '옷쿼리', 'Pandok'],
  },
  {
    name: '오케스트레이션 · 재처리',
    can: '업무 단위로 작업을 나누고, 백필과 증분을 같은 코드로 다시 돌릴 수 있게 만듭니다.',
    evidence: '수집 · 하루 요약 DAG · 퍼널 백필 / 증분 분리 · Iceberg 기반 Run 재처리',
    tools: 'Airflow on AWS EKS',
    in: ['Re:봄', '옷쿼리', 'Pandok'],
  },
  {
    name: '운영 · 관측 · 비용',
    can: '운영자가 아침에 한 번 보고 판단할 수 있게 상태와 비용을 모읍니다.',
    evidence: '레이어별 확인 항목과 이상 건수 요약 · API 키 사용률 경고 · 스트리밍은 테스트 시간에만 가동',
    tools: 'Slack Block Kit, Airflow',
    in: ['Re:봄', '옷쿼리', 'Pandok'],
  },
  {
    name: '이벤트 기반 처리',
    can: '이벤트 순서가 뒤섞이거나 중복돼도 결과가 틀리지 않게 처리합니다.',
    evidence: '주문 이벤트로 재고 차감 · 도착 순서가 아닌 게임 순서로 이벤트 재정렬',
    tools: 'Kinesis, API Gateway, Lambda, AWS EKS',
    in: ['Pandok', '재깍오픈'],
  },
  {
    name: 'AI 데이터 · MLOps 기초',
    can: '모델 결과에 설정 · 입력 · 비용 기록을 붙여 같은 입력이면 같은 결과를 재현합니다.',
    evidence: '설정 · 입력 해시 버전 레지스트리 · 활성 버전만 서비스 반영 · 호출별 토큰 · 비용 기록',
    tools: 'Gemini Embedding, OpenRouter, pgvector',
    in: ['Re:봄'],
  },
];

/** DE → MLOps 방향 */
export const mlops = {
  done: [
    'Gold 버전 레지스트리: 모델·프롬프트 설정을 해시로 묶어 결과 버전을 구분하고, 서비스 DB에는 활성 버전만 반영',
    '모델 호출마다 모델 · 토큰 · 비용을 기록하고, API 키 사용률 90% 경고를 하루 요약에 포함',
    'Silver 발행본(publish_id)을 고정해 Gold 임베딩 입력으로 연결 — 같은 입력이면 같은 결과를 재현',
  ],
  next: [
    '임베딩·태그 분포 변화(드리프트)를 하루 요약에 추가',
    'Feature store와 실험 추적(MLflow)으로 학습 · 서빙 데이터 일관성 관리',
    'Databricks 등 관리형 데이터 플랫폼 운영 경험 확장',
  ],
};

/** 교육 전(2026.06 노션 포트폴리오)과 지금 비교 */
export const beforeAfter = [
  {
    area: '데이터 품질',
    before: '퍼널 전환율 80~90%를 이상치로 보고 생성 로직을 고침. Great Expectations 검증은 "도입 진행 중"',
    after: '코드보다 데이터 계약을 먼저 합의하고, Silver 금액이 맞지 않으면 Gold 집계를 보류',
  },
  {
    area: '수집',
    before: '뉴스 API를 Airflow로 반복 수집하는 배치 ETL',
    after: '공공 API의 수정일을 의심해 내용 해시로 증분 수집, API가 알려주지 않는 누락 공고까지 감지해 보류',
  },
  {
    area: '실패 감지 · 운영',
    before: 'Slack 알림과 Airflow 로그로 수집 · 적재 실패를 확인',
    after: '실패마다 오던 알림을 출근 시간 하루 요약으로 바꾸고, 레이어별 확인 항목 · 이상 건수 · API 키 사용률을 한 화면에',
  },
  {
    area: '재현성',
    before: 'RUN_ID로 실행 결과를 나눠 저장',
    after: 'config_hash · input_hash · publish_id로 모델 결과까지 버전을 붙이고, 검증된 버전만 서비스에 반영',
  },
  {
    area: '규모 · 환경',
    before: 'Kafka · Spark · DuckDB를 로컬에서 실행',
    after: 'Spark · Kafka CDC · Iceberg · Athena · Airflow를 AWS EKS 위에서 운영',
  },
  {
    area: '협업',
    before: '개인 프로젝트 2개와 인프라 중심의 클라우드 팀 프로젝트',
    after: '6인 팀에서 필드의 뜻을 합의하고, 실제 게임 개발자와 직접 지표를 정의',
  },
];

/** 성장 과정 */
export const timeline = [
  { when: '2020.03 – 2023.02', what: '동아대학교 경영정보학과', detail: '데이터를 쓰는 쪽의 질문을 배웠습니다. 데이터베이스 · 통계 · 고객 행동 분석' },
  { when: '2022.05 – 2022.12', what: '베스핀글로벌 클라우드 청년 인재 양성 과정 (1,120시간)', detail: '파이프라인이 올라갈 인프라를 직접 다뤘습니다. AWS · Docker · Kubernetes · CI/CD' },
  { when: '2024.04 – 2024.12', what: '영국 어학연수 (브라이튼 · 옥스퍼드)', detail: '이후 OPIc IH 취득' },
  { when: '2026 상반기', what: '교육 전 개인 프로젝트: 이커머스 이벤트 파이프라인 · Airflow 뉴스 ETL', detail: '"데이터를 의심하는 습관"이 시작된 곳. 비현실적인 퍼널 전환율(80~90%)을 이상치로 보고 생성 로직을 고쳤고, RUN_ID로 실행을 재현할 수 있게 했습니다' },
  { when: '2026', what: 'SK planet AI 데이터 엔지니어 과정', detail: '이벤트 처리(재깍오픈) → 혼자 끝까지(Pandok) → 데이터 계약(옷쿼리) → 운영까지(Re:봄, 최우수상)' },
];

export const certificates = [
  { name: 'SQL 개발자 (SQLD)', when: '2025.08' },
  { name: 'OPIc IH', when: '2025.02' },
  { name: 'AWS Certified Solutions Architect – Associate (만료)', when: '2022.01' },
];
