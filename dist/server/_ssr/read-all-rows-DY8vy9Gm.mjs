//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/read-all-rows-DY8vy9Gm.js
var PAGE_SIZE = 500;
var PARALLEL_PAGES = 4;
async function readAllRows(load) {
	const data = [];
	const first = await load(0, 499);
	if (first.error) throw new Error(first.error.message);
	const firstRows = first.data ?? [];
	data.push(...firstRows);
	if (firstRows.length < PAGE_SIZE) return {
		data,
		error: null
	};
	for (let start = PAGE_SIZE;; start += PAGE_SIZE * PARALLEL_PAGES) {
		const pages = await Promise.all(Array.from({ length: PARALLEL_PAGES }, (_, i) => {
			const from = start + i * PAGE_SIZE;
			return load(from, from + PAGE_SIZE - 1);
		}));
		for (const page of pages) {
			if (page.error) throw new Error(page.error.message);
			const rows = page.data ?? [];
			data.push(...rows);
			if (rows.length < PAGE_SIZE) return {
				data,
				error: null
			};
		}
	}
}
//#endregion
export { readAllRows as t };
