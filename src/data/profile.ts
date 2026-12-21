// 포트폴리오 공통 정보. 문구를 바꿀 때는 이 파일과 src/content/projects/*.md 만 수정하면 됩니다.

export const profile = {
  name: '차현지',
  nameEn: 'HYEONJI CHA',
  role: 'Data Engineer',
  headline: '데이터의 수집부터 활용까지, 신뢰할 수 있는 파이프라인을 설계합니다.',
  tagline: '수정일보다 데이터를 확인하고, 모델 결과의 출처까지 기록합니다.',
  intro:
    '공공 API 수집부터 Bronze · Silver · Gold, 운영 모니터링까지 매일 돌아가는 파이프라인을 만들었습니다. 원천이 주는 신호도 검증 대상이라는 기준으로, 믿고 쓸 수 있는 데이터를 만듭니다.',
  email: 'viphj98@naver.com',
  github: 'https://github.com/Hyeonji-Cha',
  blog: 'https://chacha-datalab.tistory.com/',
  talk: 'https://www.youtube.com/live/xBl8QkcN6NU',
  keyStack: ['Python', 'SQL', 'Airflow', 'Spark', 'Kafka', 'Iceberg', 'AWS EKS', 'PostgreSQL'],
};

/** 상단 핵심 수치 3개 */
export const headlineMetrics = [
  { value: '최우수상', label: 'SK planet AI 데이터 엔지니어 과정 최종 프로젝트', note: 'Re:봄' },
  { value: '4.2%', label: '하루 처리량으로 축소', note: '18,344건 중 실제로 바뀐 777건만 처리' },
  { value: '76.7%', label: '놓칠 뻔한 사진 변경 포착', note: '수정일이 그대로인 사진 추가 267/348칸' },
];

/** 일하는 방식 3가지 — 각 항목은 프로젝트 증거와 연결됩니다 */
export const principles = [
  {
    title: '신호를 그대로 믿지 않고 내용으로 확인합니다',
    body: '공공 API의 수정일 대신 공고·사진의 SHA-256 해시를 비교해, 불필요한 재처리 40.5%를 덜어내고 놓친 변경을 잡았습니다.',
    evidence: [
      { label: 'Re:봄 증분 수집', href: 'projects/rebom/#contribution-1' },
      { label: '교육 전 퍼널 이상치', href: '#growth' },
    ],
  },
  {
    title: '만들기 전에 데이터 계약부터 합의합니다',
    body: '수집과 정제가 같은 필드를 같은 뜻으로 읽도록 계약 문서를 먼저 쓰고, 리뷰와 팀원 회신으로 기준을 확정했습니다.',
    evidence: [
      { label: 'Re:봄 데이터 계약', href: 'projects/rebom/#contribution-2' },
      { label: '옷쿼리 결제 지문', href: 'projects/clothes-query/#contribution-1' },
    ],
  },
  {
    title: '운영자가 아침에 볼 화면을 만듭니다',
    body: '실패마다 오던 알림을 평일 09:20 하루 요약으로 바꾸고, 모델 결과에는 버전과 비용 기록을 붙였습니다.',
    evidence: [
      { label: 'Re:봄 Slack 하루 요약', href: 'projects/rebom/#contribution-4' },
      { label: 'Gold 버전 레지스트리', href: 'projects/rebom/#contribution-3' },
    ],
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

/** 기술 — 별점 대신 '어디서 무엇에 썼는지' */
export const skills = [
  { group: '오케스트레이션', items: 'Airflow', where: 'Re:봄 수집 DAG · 하루 요약 DAG, 옷쿼리 업무별 DAG와 재처리' },
  { group: '배치 · 스트리밍', items: 'Spark, Kafka, Debezium CDC', where: '옷쿼리 Spark Silver · Gold, Kafka 기반 원장 · CDC 수집' },
  { group: '저장 · 테이블', items: 'S3, Iceberg, PostgreSQL(pgvector), Athena, Snowflake', where: '메달리온 레이크, 옷쿼리 · Pandok Iceberg, Re:봄 서빙 DB' },
  { group: '데이터 품질', items: '데이터 계약, 해시 변경 감지, 건수 대조', where: 'Re:봄 data_contract, 옷쿼리 format_rules · 결제 지문' },
  { group: '인프라 · 배포', items: 'AWS EKS, Docker, Terraform, GitHub Actions', where: 'Re:봄 · 옷쿼리 EKS 운영, 이 포트폴리오의 자동 PDF 빌드' },
  { group: 'AI 데이터', items: 'Gemini Embedding, OpenRouter, VLM 태깅', where: 'Re:봄 Gold 임베딩 적재 · 모델 비용 관리' },
  { group: '언어', items: 'Python, SQL', where: '모든 프로젝트의 파이프라인 · 검증 쿼리' },
];

/** 성장 과정 */
export const timeline = [
  { when: '2020.03 – 2023.02', what: '동아대학교 경영정보학과', detail: '데이터베이스 · 통계 · 고객 행동 분석' },
  { when: '2022.05 – 2022.12', what: '베스핀글로벌 클라우드 청년 인재 양성 과정 (1,120시간)', detail: 'AWS · Docker · Kubernetes · CI/CD' },
  { when: '교육 전', what: '개인 프로젝트: 이커머스 이벤트 파이프라인 · Airflow 뉴스 ETL', detail: '비현실적인 퍼널 전환율(80~90%)을 발견해 데이터 생성 로직을 수정, RUN_ID 기반 재현성 확보' },
  { when: '2026', what: 'SK planet AI 데이터 엔지니어 과정', detail: '1차 재깍오픈 → 2차 Pandok → 3차 옷쿼리 → 최종 Re:봄 (최우수상)' },
];

export const certificates = [
  { name: 'SQL 개발자 (SQLD)', when: '2025.08' },
  { name: 'OPIc IH', when: '2025.02' },
  { name: 'AWS Certified Solutions Architect – Associate (만료)', when: '2022.01' },
];
