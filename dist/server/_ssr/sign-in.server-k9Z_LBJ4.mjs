import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { t as readAllRows } from "./read-all-rows-DY8vy9Gm.mjs";
import { n as sameUsername } from "./sign-in-identifier-BaODD5sC.mjs";
import { n as supabaseAdmin } from "./client.server-BlnvGJA3.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/sign-in.server-k9Z_LBJ4.js
var usernameOf = (p) => p.preferences?.user_details?.username;
/** Profile ids using this username (case-insensitive). */
async function profilesWithUsername(username) {
	const { data, error } = await readAllRows((from, to) => supabaseAdmin.from("profiles").select("id,preferences").not("preferences->user_details->>username", "is", null).order("id").range(from, to));
	if (error) throw new Error("Could not check usernames");
	return data.filter((p) => sameUsername(usernameOf(p), username)).map((p) => p.id);
}
/** Signs in by username server-side; the email never leaves the server. */
async function signInByUsername(username, password) {
	const ids = await profilesWithUsername(username);
	if (ids.length !== 1) return null;
	const { data: user } = await supabaseAdmin.auth.admin.getUserById(ids[0]);
	const email = user.user?.email;
	if (!email) return null;
	const url = process.env["SUPABASE_URL"] ?? {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_ANON_KEY": "sb_publishable_vwn5Gv3ssnwQlUoAaZcYRQ_JT4BRqM5",
		"VITE_SUPABASE_PROJECT_ID": "cxsipobesjtpcsfcpigv",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_vwn5Gv3ssnwQlUoAaZcYRQ_JT4BRqM5",
		"VITE_SUPABASE_URL": "https://c--7a9e4f9e-9920-436a-bfad-95dd7fb8dc77-prod.lovable.cloud"
	}["VITE_SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"] ?? {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_ANON_KEY": "sb_publishable_vwn5Gv3ssnwQlUoAaZcYRQ_JT4BRqM5",
		"VITE_SUPABASE_PROJECT_ID": "cxsipobesjtpcsfcpigv",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_vwn5Gv3ssnwQlUoAaZcYRQ_JT4BRqM5",
		"VITE_SUPABASE_URL": "https://c--7a9e4f9e-9920-436a-bfad-95dd7fb8dc77-prod.lovable.cloud"
	}["VITE_SUPABASE_PUBLISHABLE_KEY"];
	const { data, error } = await createClient(url, key, { auth: {
		persistSession: false,
		autoRefreshToken: false
	} }).auth.signInWithPassword({
		email,
		password
	});
	if (error || !data.session) return null;
	return {
		access_token: data.session.access_token,
		refresh_token: data.session.refresh_token
	};
}
//#endregion
export { profilesWithUsername, signInByUsername };
