import { o as __toESM } from "../_runtime.mjs";
import { c as stringType, o as objectType } from "../_libs/zod.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { n as Label, r as useServerFn, t as Input } from "./label-qnXlIeKW.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { F as LoaderCircle, O as Moon, P as LockKeyhole, St as ArrowRight, W as FingerprintPattern, X as EyeOff, Y as Eye, d as ShieldCheck, ft as Check, j as Mail, l as Sun, ot as CircleCheck, t as X, wt as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as parseSignInIdentifier } from "./sign-in-identifier-BaODD5sC.mjs";
import { t as supabase } from "./client-D5MKdwts.mjs";
import { t as createLovableAuth } from "../_libs/lovable.dev__cloud-auth-js.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/auth-97Uz9JNL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var signInWithUsername = createServerFn({ method: "POST" }).inputValidator((d) => objectType({
	username: stringType().trim().min(3).max(30),
	password: stringType().min(1).max(200)
}).parse(d)).handler(createSsrRpc("47dc212d3e74fec5db16ccb581eb0f8bae703323c974dd9c433581cf0531c233"));
var requestPasswordRecovery = createServerFn({ method: "POST" }).inputValidator((d) => objectType({ identifier: stringType().trim().min(1).max(255) }).parse(d)).handler(createSsrRpc("91247357b652c8fcbfa9f9cc04c7d41f61c85e75a01dd6f6730f3594d70e4d2e"));
function loginStepAction(step) {
	if (step === "identifier") return "continue";
	if (step === "password") return "authenticate";
	return "open-workspace";
}
/** Bound pending login requests without claiming authentication succeeded. */
async function loginRequest(request, timeoutMs = 3e4) {
	let timer;
	try {
		return await Promise.race([Promise.resolve(request), new Promise((_, reject) => {
			timer = setTimeout(() => reject(/* @__PURE__ */ new Error("The request took too long. Please try again.")), timeoutMs);
		})]);
	} finally {
		if (timer !== void 0) clearTimeout(timer);
	}
}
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
var hbl_corporate_brochure_jpg_asset_default = {
	version: 1,
	asset_id: "15af0512-fd28-48bd-aa55-edc10e246968",
	project_id: "7dc2fda9-8481-4a39-8a5b-00318a1132c0",
	url: "/__l5e/assets-v1/15af0512-fd28-48bd-aa55-edc10e246968/hbl-corporate-brochure.jpg",
	r2_key: "a/v1/7dc2fda9-8481-4a39-8a5b-00318a1132c0/15af0512-fd28-48bd-aa55-edc10e246968/hbl-corporate-brochure.jpg",
	original_filename: "hbl-corporate-brochure.jpg",
	size: 502426,
	content_type: "image/jpeg",
	created_at: "2026-12-31T12:31:52Z"
};
var hbl_wordmark_png_asset_default = {
	version: 1,
	asset_id: "19ddce4b-8f76-45e0-96f2-02052d2c5a0f",
	project_id: "7dc2fda9-8481-4a39-8a5b-00318a1132c0",
	url: "/__l5e/assets-v1/19ddce4b-8f76-45e0-96f2-02052d2c5a0f/hbl-wordmark.png",
	r2_key: "a/v1/7dc2fda9-8481-4a39-8a5b-00318a1132c0/19ddce4b-8f76-45e0-96f2-02052d2c5a0f/hbl-wordmark.png",
	original_filename: "hbl-wordmark.png",
	size: 9298,
	content_type: "image/png",
	created_at: "2026-12-31T14:02:44Z"
};
var brochureUrl = `https://pixel-perfect-match-7626.lovable.app${hbl_corporate_brochure_jpg_asset_default.url}`;
var wordmarkUrl = `https://pixel-perfect-match-7626.lovable.app${hbl_wordmark_png_asset_default.url}`;
function AuthPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("sign-in");
	const [darkAppearance, setDarkAppearance] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)("identifier");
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
		setStep("identifier");
		setErrorMessage("");
		setNotice("");
		setPassword("");
		setShowPassword(false);
		setCapsLock(false);
	}
	async function submit(event) {
		event.preventDefault();
		setErrorMessage("");
		setNotice("");
		if (mode === "sign-in") {
			const action = loginStepAction(step);
			if (action === "open-workspace") {
				await navigate({ to: "/dashboard" });
				return;
			}
			if (action === "continue") {
				if (!parseSignInIdentifier(email)) {
					setErrorMessage("Enter a valid email or username.");
					return;
				}
				setStep("password");
				return;
			}
		}
		setLoading(true);
		try {
			if (mode === "forgot") {
				await loginRequest(recovery({ data: { identifier: email.trim() } }));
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
					const r = await loginRequest(usernameSignIn({ data: {
						username: id.username,
						password
					} }));
					if (!r.ok) throw new Error("Invalid login credentials");
					const { error } = await loginRequest(supabase.auth.setSession({
						access_token: r.access_token,
						refresh_token: r.refresh_token
					}));
					if (error) throw error;
				} else {
					const { error } = await loginRequest(supabase.auth.signInWithPassword({
						email: email.trim(),
						password
					}));
					if (error) throw error;
				}
			}
			if (mode === "sign-in") setStep("success");
			else await navigate({ to: "/dashboard" });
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
		className: "hbl-login grid min-h-svh bg-auth-surface text-foreground",
		"data-appearance": darkAppearance ? "dark" : "light",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-col px-5 py-6 sm:px-8 lg:px-8 lg:py-7",
			"data-testid": "login-left",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: wordmarkUrl,
							alt: "HBL",
							width: 1456,
							height: 415,
							className: "hbl-wordmark"
						}) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						className: "hbl-theme shrink-0 rounded-full",
						onClick: () => setDarkAppearance(!darkAppearance),
						"aria-label": darkAppearance ? "Switch to light mode" : "Switch to dark mode",
						"aria-pressed": darkAppearance,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hbl-theme-knob",
							children: darkAppearance ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" })
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "soft-enter mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-8 lg:py-10",
					"aria-labelledby": "auth-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hbl-auth-card rounded-[3.5rem] px-6 py-8 sm:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hbl-segment mb-8 grid grid-cols-2 rounded-full p-1.5",
								role: "group",
								"aria-label": "Account access",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									className: "hbl-segment-button rounded-full text-xs",
									"aria-pressed": mode !== "forgot",
									disabled: loading,
									onClick: () => changeMode("sign-in"),
									children: "Sign in"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									className: "hbl-segment-button rounded-full text-xs",
									"aria-pressed": mode === "forgot",
									disabled: loading,
									onClick: () => changeMode("forgot"),
									children: "Forgot password"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hbl-orbit mx-auto mb-6",
								"data-step": mode === "sign-in" ? step : "identifier",
								"data-testid": "login-ring",
								"data-result": mode !== "sign-in" ? "neutral" : loading ? "pending" : errorMessage ? "failure" : step === "success" ? "success" : "neutral",
								role: "img",
								"aria-label": mode !== "sign-in" ? "Account access" : loading ? "Sign-in pending" : errorMessage ? "Sign-in failed" : step === "success" ? "Sign-in successful" : "Sign-in progress",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									className: "hbl-orbit-progress",
									viewBox: "0 0 140 140",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "70",
										cy: "70",
										r: "64"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hbl-security flex items-center justify-center rounded-full",
									children: step === "success" && mode === "sign-in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "size-10",
										strokeWidth: 1.6
									}) : errorMessage && mode === "sign-in" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
										className: "size-10",
										strokeWidth: 1.6
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, {
										className: "size-10",
										strokeWidth: 1.4
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								id: "auth-title",
								className: "text-center font-display text-[28px] font-bold tracking-tight",
								children: mode === "sign-in" ? step === "success" ? "You’re in" : "Welcome back" : mode === "sign-up" ? "Create your account." : "Forgot your password?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-sm leading-6 text-muted-foreground",
								children: mode === "sign-in" ? step === "success" ? "Click to Sign in securely" : "Sign in to your Asset web portal" : mode === "sign-up" ? "Start with your name and work email." : "Enter your SAP code (username) or account email to receive a recovery link."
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
								className: "mt-6 space-y-5",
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
											className: "mt-2 h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface",
											placeholder: "Your full name",
											value: fullName,
											onChange: (e) => setFullName(e.target.value),
											minLength: 2,
											maxLength: 100,
											required: true,
											autoComplete: "name"
										})] }),
										(mode !== "sign-in" || step === "identifier") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "soft-enter",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "email",
												children: mode === "sign-in" ? "Email or username" : mode === "forgot" ? "SAP code (username) or email" : "Email address"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative mt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "absolute left-3.5 top-4 size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "email",
													className: "h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface pl-10",
													placeholder: mode === "sign-in" ? "you@company.com or username" : mode === "forgot" ? "0056, username or you@company.com" : "you@company.com",
													type: mode === "sign-up" ? "email" : "text",
													value: email,
													onChange: (e) => {
														setEmail(e.target.value);
														setErrorMessage("");
													},
													maxLength: 255,
													required: true,
													autoComplete: mode === "sign-up" ? "email" : "username",
													spellCheck: false,
													autoCapitalize: "none"
												})]
											})]
										}),
										mode !== "forgot" && (mode !== "sign-in" || step === "password") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "soft-enter",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex items-center justify-between gap-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
														htmlFor: "password",
														children: "Password"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "relative mt-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "absolute left-3.5 top-4 size-4 text-muted-foreground" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
															id: "password",
															className: "h-12 hbl-recessed rounded-full border-auth-border bg-auth-surface pl-10 pr-12",
															placeholder: mode === "sign-up" ? "At least 8 characters" : "Enter your password",
															type: showPassword ? "text" : "password",
															value: password,
															onChange: (e) => {
																setPassword(e.target.value);
																setErrorMessage("");
															},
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
											]
										}),
										mode === "sign-in" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "hbl-dots flex items-center justify-center gap-2",
											"aria-label": `Sign-in step ${step === "identifier" ? 1 : step === "password" ? 2 : 3} of 3`,
											children: [
												"identifier",
												"password",
												"success"
											].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "data-active": step === value }, value))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex justify-center pt-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "icon",
												className: "hbl-arrow relative rounded-full",
												"data-login": mode === "sign-in",
												"aria-label": mode === "sign-in" ? step === "identifier" ? "Continue to password" : step === "password" ? "Sign in" : "Open workspace" : mode === "forgot" ? "Send recovery link" : "Create account",
												title: mode === "sign-in" ? step === "identifier" ? "Continue to password" : step === "password" ? "Sign in" : "Open workspace" : "Send recovery link",
												disabled: loading,
												children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
													className: "size-6 animate-spin",
													"aria-label": "Signing in"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [mode === "sign-in" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "hbl-arrow-label",
													"aria-hidden": "true",
													children: step === "success" ? "Sign in" : "Login"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-6" })] })
											})
										}),
										mode === "sign-in" && step === "password" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												type: "button",
												variant: "link",
												className: "h-auto p-0 text-xs text-muted-foreground",
												onClick: () => {
													setStep("identifier");
													setErrorMessage("");
													setPassword("");
												},
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3" }), "Change email or username"]
											})
										})
									]
								})
							}),
							mode !== "forgot" && step !== "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "my-6 flex items-center gap-4 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-auth-border" }),
									"or continue with",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-auth-border" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "lg",
								className: "hbl-google h-12 w-full gap-2.5 rounded-full px-3",
								onClick: signInGoogle,
								disabled: loading,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									"aria-hidden": "true",
									width: "18",
									height: "18",
									viewBox: "0 0 24 24",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											fill: "#4285F4",
											d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											fill: "#34A853",
											d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											fill: "#FBBC05",
											d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											fill: "#EA4335",
											d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
										})
									]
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
							}) : null
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-auth-border pt-5 text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 HBL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5" }), "Secure workspace access"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "hbl-brochure min-w-0 p-5 sm:p-8 lg:p-8",
			"aria-label": "HBL corporate brochure",
			"data-testid": "login-right",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "hbl-brochure-frame relative overflow-hidden rounded-3xl",
				"data-testid": "brochure-frame",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: brochureUrl,
					alt: "HBL corporate brochure featuring aviation, data centres, telecommunications, energy, rail and defence applications",
					width: 1389,
					height: 768,
					fetchPriority: "high",
					className: "absolute inset-0 h-full w-full object-contain"
				})
			})
		})]
	});
}
//#endregion
export { AuthPage as component };
