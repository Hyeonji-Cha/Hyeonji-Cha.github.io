---
title: 옷쿼리
subtitle: 가상 패션몰 커머스 데이터 플랫폼
order: 2
featured: true
kind: SK planet AI 데이터 엔지니어 과정 3차 프로젝트
period: '2026.10'
team: 6명
role: 공통 데이터 계약 · Silver 검사 · 비즈니스 분석 Gold
shows: 여러 사람이 같은 데이터를 같은 뜻으로 쓰도록 기준을 세우고, 틀린 숫자가 집계로 넘어가는 것을 막을 수 있습니다.
summary: 시뮬레이터가 만든 거래 · 클릭 · 리뷰를 CDC와 Kafka로 수집해, 같은 원본을 비즈니스 분석과 파이프라인 관제가 함께 쓰는 플랫폼. 저는 두 갈래가 공유하는 데이터 계약과 Silver 검사, 분석용 Gold를 맡았습니다.
stack: [Python, Spark 4, Kafka, Debezium CDC, Iceberg, Athena, Airflow, AWS EKS, S3, Streamlit]
tags: [CDC, 데이터 계약, 데이터 정합성, 증분 배치, 백필]
links:
  - label: GitHub (팀 저장소)
    href: https://github.com/josiah113366-sketch/clothes-query
code:
  - label: 공통 검사 규칙 format_rules.yaml
    href: https://github.com/josiah113366-sketch/clothes-query/blob/main/docs/contracts/format_rules.yaml
  - label: 결제 지문
    href: https://github.com/josiah113366-sketch/clothes-query/blob/main/pipelines/payment_fingerprint.py
  - label: Silver 파이프라인
    href: https://github.com/josiah113366-sketch/clothes-query/tree/main/pipelines/silver
  - label: Gold A (분석용)
    href: https://github.com/josiah113366-sketch/clothes-query/tree/main/pipelines/gold_a
  - label: 퍼널 백필 · 증분
    href: https://github.com/josiah113366-sketch/clothes-query/blob/main/pipelines/funnel_incremental.py
diagram: clothes-query
---

## 배경과 문제

옷쿼리는 하나의 쇼핑 데이터를 두 갈래로 씁니다. 상품 담당자는 "무엇이 왜 팔리는가"를, 데이터 운영 담당자는 "이 숫자를 믿어도 되는가"를 묻습니다. 같은 거래 원본을 두 경로가 따로 읽기 때문에, 같은 결제를 서로 다르게 판단하지 않는 공통 기준이 필요했습니다.

## 내 담당

<div id="contribution-1" class="anchor"></div>

### 1. 공통 데이터 계약 — 같은 결제는 같게 판단

- **문제**: 같은 순간도 `09:00:00+09:00`과 `00:00:00Z`처럼 표기가 다르면, 문자열 그대로 비교할 때 다른 결제로 판단됩니다.
- **해결**: 시각을 정규화한 뒤 결제 내용을 요약값(결제 지문)으로 만드는 공통 함수를 팀원과 함께 정했습니다.
- 주문 · 결제 · 클릭 이벤트의 필수값 · 타입 · 허용값 · 시각 검사를 `format_rules.yaml` 하나로 모았습니다.
- Silver와 관제 원장(Gold B)이 **같은 규칙과 함수**를 쓰도록 연결했습니다.

<div id="contribution-2" class="anchor"></div>

### 2. Silver 검사 결과로 집계를 보류

주문에 기록된 총액이 주문 상품별 `수량 × 단가`의 합과 다를 때, 그 숫자를 매출에 그대로 넣으면 안 됩니다.

- Silver는 주문별 금액 일치 여부를 검사해 주문 ID · 비교 금액 · 차액 · 상태를 남깁니다.
- 분석 Gold는 영향을 받는 날짜 · 시간 · 상품 범위의 집계를 **보류**하고, 관제는 같은 결과로 이상을 판정합니다.
- 원본을 고쳐 다시 계산하면, 새 검사 결과로 보류와 이상 해소 여부를 다시 판단합니다.

<div id="contribution-3" class="anchor"></div>

### 3. 분석용 Gold를 Spark로 운영

- 거래 Silver · 판매 Gold, 리뷰 Silver · 리뷰 Gold, 클릭 Silver · 구매 퍼널을 Spark 진입점 하나로 묶었습니다.
- 퍼널은 날짜별 백필과 증분 처리를 나누고, 검증을 통과한 뒤 순차 실행되게 연결했습니다.
- 리뷰는 완료된 Silver를 다시 쓰는 Gold만 집계 경로를 만들어 재처리 비용을 줄였습니다.
- 결과는 실행 ID 기준으로 Athena에 공개하고, Airflow는 업무별 DAG와 재처리 흐름으로 나눴습니다.
- 대시보드는 Gold의 날짜별 합계를 먼저 조회하게 바꿔 첫 화면 지연을 줄였습니다.

## 판단과 트레이드오프

- **"작업 성공"과 "데이터가 맞다"를 구분했습니다.** 배치가 성공해도 결과가 공개되지 않았거나 품질 검사를 통과하지 못하면 완료로 보지 않습니다.
- 운영 제약(Kafka 단일 브로커, RDS Single-AZ)은 숨기지 않고 문서에 남겼습니다.

## 회고

- 데이터 계약을 먼저 정한 경험이 다음 프로젝트 Re:봄에서 수집 코드보다 계약 문서를 먼저 쓰게 했습니다.
