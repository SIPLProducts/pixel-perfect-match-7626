import { o as __toESM } from "../_runtime.mjs";
import { c as stringType, o as objectType } from "../_libs/zod.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { n as Label, r as useServerFn, t as Input } from "./label-qnXlIeKW.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { K as Eye, M as LockKeyhole, N as LoaderCircle, k as Mail, q as EyeOff, rt as CircleCheck, u as ShieldCheck, xt as ArrowLeft, yt as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as parseSignInIdentifier } from "./sign-in-identifier-BaODD5sC.mjs";
import { t as supabase } from "./client-D5MKdwts.mjs";
import { t as createLovableAuth } from "../_libs/lovable.dev__cloud-auth-js.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/auth-7577eFSq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var signInWithUsername = createServerFn({ method: "POST" }).inputValidator((d) => objectType({
	username: stringType().trim().min(3).max(30),
	password: stringType().min(1).max(200)
}).parse(d)).handler(createSsrRpc("47dc212d3e74fec5db16ccb581eb0f8bae703323c974dd9c433581cf0531c233"));
var requestPasswordRecovery = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ identifier: stringType().trim().min(1).max(255) }).parse(d)).handler(createSsrRpc("91247357b652c8fcbfa9f9cc04c7d41f61c85e75a01dd6f6730f3594d70e4d2e"));
var lovableAuth = createLovableAuth();
var lovable = { auth: { signInWithOAuth: async (provider, opts) => {
	const result = await lovableAuth.signInWithOAuth(provider, {
		...opts,
		extraParams: { ...opts?.extraParams }
	});
	if (result.redirected) return result;
	if (result.error) return result;
	try {
		await supabase.auth.setSession(result.tokens);
	} catch (e) {
		return { error: e instanceof Error ? e : new Error(String(e)) };
	}
	return result;
} } };
var enterprise_campus_default = "/assets/enterprise-campus-BP-u3SZt.jpg";
function AuthPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("sign-in");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [capsLock, setCapsLock] = (0, import_react.useState)(false);
	const [errorMessage, setErrorMessage] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const usernameSignIn = useServerFn(signInWithUsername);
	const recovery = useServerFn(requestPasswordRecovery);
	function changeMode(next) {
		setMode(next);
		setErrorMessage("");
		setNotice("");
		setPassword("");
		setShowPassword(false);
		setCapsLock(false);
	}
	async function submit(event) {
		event.preventDefault();
		setLoading(true);
		setErrorMessage("");
		setNotice("");
		try {
			if (mode === "forgot") {
				await recovery({ data: { identifier: email.trim() } });
				setNotice("If an account exists for this SAP code or email, you’ll receive a password reset link shortly.");
				return;
			}
			if (mode === "sign-up") {
				const { data, error } = await supabase.auth.signUp({
					email: email.trim(),
					password,
					options: {
						emailRedirectTo: window.location.origin,
						data: { full_name: fullName.trim() }
					}
				});
				if (error) throw error;
				if (!data.session) {
					setNotice("Check your email to confirm your account before signing in.");
					return;
				}
			} else {
				const id = parseSignInIdentifier(email);
				if (id?.kind === "username") {
					const r = await usernameSignIn({ data: {
						username: id.username,
						password
					} });
					if (!r.ok) throw new Error("Invalid login credentials");
					const { error } = await supabase.auth.setSession({
						access_token: r.access_token,
						refresh_token: r.refresh_token
					});
					if (error) throw error;
				} else {
					const { error } = await supabase.auth.signInWithPassword({
						email: email.trim(),
						password
					});
					if (error) throw error;
				}
			}
			await navigate({ to: "/dashboard" });
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : "Sign in failed. Please try again.");
		} finally {
			setLoading(false);
		}
	}
	async function signInGoogle() {
		setLoading(true);
		setErrorMessage("");
		try {
			const result = await lovable.auth.signInWithOAuth("google", {
				redirect_uri: window.location.origin,
				extraParams: { prompt: "select_account" }
			});
			if (result.error) throw result.error;
			if (!result.redirected) await navigate({ to: "/dashboard" });
		} catch (error) {
			setErrorMessage(error instanceof Error ? error.message : "Google sign-in failed. Please try again.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "grid min-h-svh bg-auth-surface lg:grid-cols-[1.05fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-col px-6 py-7 sm:px-12 lg:px-16 lg:py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/icons/icon-192.png",
						alt: "",
						width: 44,
						height: 44,
						className: "size-11 rounded-lg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-bold",
						children: "HBL Asset360"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
						children: "Enterprise asset management"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "soft-enter mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12 lg:py-16",
					"aria-labelledby": "auth-title",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-6 bg-primary" }), "Workspace access"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "auth-title",
							className: "font-display text-3xl font-bold sm:text-4xl",
							children: mode === "sign-in" ? "Welcome back." : mode === "sign-up" ? "Create your account." : "Forgot your password?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: mode === "sign-in" ? "Sign in to your HBL Asset360 workspace." : mode === "sign-up" ? "Start with your name and work email." : "Enter your SAP code (username) or account email to receive a recovery link."
						}),
						notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "status",
							className: "mt-6 flex items-start gap-3 rounded-lg border border-success/25 bg-success/5 p-4 text-sm leading-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-1 size-4 shrink-0 text-success" }), notice]
						}),
						errorMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "alert",
							className: "mt-6 rounded-lg border border-destructive/25 bg-destructive/5 p-3 text-sm text-destructive",
							children: errorMessage
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("form", {
							onSubmit: submit,
							className: "mt-8 space-y-5",
							"aria-busy": loading,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								disabled: loading,
								className: "space-y-5",
								children: [
									mode === "sign-up" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "name",
										children: "Full name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "name",
										className: "mt-2 h-12 border-auth-border bg-auth-surface",
										placeholder: "Your full name",
										value: fullName,
										onChange: (e) => setFullName(e.target.value),
										minLength: 2,
										maxLength: 100,
										required: true,
										autoComplete: "name"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "email",
										children: mode === "sign-in" ? "Email or username" : mode === "forgot" ? "SAP code (username) or email" : "Email address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative mt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3.5 top-4 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "email",
											className: "h-12 border-auth-border bg-auth-surface pl-10",
											placeholder: mode === "sign-in" ? "you@company.com or username" : mode === "forgot" ? "0056, username or you@company.com" : "you@company.com",
											type: mode === "sign-up" ? "email" : "text",
											value: email,
											onChange: (e) => setEmail(e.target.value),
											maxLength: 255,
											required: true,
											autoComplete: mode === "sign-up" ? "email" : "username",
											spellCheck: false,
											autoCapitalize: "none"
										})]
									})] }),
									mode !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "password",
												children: "Password"
											}), mode === "sign-in" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "link",
												className: "h-auto p-0 text-xs",
												onClick: () => changeMode("forgot"),
												children: "Forgot password?"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative mt-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "absolute left-3.5 top-4 size-4 text-muted-foreground" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "password",
													className: "h-12 border-auth-border bg-auth-surface pl-10 pr-12",
													placeholder: mode === "sign-up" ? "At least 8 characters" : "Enter your password",
													type: showPassword ? "text" : "password",
													value: password,
													onChange: (e) => setPassword(e.target.value),
													onKeyUp: (e) => setCapsLock(e.getModifierState("CapsLock")),
													onKeyDown: (e) => setCapsLock(e.getModifierState("CapsLock")),
													minLength: 8,
													maxLength: 72,
													required: true,
													autoComplete: mode === "sign-up" ? "new-password" : "current-password"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "icon",
													variant: "ghost",
													className: "absolute right-1.5 top-1.5 text-muted-foreground",
													onClick: () => setShowPassword(!showPassword),
													"aria-label": showPassword ? "Hide password" : "Show password",
													title: showPassword ? "Hide password" : "Show password",
													children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {})
												})
											]
										}),
										capsLock && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-warning",
											role: "status",
											children: "Caps Lock is on."
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "lg",
										className: "h-12 w-full justify-between px-5",
										disabled: loading,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: mode === "sign-in" ? "Sign in" : mode === "sign-up" ? "Create account" : "Send recovery link" }), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								]
							})
						}),
						mode !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "my-6 flex items-center gap-4 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-auth-border" }),
								"or continue with",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-auth-border" })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "lg",
							className: "h-12 w-full gap-3 border-auth-border bg-auth-surface",
							onClick: signInGoogle,
							disabled: loading,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								className: "text-lg font-bold",
								children: "G"
							}), "Google"]
						})] }),
						mode === "forgot" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7 flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "link",
								className: "h-auto gap-2 px-1 py-1 font-semibold",
								disabled: loading,
								onClick: () => changeMode("sign-in"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Back to sign in"]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-7 text-center text-sm text-muted-foreground",
							children: "New to Asset360? Ask your workspace administrator for an invitation."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-auth-border pt-5 text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 HBL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }), "Secure workspace access"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative hidden min-h-svh overflow-hidden lg:block",
			"aria-label": "HBL Asset360 enterprise campus illustration",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: enterprise_campus_default,
					alt: "Illustrative modern enterprise campus with landscaped grounds",
					width: 1024,
					height: 1536,
					className: "absolute inset-0 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "auth-photo-overlay absolute inset-0" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex h-full min-h-svh flex-col justify-between p-12 text-auth-photo-text",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), "HBL"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md pb-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-4 text-xs font-medium uppercase tracking-[0.16em]",
								children: "Connected operations"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl font-semibold leading-tight",
								children: "HBL Asset360"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 max-w-sm text-lg leading-7 text-auth-photo-text/85",
								children: [
									"Every asset. Every location.",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"One connected workspace."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex gap-6 border-t border-auth-photo-text/25 pt-6 text-xs text-auth-photo-text/80",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scan." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Track." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Verify." })
								]
							})
						]
					})]
				})
			]
		})]
	});
}
//#endregion
export { AuthPage as component };
