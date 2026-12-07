'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	searchCorporateRegistry: { path: "/rest/registry_corporate_search", method: "POST" },
	requestCorporateRegistry: { path: "/rest/registry_corporate_jobs", method: "POST" },
	getRegistryResult: { path: "/rest/registry_jobs/{job_id}/download", method: "POST" },
};

/** 법인등기 검색 */
function searchCorporateRegistry(input, options) {
	return request(OPS.searchCorporateRegistry, input, options);
}

/** 법인등기 열람·발급 접수 */
function requestCorporateRegistry(input, options) {
	return request(OPS.requestCorporateRegistry, input, options);
}

/** 법인등기 결과 조회 */
function getRegistryResult(input, options) {
	return request(OPS.getRegistryResult, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForResult(jobId, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getRegistryResult({ job_id: jobId, format: opts.format }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		searchCorporateRegistry: bind(searchCorporateRegistry),
		requestCorporateRegistry: bind(requestCorporateRegistry),
		getRegistryResult: bind(getRegistryResult),
		waitForResult: function (jobId, options) { return waitForResult(jobId, Object.assign({}, base, options)); },
	};
}

module.exports = searchCorporateRegistry;
module.exports.default = searchCorporateRegistry;
Object.assign(module.exports, { searchCorporateRegistry, requestCorporateRegistry, getRegistryResult, waitForResult, createClient, ApickError });
