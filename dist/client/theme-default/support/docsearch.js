import { isObject } from "../../shared.js";
//#region src/client/theme-default/support/docsearch.ts
/**
* Resolves the effective mode based on config and available features.
*
* - 'auto': infer hybrid vs sidePanel-only from provided config
* - 'sidePanel': force sidePanel-only even if keyword search is configured
* - 'hybrid': force hybrid (error if keyword search is not configured)
* - 'modal': force modal even if sidePanel is configured
*/
function resolveMode(options) {
	const mode = options.mode ?? "auto";
	const hasKeyword = hasKeywordSearch(options);
	const askAi = options.askAi;
	const hasSidePanelConfig = Boolean(askAi && typeof askAi === "object" && askAi.sidePanel);
	switch (mode) {
		case "sidePanel": return {
			mode,
			showKeywordSearch: false,
			useSidePanel: true
		};
		case "hybrid":
			if (!hasKeyword) console.error("[vitepress] mode: \"hybrid\" requires keyword search credentials (appId, apiKey, indices).");
			return {
				mode,
				showKeywordSearch: hasKeyword,
				useSidePanel: true
			};
		case "modal": return {
			mode,
			showKeywordSearch: hasKeyword,
			useSidePanel: false
		};
		default: return {
			mode: "auto",
			showKeywordSearch: hasKeyword,
			useSidePanel: hasSidePanelConfig
		};
	}
}
function hasKeywordSearch(options) {
	return Boolean(options.appId && options.apiKey && options.indices && options.indices.length > 0);
}
function hasAskAi(askAi) {
	if (!askAi) return false;
	if (typeof askAi === "string") return askAi.length > 0;
	return Boolean(askAi.agentId);
}
const LANG_FILTER_REGEXP = /"(?:\\.|[^"\\])*"|(^|[\s(])((?:NOT\s+)?lang:(?:"(?:\\.|[^"\\])*"|[^\s()]+))/gi;
/**
* Normalizes existing positive `lang:` filters and applies `lang:${lang}` to
* the complete expression.
*/
function mergeLangFilters(existing, lang) {
	const langFilter = `lang:${lang}`;
	if (!existing) return langFilter;
	return `(${existing.replace(LANG_FILTER_REGEXP, (match, prefix, predicate) => {
		if (!predicate) return match;
		if (/^NOT\b/i.test(predicate)) return match;
		return `${prefix ?? ""}${langFilter}`;
	})}) AND ${langFilter}`;
}
/**
* Removes existing `lang:` filters and appends `lang:${lang}`.
* Handles both flat arrays and nested arrays (for OR conditions).
*/
function mergeLangFacetFilters(rawFacetFilters, lang) {
	return [...(Array.isArray(rawFacetFilters) ? rawFacetFilters : rawFacetFilters ? [rawFacetFilters] : []).map((filter) => {
		if (Array.isArray(filter)) return filter.filter((f) => typeof f === "string" && !f.startsWith("lang:"));
		return filter;
	}).filter((filter) => {
		if (typeof filter === "string") return !filter.startsWith("lang:");
		return Array.isArray(filter) && filter.length > 0;
	}), `lang:${lang}`];
}
/**
* Validates that required Algolia credentials are present.
*/
function validateCredentials(options) {
	const appId = options.appId;
	const apiKey = options.apiKey;
	const indices = options.indices;
	const askAiConfigured = options.askAi !== void 0;
	const hasValidAskAi = hasAskAi(options.askAi);
	const mode = options.mode || "auto";
	const hasSidepanel = typeof options.askAi === "object" && Boolean(options.askAi.sidePanel);
	const requiresSidepanel = mode === "sidePanel" || mode === "hybrid";
	const canOmitIndices = mode === "sidePanel" || mode === "auto" && hasSidepanel;
	let isValid = true;
	if (askAiConfigured && !hasValidAskAi) isValid = false;
	if (requiresSidepanel && !hasSidepanel) isValid = false;
	if (!canOmitIndices && !indices?.length) isValid = false;
	if (!appId || !apiKey) isValid = false;
	return {
		valid: isValid,
		appId,
		apiKey,
		indices
	};
}
/**
* Builds Ask AI configuration from various input formats.
*/
function buildAskAiConfig(askAiProp, options, lang) {
	const isAskAiString = typeof askAiProp === "string";
	let askAiSearchParameters;
	if (!isAskAiString) {
		const mergedSearchParameters = {};
		const indexes = /* @__PURE__ */ new Set([...askAiProp.indices ?? [], ...Object.keys(askAiProp.searchParameters ?? {})]);
		for (const indexName of indexes) {
			const searchParameters = askAiProp.searchParameters?.[indexName] ?? {};
			mergedSearchParameters[indexName] = {
				...searchParameters,
				filters: mergeLangFilters(searchParameters.filters, lang)
			};
		}
		if (indexes.size > 0) askAiSearchParameters = mergedSearchParameters;
	}
	const result = {
		...isAskAiString ? {} : askAiProp,
		apiKey: isAskAiString ? options.apiKey : askAiProp.apiKey,
		appId: isAskAiString ? options.appId : askAiProp.appId,
		agentId: isAskAiString ? askAiProp : askAiProp.agentId
	};
	if (askAiSearchParameters && Object.values(askAiSearchParameters).some((v) => v != null)) result.searchParameters = askAiSearchParameters;
	return result;
}
/**
* Builds the DocSearch side panel config from the resolved Ask AI options.
*/
function buildSidePanelProps(askAi, options) {
	const { sidePanel, ...askAiRest } = JSON.parse(JSON.stringify(askAi));
	return {
		container: "#vp-docsearch-sidepanel",
		appId: options.appId,
		apiKey: options.apiKey,
		...askAiRest,
		...sidePanel && sidePanel !== true ? sidePanel : {}
	};
}
/**
* Resolves Algolia search options for the given language,
* merging in locale-specific overrides and language facet filters.
*/
function resolveOptionsForLanguage(options, localeIndex, lang) {
	options = deepMerge(options, options.locales?.[localeIndex] || {});
	const indices = (options.indices ?? []).map((index) => {
		if (typeof index === "string") return {
			name: index,
			searchParameters: { facetFilters: [`lang:${lang}`] }
		};
		return {
			name: index.name,
			searchParameters: {
				...index.searchParameters,
				facetFilters: mergeLangFacetFilters(index.searchParameters?.facetFilters, lang)
			}
		};
	});
	const askAi = options.askAi ? buildAskAiConfig(options.askAi, options, lang) : void 0;
	return {
		...options,
		indices,
		askAi
	};
}
function deepMerge(target, source) {
	const result = { ...target };
	for (const key in source) {
		const value = source[key];
		if (value === void 0) continue;
		if (key === "searchParameters") {
			result[key] = value;
			continue;
		}
		if (isObject(value) && isObject(result[key])) result[key] = deepMerge(result[key], value);
		else result[key] = value;
	}
	delete result.locales;
	return result;
}
//#endregion
export { buildAskAiConfig, buildSidePanelProps, hasAskAi, hasKeywordSearch, mergeLangFacetFilters, mergeLangFilters, resolveMode, resolveOptionsForLanguage, validateCredentials };
