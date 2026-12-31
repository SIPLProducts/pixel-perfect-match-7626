import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { r as getCwipScan } from "./cwip-qr.functions-CWVogPbc.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/cwip-qr._token--4OYVFdi.js
var scanOptions = (userId, token) => queryOptions({
	queryKey: [
		"workspace",
		userId,
		"cwip",
		"scan",
		token
	],
	queryFn: () => getCwipScan({ data: { token } }),
	staleTime: 0
});
var $$splitComponentImporter = () => import("./cwip-qr._token-BKCfygZp.mjs");
var $$splitNotFoundComponentImporter = () => import("./cwip-qr._token-nEupiuDa.mjs");
var $$splitErrorComponentImporter = () => import("./cwip-qr._token-e6xPak4P.mjs");
var Route = createFileRoute("/_authenticated/cwip-qr/$token")({
	loader: async ({ context, params }) => {
		await context.queryClient.ensureQueryData(scanOptions(context.user.id, params.token));
	},
	head: () => ({ meta: [
		{ title: "CWIP QR details | HBL Asset360" },
		{
			name: "description",
			content: "Signed-in CWIP QR record details."
		},
		{
			property: "og:title",
			content: "CWIP QR details | HBL Asset360"
		},
		{
			property: "og:description",
			content: "Signed-in CWIP QR record details."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { scanOptions as n, Route as t };
