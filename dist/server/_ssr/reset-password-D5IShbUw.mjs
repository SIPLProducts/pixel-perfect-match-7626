import { o as __toESM } from "../_runtime.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { n as Label, r as useServerFn, t as Input } from "./label-qnXlIeKW.mjs";
import { x as firstLoginPasswordSchema } from "./app-auth-_TJFnUwS.mjs";
import { F as LoaderCircle, J as Eye, Y as EyeOff } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-D5MKdwts.mjs";
import { a as passwordChangeStatus, t as completeFirstLoginPassword } from "./user-management.functions-CdOidQaA.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/reset-password-D5IShbUw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Reads Supabase email-link parameters from the URL hash and query string. */
function parseAuthLink(hash, search) {
	const params = new URLSearchParams(hash.replace(/^#/, ""));
	new URLSearchParams(search.replace(/^\?/, "")).forEach((v, k) => {
		if (!params.has(k)) params.set(k, v);
	});
	const type = params.get("type");
	return {
		kind: type === "invite" ? "invite" : type === "recovery" ? "recovery" : null,
		error: params.get("error_code") || params.get("error") ? (params.get("error_description") || "This link is invalid or has expired").replace(/\+/g, " ") : null
	};
}
/** The password form is allowed only for a valid invite/recovery link that produced a real session. */
function canSetPassword(link, hasSession) {
	return !link.error && link.kind !== null && hasSession;
}
var initialLink = typeof window !== "undefined" ? parseAuthLink(window.location.hash, window.location.search) : null;
function ResetPassword() {
	const navigate = useNavigate();
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [link, setLink] = (0, import_react.useState)({
		kind: null,
		error: null
	});
	const [state, setState] = (0, import_react.useState)("checking");
	const [firstLogin, setFirstLogin] = (0, import_react.useState)(false);
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [show, setShow] = (0, import_react.useState)(false);
	const statusFn = useServerFn(passwordChangeStatus);
	const completeFn = useServerFn(completeFirstLoginPassword);
	(0, import_react.useEffect)(() => {
		const current = parseAuthLink(window.location.hash, window.location.search);
		const l = current.kind || current.error || !initialLink ? current : initialLink;
		setLink(l);
		if (!l.error && !l.kind) {
			(async () => {
				const { data } = await supabase.auth.getUser();
				if (!data.user) {
					setState("invalid");
					return;
				}
				try {
					if ((await statusFn()).required) {
						setFirstLogin(true);
						setState("ready");
					} else await navigate({ to: "/dashboard" });
				} catch {
					setState("invalid");
				}
			})();
			return;
		}
		if (l.error || !l.kind) {
			setState("invalid");
			return;
		}
		let done = false;
		const check = async () => {
			const { data } = await supabase.auth.getUser();
			if (done) return;
			if (canSetPassword(l, !!data.user)) {
				done = true;
				setState("ready");
			}
		};
		const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
			if ((event === "PASSWORD_RECOVERY" || event === "SIGNED_IN" || event === "INITIAL_SESSION") && session) check();
		});
		check();
		const t = setTimeout(() => {
			if (!done) {
				done = true;
				setState("invalid");
			}
		}, 8e3);
		return () => {
			sub.subscription.unsubscribe();
			clearTimeout(t);
		};
	}, []);
	const invite = link.kind === "invite";
	async function submit(e) {
		e.preventDefault();
		setLoading(true);
		try {
			if (firstLogin) {
				const parsed = firstLoginPasswordSchema.safeParse({ password });
				if (!parsed.success) throw new Error(parsed.error.issues[0]?.message);
				if (password !== confirm) throw new Error("Passwords do not match");
				await completeFn({ data: { password } });
				const { error: refreshError } = await supabase.auth.refreshSession();
				if (refreshError) {
					await supabase.auth.signOut();
					toast.success("Password set — please sign in with your new password");
					await navigate({ to: "/auth" });
					return;
				}
				toast.success("Password set — welcome to Asset360");
				await navigate({ to: "/dashboard" });
				return;
			}
			const { data } = await supabase.auth.getUser();
			if (!canSetPassword(link, !!data.user)) throw new Error("This link is invalid or has expired");
			const { error } = await supabase.auth.updateUser({ password });
			if (error) throw error;
			toast.success(invite ? "Password set — welcome to Asset360" : "Password updated");
			await navigate({ to: "/dashboard" });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Unable to set password");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-backdrop grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-panel w-full max-w-md rounded-2xl p-8",
			children: [
				state === "checking" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					role: "status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Checking your link…"]
				}),
				state === "invalid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold",
							children: "Link expired or already used"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: invite ? "Each invitation link works once. Ask your workspace administrator to resend the invitation." : "Each link works once. Request a new password reset link from the sign-in page."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "hero",
							className: "mt-6 w-full",
							onClick: () => navigate({ to: "/auth" }),
							children: invite ? "Go to sign in" : "Send a new link"
						})
					]
				}),
				state === "ready" && firstLogin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold",
							children: "Choose your own password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Your administrator set an initial password. Choose a personal password (",
								8,
								"–",
								72,
								" characters) to continue."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-6 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "first-password",
								children: "New password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "first-password",
									className: "h-11 bg-glass-strong pr-12",
									type: show ? "text" : "password",
									minLength: 8,
									maxLength: 72,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									required: true,
									autoComplete: "new-password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "icon",
									variant: "ghost",
									className: "absolute right-1 top-1",
									onClick: () => setShow(!show),
									"aria-label": show ? "Hide password" : "Show password",
									children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "first-confirm",
								children: "Confirm password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "first-confirm",
								className: "mt-2 h-11 bg-glass-strong",
								type: show ? "text" : "password",
								maxLength: 72,
								value: confirm,
								onChange: (e) => setConfirm(e.target.value),
								required: true,
								autoComplete: "new-password"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "hero",
							className: "w-full",
							disabled: loading,
							children: "Set password and continue"
						})
					]
				}),
				state === "ready" && !firstLogin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-2xl font-bold",
							children: invite ? "Set your password" : "Choose a new password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Use at least 8 characters."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "new-password",
								children: "New password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "new-password",
								className: "mt-2 h-11 bg-glass-strong",
								type: "password",
								minLength: 8,
								maxLength: 72,
								value: password,
								onChange: (e) => setPassword(e.target.value),
								required: true,
								autoComplete: "new-password"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "hero",
							className: "w-full",
							disabled: loading,
							children: invite ? "Set password" : "Update password"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { ResetPassword as component };
