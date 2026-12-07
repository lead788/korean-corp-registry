# korean-corp-registry — 법인등기부등본 검색·열람·발급 (Korean corporate registry search and issuance)

[![npm](https://img.shields.io/npm/v/korean-corp-registry.svg)](https://www.npmjs.com/package/korean-corp-registry) [![license](https://img.shields.io/npm/l/korean-corp-registry.svg)](LICENSE)

**법인등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.** Search Korean corporate registry records and request viewing or issuance as PDF.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [개발가이드](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-corp-registry
```

```js
const { searchCorporateRegistry } = require('korean-corp-registry');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**법인등기 검색** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/registry_corporate_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"corp_reg_no":"sample-corp_reg_no"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/registry_corporate_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"corp_reg_no":"sample-corp_reg_no"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [법인등기 검색 개발가이드](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-corp-registry` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-corp-registry').searchCorporateRegistry({'corp_reg_no':'sample-corp_reg_no'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { searchCorporateRegistry } = require('korean-corp-registry');

const result = await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `searchCorporateRegistry()` | 법인등기 검색 | 40P |
| `requestCorporateRegistry()` | 법인등기 열람·발급 접수 | 1300P |
| `getRegistryResult()` | 법인등기 결과 조회 | 개발가이드 참고 |
| `waitForResult(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `searchCorporateRegistry(input, options?)` — 법인등기 검색

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 | 법인등록번호 13자리입니다. 하이픈(`110111-0000001`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 실패합니다. 예: `1100000000001` |
| `biz_no` | string | 조건부 | 사업자등록번호 10자리입니다. `corp_reg_no`를 모를 때 씁니다. 하이픈은 지우고 읽으며 숫자가 10자리가 아니면 실패합니다. 예: `1230000000` |
| `items` | object[] | 조건부 | 법인 여러 곳을 한 번에 조회하는 배열입니다(최대 50건). 각 항목은 `{"corp_reg_no":"…"}` 또는 `{"biz_no":"…"}` 모양입니다. `items`를 보내면 단건 번호는 쓰지 않습니다. 응답은 `data.items[]`에 항목별 결과가 순서대로 옵니다. 과금은 항목 건수만큼(P × 건수) 차감됩니다. |

### `requestCorporateRegistry(input, options?)` — 법인등기 열람·발급 접수

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 | 법인등록번호 13자리입니다. 하이픈은 넣어도 지워집니다. |
| `biz_no` | string | 조건부 | 사업자등록번호 10자리입니다. `corp_reg_no`가 없을 때 씁니다. |
| `index` | integer | 선택 | 법인 검색 결과 행 번호(1~20)입니다. 기본 1. |
| `usage` | string | 선택 | `view`(열람) / `issue`(발급). 기본 `view`. |
| `include_cancelled` | boolean | 선택 | 말소사항 포함 여부입니다. 기본 `true`. |
| `idempotency_key` | string | 선택 | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. `biz_no`로 접수할 때는 재전송을 자동으로 알아보지 못하므로 같은 키를 유지하는 것이 안전합니다. |

### `getRegistryResult(input, options?)` — 법인등기 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `job_id` | string | 필수 | 접수 응답의 job_id 입니다. |
| `format` | string | 선택 | pdf(기본) 또는 json 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 접수형 작업 기다리기 — `waitForResult`

```js
const { requestCorporateRegistry, waitForResult } = require('korean-corp-registry');
const accepted = await requestCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
const result = await waitForResult(accepted.data.job_id);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**열람과 발급의 차이는 무엇인가요?**

접수할 때 index 로 열람 또는 발급을 고르며, 결과는 PDF 로 받습니다.

**결과는 어떻게 받나요?**

접수 후 job_id 로 결과를 조회합니다. waitForResult() 가 처리 완료까지 기다립니다.

**실패하면 어떻게 되나요?**

실패한 접수는 결과 조회 시 안내에 따라 처리됩니다. 자세한 규칙은 개발가이드를 확인하세요.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-biz-status | [npm](https://www.npmjs.com/package/korean-biz-status) | [GitHub](https://github.com/lead788/korean-biz-status) |
| korean-realestate-registry | [npm](https://www.npmjs.com/package/korean-realestate-registry) | [GitHub](https://github.com/lead788/korean-realestate-registry) |

## 링크

- [개발가이드](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
