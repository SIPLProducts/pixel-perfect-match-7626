import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { r as registerDisplayValue } from "./asset-register-columns-C_iKGloo.mjs";
import { i as cwipColumns, r as cwipAssetId } from "./cwip-Bx9PpRtj.mjs";
import { i as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as scanOptions, t as Route } from "./cwip-qr._token-COUoMtTM.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr._token-BR73E1TB.js
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { token } = Route.useParams();
	const { user } = Route.useRouteContext();
	const { data: row } = useSuspenseQuery(scanOptions(user.id, token));
	const adapted = {
		...row,
		asset_id: cwipAssetId(row)
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop min-h-screen p-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "glass-panel mx-auto max-w-3xl rounded-2xl p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold text-muted-foreground",
					children: "CWIP digital profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 font-display text-xl font-bold",
					children: [
						cwipAssetId(row),
						" · ",
						row.description
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 grid gap-4 sm:grid-cols-2",
					children: cwipColumns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: c.heading
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 break-words text-sm",
						children: registerDisplayValue(adapted, c)
					})] }, c.heading))
				})
			]
		})
	});
}
//#endregion
export { Page as component };
