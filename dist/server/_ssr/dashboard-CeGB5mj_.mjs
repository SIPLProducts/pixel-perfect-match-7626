import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/dashboard-CeGB5mj_.js
var import_jsx_runtime = require_jsx_runtime();
function WorkspaceError({ error, reset }) {
	const router = useRouter();
	const failedPageDownload = /failed to fetch dynamically imported module|importing a module script failed|loading chunk .* failed/i.test(error instanceof Error ? error.message : String(error));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-semibold",
				children: "Workspace unavailable"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					if (failedPageDownload) {
						window.location.reload();
						return;
					}
					router.invalidate();
					reset();
				},
				children: "Try again"
			})]
		})
	});
}
//#endregion
export { WorkspaceError as errorComponent };
