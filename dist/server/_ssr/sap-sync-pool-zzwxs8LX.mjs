//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sap-sync-pool-zzwxs8LX.js
/** Drain in-flight saves before returning or throwing; never finalize with writes pending. */
async function saveSapBatches(options) {
	const committed = new Set(options.committed);
	let next = 0;
	let failed = false;
	const worker = async () => {
		while (!failed && !options.stopped() && next < options.count) {
			const index = next++;
			if (committed.has(index)) continue;
			try {
				await options.save(index);
			} catch (error) {
				failed = true;
				throw error;
			}
		}
	};
	const failure = (await Promise.allSettled([
		worker(),
		worker(),
		worker()
	])).find((result) => result.status === "rejected");
	if (failure?.status === "rejected") throw failure.reason;
}
//#endregion
export { saveSapBatches as t };
