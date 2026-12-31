import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as getPublicAsset } from "./asset360.functions-C-LgGznm.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/a._token-Ccl3Z5xL.js
var $$splitComponentImporter = () => import("./a._token-C_ZLbBid.mjs");
var $$splitErrorComponentImporter = () => import("./a._token-cQn9VJGg.mjs");
var Route = createFileRoute("/a/$token")({
	loader: ({ params }) => getPublicAsset({ data: { token: params.token } }),
	head: () => ({ meta: [
		{ title: "Asset Digital Profile | HBL Asset360" },
		{
			name: "description",
			content: "View registered equipment details or report an equipment breakdown with a photo."
		},
		{
			property: "og:title",
			content: "Asset Digital Profile | HBL Asset360"
		},
		{
			property: "og:description",
			content: "Registered asset details and equipment breakdown reporting."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
