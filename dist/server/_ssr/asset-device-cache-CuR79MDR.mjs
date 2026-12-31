import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/asset-device-cache-CuR79MDR.js
var asset_device_cache_CuR79MDR_exports = /* @__PURE__ */ __exportAll({
	a: () => registerCacheKey,
	i: () => registerCacheEpoch,
	n: () => clearRegisterCache,
	o: () => writeRegisterCache,
	r: () => readRegisterCache,
	t: () => asset_device_cache_exports
});
var asset_device_cache_exports = /* @__PURE__ */ __exportAll$1({
	clearRegisterCache: () => clearRegisterCache,
	readRegisterCache: () => readRegisterCache,
	registerCacheEpoch: () => registerCacheEpoch,
	registerCacheKey: () => registerCacheKey,
	writeRegisterCache: () => writeRegisterCache
});
var DB = "asset360-register-cache-v1";
var STORE = "registers";
var TTL = 432e5;
var epoch = 0;
var registerCacheEpoch = () => epoch;
var registerCacheKey = (userId, organizationId) => `${userId}:${organizationId}`;
async function openCache() {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DB, 1);
		request.onupgradeneeded = () => {
			request.result.createObjectStore(STORE);
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}
async function readRegisterCache(key) {
	try {
		const db = await openCache();
		try {
			return await new Promise((resolve, reject) => {
				const r = db.transaction(STORE).objectStore(STORE).get(key);
				r.onsuccess = () => {
					const entry = r.result;
					resolve(entry?.savedAt && Date.now() - entry.savedAt < TTL && Array.isArray(entry.rows) ? entry.rows : null);
				};
				r.onerror = () => reject(r.error);
			});
		} finally {
			db.close();
		}
	} catch {
		return null;
	}
}
async function mutateCache(action, expectedEpoch) {
	try {
		const db = await openCache();
		try {
			if (epoch !== expectedEpoch) return;
			await new Promise((resolve, reject) => {
				const tx = db.transaction(STORE, "readwrite");
				action(tx.objectStore(STORE));
				tx.oncomplete = () => resolve();
				tx.onerror = () => reject(tx.error);
			});
		} finally {
			db.close();
		}
	} catch {}
}
var writeRegisterCache = (key, rows, expectedEpoch) => mutateCache((store) => {
	store.put({
		savedAt: Date.now(),
		rows
	}, key);
}, expectedEpoch);
function clearRegisterCache() {
	epoch += 1;
	return mutateCache((store) => {
		store.clear();
	}, epoch);
}
//#endregion
export { registerCacheKey as a, registerCacheEpoch as i, clearRegisterCache as n, writeRegisterCache as o, readRegisterCache as r, asset_device_cache_CuR79MDR_exports as t };
