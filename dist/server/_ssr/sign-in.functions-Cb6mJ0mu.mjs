import { c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { t as createServerRpc } from "./createServerRpc-GOmxILDW.mjs";
import { t as parseSignInIdentifier } from "./sign-in-identifier-BaODD5sC.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sign-in.functions-Cb6mJ0mu.js
var signInWithUsername_createServerFn_handler = createServerRpc({
	id: "47dc212d3e74fec5db16ccb581eb0f8bae703323c974dd9c433581cf0531c233",
	name: "signInWithUsername",
	filename: "src/lib/sign-in.functions.ts"
}, (opts) => signInWithUsername.__executeServer(opts));
var signInWithUsername = createServerFn({ method: "POST" }).inputValidator((d) => objectType({
	username: stringType().trim().min(3).max(30),
	password: stringType().min(1).max(200)
}).parse(d)).handler(signInWithUsername_createServerFn_handler, async ({ data }) => {
	const parsed = parseSignInIdentifier(data.username);
	if (parsed?.kind !== "username") return { ok: false };
	const { signInByUsername } = await import("./sign-in.server-k9Z_LBJ4.mjs");
	const session = await signInByUsername(parsed.username, data.password);
	return session ? {
		ok: true,
		...session
	} : { ok: false };
});
//#endregion
export { signInWithUsername_createServerFn_handler };
