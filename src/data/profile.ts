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
  { value: '457건', label: 'API가 오류 없이 빠뜨린 공고를 찾아냄', note: 'Re:봄 · 범위 함정 2가지를 확인하고 구간을 나눠 수집' },
  { value: '1인', label: '외부 고객과 지표 정의부터 분석까지', note: 'Pandok · 실제 Steam 게임 개발자와 협업' },
];

/** 나는 어떤 사람인가 — 첫 화면 아래에 1인칭으로 */
export const about = [
  '경영정보학을 전공하며 데이터를 "쓰는 쪽"에서 출발했고, 클라우드 과정에서 인프라를 익힌 뒤 지금은 그 사이를 잇는 파이프라인을 만듭니다.',
  '프로젝트를 할 때마다 가장 먼저 묻는 것은 "이 숫자를 믿어도 되는가"입니다. 원천이 주는 신호, 팀원이 넘겨준 필드, 모델이 만든 결과까지 확인할 수 있는 형태로 남기는 일을 좋아합니다.',
];

/** 함께 일한 동료의 평가 (최종 프로젝트 동료 평가, 원문 그대로) */
export const peerReview = {
  quote: '팀원 간 소통이 원활하게 잘 되도록 노력하고, 설계 단계에서부터 많은 고민을 하는 모습이 좋았습니다.',
  source: '최종 프로젝트 동료 평가',
};

/** 최종 발표 기업 심사위원 평가 (Re:봄 팀 전체에 대한 평가, 원문 그대로) */
export const judgeReview = {
  quote: '명확한 주제와 데이터 파이프라인 구현. 주장의 근거가 탄탄함',
  source: 'Re:봄 최종 발표 기업 심사위원 평가 (팀 전체)',
};

/** 강점 한 줄 — 채용 공고 요구사항 섹션 맨 위에 */
export const strength = {
  title: '파이프라인이 "성공"한 뒤에, 데이터가 "맞는지"까지 확인하는 장치를 만듭니다.',
  body: '변경 감지 · 데이터 계약 · 집계 보류 · 하루 요약처럼, 틀린 데이터가 조용히 다음 단계로 넘어가지 않게 하는 일이 제가 가장 잘하는 일입니다. 이 장치를 Python · SQL로 쓰고, Airflow로 매일 돌리고, AWS 위에서 운영했습니다.',
  core: ['Python', 'SQL', 'Airflow', 'PySpark', 'AWS'],
};

/**
 * 채용 공고에서 반복해서 나온 요구사항 → 제가 낸 결과
 * (2026년 국내 데이터 엔지니어 공고 분석: 신입 공채와 경력 공고의 자격요건 · 우대사항 공통 항목)
 * level: '필수' = 대부분 공고의 자격요건, '우대' = 우대사항이나 주요 업무로 자주 등장
 */
export const jdFit = [
  {
    req: '배치 파이프라인 설계 · 운영',
    detail: 'Python · SQL로 수집 · 정제 · 적재',
    level: '필수',
    value: '457건',
    result: 'API가 오류 없이 빠뜨리던 보호중 공고를 찾아 수집에 포함',
    how: '공공 API를 매일 03:00 수집하는 Bronze를 작성했습니다. 범위를 안 보내면 1개월치만, 3년을 넘기면 오류 없이 0건이 온다는 것을 확인해 구간을 나눴습니다. Bronze는 실행마다 새 경로에 쌓아 언제든 다시 처리할 수 있습니다.',
    project: { label: 'Re:봄', href: 'projects/rebom/#contribution-1' },
    code: [
      { label: '증분 수집', href: 'https://github.com/lemin37-dev/re-bom/blob/develop/src/rebom/ingestion/rescue_incremental.py' },
      { label: 'Silver 금액 검사 SQL', href: 'https://github.com/josiah113366-sketch/clothes-query/blob/main/pipelines/silver/order_amount_checks.sql' },
    ],
  },
  {
    req: '워크플로 오케스트레이션',
    detail: 'Airflow DAG 작성 · 재처리',
    level: '필수',
    value: '3개',
    result: '직접 · 공동 작성한 Airflow DAG (수집 · 하루 요약 · Silver→Gold)',
    how: '퍼널 집계는 날짜별 백필과 증분 처리를 나누고, 검증을 통과해야 다음 단계가 실행되게 연결했습니다. "작업 성공"과 "데이터가 맞다"를 구분해, 결과가 공개되기 전에는 완료로 보지 않습니다.',
    project: { label: '옷쿼리', href: 'projects/clothes-query/#contribution-3' },
    code: [
      { label: 'Silver→Gold A DAG', href: 'https://github.com/josiah113366-sketch/clothes-query/blob/main/infra/platform/airflow/dags/silver_gold_a.py' },
      { label: '하루 요약 DAG', href: 'https://github.com/lemin37-dev/re-bom/blob/develop/dags/daily_alert.py' },
    ],
  },
  {
    req: '분산 처리',
    detail: 'Spark 배치',
    level: '필수 · 우대',
    value: '6종',
    result: 'Spark 진입점 하나로 묶은 Silver · Gold 테이블',
    how: '거래 · 리뷰 · 클릭 Silver와 판매 · 리뷰 · 퍼널 Gold를 PySpark 배치 하나로 묶고, 입력을 고정해 같은 실행을 다시 돌릴 수 있게 했습니다. 리뷰 Gold는 완료된 Silver를 재사용해 재처리 범위를 줄였습니다.',
    project: { label: '옷쿼리', href: 'projects/clothes-query/#contribution-3' },
    code: [
      { label: 'Spark 배치 진입점', href: 'https://github.com/josiah113366-sketch/clothes-query/blob/main/pipelines/spark_batch.py' },
      { label: 'Gold A', href: 'https://github.com/josiah113366-sketch/clothes-query/tree/main/pipelines/gold_a' },
    ],
  },
  {
    req: '데이터 품질 검증 · 모니터링',
    detail: '이상 감지 · 알림',
    level: '우대',
    value: '1건',
    result: '잘못 종료될 뻔한 공고를 확정 전 재조회로 보류',
    how: '사라진 공고는 바로 종료하지 않고 공고 번호로 다시 확인합니다. Silver 금액이 맞지 않으면 그 범위의 Gold 집계를 보류하고, 실패마다 오던 알림은 평일 09:20 Slack 하루 요약 하나로 바꿨습니다.',
    project: { label: 'Re:봄 · 옷쿼리', href: 'projects/rebom/#contribution-3' },
    code: [
      { label: '사라짐 · 복귀 이벤트', href: 'https://github.com/lemin37-dev/re-bom/blob/develop/src/rebom/storage/silver/generate_ingest_events.py' },
      { label: 'Slack 하루 요약', href: 'https://github.com/lemin37-dev/re-bom/blob/develop/src/rebom/common/daily_summary.py' },
    ],
  },
  {
    req: '데이터 모델링 · 지표 정의',
    detail: '레이어 설계 · 분석 테이블',
    level: '필수',
    value: '3개',
    result: '게임 개발자의 모호한 질문을 계산 가능한 Gold 지표로',
    how: '"더 좋은 선택"을 선택 이후의 킬 수와 생존 시간으로 함께 정의하고, 계산 기준을 Gold에 고정했습니다. 같은 Gold를 Snowflake와 Athena에서 조회해 행 수와 핵심 합계를 대조했습니다.',
    project: { label: 'Pandok', href: 'projects/pandok/#contribution-1' },
    code: [
      { label: '옷쿼리 Gold 테이블 정의', href: 'https://github.com/josiah113366-sketch/clothes-query/blob/main/pipelines/gold_a/tables.sql' },
    ],
  },
  {
    req: '클라우드',
    detail: 'AWS 기반 수집 · 저장',
    level: '우대',
    value: '1인',
    result: 'API Gateway → Lambda → Kinesis → S3 · Iceberg 수집 경로를 혼자 구성',
    how: '개인정보는 Gateway에서 지우고 Lambda에서 계약을 한 번 더 검증했습니다. 스트리밍은 테스트 시간에만 켜서 비용을 줄였습니다. 팀 프로젝트에서는 AWS EKS 위 Airflow로 파이프라인을 운영했습니다.',
    project: { label: 'Pandok', href: 'projects/pandok/#contribution-2' },
    code: [],
  },
  {
    req: '협업 · 요구사항 정리',
    detail: '데이터 사용자와 기준 합의',
    level: '필수',
    value: '24회',
    result: '수집 코드보다 먼저 쓴 데이터 계약 문서의 본인 커밋',
    how: '정제 담당 팀원이 같은 필드를 같은 뜻으로 읽도록 계약 초안을 먼저 올리고, 리뷰 의견을 받아 종료 판정 조건을 보강했습니다.',
    project: { label: 'Re:봄', href: 'projects/rebom/#contribution-2' },
    code: [
      { label: '데이터 계약 문서', href: 'https://github.com/lemin37-dev/re-bom/blob/develop/docs/data_contract.md' },
    ],
  },
];

/** 기술 스택 — 깊이별. "어디에 써서 무엇을 냈나"를 함께 */
export const stackDepth = [
  {
    tier: '직접 설계 · 작성',
    note: '코드를 제가 썼고, 왜 그렇게 했는지 설명할 수 있는 것',
    items: [
      { name: 'Python', use: '증분 수집 · 사라짐 · 복귀 이벤트 · 사진 칸별 버전 · 하루 요약 · 결제 지문, pytest 테스트를 기능과 함께 작성' },
      { name: 'SQL', use: 'Silver 금액 검사 · Gold 테이블 정의, Snowflake · Athena 결과 대조 (SQLD)' },
      { name: 'Airflow', use: '수집 · 하루 요약 · Silver→Gold DAG, 백필과 증분 분리' },
      { name: 'PySpark', use: 'Silver · Gold 배치 진입점, 입력 고정과 Silver 재사용' },
      { name: 'AWS 서버리스', use: 'API Gateway · Lambda · Kinesis · S3로 이벤트 수집 경로 구성' },
    ],
  },
  {
    tier: '프로젝트에서 사용',
    note: '설계에 맞게 골라 썼지만 깊은 튜닝 경험은 아직 적은 것',
    items: [
      { name: 'Iceberg · Athena', use: '재처리된 최신 상태를 테이블 단위로 관리, 실행 ID 기준 결과 공개' },
      { name: 'Snowflake', use: 'Pandok 주 분석 엔진, Gold 지표 계산' },
      { name: 'PostgreSQL · pgvector', use: 'Re:봄 서비스 DB, 활성 버전의 임베딩만 반영' },
      { name: 'Slack Block Kit · Streamlit', use: '운영 요약과 분석 화면' },
    ],
  },
  {
    tier: '팀 인프라 위에서 운영',
    note: '팀원이 구축한 환경에서 제 파이프라인을 돌린 것',
    items: [
      { name: 'AWS EKS · Terraform', use: 'Airflow와 Spark 작업 실행 환경' },
      { name: 'Kafka · Debezium CDC', use: '옷쿼리 원본 수집 경로. 저는 그 다음 Silver부터 담당' },
    ],
  },
];

/** 아직 부족한 것 — 다음에 채울 것 */
export const gaps = [
  'Spark 대용량 튜닝(파티션 · 셔플)은 아직 실제 규모에서 해보지 못했습니다.',
  'dbt처럼 SQL 모델을 테스트 · 문서화하는 도구와 MLflow 실험 추적을 다음에 익히려 합니다.',
];

/** DE → MLOps 방향 */
export const mlops = {
  done: [
    'Gold 버전 레지스트리: 모델·프롬프트 설정을 해시로 묶어 결과 버전을 구분하고, 서비스 DB에는 활성 버전만 반영',
    '모델 API 키 사용률 90% 이상 경고를 하루 요약에 포함해 비용 한도를 운영 지표로 관리',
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
    after: '공공 API가 오류 없이 빠뜨리는 조건 2가지를 찾아 구간을 나눠 수집하고, 사라진 공고는 재조회한 뒤 확정하거나 보류',
  },
  {
    area: '실패 감지 · 운영',
    before: 'Slack 알림과 Airflow 로그로 수집 · 적재 실패를 확인',
    after: '실패마다 오던 알림을 출근 시간 하루 요약으로 바꾸고, 레이어별 확인 항목 · 이상 건수 · API 키 사용률을 한 화면에',
  },
  {
    area: '재현성',
    before: 'RUN_ID로 실행 결과를 나눠 저장',
    after: 'config_hash · publish_id로 모델 결과까지 버전을 붙이고, 활성 버전만 서비스에 반영',
  },
  {
    area: '규모 · 환경',
    before: 'Kafka · Spark · DuckDB를 로컬에서 실행',
    after: 'Spark · Iceberg · Athena · Airflow 파이프라인을 팀의 AWS EKS 환경에서 운영',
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
