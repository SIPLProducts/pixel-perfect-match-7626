import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { d as ShieldCheck } from "../_libs/lucide-react.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/a._token-mLw_w7Jq.js
var import_jsx_runtime = require_jsx_runtime();
function PublicAssetError() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass-panel max-w-md rounded-2xl p-8 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mx-auto size-10 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-xl font-bold",
					children: "Asset label not recognized"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "This QR code is invalid, inactive, or no longer available."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth",
						children: "Open Asset360"
					})
				})
			]
		})
	});
}
//#endregion
export { PublicAssetError as t };
