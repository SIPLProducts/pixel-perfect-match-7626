import { a as numberType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { I as requireAppAuth, N as parentCategoryName } from "./app-auth-_TJFnUwS.mjs";
import { a as getWorkspaceAssetPage, s as getWorkspaceData } from "./asset360.functions-C-LgGznm.mjs";
import { a as registerCacheKey, i as registerCacheEpoch, o as writeRegisterCache, r as readRegisterCache } from "./asset-device-cache-CuR79MDR.mjs";
import { o as collectAssetPages, r as assetReadFiltersSchema } from "./asset-read-DGA1CdJH.mjs";
import { r as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-read-query-BL_ch3Jr.js
var WORKSPACE_FALLBACK_MS = 6e4;
function workspaceSubscriptions(organizationId, userId) {
	return [
		...[
			"custom_role_permissions",
			"custom_roles",
			"role_screen_permissions",
			"cars",
			"car_messages",
			"asset_qr_prints",
			"asset_attachments",
			"assets",
			"asset_qr_codes",
			"asset_categories",
			"locations",
			"departments",
			"employees",
			"asset_transfers",
			"maintenance_requests",
			"asset_verifications",
			"asset_assignments",
			"asset_events",
			"integrations",
			"notifications",
			"verification_campaigns"
		].map((table) => ({
			table,
			filter: `organization_id=eq.${organizationId}`
		})),
		{
			table: "organizations",
			filter: `id=eq.${organizationId}`
		},
		{
			table: "profiles",
			filter: `id=eq.${userId}`
		},
		{
			table: "user_roles",
			filter: `user_id=eq.${userId}`
		}
	];
}
/** Browser-local, user-keyed sync state; auth remains enforced by every server function. */
var activeSyncs = /* @__PURE__ */ new Set();
var listeners = /* @__PURE__ */ new Set();
var subscribeBulkSync = (listener) => {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
};
var beginBulkSync = (userId) => {
	activeSyncs.add(userId);
	listeners.forEach((listener) => listener());
};
var endBulkSync = (userId) => {
	activeSyncs.delete(userId);
	listeners.forEach((listener) => listener());
};
var isBulkSyncing = (userId) => activeSyncs.has(userId);
/** Scope and screen access updates must discard old asset data before a fresh read. */
var scopeChangingTable = (table) => [
	"profiles",
	"user_roles",
	"role_screen_permissions",
	"custom_role_permissions",
	"custom_roles"
].includes(table);
var assetTotalKey = (userId) => [
	"workspace",
	userId,
	"asset-total"
];
var assetPreviewKey = (userId) => [
	"workspace",
	userId,
	"asset-preview"
];
var assetProgressKey = (userId) => [
	"workspace",
	userId,
	"asset-progress"
];
var ASSET_PAGE = 1e3;
var ASSET_PARALLEL = 6;
var workspaceQueryOptions = (userId) => queryOptions({
	queryKey: ["workspace", userId],
	queryFn: async () => {
		const response = await getWorkspaceData();
		if (!response.ok) throw new Error("Workspace could not be loaded");
		return response.json();
	},
	staleTime: 1e4,
	refetchInterval: WORKSPACE_FALLBACK_MS,
	refetchIntervalInBackground: false,
	refetchOnWindowFocus: "always",
	refetchOnReconnect: "always",
	retry: 1
});
var workspaceAssetsQueryOptions = (userId, organizationId, client) => queryOptions({
	queryKey: [
		"workspace",
		userId,
		"assets"
	],
	queryFn: async ({ signal }) => {
		const cacheKey = registerCacheKey(userId, organizationId);
		const epoch = registerCacheEpoch();
		const assetsKey = [
			"workspace",
			userId,
			"assets"
		];
		const cached = client.getQueryData(assetsKey) ? null : await readRegisterCache(cacheKey);
		if (signal.aborted) throw new Error("Asset loading cancelled");
		if (cached) {
			client.setQueryData(assetsKey, cached);
			client.setQueryData(assetPreviewKey(userId), cached);
			client.setQueryData(assetTotalKey(userId), cached.length);
		}
		const workspace = client.getQueryData(["workspace", userId]);
		const details = workspace && !workspace.needsOnboarding ? workspace : null;
		const counts = /* @__PURE__ */ new Map();
		for (const entry of details?.qrPrintHistory ?? []) counts.set(entry.asset_id, (counts.get(entry.asset_id) ?? 0) + 1);
		async function page(offset, limit) {
			for (let attempt = 0;; attempt += 1) {
				if (signal.aborted) throw new Error("Asset loading cancelled");
				try {
					const response = await getWorkspaceAssetPage({ data: {
						offset,
						limit
					} });
					if (!response.ok) throw new Error("Assets could not be loaded");
					const result = await response.json();
					return {
						...result,
						assets: result.assets.map((asset) => ({
							...asset,
							qr_print_count: counts.get(asset.id) ?? 0,
							parent_category_name: parentCategoryName(details?.categories ?? [], asset.category_id)
						}))
					};
				} catch (error) {
					if (attempt >= 2 || signal.aborted) throw error;
					await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
				}
			}
		}
		const first = await page(0, 100);
		if (signal.aborted) throw new Error("Asset loading cancelled");
		const assets = [...first.assets];
		const total = first.total ?? first.assets.length;
		client.setQueryData(assetTotalKey(userId), total);
		if (!cached) {
			client.setQueryData(assetPreviewKey(userId), [...assets]);
			client.setQueryData(assetProgressKey(userId), {
				loaded: assets.length,
				total
			});
		}
		for (let offset = 100; offset < total; offset += ASSET_PAGE * ASSET_PARALLEL) {
			const offsets = Array.from({ length: ASSET_PARALLEL }, (_, i) => offset + i * ASSET_PAGE).filter((value) => value < total);
			const pages = await Promise.all(offsets.map((value) => page(value, ASSET_PAGE)));
			if (signal.aborted) throw new Error("Asset loading cancelled");
			pages.forEach((result) => assets.push(...result.assets));
			if (!cached) {
				client.setQueryData(assetPreviewKey(userId), [...assets]);
				client.setQueryData(assetProgressKey(userId), {
					loaded: assets.length,
					total
				});
			}
		}
		if (signal.aborted) throw new Error("Asset loading cancelled");
		client.setQueryData(assetPreviewKey(userId), assets);
		client.setQueryData(assetProgressKey(userId), {
			loaded: assets.length,
			total
		});
		writeRegisterCache(cacheKey, assets, epoch);
		return assets;
	},
	staleTime: 3e5,
	gcTime: 18e5,
	refetchInterval: WORKSPACE_FALLBACK_MS,
	refetchIntervalInBackground: false,
	refetchOnWindowFocus: false,
	retry: 1
});
function validateDashboardSearch(s) {
	const out = {};
	for (const key of [
		"screen",
		"dashQ",
		"dashDetailQ",
		"dashTile"
	]) if (typeof s[key] === "string") out[key] = s[key];
	for (const key of [
		"dashTypes",
		"dashPlants",
		"dashLocations",
		"dashStatus",
		"dashCodes"
	]) if (Array.isArray(s[key])) out[key] = s[key].filter((v) => typeof v === "string");
	return out;
}
function assetDetailFilters(base, tile, codes = []) {
	return {
		...base,
		types: tile ? tile === "All assets" ? [] : codes : base.types
	};
}
function cwipDetailFilters(base, tile) {
	return {
		...base,
		classes: tile ? tile === "All CWIP" ? [] : [tile] : base.classes
	};
}
function pdfCardSize(width, height) {
	const scale = Math.min(269 / width, 164 / height);
	return {
		width: width * scale,
		height: height * scale
	};
}
function dashboardOverviewSearch(s) {
	const { dashTile: tile, dashCodes: codes, dashDetailQ: q, ...base } = s;
	return base;
}
var readAssetSummary = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => assetReadFiltersSchema.parse(input)).handler(createSsrRpc("74830a6452a326e9b2c000f96307ad2f106bc07f7d0a29de81ff32cacb84c53c"));
var readAssetOptions = createServerFn({ method: "GET" }).middleware([requireAppAuth]).handler(createSsrRpc("cb88c6b69633deffced2c709b0a0782d80a2d2c4fc24adf0cea589a160f492e6"));
var readAssetPage = createServerFn({ method: "GET" }).middleware([requireAppAuth]).inputValidator((input) => objectType({
	filters: assetReadFiltersSchema,
	offset: numberType().int().min(0),
	limit: numberType().int().min(1).max(1e3)
}).parse(input)).handler(createSsrRpc("ee344547419d73ad36e385af79d58cc943195911752be257b4c27cac10405f16"));
var assetOptionsQuery = (userId) => queryOptions({
	queryKey: [
		"workspace",
		userId,
		"asset-options"
	],
	queryFn: () => readAssetOptions(),
	staleTime: 6e4,
	refetchInterval: 6e4,
	refetchOnWindowFocus: false
});
var assetSummaryQuery = (userId, filters) => queryOptions({
	queryKey: [
		"workspace",
		userId,
		"asset-summary",
		filters
	],
	queryFn: () => readAssetSummary({ data: filters }),
	staleTime: 6e4,
	refetchInterval: 6e4,
	refetchOnWindowFocus: false
});
var assetPageQuery = (userId, filters, page, limit) => queryOptions({
	queryKey: [
		"workspace",
		userId,
		"asset-page",
		filters,
		page,
		limit
	],
	queryFn: () => readAssetPage({ data: {
		filters,
		offset: page * limit,
		limit
	} }),
	staleTime: 6e4,
	refetchInterval: 6e4,
	refetchOnWindowFocus: false
});
var exportMatchingAssets = (filters) => collectAssetPages((offset, limit) => readAssetPage({ data: {
	filters,
	offset,
	limit
} }));
//#endregion
export { subscribeBulkSync as _, assetProgressKey as a, workspaceQueryOptions as b, beginBulkSync as c, endBulkSync as d, exportMatchingAssets as f, scopeChangingTable as g, readAssetPage as h, assetPreviewKey as i, cwipDetailFilters as l, pdfCardSize as m, assetOptionsQuery as n, assetSummaryQuery as o, isBulkSyncing as p, assetPageQuery as r, assetTotalKey as s, assetDetailFilters as t, dashboardOverviewSearch as u, validateDashboardSearch as v, workspaceSubscriptions as x, workspaceAssetsQueryOptions as y };
