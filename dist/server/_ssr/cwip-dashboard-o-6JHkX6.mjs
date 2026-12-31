import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-dashboard-o-6JHkX6.js
var import_jsx_runtime = require_jsx_runtime();
function Failure({ error, reset }) {
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error instanceof Error ? error.message : "CWIP unavailable" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => {
				router.invalidate();
				reset();
			},
			children: "Retry"
		})]
	});
}
//#endregion
export { Failure as errorComponent };
