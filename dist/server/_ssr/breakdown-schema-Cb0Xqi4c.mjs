import { c as stringType, o as objectType } from "../_libs/zod.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/breakdown-schema-Cb0Xqi4c.js
var breakdownSchema = objectType({
	token: stringType().uuid(),
	title: stringType().trim().min(3, "Enter a short breakdown summary").max(160),
	details: stringType().trim().min(10, "Enter at least 10 characters of breakdown details").max(2e3)
});
function imageExtension(bytes) {
	if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return "jpg";
	if ([
		137,
		80,
		78,
		71,
		13,
		10,
		26,
		10
	].every((v, i) => bytes[i] === v)) return "png";
	if (String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return "webp";
	return null;
}
//#endregion
export { imageExtension as n, breakdownSchema as t };
