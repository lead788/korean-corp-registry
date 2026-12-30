# Changelog

## 1.0.11

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.10

- 법인등기 검색에 상호 검색을 추가했습니다: `corp_name`(상호)·`registry_office`(관할 등기소, 생략하면 전국). 번호로 찾는 기존 호출은 그대로 동작합니다.
- 상호 검색 응답의 `data.same_name_total`·`data.same_name_active` 로 같은 상호로 등기된 기록 수와 그중 살아 있는 등기 수를 확인할 수 있습니다.
- Corporate registry search now accepts `corp_name` with an optional `registry_office`, and returns `data.same_name_total`/`data.same_name_active`. Existing calls keep working.

## 1.0.9

- 등기 기록이 너무 많아 실패할 때 항목을 빼고 다시 접수하는 입력을 추가했습니다: `include_branches`·`include_managers`.
- `overload_fallback` 의 기본 동작 설명을 바로잡았습니다. 기본은 실패 처리이며, `true` 를 보낸 경우에만 가능한 항목만 남겨 발급합니다.
- FAQ 의 열람·발급 선택 방법을 `usage` 로 바로잡고 에이픽 상품 표를 갱신했습니다.
- Added `include_branches` and `include_managers` to leave out items when a registry has too many records, and corrected the documented default of `overload_fallback`.
- Corrected the FAQ (`usage` selects view or issue) and refreshed the product table.

## 1.0.8

- README 의 에이픽 전체 상품 표를 최신 목록으로 갱신했습니다(경매 물건 권리분석 묶음·기업 공시 분석 등 새 상품 반영, 폐지 상품 제외).
- Refreshed the APICK product table in the README (new court auction rights analysis and company disclosure products added, retired products removed).
- 함수 입력 타입(`index.d.ts`)에 새 선택 입력을 반영했습니다.
- Added new optional inputs to the TypeScript definitions.

## 1.0.7

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.6

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.5

- README 를 한국어·영어 병기로 개편: 개요, 사용법, 함수별 입력값(영문 설명 포함), 응답 샘플(개인정보·키 가림), 응답 필드, 오류, FAQ.
- README now bilingual (Korean/English): overview, usage, per-function inputs with English descriptions, masked sample responses, response fields, errors and FAQ.

## 1.0.0

- 최초 공개.
