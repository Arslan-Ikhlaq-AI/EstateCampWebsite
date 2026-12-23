import { n as Input, t as Field } from "./FormControls-RbC4MC0M.js";
import { a as createLucideIcon, i as buttonVariants, n as BrandMark, o as cn, r as BrandWordmark } from "./BrandLogo-lTVbnyTO.js";
import { r as CalendarCheck, t as ScoutMark } from "./ScoutMark-CDyceshe.js";
import { f as __toESM, l as require_react, n as Head_default, o as useForm, r as Link_default, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { n as Eye, r as BellRing, t as LockKeyhole } from "./lock-keyhole-C4ElfaI7.js";
import { t as LoaderCircle } from "./loader-circle-DGQqWAPU.js";
// node_modules/lucide-react/dist/esm/icons/eye-off.mjs
var __iconData$1 = {
	name: "eye-off",
	size: 24,
	node: [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
			key: "sschsj"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
__iconData$1.node;
var EyeOff = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/workflow.mjs
var __iconData = {
	name: "workflow",
	size: 24,
	node: [
		["rect", {
			width: "8",
			height: "8",
			x: "3",
			y: "3",
			rx: "2",
			key: "by2w9f"
		}],
		["path", {
			d: "M7 11v4a2 2 0 0 0 2 2h4",
			key: "xkn7yn"
		}],
		["rect", {
			width: "8",
			height: "8",
			x: "13",
			y: "13",
			rx: "2",
			key: "1cgmvn"
		}]
	]
};
__iconData.node;
var Workflow = createLucideIcon(__iconData);
// resources/js/Pages/Admin/Login.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var HIGHLIGHTS = [
	{
		icon: BellRing,
		title: "Every request, the moment it lands",
		text: "The team is emailed as soon as someone books a demo."
	},
	{
		icon: Workflow,
		title: "One pipeline from new to won",
		text: "Move each lead along, book the demo, and keep notes for the team."
	},
	{
		icon: CalendarCheck,
		title: "Nothing slips",
		text: "Unread requests, upcoming demos and the full history in one place."
	}
];
/**
* Signing in to the admin panel: the form on the left, what the panel is
* for on the right.
*/
function Login() {
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const form = useForm({
		email: "",
		password: "",
		remember: true
	});
	const submit = (event) => {
		event.preventDefault();
		form.post(route("admin.login.store"), { onFinish: () => form.reset("password") });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid min-h-dvh bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, {
				title: "Sign in · Admin",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
					name: "robots",
					content: "noindex, nofollow"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex flex-col px-6 py-8 sm:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
						href: route("home"),
						className: "group/brand flex w-fit items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "size-10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandWordmark, { className: "text-2xl" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 place-items-center rounded-2xl bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-6 font-display text-[1.75rem] font-bold tracking-tight text-brand-navy",
								children: "Sign in to the admin panel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-slate-500",
								children: "Follow up demo requests and manage the website’s emails."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submit,
								noValidate: true,
								className: "mt-8 flex flex-col gap-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "email",
										label: "Email",
										error: form.errors.email,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "email",
											type: "email",
											autoComplete: "username",
											autoFocus: true,
											value: form.data.email,
											onChange: (event) => form.setData("email", event.target.value),
											error: form.errors.email,
											className: "h-11"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "password",
										label: "Password",
										error: form.errors.password,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "password",
												type: showPassword ? "text" : "password",
												autoComplete: "current-password",
												value: form.data.password,
												onChange: (event) => form.setData("password", event.target.value),
												error: form.errors.password,
												className: "h-11 pe-11"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowPassword((shown) => !shown),
												className: "absolute inset-y-0 end-0 grid w-11 place-items-center rounded-e-lg text-slate-400 transition hover:text-slate-600 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
												children: [showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "sr-only",
													children: showPassword ? "Hide password" : "Show password"
												})]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex w-fit cursor-pointer items-center gap-2.5 text-sm text-slate-600",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: form.data.remember,
											onChange: (event) => form.setData("remember", event.target.checked),
											className: "size-4 rounded border-slate-300 accent-brand-blue"
										}), "Keep me signed in on this device"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: form.processing,
										className: cn(buttonVariants({
											variant: "brand",
											size: "lg"
										}), "mt-1 w-full"),
										children: [form.processing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), form.processing ? "Signing in…" : "Sign in"]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-8 text-sm text-pretty text-slate-500",
								children: "No account yet? Ask whoever runs the website to add you."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-slate-400",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" EstateCamp"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "relative isolate hidden flex-col justify-between overflow-hidden bg-linear-to-br from-brand-royal via-[#2149bb] to-brand-blue p-12 text-white lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -top-32 -right-32 -z-10 size-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.45),transparent)] motion-safe:animate-drift"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -bottom-40 -left-24 -z-10 size-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.2),transparent)] motion-safe:animate-drift-slow"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute inset-0 -z-10 bg-grain opacity-[0.07] mix-blend-overlay"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoutMark, { className: "size-12 rounded-2xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-4xl leading-tight font-bold tracking-tight text-balance",
							children: [
								"Every demo request,",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-serif text-[1.12em] font-normal tracking-normal text-brand-sun italic",
									children: "followed up"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-10 flex flex-col gap-6",
							children: HIGHLIGHTS.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-cyan ring-1 ring-white/15",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4.5" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block text-sm text-pretty text-white/65",
									children: text
								})] })]
							}, title))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-white/50",
						children: "EstateCamp · Property & camp management"
					})
				]
			})
		]
	});
}
export { Login as default };
