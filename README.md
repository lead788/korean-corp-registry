# korean-corp-registry — 법인등기부등본 검색·열람·발급 (Korean corporate registry search and issuance)

[![npm](https://img.shields.io/npm/v/korean-corp-registry.svg)](https://www.npmjs.com/package/korean-corp-registry) [![license](https://img.shields.io/npm/l/korean-corp-registry.svg)](LICENSE)

[![법인등기부등본 검색·열람·발급 — 에이픽 API](https://raw.githubusercontent.com/lead788/korean-corp-registry/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

**법인등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.**

**Search Korean corporate registry records and request viewing or issuance as PDF.**

> **지금 무료로 시작하세요 / Start free now** — [에이픽 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) 한 번이면 무료 포인트로 바로 호출해 볼 수 있고, 더 쓰고 싶을 때만 충전하면 됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) and call the API right away with free points; top up only when you need more.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

Zero dependencies · Node.js 18+ · TypeScript types included · ESM and CommonJS

[에이픽 사이트 Site](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [인증키 발급 Get a key](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [개발가이드 Guide](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [REST 연동 가이드 REST guide](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [전체 API All APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**
>
> This is one feature of [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry). **One API key gives you every APICK API — account and ID checks, business and corporate data, registry, vehicles, real estate, parcel tracking, OCR and AI generation.**

## 개요 / Overview

`korean-corp-registry`는 에이픽(APICK) REST API 중 **법인등기부등본 검색·열람·발급** 기능을 Node.js 에서 바로 호출하도록 감싼 의존성 없는 클라이언트입니다. 법인등기부등본을 검색하고 열람·발급(PDF)하는 Node.js 라이브러리.

- 제공 함수 2개: `searchCorporateRegistry()`, `requestCorporateRegistry()`.
- 대표 함수 `searchCorporateRegistry()` — 법인등기 검색 (필수 입력: -).
- 요청과 응답은 JSON 입니다. 인증키는 `APICK_API_KEY` 환경변수 또는 `{ apiKey }` 옵션으로 넘깁니다.
- 요금이 차감되지 않는 `{ test: true }` 체험 호출과, 요금 없는 오류 응답을 제공합니다.

`korean-corp-registry` is a zero-dependency Node.js client for the **Korean corporate registry search and issuance** feature of the APICK REST API. Search Korean corporate registry records and request viewing or issuance as PDF.

- 2 functions: `searchCorporateRegistry()`, `requestCorporateRegistry()`.
- Main function `searchCorporateRegistry()` — Corporate registry search (required input: -).
- Requests and responses are JSON. Pass the API key with the `APICK_API_KEY` environment variable or the `{ apiKey }` option.
- A free `{ test: true }` mode returns a fixed sample response without charging points; error responses are never charged.

| 함수 Function | 하는 일 | What it does | 요금 Price |
| --- | --- | --- | --- |
| `searchCorporateRegistry()` | 법인등기 검색 | Corporate registry search | 40P |
| `requestCorporateRegistry()` | 법인등기 열람·발급 접수 | Corporate registry view and issue job request | 1300P |
| `getRegistryResult()` | 법인등기 결과 조회 | Corporate registry lookup result | 개발가이드 참고 / See guide |
| `waitForResult(id)` | 접수한 작업이 끝날 때까지 기다려 결과를 돌려줍니다 | Waits until the submitted job finishes, then returns the result | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. / Points are charged per successful call; error responses are free. 자세한 단가는 [개발가이드](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에 있습니다. / Full pricing is in the [developer guide](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry).

## 30초 시작 / Quick start

```bash
npm install korean-corp-registry
```

```js
const { searchCorporateRegistry } = require('korean-corp-registry');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
// Pass the API key via the APICK_API_KEY environment variable or the { apiKey } option.
const result = await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
console.log(result.data);
```

[![법인등기 검색 호출 코드와 응답 샘플](https://raw.githubusercontent.com/lead788/korean-corp-registry/main/assets/sample.png)](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

## 에이픽 인증키 발급받기 / Get an APICK API key

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/korean-corp-registry/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry). No approval or contract is needed, and free points are granted on sign-up.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)의 내 정보에서 API 인증키를 발급받아 복사합니다. / After logging in, copy your API key from [My page](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry).
3. 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다. / Store it in an environment variable instead of hard-coding it.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. / The same key works for every APICK API. [시작하기 가이드 Getting started](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

## 먼저 요금 없이 체험하기 / Try it for free first

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/korean-corp-registry/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

`{ test: true }` 옵션(또는 REST 주소 끝의 `/test`)을 주면 포인트가 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다. / With `{ test: true }` (or `/test` at the end of a REST path) you get a fixed sample response and no points are charged. The values are format examples, not real lookup results.

```js
await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' }, { test: true });
```

```bash
node -e "require('korean-corp-registry').searchCorporateRegistry({'corp_reg_no':'sample-corp_reg_no'}, { test: true }).then(console.log)"
```

## REST API 로 직접 호출하기 / Call the REST API directly

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app`, 인증은 `Authorization: Bearer <인증키>` 헤더입니다. / You can call it from any language over HTTP. Base URL `https://apick.app`, authentication via the `Authorization: Bearer <API key>` header.

**법인등기 검색 / Corporate registry search** — 요금 없이 먼저 확인(`/test`) / free check first (`/test`):

```bash
curl -X POST https://apick.app/rest/registry_corporate_search/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"corp_reg_no":"sample-corp_reg_no"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다. / For a real call, drop `/test` from the URL:

```bash
curl -X POST https://apick.app/rest/registry_corporate_search \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"corp_reg_no":"sample-corp_reg_no"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다. / Success returns JSON (or a PDF file); errors return an HTTP status and `error` details, and are not charged.
- 모든 입력값·응답 예시·오류 코드는 [법인등기 검색 개발가이드](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)에 있습니다. / Every input, response example and error code is in the [developer guide](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry).

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### `searchCorporateRegistry(input, options?)` — 법인등기 검색 / Corporate registry search

- **하는 일 / Purpose**: 법인등기 검색 / Corporate registry search. REST `POST /rest/registry_corporate_search`, 40P / 40 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

호출 예 / Example call:

```js
const { searchCorporateRegistry } = require('korean-corp-registry');
const result = await searchCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 / Conditional | 법인등록번호 13자리입니다. 하이픈(`110111-0000001`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 실패합니다. 예: `1100000000001` | 13-digit corporate registration number. Hyphens (`110111-0000001`) are accepted; only digits are kept. Fails if it is not 13 digits. Example: `1100000000001` |
| `biz_no` | string | 조건부 / Conditional | 사업자등록번호 10자리입니다. `corp_reg_no`를 모를 때 씁니다. 하이픈은 지우고 읽으며 숫자가 10자리가 아니면 실패합니다. 예: `1230000000` | 10-digit business registration number. Use it when `corp_reg_no` is unknown. Hyphens are removed; fails if it is not 10 digits. Example: `1230000000` |
| `corp_name` | string | 조건부 / Conditional | 찾을 상호(1~50글자)입니다. 한글과 숫자로 보내고, 영문 상호는 등기된 한글 표기로 바꿔 보냅니다(예: LG전자 → 엘지전자). 띄어쓰기와 앞뒤의 `주식회사`·`(주)`·`유한회사` 같은 법인 종류는 빼고 찾습니다. 3글자 이하는 상호가 같은 등기만, 4글자 이상은 그 상호로 시작하는 등기까지 찾습니다. 예: `예시상사` | Company name to look up (1–50 characters). Send it in Korean letters and digits; convert an English name to its registered Korean spelling (e.g. LG전자 → 엘지전자). Spaces and a leading or trailing company type such as `주식회사`, `(주)` or `유한회사` are ignored. Names of 3 characters or fewer match exactly; longer names also match registrations that start with the name. Example: `예시상사` |
| `registry_office` | string | 선택 / Optional | 관할 등기소입니다. `corp_name`과 함께 보냅니다. 등기소 전체 이름(예: `서울중앙지방법원 등기국`)이나 한 곳만 가리키는 이름(예: `분당등기소`)을 넣습니다. 여러 곳과 맞는 이름이면 400과 함께 고를 수 있는 등기소 이름을 알려 줍니다. 생략하면 전국에서 찾습니다. | Registry office in charge, sent together with `corp_name`. Use the full office name (e.g. `서울중앙지방법원 등기국`) or a name that points to a single office (e.g. `분당등기소`). If it matches several offices, a 400 response lists the names to choose from. Omit it to search nationwide. |
| `page` | integer | 선택 / Optional | 쪽 번호(1~50)입니다. 번호 검색은 생략하면 대상 전체를 한 번에 돌려줍니다. 상호 검색은 항상 쪽당 10건이며 생략하면 1쪽입니다. 넣으면 쪽당 10건씩 나눠 돌려주며, `data.has_next`가 `true`이면 다음 쪽이 있습니다. 쪽마다 검색 한 건으로 과금됩니다. 단건(`corp_reg_no`·`biz_no`·`corp_name`) 검색에만 적용됩니다. 1~50 정수가 아니거나 전체 쪽수를 넘으면 400(`REGISTRY_BAD_REQUEST`, 요금 차감 없음)입니다. | Page number (1–50). For a number lookup, omit it to get every target at once. A company name lookup always returns 10 results per page and defaults to page 1. When `data.has_next` is `true`, there is another page. Each page is charged as one search. Applies to single lookups only (`corp_reg_no`, `biz_no`, `corp_name`). A value that is not an integer from 1 to 50, or is past the last page, returns 400 (`REGISTRY_BAD_REQUEST`, no charge). |
| `items` | object[] | 조건부 / Conditional | 법인 여러 곳을 한 번에 조회하는 배열입니다(최대 50건). 각 항목은 `{"corp_reg_no":"…"}` 또는 `{"biz_no":"…"}` 모양입니다(상호 검색은 한 건씩 보냅니다). `items`를 보내면 단건 번호는 쓰지 않습니다. 응답은 `data.items[]`에 항목별 결과가 순서대로 옵니다. 과금은 검색을 수행한 항목 수만큼(P × 수행 건수) 차감됩니다. | Array for looking up several corporations at once (up to 50). Each item is `{"corp_reg_no":"…"}` or `{"biz_no":"…"}` (send company name lookups one at a time). If `items` is sent, the single-number parameters are not used. Results come back in order in `data.items[]`. You are charged for each item that was actually searched (P × searched items). |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "corp_reg_no": "1100000000001",
    "corp_name": "",
    "targets": [
      {
        "index": 1,
        "corp_reg_no": "1100000000001",
        "name": "예시 주식회사",
        "registry_office": "서울중앙지방법원 등기국",
        "corp_type": "주식회사",
        "status": "열람가능",
        "office_type": "본점",
        "erased": false,
        "address": "서울특별시 예시구 예시로 123"
      }
    ]
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 31800,
    "pl_id": 1000002
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "corp_reg_no": "",
    "corp_name": "예시상사",
    "targets": [
      {
        "index": 1,
        "corp_reg_no": "1100000000001",
        "name": "예시상사",
        "registry_office": "서울중앙지방법원 등기국",
        "corp_type": "주식회사",
        "status": "살아있는 등기",
        "office_type": "본점",
        "erased": false,
        "address": ""
      }
    ],
    "registry_office": "서울중앙지방법원 등기국",
    "same_name_total": 1,
    "same_name_active": 1,
    "page": 1,
    "page_size": 10,
    "total": 1,
    "total_pages": 1,
    "has_next": false
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 3400,
    "pl_id": 1000003
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.corp_reg_no` | string | 검색에 쓴 법인등록번호(숫자 13자리)입니다. biz_no로 요청했으면 확인된 법인등록번호이니 저장해 두고 다음부터 직접 쓰세요. 상호로 요청하면 빈 값입니다. | Corporate registration number (13 digits) used for the search. If you sent biz_no, this is the number found for it; save it and use it directly next time. Empty for a company name lookup. |
| `data.corp_name` | string | 법인 이름입니다. biz_no로 요청했을 때만 채워지고, corp_reg_no로 요청하면 빈 값입니다. 상호는 targets[].name을 쓰세요. corp_name으로 요청했으면 법인 종류와 띄어쓰기를 뺀, 검색에 쓴 상호입니다. | Company name. Filled only when you sent biz_no; empty when you sent corp_reg_no, so use targets[].name instead. When you sent corp_name, this is the name used for the search, without the company type and spaces. |
| `data.registry_office` | string | 상호 검색에만 옵니다. 검색한 관할 등기소의 전체 이름이고, 전국에서 찾았으면 빈 값입니다. | Company name lookup only. Full name of the registry office searched; empty for a nationwide search. |
| `data.same_name_total` | integer | 상호 검색에만 옵니다. 상호가 같은 등기 기록 수입니다. 법인 종류(주식회사 등)와 띄어쓰기만 다른 상호는 같은 상호로 세고, 폐쇄·청산된 등기와 예전 상호도 포함합니다. | Company name lookup only. Number of registry records with the same name. Names that differ only in company type or spacing count as the same, and closed or liquidated registrations and former names are included. |
| `data.same_name_active` | integer | 상호 검색에만 옵니다. same_name_total 중 status가 살아있는 등기이고 erased가 false인 기록 수입니다. | Company name lookup only. How many of same_name_total have status 살아있는 등기 (active) and erased false. |
| `data.total` | integer | 검색에 맞는 전체 대상 수입니다. | Total number of matching targets. |
| `data.page` | integer | 이 응답의 쪽 번호(1부터)입니다. page를 보내지 않았으면 1입니다. | Page number of this response (from 1). 1 if page was not sent. |
| `data.page_size` | integer | 쪽당 건수입니다(10). | Results per page (10). |
| `data.total_pages` | integer | 전체 쪽수입니다. 상호 검색은 50쪽(500건)까지 받을 수 있습니다. 더 많으면 상호를 자세히 적거나 관할 등기소를 지정하세요. | Total number of pages. A company name lookup returns up to 50 pages (500 results). If there are more, use a longer name or specify the registry office. |
| `data.has_next` | boolean | 다음 쪽이 있으면 true입니다(상호 검색이나 page를 보냈을 때 의미가 있습니다). | true if there is another page (relevant for company name lookups or when page was sent). |
| `data.targets[]` | array | 등기 대상 목록입니다. 상호 검색은 상호가 같은 살아 있는 등기를 먼저 보여 줍니다. 결과가 비어 있으면 빈 배열이고 data.message에 안내 문구가 옵니다. | List of registry targets. A company name lookup lists active registrations with the same name first. If there are no results, it is an empty array and data.message explains why. |
| `data.targets[].index` | integer | 행 번호(1부터)입니다. 상호 검색의 행 번호는 접수에 쓰지 말고 targets[].corp_reg_no로 접수하세요. | Row number (from 1). Do not use the row number of a company name lookup to submit a job; submit with targets[].corp_reg_no. |
| `data.targets[].corp_reg_no` | string | 그 대상의 법인등록번호(숫자 13자리)입니다. 개인 상호 등기처럼 법인등록번호가 없는 기록은 빈 값입니다. | Corporate registration number (13 digits) of the target. Empty for records without one, such as sole proprietor trade names. |
| `data.targets[].name` | string | 등기상 상호입니다. | Company name as recorded in the registry. |
| `data.targets[].registry_office` | string | 관할 등기소입니다. | Competent registry office. |
| `data.targets[].corp_type` | string | 법인 종류입니다. 예: 주식회사, 유한회사 | Corporation type. Example: 주식회사, 유한회사 |
| `data.targets[].status` | string | 등기기록 상태 표기입니다. 해산·폐쇄 등 열람 대상 밖 상태로 표시된 대상은 접수할 필요가 없습니다. | Registry record status. Targets marked with a status outside the viewable scope, such as dissolved or closed, do not need to be submitted. |
| `data.targets[].office_type` | string | 등기부 구분입니다. 본점 또는 지점(구분이 없으면 빈 값). 발급받을 행을 고를 때 이 구분을 확인하세요. | Register type: 본점 (head office) or 지점 (branch); empty if not specified. Check it when choosing which row to issue. |
| `data.targets[].erased` | boolean | 말소 기록 여부입니다. true면 폐지·말소된 등기부이니 접수하지 마세요. 상호 검색에서는 그 법인이 예전에 쓰던 상호라는 뜻입니다. | Whether the record is erased. If true, the register is closed or erased, so do not submit it. In a company name lookup it means the name was formerly used by that company. |
| `data.targets[].address` | string | 등기부 주소입니다. 상호 검색에서는 빈 값이며, 주소는 targets[].corp_reg_no로 다시 검색해 확인합니다. | Registered address. Empty in a company name lookup; search again with targets[].corp_reg_no to get it. |
| `data.items[]` | array | items 배열로 조회했을 때만 옵니다. 항목마다 corp_reg_no, corp_name, targets를 담습니다. 검색하지 못한 항목은 error에 오류 코드가 오고 과금되지 않습니다. error 없이 targets가 빈 항목은 검색했으나 ... | Returned only for items array lookups. Each entry has corp_reg_no, corp_name and targets. An item that could not be searched has an error code in error and is not charged. An item with empty targets and no error was searched without a match and is charged. |
| `data.message` | string | 결과가 없을 때만 옵니다. 예: 검색한 상호로 등기된 기록이 없습니다. | Returned only when there are no results. Example: 검색한 상호로 등기된 기록이 없습니다. (No registration was found for that name.) |
| `api.cost` | integer | 차감된 포인트입니다. 단건은 40P, 배열(items) 조회는 검색을 수행한 항목 수 × 40P 입니다. 결과가 없어도 검색이 정상으로 끝났으면 차감되고, 검색하지 못한 항목은 빠집니다. 모두 검색하지 못했으면 0입니다. | Points charged. 40P for a single query; for an items array query, the number of items actually searched × 40P. Charged even with no results as long as the search completed normally; items that could not be searched are excluded. 0 if none could be searched. |
| `api.ms` | integer | 처리 시간(밀리초)입니다. | Processing time (milliseconds). |

### `requestCorporateRegistry(input, options?)` — 법인등기 열람·발급 접수 / Corporate registry view and issue job request

- **하는 일 / Purpose**: 법인등기 열람·발급 접수 / Corporate registry view and issue job request. REST `POST /rest/registry_corporate_jobs`, 1300P / 1300 P.
- **필수 입력 / Required input**: - (조건부 입력 있음 / has conditional inputs).

호출 예 / Example call:

```js
const { requestCorporateRegistry } = require('korean-corp-registry');
const result = await requestCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `corp_reg_no` | string | 조건부 / Conditional | 법인등록번호 13자리입니다. 하이픈은 넣어도 지워집니다. | 13-digit corporate registration number. Hyphens are removed if included. |
| `biz_no` | string | 조건부 / Conditional | 사업자등록번호 10자리입니다. `corp_reg_no`가 없을 때 씁니다. | 10-digit business registration number. Use it when `corp_reg_no` is absent. |
| `index` | integer | 선택 / Optional | 법인 검색 결과 행 번호(1~20)입니다. 생략하면 본점을 자동 선택합니다(말소 기록 우선 제외). 특정 등기부를 받으려면 먼저 법인 등기 검색으로 `office_type`·`status`·`erased`를 확인하고 그 행의 `index`를 보내세요. 범위를 벗어나면 결제 전에 실패합니다. | Row number (1–20) in the corporate search result. If omitted, the head office is chosen automatically (erased records are skipped first). To get a specific register, check `office_type`, `status` and `erased` with the corporate registry search first, then send the `index` of that row. An out-of-range value fails before payment. |
| `usage` | string | 선택 / Optional | `view`(열람) / `issue`(발급). 기본 `view`. | `view` (view) / `issue` (issue). Default `view`. |
| `include_cancelled` | boolean | 선택 / Optional | 말소사항 포함 여부입니다. 기본 `true`. `false`면 현재 유효한 사항만 발급합니다. | Whether to include cancelled entries. Default `true`. `false` issues only the entries currently in effect. |
| `include_branches` | boolean | 선택 / Optional | 지점/분사무소 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. | Whether to include branch offices. Default `true`. `false` leaves them out. |
| `include_managers` | boolean | 선택 / Optional | 지배인/대리인 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. `include_branches`와 함께 `false`로 보낼 수 있습니다. | Whether to include managers and agents. Default `true`. `false` leaves them out. Can be combined with `include_branches: false`. |
| `overload_fallback` | boolean | 선택 / Optional | 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인에서, 가능한 항목만 남겨 자동으로 발급할지 여부입니다. 기본은 자동으로 빼지 않고 `REGISTRY_OVERLOADED`로 실패 처리하며, `true`를 보낸 경우에만 자동으로 진행합니다. | For corporations that allow only branches or managers: whether to issue automatically with only the allowed items. By default nothing is dropped and the job fails with `REGISTRY_OVERLOADED`; only `true` proceeds automatically. |
| `idempotency_key` | string | 선택 / Optional | 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. `biz_no`로 접수할 때는 재전송을 자동으로 알아보지 못하므로 같은 키를 유지하는 것이 안전합니다. | Key (8~128 characters) that prevents the same request from being issued and billed twice. Resending with the same value returns the PDF of the existing job without extra charge. Even if omitted, resending the same request returns the existing job as is; to get a new issuance, send a new key. When submitting with `biz_no`, resends are not detected automatically, so it is safer to keep the same key. |
| `no_cache` | boolean | 선택 / Optional | 같은 날 동일 조건 캐싱을 끄고 실제로 다시 발급받을지 여부입니다. 기본값은 `false`(캐싱 켜짐)입니다. 같은 날 캐시된 PDF가 아닌 새 발급본으로 다시 확인하려면 `true`를 반드시 보내세요. 정가로 청구됩니다. | Turns off same-day caching and issues a new document. Default is `false` (caching on). Send `true` when you need a newly issued copy instead of the PDF cached that day. Charged at the regular price. |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `단가` | string | 열람 1,300P, 발급 1,700P입니다. PDF 전송이 포함된 금액입니다. | Viewing is 1,300P and issuance is 1,700P. The amount includes PDF delivery. |
| `당일 캐시 할인` | string | 같은 날(KST) 같은 조건으로 이미 발급된 PDF가 있으면(다른 회원 발급분 포함) 발급 기관 재요청 없이 반값(열람 650P, 발급 850P)으로 청구됩니다. no_cache: true로 끄면 새로 발급하며 정가입니다. 기본값은 켜짐입니다. | If a PDF was already issued on the same day (KST) under the same conditions (including by other members), it is delivered at half price (view 650P, issue 850P). Send no_cache: true to issue a new copy at the regular price. On by default. |
| `과금 시점` | string | 접수(대기열 등록) 직후 즉시 차감입니다. | Charged immediately upon submission (queue registration). |
| `결과 조회` | string | 최초 1회는 무료(0P), 2회부터 건당 30P입니다. 처리 중(waiting)이면 과금하지 않고 예상 대기 시간(초)을 알려줍니다. 결과 조회는 status가 completed 또는 failed가 될 때까지 같은 job_id로 3~5초 간격으로... | The first call is free (0P); from the second call, 30P each. While processing (waiting), no charge is made and the estimated wait time (seconds) is provided. Poll the result with the same job_id every 3–5 seconds until status becomes completed or failed... |
| `환급` | string | 발급이 실패(failed)한 경우, 같은 job_id로 결과 조회를 호출하면 그때 접수 때 차감한 금액을 환급합니다. 결과 조회를 하지 않으면 환급 없이, 접수 후 24시간이 지난 조회는 환급 없음. 단, 워커가 작업을 시작하기 전에 300초 넘... | If issuance fails (failed), calling result lookup with the same job_id refunds the amount charged at submission. No refund if you do not call result lookup; lookups made more than 24 hours after submission are not refunded. However, if more than 300 seconds pass before the worker starts the job... |
| `PDF 보관` | string | 발급된 PDF는 서버에 1년(365일) 보관합니다. 내려받을 수 있는 기간은 발급 후 24시간이며, 지나면 REGISTRY_PDF_WINDOW_CLOSED(410)입니다. 보관 기간이 끝나 파일이 지워진 경우는 REGISTRY_PDF_EXPIRE... | The issued PDF is stored on the server for 1 year (365 days). It can be downloaded for 24 hours after issuance; after that, REGISTRY_PDF_WINDOW_CLOSED (410) is returned. If the file has been deleted after the storage period ended, REGISTRY_PDF_EXPIRE... |
| `등기소 지연 안내` | string | 등기소 서버가 느려 요청이 30초를 넘겨 끝나면, PDF 응답에는 헤더 X-Apick-Delay-Notice: 1과 X-Apick-Notice(안내 문구, URL 인코딩)가, JSON 응답(pdf: "preparing" 등)에는 api.delay... | If the registry server is slow and the request finishes after more than 30 seconds, the PDF response includes the headers X-Apick-Delay-Notice: 1 and X-Apick-Notice (notice text, URL-encoded), and the JSON response (pdf: "preparing", etc.) includes api.delay... |
| `동시·연속 요청` | string | 처리 중인 요청이 많거나 짧은 시간에 너무 자주 호출하면 429(REGISTRY_TOO_MANY_ACTIVE·REGISTRY_RATE_LIMITED)로 응답합니다. 잠시 뒤 다시 호출하세요. | If there are too many requests in progress or you call too frequently in a short time, the API responds with 429 (REGISTRY_TOO_MANY_ACTIVE, REGISTRY_RATE_LIMITED). Call again shortly. |
| `대상 없음` | string | 검색 결과가 없거나 개인사업자면 접수 단계에서 실패하며 요금 차감 없음(REGISTRY_CORP_NO_NOT_FOUND 등). | If there are no search results or the business is a sole proprietorship, it fails at the submission stage with no charge (REGISTRY_CORP_NO_NOT_FOUND, etc.). |
| `오류 코드` | string | 부동산 등기 열람·발급의 오류 코드와 같습니다. | Same as the error codes for real estate registry viewing/issuance. |

### `getRegistryResult(input, options?)` — 법인등기 결과 조회 / Corporate registry lookup result

- **하는 일 / Purpose**: 법인등기 결과 조회 / Corporate registry lookup result. REST `POST /rest/registry_jobs/{job_id}/download`, 개발가이드 참고 / See guide.
- **필수 입력 / Required input**: `job_id`.

호출 예 / Example call:

```js
const { getRegistryResult } = require('korean-corp-registry');
const result = await getRegistryResult({ job_id: 'JOB_ID' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `job_id` | string | 필수 / Required | 접수 응답의 job_id 입니다. | job_id from the submission response. |
| `format` | string | 선택 / Optional | pdf(기본) 또는 json 입니다. | - |

**응답 / Response** — 이 함수는 JSON 본문 또는 파일(PDF·이미지 등)을 돌려줍니다. 항목별 응답 예시는 개발가이드를 참고하세요. / This function returns a JSON body or a file (PDF, image, etc.). See the developer guide for response examples.

## 옵션 / Options

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다. / Falls back to the `APICK_API_KEY` environment variable.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다. / `true` uses the free fixed-response test mode.
- `baseUrl`, `timeoutMs` — 주소와 제한 시간(밀리초)을 바꿉니다. / Override the base URL and the timeout in milliseconds.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다. / Failures throw `ApickError` (`status`, `code`, `message`, `response`).

## 접수형 작업 기다리기 / Wait for a submitted job — `waitForResult`

```js
const { requestCorporateRegistry, waitForResult } = require('korean-corp-registry');
const accepted = await requestCorporateRegistry({ corp_reg_no: 'sample-corp_reg_no' });
// 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. / Waits until the job finishes, then returns the result.
const result = await waitForResult(accepted.data.job_id);
```

## AI 에이전트로 쓰기 / Use from AI agents

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다. / MCP clients such as Claude or Cursor can use APICK tools directly through [`apick-mcp`](https://www.npmjs.com/package/apick-mcp).

## 에이픽 하나로 모든 API / One key, every API

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/korean-corp-registry/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다. / This package is one of many APICK APIs. Adding another feature needs no new contract, review or integration style.

- **가입 한 번으로 시작 / Start with one sign-up** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다. / No approval or contract.
- **필요한 기능을 그때그때 추가 / Add features as you need** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 같은 인증키와 같은 요청 형식입니다. / Account and identity checks, business data, registry, vehicles, real estate, parcels, addresses, document OCR and voice/image/video generation share one key and one request style.
- **쓴 만큼만, 가격은 모두 공개 / Pay for what you use** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다. / No monthly fee; per-call prices are public and only successful requests are charged.
- **체험부터 무료로 / Free to try** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다. / `test: true` shows the response format at no cost.
- **개발자도, 비개발자도 / For developers and non-developers** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다. / Connect through REST, npm or MCP at the same price, or use many tasks on the website without coding.

[에이픽에서 전체 API 보기 / Browse all APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry) · [다른 기능별 패키지 모음 / More packages](https://github.com/lead788/awesome-korean-api)

## 지금 시작하기 / Get started now

1. **[무료 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)** — 승인·계약 없이 1분이면 끝나고 무료 포인트가 지급됩니다. / Sign up in a minute — no approval or contract, free points included.
2. **[인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)** 후 `test: true` 로 무료 체험 → 실제 호출로 전환. / Get your key, try `test: true` for free, then switch to real calls.
3. **필요한 만큼 충전** — 로그인 후 사이트에서 포인트를 충전하면 같은 인증키로 에이픽의 모든 API를 쓸 수 있습니다. 월 고정비 없이 쓴 만큼만 차감됩니다. / Top up points on the site when you need more; one key works for every APICK API, with no monthly fee.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)**

## 에이픽이 지원하는 전체 상품 (722개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=readme&utm_campaign=korean-corp-registry)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=korean-corp-registry)에서 입력값과 응답을 확인하세요. |

기능별 패키지 109종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (171개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | KB국민카드 법인카드 이용대금명세서 조회 · KB국민카드 법인카드 결제예정내역 조회 · KB국민카드 법인카드 연체현황 조회 · KB국민카드 법인카드 월별사용액 조회 · KB국민카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용대금명세서 조회 · 하나카드 법인카드 결제예정내역 조회 · 하나카드 법인카드 연체현황 조회 · 하나카드 법인카드 월별사용액 조회 · 하나카드 법인카드 매입전표 조회 · 신한카드 법인카드 이용대금명세서 조회 · 신한카드 법인카드 결제예정내역 조회 · 신한카드 법인카드 연체현황 조회 · 신한카드 법인카드 월별사용액 조회 · 신한카드 법인카드 매입전표 조회 · 롯데카드 법인카드 이용대금명세서 조회 · 롯데카드 법인카드 결제예정내역 조회 · 롯데카드 법인카드 연체현황 조회 · 롯데카드 법인카드 월별사용액 조회 · 롯데카드 법인카드 매입전표 조회 · 우리카드 법인카드 이용대금명세서 조회 · 우리카드 법인카드 결제예정내역 조회 · 우리카드 법인카드 연체현황 조회 · 우리카드 법인카드 월별사용액 조회 · 우리카드 법인카드 매입전표 조회 · NH농협카드 법인카드 이용대금명세서 조회 · NH농협카드 법인카드 결제예정내역 조회 · NH농협카드 법인카드 연체현황 조회 · NH농협카드 법인카드 월별사용액 조회 · NH농협카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용내역상세 조회 · 신한카드 법인카드 이용내역상세 조회 · 롯데카드 법인카드 이용내역상세 조회 · 우리카드 법인카드 이용내역상세 조회 · NH농협카드 법인카드 이용내역상세 조회 · BC카드 법인카드 이용내역상세 조회 · 국민은행 계좌목록 조회 · 국민은행 계좌 거래내역 조회 · 국민은행 기업 계좌목록 조회 · 국민은행 기업 계좌 거래내역 조회 · IBK기업은행 계좌목록 조회 · IBK기업은행 계좌 거래내역 조회 · IBK기업은행 기업 계좌목록 조회 · IBK기업은행 기업 계좌 거래내역 조회 · 하나은행 계좌목록 조회 · 하나은행 계좌 거래내역 조회 · 하나은행 기업 계좌목록 조회 · 하나은행 기업 계좌 거래내역 조회 · NH농협은행 계좌목록 조회 · NH농협은행 계좌 거래내역 조회 · KB국민은행 계좌 상세정보 조회 · KB국민은행 기업 계좌 상세정보 조회 · IBK기업은행 계좌 상세내역 조회 · IBK기업은행 기업 계좌 상세내역 조회 · 하나은행 계좌 상세정보 조회 · 하나은행 기업 계좌 상세정보 조회 · NH농협은행 계좌 상세정보 조회 · KB국민은행 이체한도 조회 · 신한은행 기업 이체한도 조회 · 우리은행 기업 이체한도 조회 · NH농협은행 기업 이체한도 조회 · BC카드 법인카드 한도 조회 · 신한카드 법인카드 한도 조회 · 하나카드 법인카드 한도 조회 · 하나은행 기업 법인카드 한도 조회 · 우리은행 기업 법인카드 한도 조회 · 신한은행 기업 법인카드 한도 조회 · 롯데카드 법인카드 목록 조회 · 롯데카드 법인카드 이용내역 조회 · 롯데카드 법인카드 한도 조회 · 우리카드 법인카드 목록 조회 · 우리카드 법인카드 이용내역 조회 · 우리카드 법인카드 한도 조회 · NH농협카드 법인카드 목록 조회 · NH농협카드 법인카드 이용내역 조회 · NH농협카드 법인카드 한도 조회 · KB국민은행 기업 이체한도 조회 · IBK기업은행 이체한도 조회 · IBK기업은행 기업 이체한도 조회 · 하나은행 출금가능금액·이체한도 조회 · 하나은행 기업 출금가능금액·이체한도 조회 · NH농협은행 이체한도 조회 · KB국민은행 통장사본 조회 · KB국민은행 기업 통장사본 조회 · IBK기업은행 통장사본 조회 · IBK기업은행 기업 통장사본 조회 · 하나은행 통장사본 조회 · 하나은행 기업 통장사본 조회 · NH농협은행 통장사본 조회 · KB국민은행 계좌·거래내역 통합 조회 · KB국민은행 기업 계좌·거래내역 통합 조회 · IBK기업은행 계좌·거래내역 통합 조회 · IBK기업은행 기업 계좌·거래내역 통합 조회 · 하나은행 계좌·거래내역 통합 조회 · 하나은행 기업 계좌·거래내역 통합 조회 · 신한은행 기업 계좌목록 조회 · 신한은행 기업 계좌 거래내역 조회 · 신한은행 기업 계좌 상세내역 조회 · 신한은행 기업 통장사본 조회 · 신한은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌목록 조회 · 우리은행 기업 계좌 거래내역 조회 · 우리은행 기업 계좌상세 조회 · NH농협은행 기업 계좌상세 조회 · NH농협은행 기업 통장사본 조회 · 우리은행 기업 통장사본 조회 · NH농협은행 기업 외화계좌 조회 · NH농협은행 기업 대출계좌 조회 · 우리은행 기업 외화계좌 조회 · 우리은행 기업 대출계좌 조회 · NH농협은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌·거래내역 통합 조회 · NH농협은행 기업 계좌목록 조회 · NH농협은행 기업 계좌 거래내역 조회 · NH농협은행 계좌·거래내역 통합 조회 · KB국민카드 법인카드 목록 조회 · KB국민카드 법인카드 한도 조회 · KB국민카드 법인카드 카드상세 조회 · KB국민카드 법인카드 이용내역 조회 · KB국민카드 법인카드 이용내역상세 조회 · BC카드 법인카드 목록 조회 · BC카드 법인카드 이용내역 조회 · 신한카드 법인카드 목록 조회 · 신한카드 법인카드 이용내역 조회 · 하나은행 기업 법인카드 목록·결제예정 조회 · 하나은행 기업 법인카드 승인내역 조회 · 하나카드 법인카드 목록 조회 · 하나카드 법인카드 이용내역 조회 · 신한은행 기업 법인카드 목록 조회 · 신한은행 기업 법인카드 이용내역 조회 · 우리은행 기업 법인카드 목록 조회 · IBK기업은행 법인카드 목록 조회 · IBK기업은행 법인카드 한도 조회 · IBK기업은행 법인카드 이용내역 조회 · IBK기업은행 법인카드 이용내역상세 조회 · IBK기업은행 법인카드 월별 결제금액 조회 · IBK기업은행 법인카드 이번 결제예정금액 조회 · IBK기업은행 법인카드 이용대금명세서 조회 · IBK기업은행 법인카드 연체현황 조회 · IBK기업은행 법인카드 매출표매입내역 조회 · IBK기업은행 법인카드 교통·하이패스 이용내역 조회 · 계좌 예금주 일치 확인 |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | 헬스케어 조회 패키지 조회 · 휴대폰 판매 고객확인 패키지 조회 · 중고폰 매입·거래 검증 패키지 조회 |

</details>

<details>
<summary><b>사업자·기업·입찰 (158개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 · 기업 개황 조회 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) — 부동산 등기 검색, 부동산 등기 열람·발급<br>**[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) (이 패키지)** — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 공매 목록 검색 · 공매 신규·변경 피드 · 공매 과거 사건검색 · 공매 주소 역조회 · 공매 예상 낙찰가 · 공매 통계 · 공매 시세 비교 · 공매 종합 보고서 · 공매 입찰가 계산 · 공매 물건 사진 · 공매 문서 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 건축물 소유자 일치 확인 발급 접수 · 지적도 등본 발급 접수 · 임야도 등본 발급 접수 · 렌탈 설치지·계약지 확인 패키지 조회 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 PDF 분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 등기신청사건 처리현황 · 건축물 시가표준액 조회 · 주택 시가인정액 조회 · 부동산 거래사례 조회 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 · 건물 전유면적 확인(기준 면적 이상 여부) · 지역지구 지정 확인(용도지역·지구·구역) · 건물 내진설계 적용 확인 · 건물 주차·승강기 확인 · 매물 정보 자동완성 · 전세가율 확인 · 아파트 시세 추이 · 부동산 통합 조회 패키지 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 거래처 목록 일괄 정제 · 주소 영업 이력 조회 · 사업장 인원 지표 조회 · 조달 실적 프로필 조회 · 개업·폐업 업체 조회 · 지역×업종 사업자 데이터 파일 · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) · 세금계산서 발행 가능 판정 · 법인등기 요약 · 사업자 인허가 조회 · 조달청 계약 현황 조회 |
| 라이선스 정보 | - | 라이선스 정보 조회 · 이용내역 조회 · 결제내역 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | 가맹점 매출 정산 패키지 조회 · 거래처 검증 서류 패키지 조회 · 온라인 판매업자 온보딩 패키지 조회 · 렌탈 법인·사업자 계약 검증 패키지 조회 |
| 사업자·금융 | - | 제재명단 조회(AML 스크리닝) |
| 사업 | - | 상권 밀도 확인 · 사업자 서류 유효 확인 |
| 상권 | - | 개폐업 추이 확인 · 업종 생존율 확인 · 공실 위험 확인 · 가게 영업상태 확인 · 상권 A/B 비교 · 신규 개업 확인 |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (42개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 발급 접수, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 차량 말소·검사유효 여부 확인 발급 접수 · 차량 영업용 여부 확인 발급 접수 · 차량 차대번호 일치 확인 발급 접수 · 차량 정기검사 만료 확인 발급 접수 · 차량 압류·저당 여부 확인 조회 · 자동차세 체납 여부 확인 조회 · 의무보험 가입 여부 확인 조회 · 튜닝 이력 확인 조회 · 전손 처리 이력 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) · 차대번호 해독 확인 · 타이어 규격 일치 확인 · 고속도로 통행료 조회 · 전기차 충전소 조회 · 유가 조회 · 자동차 종합 조회 패키지 |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (72개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | 파일 형식 변환 · 한글(HWP) 파일을 PDF로 변환 · 파일을 Markdown으로 변환 |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | 이미지 워터마크 제거 · PDF 워터마크 제거 · 동영상 워터마크 제거 |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 임시 토큰 · eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 구조화 준비 확인 · 서식 자동채움 입력 정리 · 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (122개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 발급 접수, 국민연금 일시금 지급내역 발급 접수, 국민연금 개인회생 신청용 확인서 발급 접수, 국민연금 연금소득 원천징수영수증 발급 접수, 국민연금 수급증명서 재 발급 접수<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 발급 접수, 국민연금 가입자증명서 발급 접수, 국민연금보험료 납부확인서 발급 접수, 국민연금보험료 미납증명 발급 접수, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 발급 접수, 개인회생 국민연금 증빙 통합 발급 접수 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 발급 접수, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 발급 접수<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 발급 접수, 부가가치세 과세표준증명 발급 접수, 표준재무제표증명 발급 접수, 납부내역증명(납세사실증명) 발급 접수, 납세증명서 발급 접수, 폐업사실증명 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 발급 접수<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 발급 접수<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 발급 접수, 수정세금계산서 발급 접수, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 발급 접수 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 발급 접수, 가족관계증명서 발급 접수, 혼인관계증명서 발급 접수, 가족관계 증명서 통합 발급 접수<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 발급 접수 | 기본증명서 상세 발급 접수 · 가족관계증명서 상세 발급 접수 · 혼인관계증명서 상세 발급 접수 · 입양관계증명서 발급 접수 · 입양관계증명서 상세 발급 접수 · 친양자입양관계증명서 발급 접수 · 친양자입양관계증명서 상세 발급 접수 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | 지방세 내역 조회 |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 발급 접수, 주민등록표초본 발급 접수 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 발급 접수 | 건강·연금보험료 체납 확인 조회 · 지방세 체납 확인 발급 접수 · 임대인 국세 체납 확인 발급 접수 |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 발급 접수 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | 법인 대출·정책자금 패키지 조회 · 부가가치세 통합 조회 패키지 조회 · 렌탈 고객 확인 패키지 조회 |
| 통신 | - | SKT 휴대폰 가입정보 조회 · KT 휴대폰 가입정보 조회 · LG U+ 휴대폰 가입정보 조회 · SKT 가입·약정·단말·청구 통합 조회 · KT 가입·약정·단말·청구 통합 조회 · LG U+ 가입·약정·단말·청구 통합 조회 |

</details>

<details>
<summary><b>AI·LLM·생성 (31개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API · 문서 스키마 값 추출 · 계약 핵심 조항 추출 · 텍스트 번역 · 텍스트 임베딩 벡터 |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI · Wan 3.0 영상 생성 AI · MiniMax H3 영상 생성 AI · Grok Imagine Video 영상 생성 AI · Vidu Q4 Preview 영상 생성 AI · Magi 2 영상 생성 AI · HappyWan 영상 생성 AI · HappyHorse 영상 생성 AI · 문서 정형화 추출 |

</details>

<details>
<summary><b>업무 유틸리티 (93개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 발급 접수 | 나의사건검색 조회 · 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | IP 위협·악성 행위 조회 · IP 대량 위협 조회 · IP 위협 피드 · IP 위치 기본 조회 · IP 위치·네트워크 상세 조회 · IP ASN 조회 · IP ISP 조회 · IP 도메인 조회 · IP 연결 유형 조회 · IP 네트워크 대역 조회 · IP 위치 정확도 조회 · IP EU 국가 여부 조회 · IP 기업·조직 정보 조회 · IP VPN 여부 판정 · IP 프록시 여부 판정 · IP 호스팅 여부 판정 · IP Tor 출구 여부 판정 · IP 익명 네트워크 종합 판정 · IP 위험도 점수 · IP 지역 정책 판정 · IP 봇 가능성 점수 · IP 위치·위험 일괄 조회 |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | [`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | 행정동 인구 통계 · 행정동 가구 통계 · 행정동 사업체 통계 · 행정동 경계 GeoJSON · 좌표계 변환 (WGS84·UTM-K) · 좌표 → 행정동·도로명 주소 · 서울 생활인구 (행정동) · 서울 생활인구 (자치구 일별) · 서울 골목상권 추정매출 · 지하철역 승하차 유동 · 상권 사업체 밀도 · 상권 업종 구성비 · 상권 개폐업 추이 · 상권 경쟁 사업체 목록 · 상권 빈 점포·폐업 스캔 · 사업체 영업상태 조회 · 업종 생존 통계 · 두 상권 비교 · 상권 밀도 격자 · 최근 신규 점포 스캔 · 경매 입지 브리핑 · 상권 월매출 추정 · 골목상권 피크타임 리포트 · 입지 A/B 비교 · 유동인구 시계열 · 연령구조·고령화 · 소멸위험 진단 · 지하철역 혼잡도 확인 · 저녁 유동인구 확인 |
| 보안·위협 조회 | - | IP 위협 이력 조회 · 가상자산 지갑 위협 이력 조회 · 해외 발신번호 신고 이력 조회 · 악성 해킹 IP 목록 조회 |

</details>

<details>
<summary><b>웹·검색·SNS (33개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 · 쇼핑몰 비교 검색 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 웹 | - | 웹 페이지 변경 확인 |
| 개발 | - | 웹훅 서명 확인 |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## 자주 묻는 질문 / FAQ

**열람과 발급의 차이는 무엇인가요?**

접수할 때 `usage` 로 `view`(열람) 또는 `issue`(발급)를 고르며, 결과는 PDF 로 받습니다.

**What is the difference between viewing and issuing?**

When submitting, choose `view` or `issue` with `usage`; the result is delivered as a PDF.

**결과는 어떻게 받나요?**

접수 후 job_id 로 결과를 조회합니다. waitForResult() 가 처리 완료까지 기다립니다.

**How do I get the result?**

After submitting, look up the result with job_id. waitForResult() waits until processing is complete.

**실패하면 어떻게 되나요?**

실패한 접수는 결과 조회 시 안내에 따라 처리됩니다. 자세한 규칙은 개발가이드를 확인하세요.

**What happens if it fails?**

A failed request is handled as described when you query the result. See the developer guide for detailed rules.

**등기 기록이 너무 많아 실패하면 어떻게 하나요?**

오류 코드가 `REGISTRY_OVERLOADED`(과다등기)이면 `include_cancelled`·`include_branches`·`include_managers` 가운데 필요 없는 항목을 `false` 로 보내 다시 접수합니다. 빼도 다시 실패할 수 있으며, 환급 여부는 응답의 `refund_policy` 로 확인합니다.

**What if the registry has too many records and fails?**

If the error code is `REGISTRY_OVERLOADED`, submit again with the items you do not need set to `false`: `include_cancelled`, `include_branches` or `include_managers`. It can still fail; check `refund_policy` in the response for the refund status.

**같은 상호가 이미 등기돼 있는지 확인할 수 있나요?**

`searchCorporateRegistry({ corp_name: '예시상사', registry_office: '분당등기소' })` 로 찾습니다. `registry_office` 를 생략하면 전국에서 찾습니다. `data.same_name_total` 은 같은 상호로 등기된 기록 수, `data.same_name_active` 는 그중 살아 있는 등기 수입니다.

**Can I check whether a company name is already registered?**

Call `searchCorporateRegistry({ corp_name: '예시상사', registry_office: '분당등기소' })`, or omit `registry_office` to search nationwide. `data.same_name_total` is the number of registry records with the same name, and `data.same_name_active` is how many of them are active.

## 함께 쓰는 라이브러리 / Related packages

| 패키지 Package | npm | GitHub |
| --- | --- | --- |
| korean-realestate-registry | [npm](https://www.npmjs.com/package/korean-realestate-registry) | [GitHub](https://github.com/lead788/korean-realestate-registry) |

## 링크 / Links

- [개발가이드 Developer guide](https://apick.app/dev_guide/registry_corporate_search?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)
- [에이픽 APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-corp-registry)
- 통합 SDK(모든 상품) / Unified SDK: [`apick-api`](https://www.npmjs.com/package/apick-api) · [GitHub](https://github.com/lead788/apick-api)
- AI 도구(MCP, 모든 상품) / MCP tools: [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) · [GitHub](https://github.com/lead788/apick-mcp)
- 기능별 패키지 전체 모음 / All feature packages: [awesome-korean-api](https://github.com/lead788/awesome-korean-api)

## 라이선스 / License

MIT
