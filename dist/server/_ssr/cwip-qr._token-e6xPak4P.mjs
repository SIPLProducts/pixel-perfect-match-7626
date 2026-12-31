import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr._token-e6xPak4P.js
var import_jsx_runtime = require_jsx_runtime();
function Failure({ error, reset }) {
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "p-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-bold",
				children: "CWIP label unavailable"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3",
				children: error instanceof Error ? error.message : "Check your CWIP access."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4",
				onClick: () => {
					router.invalidate();
					reset();
				},
				children: "Retry"
			})
		]
	});
}
//#endregion
export { Failure as errorComponent };
