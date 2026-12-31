import { o as __toESM } from "../_runtime.mjs";
import { C as useRouter, X as redirect, _ as createFileRoute, b as Link, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { t as Route$9 } from "./a._token-Ccl3Z5xL.mjs";
import { n as clearRegisterCache } from "./asset-device-cache-CuR79MDR.mjs";
import { t as supabase } from "./client-D5MKdwts.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { o as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { b as workspaceQueryOptions, n as assetOptionsQuery, o as assetSummaryQuery, v as validateDashboardSearch } from "./asset-read-query-BL_ch3Jr.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$10 } from "./cwip-qr._token--4OYVFdi.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/router-DIhflaVk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var APP_SW_PATH = "/sw.js";
function blocked() {
	const host = window.location.hostname;
	return window.self !== window.top || host.startsWith("id-preview--") || host.startsWith("preview--") || host === "lovableproject.com" || host.endsWith(".lovableproject.com") || host === "lovableproject-dev.com" || host.endsWith(".lovableproject-dev.com") || host === "beta.lovable.dev" || host.endsWith(".beta.lovable.dev") || new URLSearchParams(window.location.search).get("sw") === "off";
}
async function unregisterAppWorkers() {
	if (!("serviceWorker" in navigator)) return;
	const registrations = await navigator.serviceWorker.getRegistrations();
	await Promise.all(registrations.filter((registration) => registration.active?.scriptURL.endsWith(APP_SW_PATH) || registration.installing?.scriptURL.endsWith(APP_SW_PATH) || registration.waiting?.scriptURL.endsWith(APP_SW_PATH)).map((registration) => registration.unregister()));
}
async function registerAsset360ServiceWorker() {
	if (!("serviceWorker" in navigator)) return;
	if (blocked()) {
		await unregisterAppWorkers();
		return;
	}
	const { registerSW } = await import("./virtual_pwa-register-owt7T7lB.mjs");
	registerSW({
		immediate: true,
		onOfflineReady: () => window.dispatchEvent(new CustomEvent("asset360-offline-ready"))
	});
}
var styles_default = "/assets/styles-6XjzPoub.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const failedPageDownload = /failed to fetch dynamically imported module|importing a module script failed|loading chunk .* failed/i.test(error instanceof Error ? error.message : String(error));
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => {
							if (failedPageDownload) {
								window.location.reload();
								return;
							}
							router.invalidate();
							reset();
						},
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "HBL Asset360" },
			{
				name: "description",
				content: "Secure QR-powered asset lifecycle management for modern enterprises."
			},
			{
				name: "author",
				content: "HBL"
			},
			{
				property: "og:title",
				content: "HBL Asset360"
			},
			{
				property: "og:description",
				content: "Scan, track, verify, and manage every asset."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/icons/icon-192.png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		registerAsset360ServiceWorker().catch((error) => {
			console.warn("Offline support could not be initialized.", error);
		});
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			if (event === "SIGNED_OUT") {
				queryClient.removeQueries({ queryKey: ["workspace"] });
				clearRegisterCache();
			}
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [queryClient, router]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-right",
			richColors: true
		})]
	});
}
var $$splitComponentImporter$6 = () => import("./routes-DTEZEvkE.mjs");
var Route$7 = createFileRoute("/")({
	beforeLoad: () => {
		throw redirect({ to: "/dashboard" });
	},
	head: () => ({ meta: [
		{ title: "HBL Asset360 | Asset Lifecycle Management" },
		{
			name: "description",
			content: "Scan, track, verify, and manage every enterprise asset securely."
		},
		{
			property: "og:title",
			content: "HBL Asset360"
		},
		{
			property: "og:description",
			content: "QR-powered asset lifecycle management for modern enterprises."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./route-Di7iQBCH.mjs");
var Route$6 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./auth-7577eFSq.mjs");
var Route$5 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "Sign in | HBL Asset360" },
		{
			name: "description",
			content: "Secure access to HBL Asset360 enterprise asset management."
		},
		{
			property: "og:title",
			content: "Sign in to HBL Asset360"
		},
		{
			property: "og:description",
			content: "Secure enterprise asset lifecycle management."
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
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./reset-password-D5IShbUw.mjs");
var Route$4 = createFileRoute("/reset-password")({
	head: () => ({ meta: [
		{ title: "Reset password | HBL Asset360" },
		{
			name: "description",
			content: "Set a new password for your HBL Asset360 account."
		},
		{
			property: "og:title",
			content: "Reset HBL Asset360 password"
		},
		{
			property: "og:description",
			content: "Secure account recovery."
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
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
/** Optional URL state, shared by both CWIP routes. */
function validateCwipSearch(s) {
	const list = (key) => Array.isArray(s[key]) ? s[key].filter((v) => typeof v === "string") : void 0;
	return {
		cwipDetailQ: typeof s["cwipDetailQ"] === "string" ? s["cwipDetailQ"] : void 0,
		cwipTile: typeof s["cwipTile"] === "string" ? s["cwipTile"] : void 0,
		cwipPlants: list("cwipPlants"),
		cwipProfits: list("cwipProfits"),
		cwipCosts: list("cwipCosts"),
		cwipClasses: list("cwipClasses"),
		cwipStatus: list("cwipStatus"),
		cwipQ: typeof s["cwipQ"] === "string" ? s["cwipQ"] : void 0,
		cwipPage: typeof s["cwipPage"] === "number" && Number.isFinite(s["cwipPage"]) ? s["cwipPage"] : void 0
	};
}
var $$splitComponentImporter$2 = () => import("./cwip-BEgrSfFQ.mjs");
var $$splitNotFoundComponentImporter$2 = () => import("./cwip-IgzXKGDm.mjs");
var $$splitErrorComponentImporter$2 = () => import("./cwip-Buo0wSey.mjs");
var Route$3 = createFileRoute("/_authenticated/cwip")({
	validateSearch: validateCwipSearch,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(workspaceQueryOptions(context.user.id));
	},
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$2, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$2, "notFoundComponent"),
	head: () => ({ meta: [
		{ title: "CWIP Register | HBL Asset360" },
		{
			name: "description",
			content: "Review IN95 construction work in progress, values and ageing."
		},
		{
			property: "og:title",
			content: "CWIP Register | HBL Asset360"
		},
		{
			property: "og:description",
			content: "Review IN95 construction work in progress, values and ageing."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./cwip-dashboard-DLYsBTl8.mjs");
var $$splitNotFoundComponentImporter$1 = () => import("./cwip-dashboard-JCvJQu3O.mjs");
var $$splitErrorComponentImporter$1 = () => import("./cwip-dashboard-o-6JHkX6.mjs");
var Route$2 = createFileRoute("/_authenticated/cwip-dashboard")({
	validateSearch: validateCwipSearch,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(workspaceQueryOptions(context.user.id));
	},
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter$1, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter$1, "notFoundComponent"),
	head: () => ({ meta: [
		{ title: "CWIP Dashboard | HBL Asset360" },
		{
			name: "description",
			content: "Review IN95 construction work in progress, values and ageing."
		},
		{
			property: "og:title",
			content: "CWIP Dashboard | HBL Asset360"
		},
		{
			property: "og:description",
			content: "Review IN95 construction work in progress, values and ageing."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./dashboard-rs0Wn-nc.mjs");
var $$splitNotFoundComponentImporter = () => import("./dashboard-B5yGyWpq.mjs");
var $$splitErrorComponentImporter = () => import("./dashboard-CeGB5mj_.mjs");
var Route$1 = createFileRoute("/_authenticated/dashboard")({
	validateSearch: validateDashboardSearch,
	beforeLoad: ({ context }) => {
		if (context.user.app_metadata?.["must_change_password"] === true) throw redirect({ to: "/reset-password" });
	},
	loader: async ({ context }) => {
		context.queryClient.prefetchQuery(assetOptionsQuery(context.user.id));
		context.queryClient.prefetchQuery(assetSummaryQuery(context.user.id, {
			types: [],
			plants: [],
			locations: [],
			status: ["active"],
			q: ""
		}));
		await context.queryClient.ensureQueryData(workspaceQueryOptions(context.user.id));
	},
	pendingComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		"aria-busy": "true",
		className: "app-backdrop min-h-screen p-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-10 w-64 animate-pulse rounded bg-muted/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-8 h-72 animate-pulse rounded bg-muted/30" })]
	}),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	head: () => ({ meta: [
		{ title: "Asset Dashboard | HBL Asset360" },
		{
			name: "description",
			content: "Monitor assets, value, assignments, maintenance, and verification activity."
		},
		{
			property: "og:title",
			content: "HBL Asset360 Asset Dashboard"
		},
		{
			property: "og:description",
			content: "A secure command center for the complete asset lifecycle."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
async function authenticateCronRequest(request) {
	const currentSecret = process.env["LOVABLE_CRON_SECRET"];
	const previousSecret = process.env["LOVABLE_CRON_SECRET_PREVIOUS"];
	if (!currentSecret) return new Response("Server configuration error", { status: 500 });
	const token = /^Bearer ([^\s,]+)$/.exec(request.headers.get("authorization") ?? "")?.[1];
	if (!token) return new Response("Unauthorized", { status: 401 });
	const { createHash, timingSafeEqual } = await import("node:crypto");
	const digest = (value) => createHash("sha256").update(value, "utf8").digest();
	const providedDigest = digest(token);
	const currentMatches = timingSafeEqual(providedDigest, digest(currentSecret));
	const previousMatches = timingSafeEqual(providedDigest, digest(previousSecret ?? currentSecret));
	if (!currentMatches && !previousMatches) return new Response("Unauthorized", { status: 401 });
	return null;
}
/** Called every 15 minutes; only workspaces whose saved weekly slot is due actually sync. */
var Route = createFileRoute("/api/public/jobs/sap-sync")({ server: { handlers: { POST: async ({ request }) => {
	const authFailure = await authenticateCronRequest(request);
	if (authFailure) return authFailure;
	const { runAutomaticSapSync } = await import("./sap-auto-sync.server-BMq_zygy.mjs");
	const runs = await runAutomaticSapSync();
	return Response.json({
		ok: runs.every((run) => run.status !== "failed"),
		processed: runs.length,
		results: runs.map(({ organization_id: _organizationId, ...run }) => run)
	});
} } } });
var IndexRoute = Route$7.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$8
});
var AuthenticatedRouteRoute = Route$6.update({
	id: "/_authenticated",
	getParentRoute: () => Route$8
});
var AuthRoute = Route$5.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$8
});
var ResetPasswordRoute = Route$4.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$8
});
var AuthenticatedCwipRoute = Route$3.update({
	id: "/cwip",
	path: "/cwip",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedCwipDashboardRoute = Route$2.update({
	id: "/cwip-dashboard",
	path: "/cwip-dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDashboardRoute = Route$1.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ATokenRoute = Route$9.update({
	id: "/a/$token",
	path: "/a/$token",
	getParentRoute: () => Route$8
});
var AuthenticatedCwipQrTokenRoute = Route$10.update({
	id: "/cwip-qr/$token",
	path: "/cwip-qr/$token",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiPublicJobsSapSyncRoute = Route.update({
	id: "/api/public/jobs/sap-sync",
	path: "/api/public/jobs/sap-sync",
	getParentRoute: () => Route$8
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedCwipRoute,
	AuthenticatedCwipDashboardRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedCwipQrTokenRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	ResetPasswordRoute,
	ATokenRoute,
	ApiPublicJobsSapSyncRoute
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
