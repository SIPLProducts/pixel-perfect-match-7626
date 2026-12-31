import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./createServerFn-CgowwrJG.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { P as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./button-hDCtgy_2.mjs";
import { n as Label, r as useServerFn, t as Input } from "./label-qnXlIeKW.mjs";
import { t as breakdownSchema } from "./breakdown-schema-Cb0Xqi4c.mjs";
import { t as createSsrRpc } from "./createSsrRpc-dIqBzviY.mjs";
import { t as Route } from "./a._token-Ccl3Z5xL.mjs";
import { Ct as ArrowLeft, F as LoaderCircle, W as FileText, at as CircleCheck, gt as Building2, it as CircleDollarSign, m as Settings2, mt as CalendarDays, n as Wrench, pt as Camera, q as Factory } from "../_libs/lucide-react.mjs";
import { a as DialogHeader, n as DialogContent, o as DialogTitle, r as DialogDescription, s as Textarea, t as Dialog } from "./textarea-CUUC2tdu.mjs";
import { t as PublicAssetError } from "./a._token-mLw_w7Jq.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/a._token-C_ZLbBid.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var submitBreakdown = createServerFn({ method: "POST" }).inputValidator((input) => {
	if (!(input instanceof FormData)) throw new Error("Invalid report");
	return input;
}).handler(createSsrRpc("73c44c1f35269a06154f451198e59b32fff445aa0a2d2dd9d1bd06d71483bbc5"));
function PublicAssetPage() {
	const asset = Route.useLoaderData();
	const { token } = Route.useParams();
	const [choiceOpen, setChoiceOpen] = (0, import_react.useState)(true);
	const [mode, setMode] = (0, import_react.useState)("details");
	const [photoPreview, setPhotoPreview] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [requestId, setRequestId] = (0, import_react.useState)(null);
	const submit = useServerFn(submitBreakdown);
	async function onSubmit(event) {
		event.preventDefault();
		const form = new FormData(event.currentTarget);
		form.set("token", token);
		const result = breakdownSchema.safeParse({
			token,
			title: form.get("title"),
			details: form.get("details")
		});
		if (!result.success) {
			setError(result.error.issues[0]?.message ?? "Check the report details");
			return;
		}
		const photo = form.get("photo");
		if (!(photo instanceof File) || photo.size === 0) {
			setError("Add a photo of the breakdown");
			return;
		}
		if (photo.size > 5242880) {
			setError("Choose a photo smaller than 5 MB");
			return;
		}
		setBusy(true);
		setError("");
		try {
			const saved = await submit({ data: form });
			setRequestId(saved.requestId);
		} catch (e) {
			setError(e instanceof Error ? e.message : "Report could not be saved. Please retry");
		} finally {
			setBusy(false);
		}
	}
	if (!asset) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicAssetError, {});
	const details = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "divide-y divide-border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: Building2,
				label: "Organization",
				value: asset.company || "Registered customer"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: Factory,
				label: "Plant code",
				value: asset.plant || "—"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: CircleDollarSign,
				label: "Cost center",
				value: asset.cost_center || "—"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: Settings2,
				label: "Equipment",
				value: asset.equipment_model || "—"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
				icon: CalendarDays,
				label: "Acquisition date",
				value: formatDate(asset.acquisition_date)
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "app-backdrop min-h-screen px-3 py-5 sm:px-4 sm:py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto w-full max-w-lg space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-3 px-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-10 shrink-0 place-items-center rounded-lg bg-primary font-display font-bold text-primary-foreground shadow-brand",
						children: "A"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-display font-bold leading-tight",
							children: "HBL Asset360"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Asset digital profile"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-primary p-5 text-primary-foreground shadow-brand sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-semibold uppercase tracking-wider opacity-80",
								children: "Asset summary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-background px-2.5 py-1 text-[11px] font-bold text-success",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), "Registered"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 break-words font-display text-xl font-bold leading-snug sm:text-2xl",
							children: asset.asset_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-80",
								children: "Asset Code"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-md bg-primary-foreground/15 px-2 py-0.5 font-mono font-semibold",
								children: asset.asset_id
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-md sm:p-6",
					children: requestId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-6 text-center",
						role: "status",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mx-auto size-10 text-success" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-xl font-bold",
								children: "Service request submitted"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: "Your breakdown report and photo have been sent to the asset’s service team."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 break-all font-mono text-xs",
								children: ["Reference: ", requestId]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								className: "mt-5",
								onClick: () => {
									setRequestId(null);
									setMode("details");
									setPhotoPreview(null);
								},
								children: "Asset details"
							})
						]
					}) : mode === "breakdown" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "ghost",
								className: "-ml-2",
								disabled: busy,
								onClick: () => setMode("details"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Asset details"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-xl font-bold",
								children: "Log service / breakdown"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "breakdown-title",
									children: "Breakdown summary"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "breakdown-title",
									name: "title",
									placeholder: "e.g. Equipment will not start",
									required: true,
									minLength: 3,
									maxLength: 160,
									disabled: busy
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "breakdown-details",
									children: "Breakdown details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "breakdown-details",
									name: "details",
									placeholder: "Describe the fault and what happened",
									rows: 5,
									required: true,
									minLength: 10,
									maxLength: 2e3,
									disabled: busy
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "breakdown-photo",
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-4" }), "Breakdown photo"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "breakdown-photo",
										name: "photo",
										type: "file",
										accept: "image/jpeg,image/png,image/webp",
										required: true,
										disabled: busy,
										onChange: (e) => {
											const file = e.target.files?.[0];
											setError("");
											if (photoPreview) URL.revokeObjectURL(photoPreview);
											setPhotoPreview(null);
											if (file) if (file.size > 5242880) {
												e.target.value = "";
												setError("Choose a photo smaller than 5 MB");
											} else setPhotoPreview(URL.createObjectURL(file));
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "JPEG, PNG or WebP · Up to 5 MB"
									}),
									photoPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: photoPreview,
										alt: "Selected breakdown photo",
										className: "max-h-60 w-full rounded-lg object-contain bg-muted"
									})
								]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "text-sm text-destructive",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								className: "w-full",
								disabled: busy,
								children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4" }), busy ? "Submitting…" : "Submit service request"]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Asset details"
						}),
						details,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "lg",
							className: "mt-5 w-full shadow-brand",
							onClick: () => {
								setMode("breakdown");
								setError("");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4" }), "Log service / breakdown"]
						})
					] })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: choiceOpen,
			onOpenChange: setChoiceOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Asset digital profile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
					asset.asset_name,
					" · ",
					asset.asset_id
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "outline",
						onClick: () => {
							setMode("details");
							setChoiceOpen(false);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-5" }), "View asset details"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						onClick: () => {
							setMode("breakdown");
							setError("");
							setChoiceOpen(false);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-5" }), "Log service / breakdown"]
					})]
				})]
			})
		})]
	});
}
function formatDate(value) {
	if (!value) return "—";
	const date = /* @__PURE__ */ new Date(`${value}T00:00:00`);
	return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
}
function Info({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 place-items-center rounded-lg bg-primary/10 text-primary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `break-words text-sm font-semibold sm:text-right ${value === "—" ? "text-muted-foreground" : ""}`,
				children: value === "—" ? "Not recorded" : value
			})]
		})]
	});
}
//#endregion
export { PublicAssetPage as component };
