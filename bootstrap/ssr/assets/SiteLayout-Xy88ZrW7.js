import { f as __toESM, l as require_react, o as useForm, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { a as createLucideIcon, i as buttonVariants, o as cn, t as BrandLogo } from "./BrandLogo-lTVbnyTO.js";
import { r as ArrowRight, t as Sparkles } from "./sparkles-BGbsAg9C.js";
import { r as CalendarCheck, t as ScoutMark } from "./ScoutMark-CDyceshe.js";
import { i as CircleCheck, n as Menu, r as CircleExclamationPoint, t as X } from "./x-D34mG2MY.js";
import { t as LoaderCircle } from "./loader-circle-DGQqWAPU.js";
// node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
var __iconData$5 = {
	name: "arrow-up",
	size: 24,
	node: [["path", {
		d: "m5 12 7-7 7 7",
		key: "hav0vg"
	}], ["path", {
		d: "M12 19V5",
		key: "x0mq9r"
	}]]
};
__iconData$5.node;
var ArrowUp = createLucideIcon(__iconData$5);
// node_modules/lucide-react/dist/esm/icons/bed-double.mjs
var __iconData$4 = {
	name: "bed-double",
	size: 24,
	node: [
		["path", {
			d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",
			key: "1k78r4"
		}],
		["path", {
			d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",
			key: "fb3tl2"
		}],
		["path", {
			d: "M12 4v6",
			key: "1dcgq2"
		}],
		["path", {
			d: "M2 18h20",
			key: "ajqnye"
		}]
	]
};
__iconData$4.node;
var BedDouble = createLucideIcon(__iconData$4);
// node_modules/lucide-react/dist/esm/icons/gift.mjs
var __iconData$3 = {
	name: "gift",
	size: 24,
	node: [
		["path", {
			d: "M12 7v14",
			key: "1akyts"
		}],
		["path", {
			d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",
			key: "1sqzm4"
		}],
		["path", {
			d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",
			key: "kc0143"
		}],
		["rect", {
			x: "3",
			y: "7",
			width: "18",
			height: "4",
			rx: "1",
			key: "1hberx"
		}]
	]
};
__iconData$3.node;
var Gift = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/messages-square.mjs
var __iconData$2 = {
	name: "messages-square",
	size: 24,
	node: [["path", {
		d: "M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
		key: "1n2ejm"
	}], ["path", {
		d: "M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1",
		key: "1qfcsi"
	}]]
};
__iconData$2.node;
var MessagesSquare = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/play.mjs
var __iconData$1 = {
	name: "play",
	size: 24,
	node: [["path", {
		d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
		key: "10ikf1"
	}]]
};
__iconData$1.node;
var Play = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
__iconData.node;
var Plus = createLucideIcon(__iconData);
// resources/js/Components/DemoRequest.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ROOMS = [
	{
		value: "up_to_1000",
		label: "Up to 1000"
	},
	{
		value: "1001_to_5000",
		label: "1001–5000"
	},
	{
		value: "5001_to_10000",
		label: "5001–10000"
	},
	{
		value: "over_10000",
		label: "Over 10000"
	}
];
var PROMISES = [
	{
		icon: CalendarCheck,
		title: "A walk through the whole app",
		text: "Rooms, contracts, cheques, quotations and payments, shown on a company like yours."
	},
	{
		icon: Sparkles,
		title: "ECScout AI on your questions",
		text: "See the assistant answer, analyse and prepare the paperwork."
	},
	{
		icon: MessagesSquare,
		title: "Answers on setting up",
		text: "Bring your questions on pricing, your team and moving your records in."
	}
];
var DemoRequestContext = (0, import_react.createContext)({ open: () => {} });
/**
* Opens the "Book a demo" form from anywhere inside the site layout.
*/
function useDemoRequest() {
	return (0, import_react.useContext)(DemoRequestContext);
}
/**
* The "Book a demo" form for the pages it wraps, with the way to open it.
*/
function DemoRequestProvider({ children }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const open = (0, import_react.useCallback)(() => setIsOpen(true), []);
	const value = (0, import_react.useMemo)(() => ({ open }), [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DemoRequestContext, {
		value,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoRequestDialog, {
			open: isOpen,
			onClose: () => setIsOpen(false)
		})]
	});
}
function TextField({ id, label, error, optional = false, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: id,
				className: "flex items-baseline justify-between text-sm font-medium text-slate-700",
				children: [label, optional && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-normal text-slate-400",
					children: "Optional"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				"aria-invalid": error ? true : void 0,
				"aria-describedby": error ? `${id}-error` : void 0,
				className: "h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15 aria-invalid:border-rose-400 aria-invalid:focus:ring-rose-500/15",
				...props
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				className: "text-[0.8125rem] text-rose-600",
				children: error
			})
		]
	});
}
function SentMessage({ name, email, onClose }) {
	const { appLinks } = usePage().props;
	const firstName = name.trim().split(/\s+/)[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center px-2 py-10 text-center motion-safe:animate-tour-page sm:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-16 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 ring-8 ring-emerald-500/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-8" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-6 font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl",
				children: [
					"Thank you, ",
					firstName,
					"!"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 max-w-sm text-pretty text-slate-600",
				children: [
					"Your request is with our team. We will contact you at ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold text-slate-800",
						children: email
					}),
					" to arrange your demo."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					className: cn(buttonVariants({
						variant: "outline",
						size: "lg"
					}), "rounded-full"),
					children: "Done"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: appLinks.getStarted,
					className: cn(buttonVariants({
						variant: "brand",
						size: "lg"
					}), "group rounded-full"),
					children: ["Start using EstateCamp now", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "transition-transform group-hover:translate-x-0.5" })]
				})]
			})
		]
	});
}
/**
* The "Book a demo" form, in a dialog: who is asking, how to reach them and
* how many rooms they run. It is saved for the team to follow up in the
* admin panel, and emailed to them. Built on the native dialog, so focus,
* Escape and the backdrop come from the browser.
*/
function DemoRequestDialog({ open, onClose }) {
	const { appLinks } = usePage().props;
	const dialogRef = (0, import_react.useRef)(null);
	const id = (0, import_react.useId)();
	const [isSent, setIsSent] = (0, import_react.useState)(false);
	const form = useForm({
		name: "",
		email: "",
		phone: "",
		company: "",
		rooms: "",
		message: "",
		website: ""
	});
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	}, [open]);
	const handleClose = () => {
		onClose();
		if (isSent) {
			setIsSent(false);
			form.reset();
		}
	};
	const submit = (event) => {
		event.preventDefault();
		form.post(route("demo-requests.store"), {
			preserveScroll: true,
			preserveState: true,
			onSuccess: () => setIsSent(true)
		});
	};
	const change = (name, value) => {
		form.setData(name, value);
		form.clearErrors(name, "form");
	};
	const fieldProps = (name) => ({
		id: `${id}-${name}`,
		name,
		value: form.data[name],
		error: form.errors[name],
		onChange: (event) => change(name, event.target.value)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
		ref: dialogRef,
		"aria-labelledby": `${id}-title`,
		onClose: handleClose,
		onClick: (event) => event.target === event.currentTarget && dialogRef.current.close(),
		className: "m-auto max-h-none w-[min(60rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/45 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl ring-1 ring-brand-navy/10 md:grid-cols-[21rem_minmax(0,1fr)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "relative isolate hidden flex-col overflow-hidden bg-linear-to-br from-brand-royal via-[#2149bb] to-brand-blue p-8 text-white md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.45),transparent)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(245_180_21/0.22),transparent)]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoutMark, { className: "size-11 rounded-2xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 font-display text-2xl leading-tight font-bold tracking-tight",
						children: [
							"See EstateCamp run",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-serif text-[1.15em] font-normal tracking-normal text-brand-sun italic",
								children: "your camps"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 flex flex-col gap-6",
						children: PROMISES.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-cyan ring-1 ring-white/15",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-[0.9375rem] font-semibold",
								children: title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-0.5 block text-sm text-pretty text-white/65",
								children: text
							})] })]
						}, title))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-auto pt-10 text-sm text-white/60",
						children: [
							"Already with us?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: appLinks.login,
								className: "font-semibold text-white underline-offset-4 hover:underline",
								children: "Log in"
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative p-5 sm:p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => dialogRef.current.close(),
					className: "absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Close"
					})]
				}), isSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SentMessage, {
					name: form.data.name,
					email: form.data.email,
					onClose: () => dialogRef.current.close()
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					noValidate: true,
					className: "flex flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pe-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: `${id}-title`,
								className: "font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-[1.75rem]",
								children: "Book a demo"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-pretty text-slate-600",
								children: "Tell us a little about your company, and our team will contact you to arrange a time."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Full name",
									autoComplete: "name",
									required: true,
									maxLength: 120,
									...fieldProps("name")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Company",
									autoComplete: "organization",
									required: true,
									maxLength: 160,
									...fieldProps("company")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Work email",
									type: "email",
									autoComplete: "email",
									required: true,
									maxLength: 190,
									...fieldProps("email")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
									label: "Phone",
									type: "tel",
									autoComplete: "tel",
									required: true,
									placeholder: "+971 50 123 4567",
									maxLength: 40,
									...fieldProps("phone")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
							"aria-describedby": form.errors.rooms ? `${id}-rooms-error` : void 0,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium text-slate-700",
									children: "Rooms you manage"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4",
									children: ROOMS.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "radio",
											name: "rooms",
											value: option.value,
											checked: form.data.rooms === option.value,
											onChange: () => change("rooms", option.value),
											className: "peer sr-only"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[0.9375rem] font-medium text-slate-600 shadow-xs transition peer-checked:border-brand-cyan peer-checked:bg-brand-cyan/8 peer-checked:font-semibold peer-checked:text-brand-navy peer-checked:ring-4 peer-checked:ring-brand-cyan/12 peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50 hover:border-slate-300",
											children: option.label
										})]
									}, option.value))
								}),
								form.errors.rooms && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									id: `${id}-rooms-error`,
									className: "mt-1.5 text-[0.8125rem] text-rose-600",
									children: form.errors.rooms
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: `${id}-message`,
									className: "flex items-baseline justify-between text-sm font-medium text-slate-700",
									children: ["What would you like to see?", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-normal text-slate-400",
										children: "Optional"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: `${id}-message`,
									name: "message",
									rows: 3,
									maxLength: 2e3,
									value: form.data.message,
									onChange: (event) => change("message", event.target.value),
									"aria-invalid": form.errors.message ? true : void 0,
									placeholder: "For example: we run three labour camps and collect most rent by cheque.",
									className: "resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15"
								}),
								form.errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[0.8125rem] text-rose-600",
									children: form.errors.message
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-hidden": "true",
							className: "absolute -left-[9999px] size-px overflow-hidden",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: `${id}-website`,
								children: "Website"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: `${id}-website`,
								name: "website",
								tabIndex: -1,
								autoComplete: "off",
								value: form.data.website,
								onChange: (event) => form.setData("website", event.target.value)
							})]
						}),
						form.errors.form && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "alert",
							className: "flex items-start gap-2.5 rounded-xl bg-rose-50 px-3.5 py-3 text-sm text-rose-700 ring-1 ring-rose-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleExclamationPoint, { className: "mt-0.5 size-4 shrink-0" }), form.errors.form]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col-reverse items-center gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs text-pretty text-slate-500 sm:text-start",
								children: "We only use these details to contact you about EstateCamp."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: form.processing,
								className: cn(buttonVariants({
									variant: "brand",
									size: "lg"
								}), "group w-full shrink-0 rounded-full sm:w-auto"),
								children: [form.processing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, {}), form.processing ? "Sending…" : "Request a demo"]
							})]
						})
					]
				})]
			})]
		})
	});
}
// resources/js/Components/HeroHeadline.jsx
/** What the headline's last word cycles through, after "for". */
var WORDS = [
	"camps",
	"properties",
	"contracts",
	"payments",
	"your team"
];
var ROTATE_MS = 2600;
/** A headline's accent: the serif italic with light running through it. */
var shimmerClassName = "bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-size-[200%_100%] bg-clip-text pe-[0.08em] font-serif text-[1.08em] font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer";
/**
* One word of a headline, rising out of a blur `delay` ms after it starts
* playing.
*/
function Word({ delay, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-block motion-safe:animate-word-in", className),
		style: { animationDelay: `${delay}ms` },
		children
	});
}
/**
* ECScout's four-pointed star, in gold, twinkling.
*/
function Sparkle({ className, delay }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "1.5 3.5 19 19",
		className: cn("absolute motion-safe:animate-twinkle", className),
		style: { animationDelay: `${delay}ms` },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
			id: "hero-sparkle",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "0",
				stopColor: "#fde9a8"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
				offset: "1",
				stopColor: "#f5b415"
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11 3.5Q11.65 12.35 20.5 13Q11.65 13.65 11 22.5Q10.35 13.65 1.5 13Q10.35 12.35 11 3.5Z",
			fill: "url(#hero-sparkle)"
		})]
	});
}
/**
* A hand-drawn gold underline, a stroke and a fainter one under it, that
* draws itself in from `delay` ms. Placed by `className` under a relative
* parent; `id` names its gradient and must be unique on the page.
*/
function DrawnUnderline({ id, delay = 0, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 300 20",
		preserveAspectRatio: "none",
		fill: "none",
		className: cn("absolute overflow-visible", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M3 15C70 6 160 3 297 9",
				pathLength: "1",
				stroke: `url(#${id})`,
				strokeWidth: "5",
				strokeLinecap: "round",
				strokeDasharray: "1",
				className: "motion-safe:animate-draw",
				style: { animationDelay: `${delay}ms` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M40 18C110 12 190 11 262 14",
				pathLength: "1",
				stroke: `url(#${id})`,
				strokeOpacity: "0.45",
				strokeWidth: "2.5",
				strokeLinecap: "round",
				strokeDasharray: "1",
				className: "motion-safe:animate-draw",
				style: { animationDelay: `${delay + 500}ms` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
				id,
				x1: "0",
				x2: "300",
				y1: "0",
				y2: "0",
				gradientUnits: "userSpaceOnUse",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#f5b415" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
					offset: "1",
					stopColor: "#f8c94a"
				})]
			}) })
		]
	});
}
/**
* "AI-powered", in the serif italic with light running through it, two gold
* stars and a hand-drawn underline that draws itself in.
*/
function AiPowered() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative inline-block whitespace-nowrap",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "bg-[linear-gradient(100deg,var(--color-brand-blue)_0%,var(--color-brand-cyan)_25%,var(--color-brand-ink)_50%,var(--color-brand-cyan)_75%,var(--color-brand-blue)_100%)] bg-[length:200%_100%] bg-clip-text pe-[0.08em] font-serif font-normal tracking-normal text-transparent italic motion-safe:animate-shimmer",
				children: "AI-powered"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkle, {
				className: "-top-[0.12em] -right-[0.3em] size-[0.36em]",
				delay: 1300
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkle, {
				className: "top-[0.05em] -left-[0.22em] size-[0.2em]",
				delay: 2100
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawnUnderline, {
				id: "hero-underline",
				delay: 900,
				className: "-bottom-[0.12em] left-[2%] h-[0.28em] w-[96%]"
			})
		]
	});
}
/**
* The headline's last word, swapped for the next every few seconds: the old
* word rises away, the new one rises in, and the space between them eases
* to the new word's width so the line stays centred. It holds still when
* motion is reduced.
*/
function RotatingWord({ words }) {
	const wordRefs = (0, import_react.useRef)([]);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [width, setWidth] = (0, import_react.useState)();
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let timer;
		const start = window.setTimeout(() => {
			timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), ROTATE_MS);
		}, 1400);
		return () => {
			window.clearTimeout(start);
			window.clearInterval(timer);
		};
	}, [words.length]);
	(0, import_react.useLayoutEffect)(() => {
		const measure = () => setWidth(wordRefs.current[index].offsetWidth);
		measure();
		window.addEventListener("resize", measure);
		return () => window.removeEventListener("resize", measure);
	}, [index]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "-mb-[0.16em] inline-grid overflow-x-visible overflow-y-clip pb-[0.16em] align-baseline transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
		style: width ? { width } : void 0,
		children: words.map((word, wordIndex) => {
			const place = (wordIndex - index + words.length) % words.length;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				ref: (element) => {
					wordRefs.current[wordIndex] = element;
				},
				className: cn("col-start-1 row-start-1 justify-self-start bg-brand-gradient bg-clip-text pe-[0.04em] whitespace-nowrap text-transparent transition-[translate,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", place === 0 && "translate-y-0 opacity-100 blur-[0px]", place === words.length - 1 && "-translate-y-[75%] opacity-0 blur-[6px]", place !== 0 && place !== words.length - 1 && "translate-y-[75%] opacity-0 blur-[6px]"),
				children: word
			}, word);
		})
	});
}
/**
* The home page's headline: "The AI-powered system for …", its words rising
* in one after another, and the last one cycling through what EstateCamp
* runs. Screen readers and search engines get it as one plain sentence.
*/
function HeroHeadline({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
		className: cn("font-display text-[2.625rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-brand-navy sm:text-[4.25rem] sm:leading-[1.05]", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "The AI-powered system for camps & properties"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"aria-hidden": "true",
				className: "block text-balance",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
						delay: 0,
						children: "The"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
						delay: 110,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiPowered, {})
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
						delay: 220,
						children: "system"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				"aria-hidden": "true",
				className: "block",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
						delay: 330,
						children: "for"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
						delay: 440,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotatingWord, { words: WORDS })
					})
				]
			})
		]
	});
}
// resources/js/lib/use-is-on-screen.js
/**
* Whether the element in `ref` is on screen, with at least `threshold` of it
* showing. False until the browser has looked, so also false on the server.
*/
function useIsOnScreen(ref, threshold = .25) {
	const [isOnScreen, setIsOnScreen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const observer = new IntersectionObserver(([entry]) => setIsOnScreen(entry.isIntersecting), { threshold });
		observer.observe(ref.current);
		return () => observer.disconnect();
	}, [ref, threshold]);
	return isOnScreen;
}
// resources/js/Components/Reveal.jsx
/**
* A part of the page whose animations wait until it is on screen and pause
* when it leaves (see `[data-playing]` in app.css). `as` picks the element,
* `threshold` how much of it must show first.
*/
function Reveal({ as: Element = "div", threshold = .2, ...props }) {
	const ref = (0, import_react.useRef)(null);
	const isOnScreen = useIsOnScreen(ref, threshold);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Element, {
		ref,
		"data-playing": isOnScreen,
		...props
	});
}
// resources/js/Components/QuestionList.jsx
/**
* Questions that open in place, one at a time; the first starts open.
* `name` groups them and must be unique on the page.
*/
function QuestionList({ questions, name = "faq" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: questions.map(({ topic, question, answer }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		name,
		open: index === 0,
		className: "group details-smooth rounded-[1.25rem] transition-colors duration-300 open:bg-linear-to-br open:from-brand-mist open:via-white open:to-white open:ring-1 open:ring-brand-cyan/20 not-open:hover:bg-slate-50",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
			className: "flex cursor-pointer list-none items-start gap-4 rounded-[1.25rem] px-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:gap-5 sm:px-5 sm:py-5 [&::-webkit-details-marker]:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase transition-colors duration-300 group-open:text-brand-ink",
					children: topic
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-1 block font-display text-[1.0625rem] font-semibold text-pretty text-slate-900",
					children: question
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition duration-300 group-open:rotate-45 group-open:bg-brand-royal group-open:text-white group-open:shadow-md group-open:shadow-brand-royal/25",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-4 pb-5 text-pretty text-slate-600 opacity-0 transition-opacity delay-100 duration-500 group-open:opacity-100 sm:ps-5 sm:pe-16",
			children: answer
		})]
	}, question)) });
}
/**
* The questions and their answers as schema.org data, for search engines
* and AI assistants.
*/
function FaqStructuredData({ questions }) {
	const data = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: questions.map(({ question, answer }) => ({
			"@type": "Question",
			name: question,
			acceptedAnswer: {
				"@type": "Answer",
				text: answer
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
		type: "application/ld+json",
		dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") }
	});
}
// resources/js/Components/VideoDialog.jsx
/**
* The address of a YouTube, Vimeo or Google Drive player that starts
* playing at `startAt` seconds (Drive's player always starts at the top).
*/
function playerUrl(embedUrl, startAt) {
	const url = new URL(embedUrl);
	if (url.hostname.endsWith("youtube-nocookie.com") || url.hostname.endsWith("youtube.com")) {
		url.searchParams.set("autoplay", "1");
		url.searchParams.set("start", String(Math.floor(startAt ?? 0)));
	} else if (url.hostname.endsWith("vimeo.com")) {
		url.searchParams.set("autoplay", "1");
		url.hash = `t=${Math.floor(startAt ?? 0)}s`;
	}
	return url.toString();
}
/**
* A video in a dialog over the page. Built on the native dialog, so focus,
* Escape and the backdrop come from the browser. A video file plays when
* opened, from `startAt` seconds when given and else from where it was
* left, and pauses when closed; an `embedUrl` (YouTube,
* Vimeo or Google Drive) plays in that site's own player, which is only
* loaded while the dialog is open.
*/
function VideoDialog({ open, onClose, label, src, poster, captions, embedUrl = null, startAt = null }) {
	const dialogRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		const video = videoRef.current;
		if (open && !dialog.open) dialog.showModal();
		if (open && video) {
			const play = () => {
				if (startAt !== null) video.currentTime = startAt;
				video.play().catch(() => {});
			};
			if (video.readyState > 0 || startAt === null) play();
			else {
				video.addEventListener("loadedmetadata", play, { once: true });
				video.load();
			}
		}
		if (!open && dialog.open) dialog.close();
	}, [open, startAt]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dialog", {
		ref: dialogRef,
		"aria-label": label,
		onClose: () => {
			videoRef.current?.pause();
			onClose();
		},
		onClick: (event) => event.target === event.currentTarget && dialogRef.current.close(),
		className: "m-auto max-h-none w-[min(72rem,calc(100vw-1.5rem))] max-w-none scale-96 overflow-visible bg-transparent p-0 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,backdrop-filter,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:scale-100 open:opacity-100 open:backdrop:bg-brand-navy/70 open:backdrop:backdrop-blur-sm starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:bg-brand-navy/0 starting:open:backdrop:backdrop-blur-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex justify-end pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => dialogRef.current.close(),
				className: "grid size-10 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm transition hover:bg-white/25 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Close"
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden rounded-[1.25rem] bg-brand-navy shadow-2xl ring-1 ring-white/10 sm:rounded-[1.75rem]",
			children: embedUrl ? open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				src: playerUrl(embedUrl, startAt),
				title: label,
				allow: "autoplay; fullscreen; picture-in-picture; encrypted-media",
				allowFullScreen: true,
				className: "block aspect-video w-full border-0"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				src,
				poster,
				controls: true,
				playsInline: true,
				preload: "none",
				className: "block aspect-video w-full",
				children: captions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("track", {
					kind: "captions",
					src: captions,
					srcLang: "en",
					label: "English"
				})
			})
		})]
	});
}
// resources/js/lib/site-navigation.js
/**
* The header's links and the footer's, in order: the home page's sections
* by their id, and the pages of their own by their address.
*/
var links = [
	{
		label: "Product",
		section: "product"
	},
	{
		label: "ECScout AI",
		section: "scout"
	},
	{
		label: "Features",
		section: "features"
	},
	{
		label: "Teams",
		section: "teams"
	},
	{
		label: "Pricing",
		page: "/pricing"
	},
	{
		label: "FAQ",
		section: "faq"
	}
];
/**
* The way to a home page section: a jump on the home page itself, and back
* to the home page from any other.
*/
function useSectionHref() {
	const isHome = usePage().component === "Home";
	return (section) => isHome ? `#${section}` : `/#${section}`;
}
/**
* The site's links with their addresses, as they work from the page in view.
*/
function useNavigation() {
	const sectionHref = useSectionHref();
	return links.map(({ label, section, page }) => ({
		label,
		section,
		href: page ?? sectionHref(section)
	}));
}
// resources/js/Components/SiteFooter.jsx
/** What the Features section covers, each a way back to it. */
var modules = [
	"Properties & rooms",
	"Contracts & clients",
	"Cheques & payments",
	"Quotations",
	"Reports & analysis",
	"Team chat"
];
var linkClassName = "text-[0.9375rem] text-slate-600 decoration-brand-cyan/50 underline-offset-4 transition-colors duration-200 hover:text-brand-navy hover:underline";
/** One titled column of the footer's links. */
function FooterColumn({ id, title, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-labelledby": id,
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id,
			className: "text-sm font-semibold text-brand-navy",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-3",
			children
		})]
	});
}
/**
* The foot of every page, on the site's pale sky: what EstateCamp is, the
* sections and modules to jump back to, the ways into the app and who to
* write to, then the small print and a way back to the top.
*/
function SiteFooter() {
	const { appLinks, contactEmails } = usePage().props;
	const demoRequest = useDemoRequest();
	const navigation = useNavigation();
	const sectionHref = useSectionHref();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-brand-cyan/15 bg-brand-mist/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,0.85fr))_minmax(0,1.15fr)] lg:gap-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 max-w-sm md:col-span-4 lg:col-span-1 lg:max-w-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
								tagline: false,
								className: "gap-2.5 [&_img]:size-10 [&>span]:text-2xl"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-pretty text-slate-600",
								children: "Software for camps, staff housing and property teams. Rooms, contracts, cheques and payments in one place."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 font-serif text-lg text-brand-ink italic",
								children: "Made for the people who keep camps running."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterColumn, {
						id: "footer-product",
						title: "Product",
						children: navigation.map(({ label, href }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href,
							className: linkClassName,
							children: label === "Product" ? "Product tour" : label
						}) }, href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterColumn, {
						id: "footer-modules",
						title: "Modules",
						children: modules.map((module) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: sectionHref("features"),
							className: linkClassName,
							children: module
						}) }, module))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FooterColumn, {
						id: "footer-start",
						title: "Get started",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-haspopup": "dialog",
								onClick: demoRequest.open,
								className: linkClassName,
								children: "Book a demo"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: appLinks.getStarted,
								className: linkClassName,
								children: "Set up your company"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: appLinks.login,
								className: linkClassName,
								children: "Log in"
							}) })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FooterColumn, {
						id: "footer-contact",
						title: "Contact",
						className: "col-span-2 md:col-span-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-slate-500",
							children: "Sales and general"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${contactEmails.contact}`,
							className: linkClassName,
							children: contactEmails.contact
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm text-slate-500",
							children: "Help and support"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${contactEmails.support}`,
							className: linkClassName,
							children: contactEmails.support
						})] })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-16 flex flex-col gap-4 border-t border-slate-300/50 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex flex-wrap items-center gap-x-5 gap-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" EstateCamp. All rights reserved."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: appLinks.terms,
						className: "decoration-brand-cyan/50 underline-offset-4 transition-colors hover:text-brand-navy hover:underline",
						children: "Terms of Service"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-x-6 gap-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"In English and",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ar",
							dir: "rtl",
							children: "العربية"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => window.scrollTo({ top: 0 }),
						className: "inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-brand-navy",
						children: ["Back to top", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
							"aria-hidden": "true",
							className: "size-4"
						})]
					})]
				})]
			})]
		})
	});
}
// resources/js/Layouts/SiteLayout.jsx
/**
* Sweeping lines across the backdrop, in the 1440 × 900 box of its drawing.
*/
var flowLines = [
	"M-80 470C200 340 430 560 720 470S1210 260 1520 360",
	"M-80 560C240 440 500 660 790 560S1250 380 1520 460",
	"M-80 650C280 560 560 760 860 650S1290 500 1520 570"
];
/**
* The colour behind the header and the top of every page: soft dawn light
* in the brand's sky, periwinkle and sun tones, drifting slowly, a few
* lines sweeping across with light running along them, and a fine grain,
* all fading into white further down.
*/
function Backdrop() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[64rem] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-b from-[#e8f4ff] via-[#f4f8ff] to-white" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-72 -left-56 size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(28_181_224/0.42),transparent)] motion-safe:animate-drift" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-64 -right-64 size-[54rem] rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.26),transparent)] motion-safe:animate-drift-slow" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-40 right-[6%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(244_114_182/0.14),transparent)] motion-safe:animate-drift-slower" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-72 left-1/2 h-[30rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(248_225_160/0.6),transparent)] motion-safe:animate-drift-slow" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 1440 900",
				preserveAspectRatio: "xMidYMin slice",
				fill: "none",
				className: "absolute inset-x-0 top-0 h-[56rem] w-full [mask-image:radial-gradient(42%_30%_at_50%_34%,transparent_35%,black_80%)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "backdrop-line",
						x1: "0",
						x2: "1440",
						y1: "0",
						y2: "0",
						gradientUnits: "userSpaceOnUse",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								stopColor: "#1cb5e0",
								stopOpacity: "0"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0.18",
								stopColor: "#1cb5e0",
								stopOpacity: "0.55"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0.5",
								stopColor: "#2554c7",
								stopOpacity: "0.35"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0.82",
								stopColor: "#f5b415",
								stopOpacity: "0.6"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "1",
								stopColor: "#f5b415",
								stopOpacity: "0"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: "backdrop-spark",
						x1: "0",
						x2: "1440",
						y1: "0",
						y2: "0",
						gradientUnits: "userSpaceOnUse",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { stopColor: "#1cb5e0" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "0.5",
								stopColor: "#5b7cff"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
								offset: "1",
								stopColor: "#f5b415"
							})
						]
					})] }),
					flowLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: line,
						stroke: "url(#backdrop-line)",
						strokeWidth: "1.25"
					}, line)),
					flowLines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: line,
						pathLength: "1000",
						stroke: "url(#backdrop-spark)",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeDasharray: "70 930",
						strokeDashoffset: "1000",
						className: "drop-shadow-[0_0_6px_rgb(28_181_224/0.7)] motion-safe:animate-line-flow",
						style: {
							animationDelay: `${index * -3.1}s`,
							animationDuration: `${9 + index * 2}s`
						}
					}, `${line}-spark`))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-grain opacity-[0.05] mix-blend-multiply" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 h-96 bg-linear-to-b from-transparent to-white" })
		]
	});
}
/**
* Whether the page has scrolled away from the top, to lift the header off
* the backdrop.
*/
function useIsScrolled() {
	const [isScrolled, setIsScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const update = () => setIsScrolled(window.scrollY > 8);
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);
	return isScrolled;
}
/**
* The link of the page in view, or else of the section crossing the middle
* of the screen, if any.
*/
function useCurrentLink(navigation) {
	const { url } = usePage();
	const page = navigation.find((item) => !item.section && item.href === url.split(/[?#]/)[0]);
	const [current, setCurrent] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const sections = navigation.map((item) => item.section && document.getElementById(item.section)).filter(Boolean);
		const observer = new IntersectionObserver((entries) => {
			entries.filter((entry) => entry.isIntersecting).forEach((entry) => setCurrent(`#${entry.target.id}`));
		}, { rootMargin: "-45% 0px -50% 0px" });
		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);
	return page?.href ?? current;
}
/**
* The section links, on a soft track. A white pill slides under the link
* being pointed at, and rests on the section in view.
*/
function SectionNav({ navigation, current }) {
	const linkRefs = (0, import_react.useRef)({});
	const [pointed, setPointed] = (0, import_react.useState)(null);
	const [pill, setPill] = (0, import_react.useState)(null);
	const marked = pointed ?? current;
	(0, import_react.useEffect)(() => {
		const link = marked && linkRefs.current[marked];
		setPill(link ? {
			left: link.offsetLeft,
			width: link.offsetWidth
		} : null);
	}, [marked]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Main",
		onMouseLeave: () => setPointed(null),
		className: "relative hidden items-center rounded-full bg-brand-navy/[0.035] p-1 ring-1 ring-brand-navy/[0.06] ring-inset lg:flex",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: cn("absolute inset-y-1 rounded-full bg-white shadow-[0_1px_3px_rgb(0_8_81/0.1),0_4px_12px_-4px_rgb(0_8_81/0.12)] ring-1 ring-brand-navy/[0.05] transition-[left,width,opacity] duration-300 ease-out", !pill && "opacity-0"),
			style: pill ?? void 0
		}), navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			ref: (element) => {
				linkRefs.current[item.href] = element;
			},
			href: item.href,
			"aria-current": item.href === current ? item.section ? "true" : "page" : void 0,
			onMouseEnter: () => setPointed(item.href),
			onFocus: () => setPointed(item.href),
			onBlur: () => setPointed(null),
			className: cn("relative rounded-full px-3 py-1.5 text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50", item.href === marked ? "text-brand-navy" : "text-slate-600"),
			children: item.label
		}, item.href))]
	});
}
/**
* The menu on small screens: the section links, booking a demo and the way
* into the app, in a card under the header.
*/
function MobileMenu({ navigation, appLinks, hasVideo, onPlayVideo, onNavigate }) {
	const demoRequest = useDemoRequest();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "site-menu",
		className: "mx-auto mt-2 max-w-6xl rounded-3xl border border-white/80 bg-white/90 p-2 shadow-xl shadow-brand-navy/10 backdrop-blur-xl animate-menu-in lg:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			"aria-label": "Main",
			className: "flex flex-col",
			children: navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: item.href,
				onClick: onNavigate,
				className: "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-brand-mist hover:text-brand-navy",
				children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 text-slate-300" })]
			}, item.href))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 grid grid-cols-2 gap-2 border-t border-slate-100 p-2 pt-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					onNavigate();
					hasVideo ? onPlayVideo() : demoRequest.open();
				},
				"aria-haspopup": "dialog",
				className: cn(buttonVariants({
					variant: "outline",
					size: "lg"
				}), "rounded-full"),
				children: hasVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayBadge, {}), "How to use"] }) : "Book a demo"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: appLinks.getStarted,
				className: cn(buttonVariants({
					variant: "brand",
					size: "lg"
				}), "rounded-full"),
				children: "Get started"
			})]
		})]
	});
}
/** The small round play mark beside "How to use". */
function PlayBadge() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: "grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-br from-brand-cyan to-brand-royal text-white shadow-sm shadow-brand-royal/30",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-2.5 translate-x-px fill-current" })
	});
}
/**
* The header's ways in: the video on how to use EstateCamp (or, without
* one, booking a demo), and getting started in the app.
*/
function HeaderActions({ appLinks, hasVideo, onPlayVideo }) {
	const demoRequest = useDemoRequest();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: hasVideo ? onPlayVideo : demoRequest.open,
		"aria-haspopup": "dialog",
		className: "group hidden h-11 items-center gap-2 rounded-full px-3 text-[0.9375rem] font-medium whitespace-nowrap text-slate-600 transition-colors hover:bg-white/70 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:flex lg:hidden xl:flex",
		children: hasVideo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlayBadge, {}), "How to use"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-4 text-brand-ink" }), "Book a demo"] })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: appLinks.getStarted,
		className: cn(buttonVariants({ variant: "brand" }), "group hidden h-11 rounded-full ps-5 pe-4 text-[0.9375rem] sm:inline-flex"),
		children: ["Get started", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "transition-transform duration-200 group-hover:translate-x-0.5" })]
	})] });
}
/**
* The frame of every website page: the colourful backdrop, a floating
* frosted-glass header with the logo, the section links in the middle and
* the ways in, and the footer underneath. Anything inside can open the
* "Book a demo" form with useDemoRequest().
*/
function SiteLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoRequestProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children }) });
}
function SiteFrame({ children }) {
	const { appLinks, walkthrough: video } = usePage().props;
	const isScrolled = useIsScrolled();
	const navigation = useNavigation();
	const current = useCurrentLink(navigation);
	const [isMenuOpen, setIsMenuOpen] = (0, import_react.useState)(false);
	const [isVideoOpen, setIsVideoOpen] = (0, import_react.useState)(false);
	const playVideo = () => setIsVideoOpen(true);
	(0, import_react.useEffect)(() => {
		if (!isMenuOpen) return;
		const closeOnEscape = (event) => event.key === "Escape" && setIsMenuOpen(false);
		window.addEventListener("keydown", closeOnEscape);
		return () => window.removeEventListener("keydown", closeOnEscape);
	}, [isMenuOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative isolate flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backdrop, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: cn("mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-full border ps-4 pe-2 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 lg:grid lg:grid-cols-[1fr_auto_1fr]", isScrolled || isMenuOpen ? "border-slate-200/70 bg-white/85 shadow-[0_10px_30px_-12px_rgb(0_8_81/0.2)]" : "border-white/80 bg-white/55 shadow-[0_1px_2px_rgb(0_8_81/0.04),0_8px_24px_-16px_rgb(0_8_81/0.12)]"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
							tagline: false,
							className: "gap-2.5 [&_img]:size-10 [&>span]:text-[1.375rem]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionNav, {
							navigation,
							current
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-1 sm:gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderActions, {
								appLinks,
								hasVideo: Boolean(video),
								onPlayVideo: playVideo
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": isMenuOpen,
								"aria-controls": "site-menu",
								onClick: () => setIsMenuOpen((open) => !open),
								className: "grid size-11 place-items-center rounded-full text-brand-navy transition-colors hover:bg-white/80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none lg:hidden",
								children: [isMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Menu"
								})]
							})]
						})
					]
				}), isMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileMenu, {
					navigation,
					appLinks,
					hasVideo: Boolean(video),
					onPlayVideo: playVideo,
					onNavigate: () => setIsMenuOpen(false)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			video && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoDialog, {
				open: isVideoOpen,
				onClose: () => setIsVideoOpen(false),
				label: "How to use EstateCamp",
				src: video.embedUrl ? void 0 : video.url,
				poster: video.poster,
				embedUrl: video.embedUrl
			})
		]
	});
}
export { ArrowUp as _, Reveal as a, HeroHeadline as c, useDemoRequest as d, Plus as f, BedDouble as g, Gift as h, QuestionList as i, Word as l, MessagesSquare as m, VideoDialog as n, useIsOnScreen as o, Play as p, FaqStructuredData as r, DrawnUnderline as s, SiteLayout as t, shimmerClassName as u };
