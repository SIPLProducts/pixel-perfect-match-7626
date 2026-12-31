//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sign-in-identifier-BaODD5sC.js
/** Email when it contains "@"; otherwise a normalized username (lowercase), or null when not a valid username. */
function parseSignInIdentifier(value) {
	const v = value.trim();
	if (v.includes("@")) return {
		kind: "email",
		email: v.toLowerCase()
	};
	return /^[A-Za-z0-9_.]{3,30}$/.test(v) ? {
		kind: "username",
		username: v.toLowerCase()
	} : null;
}
var sameUsername = (a, b) => typeof a === "string" && a.trim().toLowerCase() === b.trim().toLowerCase();
//#endregion
export { sameUsername as n, parseSignInIdentifier as t };
