globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { a as toEventHandler, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { t as createClient } from "./_libs/supabase__supabase-js.mjs";
import { c as stringType, o as objectType, t as arrayType } from "./_libs/zod.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"4e8-z5byvoQDwnGqjtfMgShm3MeJlFs\"",
		"mtime": "2026-12-31T11:51:53.830Z",
		"size": 1256,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-31T11:51:53.830Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"165-dsExVSib00P3MmkJ/DA/o8caNes\"",
		"mtime": "2026-12-31T11:51:53.830Z",
		"size": 357,
		"path": "../public/manifest.webmanifest"
	},
	"/assets/a._token-C6uXvokp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"324-7nncWDNEqnbTEYf6FJ2VeFizNFA\"",
		"mtime": "2026-12-31T11:51:49.946Z",
		"size": 804,
		"path": "../public/assets/a._token-C6uXvokp.js"
	},
	"/assets/a._token-Djff7g8p.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47-OI1QbYDh1JQTW1eiVhg5zIVI2CU\"",
		"mtime": "2026-12-31T11:51:49.946Z",
		"size": 71,
		"path": "../public/assets/a._token-Djff7g8p.js"
	},
	"/assets/asset-device-cache-wPWhm7D9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45a-GN1Jw29DQwH3E4VQ/EgSkPJixJ4\"",
		"mtime": "2026-12-31T11:51:49.946Z",
		"size": 1114,
		"path": "../public/assets/asset-device-cache-wPWhm7D9.js"
	},
	"/assets/a._token-Ckht65q9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22bc-A8GfdyGxdofAU5NCbur+eWtZGcU\"",
		"mtime": "2026-12-31T11:51:49.946Z",
		"size": 8892,
		"path": "../public/assets/a._token-Ckht65q9.js"
	},
	"/assets/asset360.functions-ZIyIkolh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"687-SjfLnaqAWDw7cZaP51HSYv/2CAs\"",
		"mtime": "2026-12-31T11:51:49.947Z",
		"size": 1671,
		"path": "../public/assets/asset360.functions-ZIyIkolh.js"
	},
	"/assets/asset-register-columns-kT6LxuAf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41ab-W5Ait5/1ZPRprRXqf5CKyW2JOek\"",
		"mtime": "2026-12-31T11:51:49.946Z",
		"size": 16811,
		"path": "../public/assets/asset-register-columns-kT6LxuAf.js"
	},
	"/assets/auth-DaasZHC5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"335a-Vv08m3XNclLJYFZhHBv6vr65WXA\"",
		"mtime": "2026-12-31T11:51:49.947Z",
		"size": 13146,
		"path": "../public/assets/auth-DaasZHC5.js"
	},
	"/assets/circle-check-DJtFCJcD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122-ZRNQfgYVrsOXnmELFUcfkp6PsSk\"",
		"mtime": "2026-12-31T11:51:49.947Z",
		"size": 290,
		"path": "../public/assets/circle-check-DJtFCJcD.js"
	},
	"/assets/createLucideIcon-BeMli1Z4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d5-HcuFkhcfw7cJ5+GfFsongZM6Yno\"",
		"mtime": "2026-12-31T11:51:49.947Z",
		"size": 1237,
		"path": "../public/assets/createLucideIcon-BeMli1Z4.js"
	},
	"/assets/createServerFn-Dqth_0I3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9342-IVf1OjsvOgtiBE0yNzobXr9SB10\"",
		"mtime": "2026-12-31T11:51:49.947Z",
		"size": 37698,
		"path": "../public/assets/createServerFn-Dqth_0I3.js"
	},
	"/assets/cwip-BAkhsgPv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18b-zBSw7QiT3o4TinHsFAbX4cBEirY\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 395,
		"path": "../public/assets/cwip-BAkhsgPv.js"
	},
	"/assets/cwip-BtS7DpEr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad-Kmot10ebkigDZngN1g9a1wWc3Js\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 173,
		"path": "../public/assets/cwip-BtS7DpEr.js"
	},
	"/assets/cwip-Dh1MWAnr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-yLUZZQ2aZLMWNtGdNbCussUdxXI\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 144,
		"path": "../public/assets/cwip-Dh1MWAnr.js"
	},
	"/assets/cwip-dashboard-BAkhsgPv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18b-zBSw7QiT3o4TinHsFAbX4cBEirY\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 395,
		"path": "../public/assets/cwip-dashboard-BAkhsgPv.js"
	},
	"/assets/cwip-dashboard-CajdRIfU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b7-OfxwmIA3+gP0HxV6YGkRmAuFBNY\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 183,
		"path": "../public/assets/cwip-dashboard-CajdRIfU.js"
	},
	"/assets/cwip-dashboard-Dh1MWAnr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"90-yLUZZQ2aZLMWNtGdNbCussUdxXI\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 144,
		"path": "../public/assets/cwip-dashboard-Dh1MWAnr.js"
	},
	"/assets/cwip-qr._token-B7L6ZfT7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f-85CU9bawiXyDb1WPjbBeYMCklzU\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 143,
		"path": "../public/assets/cwip-qr._token-B7L6ZfT7.js"
	},
	"/assets/cwip-qr._token-DExDL2u9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ff-jGggdYGglQRxf9ZYBOSMAwURbuQ\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 511,
		"path": "../public/assets/cwip-qr._token-DExDL2u9.js"
	},
	"/assets/cwip-qr.functions-BzOtpocZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3e5d-d8oLl5n7nN3gpGClHu8L6FZzzAM\"",
		"mtime": "2026-12-31T11:51:49.949Z",
		"size": 15965,
		"path": "../public/assets/cwip-qr.functions-BzOtpocZ.js"
	},
	"/assets/dashboard--HoucAXV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c5-An/kdhe1TENu85hJPcuW0YBoI2Q\"",
		"mtime": "2026-12-31T11:51:49.949Z",
		"size": 709,
		"path": "../public/assets/dashboard--HoucAXV.js"
	},
	"/assets/dashboard-B1BApcOx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a1-6CKiWl37Bt1iMmaTTDC68n/58S4\"",
		"mtime": "2026-12-31T11:51:49.949Z",
		"size": 161,
		"path": "../public/assets/dashboard-B1BApcOx.js"
	},
	"/assets/cwip-qr._token-C8Q0qr1m.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c7-mBms24wG7t4NrO5Rtt0v/JE11MY\"",
		"mtime": "2026-12-31T11:51:49.948Z",
		"size": 967,
		"path": "../public/assets/cwip-qr._token-C8Q0qr1m.js"
	},
	"/assets/dashboard-DT8_2yJ8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b-OP83yjEVcykFP2H26OnNJr4ha+c\"",
		"mtime": "2026-12-31T11:51:49.949Z",
		"size": 75,
		"path": "../public/assets/dashboard-DT8_2yJ8.js"
	},
	"/assets/enterprise-campus-BP-u3SZt.jpg": {
		"type": "image/jpeg",
		"etag": "\"4780a-qlulMWxrn1YH/wL90G6Z5HOqraU\"",
		"mtime": "2026-12-31T11:51:49.972Z",
		"size": 292874,
		"path": "../public/assets/enterprise-campus-BP-u3SZt.jpg"
	},
	"/assets/eye-INF6WFIH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"279-GlUAg9AM+2f3nW4iiYPoXLAaBXg\"",
		"mtime": "2026-12-31T11:51:49.956Z",
		"size": 633,
		"path": "../public/assets/eye-INF6WFIH.js"
	},
	"/assets/html2canvas-KL8tBLDX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-oPhxIhwfIGubXP01Qz+n3cByq7I\"",
		"mtime": "2026-12-31T11:51:49.956Z",
		"size": 199494,
		"path": "../public/assets/html2canvas-KL8tBLDX.js"
	},
	"/assets/html2canvas-pro.esm-BFfkOI23.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37515-/6uYxUTyxludvLqSBqiqrhpwNGQ\"",
		"mtime": "2026-12-31T11:51:49.957Z",
		"size": 226581,
		"path": "../public/assets/html2canvas-pro.esm-BFfkOI23.js"
	},
	"/assets/index.es-DfkN9KRU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24f83-bzR0VqVH48YZ/zMTqfGZNpZp9NM\"",
		"mtime": "2026-12-31T11:51:49.959Z",
		"size": 151427,
		"path": "../public/assets/index.es-DfkN9KRU.js"
	},
	"/assets/jsx-runtime-DREnUpxT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b3-9G7HVVwlvE7bzvgv8pu/0O+IfBw\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 435,
		"path": "../public/assets/jsx-runtime-DREnUpxT.js"
	},
	"/assets/label-CNrhI1pn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8cf-Fi1sJN1HaxJha+exI3TeocLH6Pg\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 2255,
		"path": "../public/assets/label-CNrhI1pn.js"
	},
	"/assets/lazyRouteComponent-B-bSLdOw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2ec-qHJtEIyy6aVcyPwSMSj4jjVyVEg\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 748,
		"path": "../public/assets/lazyRouteComponent-B-bSLdOw.js"
	},
	"/assets/link-DEhNyiYE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2470-3w//fxB49WjZqKLlp1PR/MxxQCw\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 9328,
		"path": "../public/assets/link-DEhNyiYE.js"
	},
	"/assets/mail-BwX1jRqm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d5-BNlHOtG63PK8ddjf4dAYf4HwKkM\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 213,
		"path": "../public/assets/mail-BwX1jRqm.js"
	},
	"/assets/matchContext-CC74DIId.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cc-+ZG46IB+SeblOhqug9G4AvVHXWs\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 204,
		"path": "../public/assets/matchContext-CC74DIId.js"
	},
	"/assets/not-found-i5RsCZif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-Trmr7GZIBZuvfg4uM18tBiRtOXg\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 118,
		"path": "../public/assets/not-found-i5RsCZif.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/purify.es-ByxKKxy8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6db4-uR8yHa3mxAT+uGvnUvKVTdPEEME\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 28084,
		"path": "../public/assets/purify.es-ByxKKxy8.js"
	},
	"/assets/reset-password-CbuEEjbK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1625-yMW6ut+6xjnI9h0FJG25WZxG+o8\"",
		"mtime": "2026-12-31T11:51:49.963Z",
		"size": 5669,
		"path": "../public/assets/reset-password-CbuEEjbK.js"
	},
	"/assets/rolldown-runtime-Dd_uD5pT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"452-sZl5y+VnYZJIxKNwHO0DTqczPH0\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 1106,
		"path": "../public/assets/rolldown-runtime-Dd_uD5pT.js"
	},
	"/assets/route-4xeJI1R5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1105-CoXmtgcEt9OJDNcDgM80Fukhgf4\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 4357,
		"path": "../public/assets/route-4xeJI1R5.js"
	},
	"/assets/route-BFG68ZV6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-wgbsdm6xRAHzmst+lGgjNsXBpM0\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 142,
		"path": "../public/assets/route-BFG68ZV6.js"
	},
	"/assets/routes-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 38,
		"path": "../public/assets/routes-DJ7LAi8J.js"
	},
	"/assets/shield-check-CQIIfgYF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-g6uJVUkilKvfHOfBSogopNkbatg\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 320,
		"path": "../public/assets/shield-check-CQIIfgYF.js"
	},
	"/assets/styles-6XjzPoub.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1ad32-dQDRndsbq/vFBhAWEV6NtxR2vLk\"",
		"mtime": "2026-12-31T11:51:49.974Z",
		"size": 109874,
		"path": "../public/assets/styles-6XjzPoub.css"
	},
	"/assets/jspdf.es.min-C4VJpHIy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61835-kQKkXn+/fJlVLMPHhL5N0nVVSEw\"",
		"mtime": "2026-12-31T11:51:49.960Z",
		"size": 399413,
		"path": "../public/assets/jspdf.es.min-C4VJpHIy.js"
	},
	"/assets/exceljs.min-CqiXvXX6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e2f1b-tzlbl5bklg+PB/c25FuDGpbzeug\"",
		"mtime": "2026-12-31T11:51:49.949Z",
		"size": 929563,
		"path": "../public/assets/exceljs.min-CqiXvXX6.js"
	},
	"/assets/index-DIJp3vA7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8acbb-ZyMC7ZETgdv78QGrvXThUkWti9k\"",
		"mtime": "2026-12-31T11:51:49.941Z",
		"size": 568507,
		"path": "../public/assets/index-DIJp3vA7.js"
	},
	"/assets/textarea-BCHp3nAD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9429-FAzK4v+lzKrIjLmtqFpwF3XJivk\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 37929,
		"path": "../public/assets/textarea-BCHp3nAD.js"
	},
	"/assets/tslib.es6-BbejuPAg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"122a-I5CM2EJkGHQGyNHHrRTJDcjXL+Y\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 4650,
		"path": "../public/assets/tslib.es6-BbejuPAg.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/types-DUaLXA1T.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ddad-D1GouJxiOukW1ZFx/alxn4GEyt4\"",
		"mtime": "2026-12-31T11:51:49.964Z",
		"size": 56749,
		"path": "../public/assets/types-DUaLXA1T.js"
	},
	"/assets/useRouter-o6A_Ns9P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1dbf-FEZt0HducGnPBtDy0poJBXDlPE0\"",
		"mtime": "2026-12-31T11:51:49.965Z",
		"size": 7615,
		"path": "../public/assets/useRouter-o6A_Ns9P.js"
	},
	"/assets/useSelector-CbNFOwfp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"885-TxfzyyXR3HixYW0ls8TXsFzzGBg\"",
		"mtime": "2026-12-31T11:51:49.965Z",
		"size": 2181,
		"path": "../public/assets/useSelector-CbNFOwfp.js"
	},
	"/assets/user-management.functions-D4oFr9Qb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28d7-k+sveaa7SRaplBa3IAuR9nlhFyQ\"",
		"mtime": "2026-12-31T11:51:49.965Z",
		"size": 10455,
		"path": "../public/assets/user-management.functions-D4oFr9Qb.js"
	},
	"/assets/virtual_pwa-register-CM2BOEVr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"46d-/bXzWd2b4yS+LOcKIF7u7k9e2Kk\"",
		"mtime": "2026-12-31T11:51:49.965Z",
		"size": 1133,
		"path": "../public/assets/virtual_pwa-register-CM2BOEVr.js"
	},
	"/assets/workbox-window.prod.es5-Bd17z0YL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1615-CPDn06/EO3pj6KudXz5uMZ0FkhI\"",
		"mtime": "2026-12-31T11:51:49.965Z",
		"size": 5653,
		"path": "../public/assets/workbox-window.prod.es5-Bd17z0YL.js"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"376-trcoisCPxr1GuiYEMUj6kgAsrHk\"",
		"mtime": "2026-12-31T11:51:53.830Z",
		"size": 886,
		"path": "../public/icons/icon-192.png"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"9f4-9oL8bPzpbHHkni3fHlTLzKUOaNU\"",
		"mtime": "2026-12-31T11:51:53.830Z",
		"size": 2548,
		"path": "../public/icons/icon-512.png"
	},
	"/assets/workspace-CyaSaKQV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c52a6-qykemFKlaI5IxF7+jcg/KLKscWc\"",
		"mtime": "2026-12-31T11:51:49.966Z",
		"size": 807590,
		"path": "../public/assets/workspace-CyaSaKQV.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy__AeDJy = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy__AeDJy
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/plugin.mjs
function defineNitroPlugin(def) {
	return def;
}
//#endregion
//#region src/integrations/supabase/client.server.ts
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		return fetch(input, {
			...init,
			headers
		});
	};
}
function createSupabaseAdminClient() {
	const SUPABASE_URL = process.env["SUPABASE_URL"];
	const SUPABASE_SERVICE_ROLE_KEY = process.env["SUPABASE_SERVICE_ROLE_KEY"];
	if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
		const message = `Missing Supabase environment variable(s): ${[...!SUPABASE_URL ? ["SUPABASE_URL"] : [], ...!SUPABASE_SERVICE_ROLE_KEY ? ["SUPABASE_SERVICE_ROLE_KEY"] : []].join(", ")}. Connect Supabase in Lovable Cloud.`;
		console.error(`[Supabase] ${message}`);
		throw new Error(message);
	}
	return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
		global: { fetch: createSupabaseFetch(SUPABASE_SERVICE_ROLE_KEY) },
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		}
	});
}
var _supabaseAdmin;
var supabaseAdmin = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabaseAdmin) _supabaseAdmin = createSupabaseAdminClient();
	return Reflect.get(_supabaseAdmin, prop, receiver);
} });
//#endregion
//#region src/lib/sap-api.ts
/** Absolute paths override the base URL; relative ones are joined with duplicate slashes collapsed. */
function resolveSapUrl(baseUrl, path) {
	const p = path.trim();
	if (/^https?:\/\//i.test(p)) return p;
	const base = baseUrl.trim().replace(/\/+$/, "");
	if (!base) throw new Error("SAP Base URL is not configured");
	return `${base}/${p.replace(/^\/+/, "")}`.replace(/([^:]\/)\/+/g, "$1");
}
//#endregion
//#region src/lib/sap-api.server.ts
var timeoutMs = () => Number(process.env["SAP_TIMEOUT_MS"] ?? process.env["SAP_TEST_TIMEOUT_MS"]) || 6e5;
async function timedSapFetch(url, init, limit = 2e4) {
	const started = Date.now();
	try {
		const res = await fetch(url, {
			...init,
			signal: AbortSignal.timeout(timeoutMs())
		});
		const text = (await res.text()).slice(0, limit);
		return {
			status: res.status,
			latency: Date.now() - started,
			body: text,
			ok: res.ok,
			message: `${res.status} ${res.statusText}`
		};
	} catch (error) {
		return {
			status: 0,
			latency: Date.now() - started,
			body: "",
			ok: false,
			message: error.name === "TimeoutError" ? "Request timed out" : "Could not reach host"
		};
	}
}
var sapBasicAuth = (user, password) => `Basic ${btoa(`${user}:${password}`)}`;
function middlewareBase(url, port) {
	url = url.trim().replace(/^(https?:\/\/)\s*(?=https?:\/\/)/i, "");
	const parsed = new URL(/^https?:\/\//i.test(url) ? url : `http://${url}`);
	if (!parsed.port && parsed.protocol === "http:") parsed.port = String(port);
	return parsed.toString().replace(/\/+$/, "");
}
async function readSapSecret(org, scope) {
	const { data } = await supabaseAdmin.from("sap_secrets").select("secret").eq("organization_id", org).eq("scope", scope).maybeSingle();
	return data?.secret ?? "";
}
async function callSapEndpoint(supabase, org, conn, endpointId, limit = 2e4) {
	const { data: endpoint } = await supabase.from("sap_endpoints").select("*").eq("id", endpointId).eq("organization_id", org).maybeSingle();
	if (!endpoint) throw new Error("Endpoint not found");
	const url = resolveSapUrl(conn?.base_url ?? "", endpoint.path);
	const headers = {
		Accept: "application/json",
		...endpoint.extra_headers
	};
	if (endpoint.auth_type === "basic") {
		const own = await readSapSecret(org, `endpoint:${endpoint.id}`);
		headers["Authorization"] = own && endpoint.credential_user ? sapBasicAuth(endpoint.credential_user, own) : sapBasicAuth(conn?.technical_user ?? "", await readSapSecret(org, "sap_password"));
	}
	const body = endpoint.method === "GET" || endpoint.method === "DELETE" ? void 0 : JSON.stringify(Object.fromEntries(endpoint.request_fields.map((field) => [field.name, field.default_value ?? ""])));
	if (body) headers["Content-Type"] = "application/json";
	if (conn?.connection_mode === "proxy" && conn.middleware_url?.trim()) return timedSapFetch(`${middlewareBase(conn.middleware_url, conn.middleware_port)}/sap/request`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"ngrok-skip-browser-warning": "1",
			"x-shared-secret": await readSapSecret(org, "proxy_secret")
		},
		body: JSON.stringify({
			url,
			method: endpoint.method,
			headers,
			body,
			timeout_ms: timeoutMs()
		})
	}, limit);
	return timedSapFetch(url, body ? {
		method: endpoint.method,
		headers,
		body
	} : {
		method: endpoint.method,
		headers
	}, limit);
}
function findSapRows(value) {
	if (Array.isArray(value)) return value.filter((item) => item && typeof item === "object");
	if (value && typeof value === "object") for (const nested of Object.values(value)) {
		const rows = findSapRows(nested);
		if (rows.length) return rows;
	}
	return [];
}
//#endregion
//#region src/lib/sap-asset-sync.ts
var text = (v, max = 100) => {
	const s = v === null || v === void 0 ? "" : String(v).trim();
	return s ? s.slice(0, max) : null;
};
var num = (v) => {
	if (v === null || v === void 0 || String(v).trim() === "") return null;
	const raw = String(v).trim();
	const neg = raw.endsWith("-");
	const n = Number(raw.replace(/,/g, "").replace(/-$/, ""));
	return Number.isFinite(n) ? neg ? -n : n : null;
};
function sapDate(v) {
	const s = text(v, 20);
	if (!s) return null;
	const a = s.match(/^(\d{4})-?(\d{2})-?(\d{2})/);
	const b = a ? null : s.match(/^(\d{2})[./](\d{2})[./](\d{4})$/);
	const [y, mo, d] = a ? [
		a[1] ?? "",
		a[2] ?? "",
		a[3] ?? ""
	] : b ? [
		b[3] ?? "",
		b[2] ?? "",
		b[1] ?? ""
	] : [
		"",
		"",
		""
	];
	if (!y) return null;
	if (Number(y) < 1900 || Number(mo) < 1 || Number(mo) > 12 || Number(d) < 1 || Number(d) > 31) return null;
	return `${y}-${mo}-${d}`;
}
/** SAP asset number plus sub-number (when not zero) is the stable register ID, so re-syncs update instead of duplicating. */
function sapAssetId(row) {
	const main = text(row["ANLN1"], 40);
	if (!main) return null;
	const sub = text(row["ANLN2"], 20);
	return sub && /[1-9]/.test(sub) ? `${main}-${sub}` : main;
}
function mapSapRow(row) {
	const asset_id = sapAssetId(row);
	if (!asset_id) return null;
	const nonNeg = (v) => {
		const n = num(v);
		return n === null ? null : Math.abs(n);
	};
	const zCat = text(row["ZASSET_CAT"]);
	const plantCode = text(row["WERKS"]);
	const plantName = text(row["PLT_NAME"]);
	const plant = plantCode && plantName ? `${plantCode} - ${plantName}` : plantCode ?? plantName;
	return {
		asset_id,
		name: text(row["TXT50"], 120) ?? asset_id,
		plant,
		company_code: text(row["BUKRS"], 50),
		serial_number: text(row["SERNR"], 100),
		purchase_value: nonNeg(row["ZZACCQ"] ?? row["KANSW"]),
		current_value: nonNeg(row["BUCHWERT"]),
		capitalization_date: sapDate(row["AKTIV"]),
		cost_center: text(row["KOSTL"]),
		supplier: text(row["LIFNR"]),
		quantity: num(row["MENGE"]),
		base_unit: text(row["MEINS"]),
		erp_location: text(row["STORT"]),
		wbs_element: text(row["POSNR"]),
		planned_life: text(row["DAUER"]),
		depreciation_key: text(row["AFASL"]),
		depreciation_start_date: sapDate(row["AFABG"]),
		external_asset_number: text(row["ANLN1"]),
		asset_subnumber: text(row["ANLN2"]),
		currency: text(row["WAERS"]),
		accumulated_depreciation: num(row["KNAFA"]),
		special_depreciation: num(row["KSAFA"]),
		planned_depreciation: num(row["NAFAP"]),
		asset_type: text(row["ZASSET_TYPE"]),
		subcategory: (zCat && zCat !== "0" ? zCat : null) ?? text(row["ANLKL"]),
		sap_fields: row
	};
}
function mapSapRows(rows) {
	return rows.map(mapSapRow).filter((r) => r !== null);
}
/** Only retry atomic, receipt-backed batch saves; never repeat the SAP API call. */
async function retrySapBatch(save) {
	for (let attempt = 0;; attempt++) try {
		return await save();
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		if (attempt >= 2 || !/statement timeout|lock timeout|deadlock|could not serialize|fetch failed|failed to fetch|network|connection reset/i.test(message)) throw error;
		await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
	}
}
//#endregion
//#region src/lib/cwip.ts
var isCwipEndpoint = (e) => /cwip|in95/i.test(e.name);
objectType({
	plants: arrayType(stringType()).max(500).default([]),
	profits: arrayType(stringType()).max(500).default([]),
	costs: arrayType(stringType()).max(500).default([]),
	classes: arrayType(stringType()).max(500).default([]),
	status: arrayType(stringType()).max(50).default(["active"]),
	q: stringType().max(200).default("")
});
//#endregion
//#region src/lib/sap-sync-schedule.ts
var SAP_SYNC_STALE_MS = 27e5;
/** Keeps the existing Asset QR API selection order used by the manual sync dialog. */
function selectAssetQrEndpoint(endpoints) {
	const assets = endpoints.filter((e) => !isCwipEndpoint(e));
	return assets.find((e) => e.name.trim().toLowerCase() === "asset qr api") ?? assets.find((e) => String(e.path ?? "").includes("/asset/qr/report")) ?? assets.find((e) => /asset\s*qr/i.test(e.name)) ?? assets[0];
}
var DEFAULT_SAP_SCHEDULE = {
	enabled: true,
	days: [0],
	time_of_day: "22:00"
};
var IST_OFFSET_MS = 198e5;
var DAY_MS = 864e5;
function slotsAround(s, now) {
	const [h, m] = s.time_of_day.split(":").map(Number);
	const istNow = new Date(now.getTime() + IST_OFFSET_MS);
	const istMidnight = Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate());
	const out = [];
	for (let d = -8; d <= 8; d++) {
		const dayStart = istMidnight + d * DAY_MS;
		if (!s.days.includes(new Date(dayStart).getUTCDay())) continue;
		out.push(/* @__PURE__ */ new Date(dayStart + ((h ?? 0) * 60 + (m ?? 0)) * 6e4 - IST_OFFSET_MS));
	}
	return out;
}
/** The slot that should run now: the latest past slot within 6 hours that has not run since. */
function dueScheduledSlot(s, now, lastRunAt) {
	if (!s.enabled || !s.days.length) return null;
	const past = slotsAround(s, now).filter((d) => d.getTime() <= now.getTime()).pop();
	if (!past || now.getTime() - past.getTime() > 216e5) return null;
	if (lastRunAt && new Date(lastRunAt).getTime() >= past.getTime()) return null;
	return past;
}
//#endregion
//#region src/lib/sap-sync-runs.server.ts
/** Starts one run per workspace; stale interrupted runs are closed before retrying. */
async function beginSapSyncRun(org, trigger, totalRecords, createdBy, resumeId) {
	if (resumeId) {
		const { data: previous, error: previousError } = await supabaseAdmin.from("sap_sync_runs").select("*").eq("id", resumeId).eq("organization_id", org).maybeSingle();
		if (previousError || !previous || trigger !== "manual" || previous.trigger_type !== trigger || previous.created_by !== createdBy || previous.total_records !== totalRecords) throw new Error("SAP sync cannot resume with different records or initiator");
		if (previous.status === "running" || previous.status === "completed") return previous;
		const { data: resumed, error: resumeError } = await supabaseAdmin.from("sap_sync_runs").update({
			status: "running",
			finished_at: null,
			error_message: null,
			started_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", resumeId).eq("organization_id", org).eq("status", previous.status).select("*").single();
		if (resumeError || !resumed) throw new Error("Could not resume SAP sync; another sync may be running");
		return resumed;
	}
	const now = /* @__PURE__ */ new Date();
	const staleBefore = new Date(now.getTime() - SAP_SYNC_STALE_MS).toISOString();
	const { error: staleError } = await supabaseAdmin.from("sap_sync_runs").update({
		status: "failed",
		finished_at: now.toISOString(),
		error_message: "The previous sync was interrupted before it finished"
	}).eq("organization_id", org).eq("status", "running").lt("started_at", staleBefore);
	if (staleError) throw new Error("Could not check the previous SAP sync");
	const { data, error } = await supabaseAdmin.from("sap_sync_runs").insert({
		organization_id: org,
		trigger_type: trigger,
		status: "running",
		total_records: totalRecords,
		created_by: createdBy
	}).select("*").single();
	if (error?.code === "23505") throw new Error("Another SAP sync is already running for this workspace");
	if (error || !data) throw new Error("Could not start SAP sync tracking");
	return data;
}
async function setSapSyncRunTotal(runId, org, totalRecords) {
	const { error } = await supabaseAdmin.from("sap_sync_runs").update({ total_records: totalRecords }).eq("id", runId).eq("organization_id", org).eq("status", "running");
	if (error) throw new Error("Could not update SAP sync progress");
}
async function finishSapSyncRun(runId, org, status, errorMessage) {
	const { error } = await supabaseAdmin.from("sap_sync_runs").update({
		status,
		finished_at: (/* @__PURE__ */ new Date()).toISOString(),
		error_message: errorMessage?.slice(0, 500) ?? null
	}).eq("id", runId).eq("organization_id", org).eq("status", "running");
	if (error) throw new Error("Could not finish SAP sync tracking");
}
//#endregion
//#region src/lib/sap-sync-pool.ts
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
//#region src/lib/sap-sync-core.server.ts
/** Maps raw SAP rows and writes them straight into the register in parallel batches on the server. */
async function saveSapRowsForRun(org, runId, rawRows, plants = []) {
	const mapped = mapSapRows(plants.length ? rawRows.filter((r) => plants.includes(String(r["WERKS"] ?? "").trim())) : rawRows);
	const totals = {
		inserted: 0,
		updated: 0,
		skipped: 0,
		total: mapped.length
	};
	await setSapSyncRunTotal(runId, org, mapped.length);
	await saveSapBatches({
		count: Math.ceil(mapped.length / 250),
		committed: [],
		stopped: () => false,
		save: async (index) => {
			const batch = mapped.slice(index * 250, (index + 1) * 250);
			const saved = await retrySapBatch(async () => {
				const { data, error } = await supabaseAdmin.rpc("sync_sap_asset_batch", {
					_organization_id: org,
					_rows: batch,
					_run_id: runId,
					_batch_index: index
				});
				if (error) throw new Error(`SAP sync batch was not saved: ${error.message}`);
				return data;
			});
			totals.inserted += saved.inserted;
			totals.updated += saved.updated;
			totals.skipped += saved.skipped;
		}
	});
	await finishSapSyncRun(runId, org, "completed");
	return totals;
}
//#endregion
//#region src/lib/sap-auto-sync.server.ts
/** Runs every configured workspace sequentially, keeping outbound requests below runtime limits. */
/** Runs only workspaces whose saved weekly slot (default Sunday 22:00 IST) is due and not yet run. */
async function runAutomaticSapSync(now = /* @__PURE__ */ new Date()) {
	const { data: connections, error } = await supabaseAdmin.from("sap_connection_settings").select("*").order("organization_id");
	if (error) throw new Error("Could not load SAP connections for automatic sync");
	const { data: schedules } = await supabaseAdmin.from("sap_sync_schedules").select("organization_id,enabled,days,time_of_day,last_run_at");
	const summaries = [];
	for (const connection of connections ?? []) {
		const org = connection.organization_id;
		const saved = schedules?.find((s) => s.organization_id === org);
		if (!dueScheduledSlot(saved ?? DEFAULT_SAP_SCHEDULE, now, saved?.last_run_at ?? null)) continue;
		await supabaseAdmin.from("sap_sync_schedules").upsert({
			organization_id: org,
			last_run_at: now.toISOString(),
			...saved ? {} : DEFAULT_SAP_SCHEDULE
		});
		let run = null;
		const totals = {
			inserted: 0,
			updated: 0,
			skipped: 0,
			total: 0
		};
		try {
			const { data: endpoints, error: endpointError } = await supabaseAdmin.from("sap_endpoints").select("id,name,path").eq("organization_id", org).eq("active", true).order("name");
			if (endpointError) throw new Error("Could not load the active SAP API");
			const endpoint = selectAssetQrEndpoint(endpoints ?? []);
			if (!endpoint) {
				summaries.push({
					organization_id: org,
					status: "skipped",
					...totals,
					message: "No active Asset QR API is configured"
				});
				continue;
			}
			run = await beginSapSyncRun(org, "automatic", 0, null);
			const result = await callSapEndpoint(supabaseAdmin, org, connection, endpoint.id, 6e7);
			await supabaseAdmin.from("sap_test_logs").insert({
				organization_id: org,
				endpoint_id: endpoint.id,
				target: "endpoint",
				status: result.status || null,
				latency_ms: result.latency,
				message: `Automatic sync: ${result.message}`,
				actor_id: null
			});
			if (!result.ok) throw new Error(`SAP request failed: ${result.message}`);
			let rawRows;
			try {
				rawRows = findSapRows(JSON.parse(result.body));
			} catch {
				throw new Error("SAP response was not valid JSON");
			}
			Object.assign(totals, await saveSapRowsForRun(org, run.id, rawRows));
			summaries.push({
				organization_id: org,
				status: "completed",
				...totals
			});
		} catch (error) {
			const message = error.message.slice(0, 500);
			if (run) try {
				await finishSapSyncRun(run.id, org, "failed", message);
			} catch (finishError) {
				console.error(`[SAP auto-sync] Could not close run ${run.id}: ${finishError.message}`);
			}
			console.error(`[SAP auto-sync] Workspace ${org} failed: ${message}`);
			summaries.push({
				organization_id: org,
				status: "failed",
				...totals,
				message
			});
		}
	}
	return summaries;
}
//#endregion
//#region #nitro/virtual/plugins
var plugins = [defineNitroPlugin((nitro) => {
	let running = false;
	const tick = () => {
		if (running) return;
		running = true;
		runAutomaticSapSync().then((runs) => {
			if (runs.length) console.info(`[SAP auto-sync] Finished ${runs.length} workspace(s)`);
		}).catch((error) => console.error(`[SAP auto-sync] ${error.message}`)).finally(() => {
			running = false;
		});
	};
	const timer = setInterval(tick, 9e5);
	timer.unref();
	nitro.hooks.hook("close", () => clearInterval(timer));
	tick();
})];
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const hooks = new HookableCore();
	const captureError = (error, errorCtx) => {
		const promise = hooks.callHook("error", error, errorCtx)?.catch?.((hookError) => {
			console.error("Error while capturing another error", hookError);
		});
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
			if (promise && typeof errorCtx.event.req.waitUntil === "function") errorCtx.event.req.waitUntil(promise);
		}
	};
	const h3App = createH3App({ onError(error, event) {
		captureError(error, { event });
		return error_handler_default(error, event);
	} });
	h3App.config.onRequest = (event) => {
		return hooks.callHook("request", event)?.catch?.((error) => {
			captureError(error, {
				event,
				tags: ["request"]
			});
		});
	};
	h3App.config.onResponse = (res, event) => {
		return hooks.callHook("response", res, event)?.catch?.((error) => {
			captureError(error, {
				event,
				tags: ["response"]
			});
		});
	};
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks,
		captureError
	};
}
function initNitroPlugins(app) {
	for (const plugin of plugins) try {
		plugin(app);
	} catch (error) {
		app.captureError?.(error, { tags: ["plugin"] });
		throw error;
	}
	return app;
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	initNitroPlugins(instance);
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region ../persist/node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
