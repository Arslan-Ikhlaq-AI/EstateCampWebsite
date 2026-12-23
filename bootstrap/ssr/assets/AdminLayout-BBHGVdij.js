import { a as router3, f as __toESM, l as require_react, n as Head_default, r as Link_default, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { a as createLucideIcon, i as buttonVariants, n as BrandMark, o as cn, r as BrandWordmark } from "./BrandLogo-lTVbnyTO.js";
import { n as LayoutDashboard, r as ArrowUpRight, t as Mail } from "./mail-DdwjJCe7.js";
import { i as CircleCheck, n as Menu, r as CircleExclamationPoint, t as X } from "./x-D34mG2MY.js";
// resources/js/lib/admin.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Small helpers the admin panel's pages share.
*/
/** The first word of someone's name. */
function firstName(name = "") {
	return name.trim().split(/\s+/)[0] ?? "";
}
/** Up to two initials for an avatar: "Omar Haddad" → "OH". */
function initials(name = "") {
	const words = name.trim().split(/\s+/).filter(Boolean);
	return ((words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
}
/** A count with its noun: 1 request, 3 requests. */
function plural(count, singular, pluralForm = `${singular}s`) {
	return `${count.toLocaleString("en")} ${count === 1 ? singular : pluralForm}`;
}
/** The query string for a list's filters, leaving out the empty ones. */
function cleanFilters(filters) {
	return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== "" && value !== null && value !== void 0 && value !== "all"));
}
// resources/js/Components/Admin/Avatar.jsx
var TINTS = [
	"bg-sky-100 text-sky-800",
	"bg-indigo-100 text-indigo-800",
	"bg-violet-100 text-violet-800",
	"bg-emerald-100 text-emerald-800",
	"bg-amber-100 text-amber-900",
	"bg-rose-100 text-rose-800",
	"bg-cyan-100 text-cyan-900"
];
/**
* Someone's initials in a circle, tinted the same way every time for the same name.
*/
function Avatar({ name, className }) {
	const tint = TINTS[[...name].reduce((sum, character) => sum + character.charCodeAt(0), 0) % TINTS.length];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		className: cn("grid size-9 shrink-0 place-items-center rounded-full text-xs font-bold", tint, className),
		children: initials(name)
	});
}
// resources/js/Components/Admin/Card.jsx
/**
* The admin panel's white panel, on the misty page background.
*/
function Card({ className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("rounded-2xl bg-white shadow-xs ring-1 ring-slate-200/70", className),
		...props,
		children
	});
}
/**
* A card's title row: the title and a line about it, with actions on the right.
*/
function CardHeader({ title, description, action, className, id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-start justify-between gap-4 px-5 pt-5 sm:px-6", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id,
				className: "font-display text-[0.9375rem] font-semibold text-brand-navy",
				children: title
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-sm text-slate-500",
				children: description
			})]
		}), action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "shrink-0",
			children: action
		})]
	});
}
// node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var __iconData$5 = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
__iconData$5.node;
var ChevronRight = createLucideIcon(__iconData$5);
// node_modules/lucide-react/dist/esm/icons/inbox.mjs
var __iconData$4 = {
	name: "inbox",
	size: 24,
	node: [["polyline", {
		points: "22 12 16 12 14 15 10 15 8 12 2 12",
		key: "o97t9d"
	}], ["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11",
		key: "1gpv7n"
	}]]
};
__iconData$4.node;
var Inbox = createLucideIcon(__iconData$4);
// node_modules/lucide-react/dist/esm/icons/key-round.mjs
var __iconData$3 = {
	name: "key-round",
	size: 24,
	node: [["path", {
		d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
		key: "1s6t7t"
	}], ["circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "w0ekpg"
	}]]
};
__iconData$3.node;
var KeyRound = createLucideIcon(__iconData$3);
// node_modules/lucide-react/dist/esm/icons/log-out.mjs
var __iconData$2 = {
	name: "log-out",
	size: 24,
	node: [
		["path", {
			d: "m16 17 5-5-5-5",
			key: "1bji2h"
		}],
		["path", {
			d: "M21 12H9",
			key: "dn1m92"
		}],
		["path", {
			d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
			key: "1uf3rs"
		}]
	]
};
__iconData$2.node;
var LogOut = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData$1 = {
	name: "triangle-exclamation-point",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle", "triangle-alert"]
};
__iconData$1.node;
var TriangleExclamationPoint = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/user-round.mjs
var __iconData = {
	name: "user-round",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "8",
		r: "5",
		key: "1hypcn"
	}], ["path", {
		d: "M20 21a8 8 0 0 0-16 0",
		key: "rfgkzh"
	}]],
	aliases: ["user-2"]
};
__iconData.node;
var UserRound = createLucideIcon(__iconData);
// resources/js/Components/Admin/PageHeader.jsx
/**
* The top of an admin page: where it sits, its title and what it is for,
* with the page's actions on the right.
*/
function PageHeader({ title, description, breadcrumbs = [], actions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [
				breadcrumbs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-2 flex items-center gap-1 text-sm text-slate-500",
					children: breadcrumbs.map((crumb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link_default, {
							href: crumb.href,
							className: "rounded transition hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
							children: crumb.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-3.5 text-slate-300" })]
					}, crumb.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-bold tracking-tight text-brand-navy sm:text-[1.75rem]",
					children: title
				}),
				description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-pretty text-slate-500",
					children: description
				})
			]
		}), actions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: actions
		})]
	});
}
// resources/js/Components/Admin/Toaster.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var TONES = {
	success: {
		icon: CircleCheck,
		className: "text-emerald-600"
	},
	warning: {
		icon: TriangleExclamationPoint,
		className: "text-amber-500"
	},
	error: {
		icon: CircleExclamationPoint,
		className: "text-rose-600"
	}
};
/**
* Short messages in the corner after something is saved, sent, or fails:
* the `toast` the server flashes with Inertia::flash(). They close on
* their own; errors stay a little longer to be read.
*/
function Toaster() {
	const { flash } = usePage();
	const [toasts, setToasts] = (0, import_react.useState)([]);
	const lastToast = (0, import_react.useRef)(null);
	const nextId = (0, import_react.useRef)(0);
	const timers = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const dismiss = (0, import_react.useCallback)((id) => {
		clearTimeout(timers.current.get(id));
		timers.current.delete(id);
		setToasts((current) => current.filter((toast) => toast.id !== id));
	}, []);
	(0, import_react.useEffect)(() => {
		const pending = timers.current;
		return () => pending.forEach((timer) => clearTimeout(timer));
	}, []);
	(0, import_react.useEffect)(() => {
		const toast = flash?.toast;
		if (!toast || toast === lastToast.current) return;
		lastToast.current = toast;
		const id = ++nextId.current;
		setToasts((current) => [...current.slice(-2), {
			...toast,
			id
		}]);
		timers.current.set(id, setTimeout(() => dismiss(id), toast.type === "error" ? 9e3 : 5e3));
	}, [flash, dismiss]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-live": "polite",
		className: "pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6",
		children: toasts.map((toast) => {
			const tone = TONES[toast.type] ?? TONES.success;
			const Icon = tone.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: toast.type === "error" ? "alert" : "status",
				className: "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl bg-white p-3.5 pe-2.5 shadow-lg ring-1 shadow-brand-navy/10 ring-slate-200 motion-safe:animate-tour-toast",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("mt-0.5 size-5 shrink-0", tone.className) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 text-sm break-words text-slate-700",
						children: toast.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => dismiss(toast.id),
						className: "grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Dismiss"
						})]
					})
				]
			}, toast.id);
		})
	});
}
// resources/js/Layouts/AdminLayout.jsx
/**
* The admin panel's sections, grouped as the sidebar shows them. `count`
* names a figure from the shared `admin` prop shown beside the link.
*/
var sections = [{
	title: "Sales",
	items: [{
		label: "Overview",
		route: "admin.dashboard",
		match: "admin.dashboard",
		icon: LayoutDashboard
	}, {
		label: "Demo requests",
		route: "admin.demo-requests.index",
		match: "admin.demo-requests.*",
		icon: Inbox,
		count: "newRequests"
	}]
}, {
	title: "Settings",
	items: [{
		label: "Email",
		route: "admin.settings.mail.edit",
		match: "admin.settings.mail.*",
		icon: Mail
	}, {
		label: "Your account",
		route: "admin.account.edit",
		match: "admin.account.*",
		icon: UserRound
	}]
}];
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
		href: route("admin.dashboard"),
		className: "group/brand flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, { className: "size-9" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandWordmark, { className: "text-[1.35rem]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ms-0.5 rounded-md bg-brand-mist px-1.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-brand-ink uppercase ring-1 ring-brand-cyan/20",
				children: "Admin"
			})
		]
	});
}
function Navigation() {
	const { admin } = usePage().props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Admin",
		className: "flex flex-col gap-6",
		children: sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "px-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-slate-400 uppercase",
			children: section.title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-2 flex flex-col gap-0.5",
			children: section.items.map(({ label, route: name, match, icon: Icon, count }) => {
				const isCurrent = route().current(match);
				const figure = count ? admin?.[count] : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
					href: route(name),
					"aria-current": isCurrent ? "page" : void 0,
					className: cn("group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50", isCurrent ? "bg-brand-mist text-brand-navy ring-1 ring-brand-cyan/20" : "text-slate-600 hover:bg-slate-100 hover:text-brand-navy"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-4.5", isCurrent ? "text-brand-ink" : "text-slate-400 group-hover:text-slate-500") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1",
							children: label
						}),
						figure > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-6 rounded-full bg-brand-blue px-1.5 py-0.5 text-center text-[0.6875rem] font-bold text-white tabular-nums",
							title: `${figure} new`,
							children: figure
						})
					]
				}) }, name);
			})
		})] }, section.title))
	});
}
function Account() {
	const { auth } = usePage().props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1 border-t border-slate-200/80 p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: route("home"),
			target: "_blank",
			rel: "noreferrer",
			className: "group flex h-9 items-center gap-3 rounded-lg px-3 text-sm font-medium text-slate-600 transition outline-none hover:bg-slate-100 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4.5 text-slate-400 group-hover:text-slate-500" }), "View website"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 flex items-center gap-1 rounded-xl bg-slate-50 p-1.5 ring-1 ring-slate-200/70",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
				href: route("admin.account.edit"),
				className: "flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1 transition outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					name: auth.user.name,
					className: "size-8"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-sm font-semibold text-slate-800",
						children: auth.user.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block truncate text-xs text-slate-500",
						children: auth.user.email
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
				href: route("admin.logout"),
				method: "post",
				as: "button",
				className: "grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white hover:text-rose-600 hover:shadow-xs focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Sign out"
				})]
			})]
		})]
	});
}
/**
* A reminder on every page while the admin signed in with a weak password,
* such as the starter one the seeder gives, until they choose their own.
*/
function WeakPasswordNotice() {
	const { admin } = usePage().props;
	if (!admin?.weakPassword || route().current("admin.account.*")) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		className: "mb-6 flex flex-col gap-3 rounded-2xl bg-amber-50 p-4 ring-1 ring-amber-200/80 sm:flex-row sm:items-center sm:gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-9 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-700",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4.5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex-1 text-sm text-amber-900",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: "You’re using the starter password."
				}), " Choose your own so only you can sign in with this account."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link_default, {
				href: route("admin.account.edit"),
				className: cn(buttonVariants(), "self-start sm:self-auto"),
				children: "Change password"
			})
		]
	});
}
/**
* The menu as a drawer from the left on small screens, closed again when a
* link takes the admin to another page.
*/
function MobileMenu() {
	const dialogRef = (0, import_react.useRef)(null);
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const dialog = dialogRef.current;
		if (isOpen && !dialog.open) dialog.showModal();
		if (!isOpen && dialog.open) dialog.close();
	}, [isOpen]);
	(0, import_react.useEffect)(() => router3.on("navigate", () => setIsOpen(false)), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setIsOpen(true),
		className: "grid size-10 place-items-center rounded-lg text-slate-600 ring-1 ring-slate-200 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Open menu"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dialog", {
		ref: dialogRef,
		"aria-label": "Menu",
		onClose: () => setIsOpen(false),
		onClick: (event) => event.target === event.currentTarget && dialogRef.current.close(),
		className: "m-0 h-dvh max-h-none w-[min(18rem,85vw)] -translate-x-full bg-transparent p-0 transition-[translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand-navy/0 backdrop:transition-[background-color,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:translate-x-0 open:backdrop:bg-brand-navy/40 starting:open:-translate-x-full starting:open:backdrop:bg-brand-navy/0",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col bg-white shadow-2xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-16 items-center justify-between gap-2 border-b border-slate-200/80 px-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => dialogRef.current.close(),
						className: "grid size-9 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only",
							children: "Close menu"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto px-3 py-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Account, {})
			]
		})
	})] });
}
/**
* The frame of every admin page: the sidebar with the sections, the new
* requests waiting, and the signed-in admin; a top bar with the menu on
* small screens; a reminder to replace a weak password; and the toasts. Kept by Inertia between admin pages, so
* the sidebar stays put. Search engines are asked to leave it out.
*/
function AdminLayout({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-[#f5f8fc]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				name: "robots",
				content: "noindex, nofollow"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-y-0 start-0 z-30 hidden w-64 flex-col border-e border-slate-200/80 bg-white lg:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-18 items-center px-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-1 overflow-y-auto px-3 py-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Account, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:ps-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileMenu, {})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeakPasswordNotice, {}), children]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {})
		]
	});
}
export { Inbox as a, CardHeader as c, firstName as d, plural as f, KeyRound as i, Avatar as l, PageHeader as n, ChevronRight as o, TriangleExclamationPoint as r, Card as s, AdminLayout as t, cleanFilters as u };
