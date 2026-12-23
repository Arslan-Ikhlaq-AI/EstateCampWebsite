import { a as Inbox, c as CardHeader, d as firstName, f as plural, l as Avatar, n as PageHeader, r as TriangleExclamationPoint, s as Card, t as AdminLayout } from "./AdminLayout-BBHGVdij.js";
import { t as EmptyState } from "./EmptyState-DzcT0QMg.js";
import { a as createLucideIcon, i as buttonVariants, o as cn } from "./BrandLogo-lTVbnyTO.js";
import { f as __toESM, l as require_react, n as Head_default, r as Link_default, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { n as StatusBadge, t as STATUS_STYLES } from "./StatusBadge-BKabNUxf.js";
import { n as Minus, r as ArrowRight, t as Sparkles } from "./sparkles-BGbsAg9C.js";
import { r as ArrowUpRight } from "./mail-DdwjJCe7.js";
import { t as CalendarClock } from "./calendar-clock-DBngIsTy.js";
// node_modules/lucide-react/dist/esm/icons/arrow-down-right.mjs
var __iconData$2 = {
	name: "arrow-down-right",
	size: 24,
	node: [["path", {
		d: "m7 7 10 10",
		key: "1fmybs"
	}], ["path", {
		d: "M17 7v10H7",
		key: "6fjiku"
	}]]
};
__iconData$2.node;
var ArrowDownRight = createLucideIcon(__iconData$2);
// node_modules/lucide-react/dist/esm/icons/calendar-x-2.mjs
var __iconData$1 = {
	name: "calendar-x-2",
	size: 24,
	node: [
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["path", {
			d: "m17 16 5 5",
			key: "1a37d9"
		}],
		["path", {
			d: "m17 21 5-5",
			key: "1b797a"
		}],
		["path", {
			d: "M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8",
			key: "5gv77a"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}]
	]
};
__iconData$1.node;
var CalendarX2 = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/trophy.mjs
var __iconData = {
	name: "trophy",
	size: 24,
	node: [
		["path", {
			d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",
			key: "pwuv1l"
		}],
		["path", {
			d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",
			key: "1y54w1"
		}],
		["path", {
			d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",
			key: "e30mpu"
		}],
		["path", {
			d: "M4 22h16",
			key: "57wxv0"
		}],
		["path", {
			d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
			key: "1mhfuq"
		}],
		["path", {
			d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",
			key: "i0yafy"
		}]
	]
};
__iconData.node;
var Trophy = createLucideIcon(__iconData);
// resources/js/Components/Admin/RequestsChart.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* The top of the value axis: a round number at or above the busiest day,
* even, so the middle gridline is a whole number too.
*/
function axisTop(max) {
	if (max <= 2) return 2;
	const magnitude = 10 ** Math.floor(Math.log10(max));
	const top = [
		1,
		2,
		4,
		5,
		10
	].map((step) => step * magnitude).find((value) => value >= max);
	return top % 2 === 0 ? top : top * 2;
}
/** "Mon 8 Dec" → "8 Dec", for the labels along the bottom. */
function shortDate(label) {
	return label.split(" ").slice(1).join(" ");
}
/**
* Demo requests per day as columns, one series in the brand's blue.
* Pointing at a day, or moving along with the arrow keys, shows its count;
* a table carries every value for screen readers.
*/
function RequestsChart({ data }) {
	const id = (0, import_react.useId)();
	const [active, setActive] = (0, import_react.useState)(null);
	const max = Math.max(0, ...data.map((day) => day.count));
	const top = axisTop(max);
	const ticks = [
		0,
		top / 2,
		top
	];
	const labelled = /* @__PURE__ */ new Set([
		0,
		7,
		14,
		21,
		data.length - 1
	]);
	const activeDay = active === null ? null : data[active];
	const move = (event) => {
		const step = {
			ArrowLeft: -1,
			ArrowRight: 1,
			Home: -1e400,
			End: 1e400
		}[event.key];
		if (step === void 0) return;
		event.preventDefault();
		setActive((current) => Math.min(data.length - 1, Math.max(0, (current ?? data.length) + step)));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "px-5 pt-4 pb-5 sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-52 ps-8 sm:h-60",
				children: [
					ticks.map((tick) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute inset-x-0 ms-8 border-t border-slate-100",
						style: { bottom: `${tick / top * 100}%` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -start-8 w-6 -translate-y-1/2 text-end text-[0.6875rem] text-slate-400 tabular-nums",
							children: tick
						})
					}, tick)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						tabIndex: 0,
						role: "group",
						"aria-label": "Requests per day. Use the arrow keys to read each day.",
						"aria-describedby": `${id}-readout`,
						onKeyDown: move,
						onFocus: () => setActive((current) => current ?? data.length - 1),
						onBlur: () => setActive(null),
						onMouseLeave: () => setActive(null),
						className: "absolute inset-0 start-8 flex items-end gap-0.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
						children: data.map((day, index) => {
							const isActive = index === active;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								onMouseEnter: () => setActive(index),
								className: cn("relative flex h-full flex-1 items-end justify-center rounded-t-md transition-colors", isActive && "bg-slate-100/70"),
								children: [day.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: cn("w-[70%] max-w-6 rounded-t-[4px] transition-colors", isActive ? "bg-brand-royal" : "bg-brand-blue"),
									style: { height: `${day.count / top * 100}%` }
								}), isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"aria-hidden": "true",
									className: cn("pointer-events-none absolute z-10 flex flex-col rounded-lg bg-white px-3 py-2 whitespace-nowrap shadow-lg ring-1 shadow-brand-navy/10 ring-slate-200", index < 4 ? "start-0" : index > data.length - 5 ? "end-0" : "left-1/2 -translate-x-1/2"),
									style: { bottom: `calc(${day.count / top * 100}% + 0.5rem)` },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold text-slate-900 tabular-nums",
										children: plural(day.count, "request")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-slate-500",
										children: day.label
									})]
								})]
							}, day.date);
						})
					}),
					max === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "absolute inset-0 start-8 grid place-items-center text-sm text-slate-400",
						children: "No demo requests in this period yet."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": "true",
				className: "relative ms-8 mt-2 h-4",
				children: data.map((day, index) => labelled.has(index) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("absolute text-[0.6875rem] whitespace-nowrap text-slate-400", index === 0 ? "start-0" : index === data.length - 1 ? "end-0" : "-translate-x-1/2"),
					style: index === 0 || index === data.length - 1 ? void 0 : { left: `${(index + .5) / data.length * 100}%` },
					children: shortDate(day.label)
				}, day.date))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-readout`,
				"aria-live": "polite",
				className: "sr-only",
				children: activeDay ? `${activeDay.label}: ${plural(activeDay.count, "request")}` : ""
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sr-only",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", { children: "Demo requests per day" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						scope: "col",
						children: "Day"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						scope: "col",
						children: "Requests"
					})] }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: data.map((day) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: day.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: day.count })] }, day.date)) })
				] })
			})
		]
	});
}
// resources/js/Pages/Admin/Dashboard.jsx
/** Mailers that keep emails on the server instead of delivering them. */
var UNDELIVERED_MAILERS = ["log", "array"];
/**
* One headline figure: what it counts, the number, and a line of context.
*/
function StatTile({ label, value, icon: Icon, href, children }) {
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium text-slate-500",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-8 place-items-center rounded-lg bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 font-display text-3xl font-semibold tracking-tight text-brand-navy",
			children: value
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1.5 text-[0.8125rem] text-slate-500",
			children
		})
	] });
	const className = "block rounded-2xl bg-white p-5 shadow-xs ring-1 ring-slate-200/70";
	return href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link_default, {
		href,
		className: cn(className, "transition hover:-translate-y-px hover:shadow-md hover:ring-slate-300/70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"),
		children: content
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className,
		children: content
	});
}
/** How this period's requests compare with the one before. */
function PeriodChange({ current, previous, days }) {
	const change = current - previous;
	if (change === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5 text-slate-400" }),
			"Same as the ",
			days,
			" days before"
		]
	});
	const isUp = change > 0;
	const Icon = isUp ? ArrowUpRight : ArrowDownRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: cn("inline-flex items-center gap-0.5 font-semibold", isUp ? "text-emerald-600" : "text-rose-600"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }),
					isUp ? "+" : "−",
					Math.abs(change)
				]
			}),
			"vs the ",
			days,
			" days before"
		]
	});
}
/**
* Shown until alerts can reach the team: who to email, and how to send.
*/
function SetupNotice({ setup }) {
	const needsRecipients = setup.recipients === 0;
	const needsSmtp = !setup.smtpActive && UNDELIVERED_MAILERS.includes(setup.defaultMailer);
	if (!needsRecipients && !needsSmtp) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-col gap-4 rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200/80 sm:flex-row sm:items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-10 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-amber-950",
					children: "Email alerts aren’t fully set up yet"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-1 list-disc ps-4 text-amber-900/80",
					children: [needsRecipients && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Nobody is listed to be alerted: add the team’s addresses to ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "rounded bg-amber-100 px-1 font-mono text-xs",
							children: "DEMO_REQUEST_NOTIFY_EMAILS"
						}),
						" in .env, separated by commas."
					] }), needsSmtp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No SMTP account is switched on, so emails are only written to the log." })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
				href: route("admin.settings.mail.edit"),
				className: cn(buttonVariants({ variant: "outline" }), "shrink-0"),
				children: ["Set up email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
			})
		]
	});
}
/**
* A row of the pipeline or size breakdown: its name, count, and a thin bar
* of its share, all in the one blue.
*/
function ShareRow({ label, count, total, href, dot }) {
	const share = total > 0 ? count / total * 100 : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
		href,
		className: "group -mx-2 block rounded-lg px-2 py-2 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-2 font-medium text-slate-700 group-hover:text-brand-navy",
				children: [dot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: cn("size-2 rounded-full", dot)
				}), label]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold text-slate-900 tabular-nums",
				children: count
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-blue/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-full rounded-full bg-brand-blue transition-[width] duration-700",
				style: { width: `${share}%` }
			})
		})]
	});
}
function RequestRow({ request }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
		href: route("admin.demo-requests.show", request.id),
		className: "flex items-center gap-3 px-5 py-3.5 transition hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none sm:px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: request.name }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("truncate text-sm text-slate-900", request.is_unread ? "font-bold" : "font-semibold"),
						children: request.name
					}), request.is_unread && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "size-2 shrink-0 rounded-full bg-brand-cyan",
						title: "Unread"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block truncate text-[0.8125rem] text-slate-500",
					children: [
						request.company,
						" · ",
						request.rooms.label
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden shrink-0 sm:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-24 shrink-0 text-end text-xs text-slate-400",
				children: request.received_at.ago
			})
		]
	}) });
}
function UpcomingDemo({ request }) {
	const [day, month] = request.scheduled_at.date.split(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
		href: route("admin.demo-requests.show", request.id),
		className: "-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition hover:bg-slate-50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex w-11 shrink-0 flex-col items-center rounded-lg bg-violet-50 py-1 ring-1 ring-violet-200/70",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[0.625rem] font-bold tracking-wider text-violet-600 uppercase",
				children: month
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-lg leading-tight font-bold text-violet-900",
				children: day
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm font-semibold text-slate-900",
				children: request.company
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block truncate text-[0.8125rem] text-slate-500",
				children: [
					request.scheduled_at.time,
					" · ",
					request.name
				]
			})]
		})]
	}) });
}
/**
* The admin panel's overview of demo requests.
*/
function Dashboard({ stats, periodDays, daily, pipeline, sizes, recent, upcoming, setup }) {
	const { auth } = usePage().props;
	const winRate = stats.closed > 0 ? `${Math.round(stats.won / stats.closed * 100)}%` : "—";
	const sizeTotal = sizes.reduce((sum, size) => sum + size.count, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, { title: "Overview · Admin" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: `Welcome back, ${firstName(auth.user.name)}`,
			description: "How demo requests are coming in, and where each one stands.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
				href: route("admin.demo-requests.index"),
				className: buttonVariants({ variant: "brand" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {}), "All requests"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SetupNotice, { setup }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
					label: "New requests",
					value: stats.new,
					icon: Sparkles,
					href: route("admin.demo-requests.index", { status: "new" }),
					children: stats.unread > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-semibold text-brand-ink",
						children: [stats.unread, " unread"]
					}), " waiting for the team"] }) : "All caught up"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
					label: `Last ${periodDays} days`,
					value: stats.period,
					icon: Inbox,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeriodChange, {
						current: stats.period,
						previous: stats.previousPeriod,
						days: periodDays
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
					label: "Upcoming demos",
					value: stats.upcomingDemos,
					icon: CalendarClock,
					href: route("admin.demo-requests.index", { status: "scheduled" }),
					children: upcoming[0] ? `Next: ${upcoming[0].scheduled_at.label}` : "None booked yet"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatTile, {
					label: "Win rate",
					value: winRate,
					icon: Trophy,
					children: stats.closed > 0 ? `${stats.won} won of ${plural(stats.closed, "closed request")}` : "No requests won or lost yet"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "lg:col-span-2",
				"aria-labelledby": "chart-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					id: "chart-title",
					title: "Requests per day",
					description: `Last ${periodDays} days · ${plural(stats.period, "request")}`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestsChart, { data: daily })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				"aria-labelledby": "pipeline-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					id: "pipeline-title",
					title: "Pipeline",
					description: `${plural(stats.total, "request")} in total`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-5 pt-3 pb-4 sm:px-6",
					children: pipeline.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
						label: stage.label,
						count: stage.count,
						total: stats.total,
						dot: STATUS_STYLES[stage.value]?.dot,
						href: route("admin.demo-requests.index", { status: stage.value })
					}, stage.value))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "overflow-hidden lg:col-span-2",
				"aria-labelledby": "latest-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					id: "latest-title",
					title: "Latest requests",
					description: "The newest demo requests from the website.",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
						href: route("admin.demo-requests.index"),
						className: buttonVariants({ variant: "ghost" }),
						children: ["View all", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				}), recent.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 divide-y divide-slate-100 border-t border-slate-100",
					children: recent.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestRow, { request }, request.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: Inbox,
					title: "No demo requests yet",
					description: "When someone books a demo on the website, it shows up here and the team gets an email."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					"aria-labelledby": "upcoming-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						id: "upcoming-title",
						title: "Upcoming demos"
					}), upcoming.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-col gap-1 px-5 pt-3 pb-4 sm:px-6",
						children: upcoming.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpcomingDemo, { request }, request.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: CalendarX2,
						title: "No demos booked",
						description: "Move a request to “Demo scheduled” to see it here.",
						className: "py-8"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					"aria-labelledby": "sizes-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						id: "sizes-title",
						title: "Company size",
						description: "Rooms each company manages."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-5 pt-3 pb-4 sm:px-6",
						children: sizes.map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
							label: size.label,
							count: size.count,
							total: sizeTotal,
							href: route("admin.demo-requests.index", { rooms: size.value })
						}, size.value))
					})]
				})]
			})]
		})
	] });
}
Dashboard.layout = (page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLayout, { children: page });
export { Dashboard as default };
