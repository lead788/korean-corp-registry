export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SearchCorporateRegistryInput {
	/** 법인등록번호 13자리입니다. 하이픈(`110111-0000001`)을 넣어도 숫자만 남겨 처리합니다. 숫자가 13자리가 아니면 실패합니다. 예: `1100000000001` */
	corp_reg_no?: string;
	/** 사업자등록번호 10자리입니다. `corp_reg_no`를 모를 때 씁니다. 하이픈은 지우고 읽으며 숫자가 10자리가 아니면 실패합니다. 예: `1230000000` */
	biz_no?: string;
	/** 쪽 번호(1~50)입니다. 생략하면 대상 전체를 한 번에 돌려줍니다. 넣으면 쪽당 10건씩 나눠 돌려주며, `data.has_next`가 `true`이면 다음 쪽이 있습니다. 쪽마다 검색 한 건으로 과금됩니다. 단건(`corp_reg_no`·`biz_no`) 검색에만 적용됩니다. 1~50 정수가 아니거나 전체 쪽수를 넘으면 400(`REGISTRY_BAD_REQUEST`, 요금 차감 없음)입니다. */
	page?: number;
	/** 법인 여러 곳을 한 번에 조회하는 배열입니다(최대 50건). 각 항목은 `{"corp_reg_no":"…"}` 또는 `{"biz_no":"…"}` 모양입니다. `items`를 보내면 단건 번호는 쓰지 않습니다. 응답은 `data.items[]`에 항목별 결과가 순서대로 옵니다. 과금은 항목 건수만큼(P × 건수) 차감됩니다. */
	items?: object[];
}
/** 법인등기 검색 */
export function searchCorporateRegistry(input: SearchCorporateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface RequestCorporateRegistryInput {
	/** 법인등록번호 13자리입니다. 하이픈은 넣어도 지워집니다. */
	corp_reg_no?: string;
	/** 사업자등록번호 10자리입니다. `corp_reg_no`가 없을 때 씁니다. */
	biz_no?: string;
	/** 법인 검색 결과 행 번호(1~20)입니다. 기본 1. */
	index?: number;
	/** `view`(열람) | `issue`(발급). 기본 `view`. */
	usage?: string;
	/** 말소사항 포함 여부입니다. 기본 `true`. `false`면 현재 유효한 사항만 발급합니다. */
	include_cancelled?: boolean;
	/** 지점/분사무소 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. */
	include_branches?: boolean;
	/** 지배인/대리인 포함 여부입니다. 기본 `true`. `false`면 빼고 발급합니다. `include_branches`와 함께 `false`로 보낼 수 있습니다. */
	include_managers?: boolean;
	/** 지점/분사무소·지배인/대리인 중 하나만 선택할 수 있는 법인에서, 가능한 항목만 남겨 자동으로 발급할지 여부입니다. 기본은 자동으로 빼지 않고 `REGISTRY_OVERLOADED`로 실패 처리하며, `true`를 보낸 경우에만 자동으로 진행합니다. */
	overload_fallback?: boolean;
	/** 같은 요청을 두 번 발급·과금하지 않도록 막는 키(8~128자)입니다. 다시 보낼 때 같은 값을 쓰면 추가 과금 없이 기존 작업의 PDF를 돌려줍니다. 생략해도 같은 요청을 다시 보내면 기존 작업을 그대로 돌려주며, 새로 발급받으려면 새 키를 보내세요. `biz_no`로 접수할 때는 재전송을 자동으로 알아보지 못하므로 같은 키를 유지하는 것이 안전합니다. */
	idempotency_key?: string;
	/** 같은 날 동일 조건 캐싱을 끄고 실제로 다시 발급받을지 여부입니다. 기본값은 `false`(캐싱 켜짐)입니다. 같은 날 캐시된 PDF가 아닌 새 발급본으로 다시 확인하려면 `true`를 반드시 보내세요. 정가로 청구됩니다. */
	no_cache?: boolean;
}
/** 법인등기 열람·발급 접수 */
export function requestCorporateRegistry(input: RequestCorporateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetRegistryResultInput {
	/** 접수 응답의 job_id 입니다. */
	job_id: string;
	/** pdf(기본) 또는 json 입니다. */
	format?: string;
}
/** 법인등기 결과 조회 */
export function getRegistryResult(input: GetRegistryResultInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForResult(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	searchCorporateRegistry(input: SearchCorporateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;
	requestCorporateRegistry(input: RequestCorporateRegistryInput, options?: ApickOptions): Promise<ApickResponse>;
	getRegistryResult(input: GetRegistryResultInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForResult(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof searchCorporateRegistry;
export default main;
