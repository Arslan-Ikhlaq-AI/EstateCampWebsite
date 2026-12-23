import { a as Inbox, l as Avatar, n as PageHeader, o as ChevronRight, s as Card, t as AdminLayout, u as cleanFilters } from "./AdminLayout-BBHGVdij.js";
import { t as EmptyState } from "./EmptyState-DzcT0QMg.js";
import { r as Select } from "./FormControls-RbC4MC0M.js";
import { a as createLucideIcon, i as buttonVariants, o as cn } from "./BrandLogo-lTVbnyTO.js";
import { a as router3, f as __toESM, l as require_react, n as Head_default, r as Link_default, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { n as ChevronLeft, t as Search } from "./search-JLNAROL1.js";
import { n as StatusBadge } from "./StatusBadge-BKabNUxf.js";
import { t as X } from "./x-D34mG2MY.js";
// node_modules/lucide-react/dist/esm/icons/download.mjs
var __iconData$1 = {
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
};
__iconData$1.node;
var Download = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/search-x.mjs
var __iconData = {
	name: "search-x",
	size: 24,
	node: [
		["path", {
			d: "m13.5 8.5-5 5",
			key: "1cs55j"
		}],
		["path", {
			d: "m8.5 8.5 5 5",
			key: "a8mexj"
		}],
		["circle", {
			cx: "11",
			cy: "11",
			r: "8",
			key: "4ej97u"
		}],
		["path", {
			d: "m21 21-4.3-4.3",
			key: "1qie3q"
		}]
	]
};
__iconData.node;
var SearchX = createLucideIcon(__iconData);
// resources/js/Components/Admin/Pagination.jsx
var import_jsx_runtime = require_jsx_runtime();
/**
* Where the page sits in a paginated list, with the pages around it.
* Takes a Laravel paginator as Inertia sends it.
*/
function Pagination({ paginator, noun = "results" }) {
	const { from, to, total, links, prev_page_url: previous, next_page_url: next } = paginator;
	const pages = links.slice(1, -1);
	if (total === 0) return null;
	const arrowClassName = "grid size-9 place-items-center rounded-lg text-slate-600 ring-1 ring-slate-200 transition hover:bg-slate-50 hover:text-brand-navy focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Pagination",
		className: "flex flex-col items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-slate-500",
			children: [
				"Showing ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-slate-700 tabular-nums",
					children: from
				}),
				"–",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-slate-700 tabular-nums",
					children: to
				}),
				" of",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-slate-700 tabular-nums",
					children: total
				}),
				" ",
				noun
			]
		}), pages.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5",
			children: [
				previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
					href: previous,
					preserveScroll: true,
					className: arrowClassName,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Previous page"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn(arrowClassName, "pointer-events-none opacity-40"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })
				}),
				pages.map((link, index) => link.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link_default, {
					href: link.url,
					preserveScroll: true,
					"aria-current": link.active ? "page" : void 0,
					className: cn("hidden h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-medium tabular-nums transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:grid", link.active ? "bg-brand-royal text-white" : "text-slate-600 hover:bg-slate-100 hover:text-brand-navy"),
					children: link.label
				}, `${link.label}-${index}`) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "hidden px-1 text-slate-400 sm:inline",
					children: "…"
				}, `gap-${index}`)),
				next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
					href: next,
					preserveScroll: true,
					className: arrowClassName,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Next page"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn(arrowClassName, "pointer-events-none opacity-40"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
				})
			]
		})]
	});
}
// resources/js/Pages/Admin/DemoRequests/Index.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/**
* The status tabs above the list, each with how many requests it holds.
*/
function StatusTabs({ statuses, counts, current, onChange }) {
	const tabs = [{
		value: "all",
		label: "All"
	}, ...statuses];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tablist",
		"aria-label": "Filter by status",
		className: "-mx-1 flex gap-1 overflow-x-auto px-1 pb-1",
		children: tabs.map((tab) => {
			const isCurrent = tab.value === current;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				role: "tab",
				"aria-selected": isCurrent,
				onClick: () => onChange(tab.value),
				className: cn("flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50", isCurrent ? "bg-white text-brand-navy shadow-xs ring-1 ring-slate-200" : "text-slate-500 hover:bg-white/70 hover:text-slate-800"),
				children: [tab.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("rounded-full px-1.5 py-px text-xs font-semibold tabular-nums", isCurrent ? "bg-brand-mist text-brand-ink" : "bg-slate-200/60 text-slate-500"),
					children: counts[tab.value] ?? 0
				})]
			}, tab.value);
		})
	});
}
function UnreadDot() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "size-2 shrink-0 rounded-full bg-brand-cyan",
		title: "Unread",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Unread"
		})
	});
}
/**
* Every demo request from the website: tabs by status, a search across
* names, companies, emails and phones, a filter by company size, and the
* list to export as it is filtered.
*/
function Index({ requests, counts, filters, statuses, roomOptions }) {
	const [search, setSearch] = (0, import_react.useState)(filters.search);
	const lastSearch = (0, import_react.useRef)(filters.search);
	const isFiltered = filters.status !== "all" || filters.search !== "" || filters.rooms !== "";
	const visit = (changes) => router3.get(route("admin.demo-requests.index"), cleanFilters({
		status: filters.status,
		search,
		rooms: filters.rooms,
		...changes
	}), {
		preserveState: true,
		preserveScroll: true,
		replace: true
	});
	(0, import_react.useEffect)(() => {
		if (search === lastSearch.current) return;
		const timer = setTimeout(() => {
			lastSearch.current = search;
			visit({ search });
		}, 300);
		return () => clearTimeout(timer);
	}, [search]);
	const clear = () => {
		setSearch("");
		lastSearch.current = "";
		router3.get(route("admin.demo-requests.index"), {}, {
			preserveScroll: true,
			replace: true
		});
	};
	const open = (request) => router3.visit(route("admin.demo-requests.show", request.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, { title: "Demo requests · Admin" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Demo requests",
			description: "Everyone who booked a demo on the website, newest first.",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: route("admin.demo-requests.export", cleanFilters(filters)),
				className: buttonVariants({ variant: "outline" }),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Export CSV"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusTabs, {
			statuses,
			counts,
			current: filters.status,
			onChange: (status) => visit({ status })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mt-4 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									"aria-hidden": "true",
									className: "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "search",
									className: "sr-only",
									children: "Search requests"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "search",
									type: "search",
									value: search,
									onChange: (event) => setSearch(event.target.value),
									placeholder: "Search by name, company, email or phone",
									className: "h-10 w-full rounded-lg border border-slate-200 bg-white ps-9 pe-3 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-2 sm:w-56",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "rooms",
									className: "sr-only",
									children: "Company size"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									id: "rooms",
									value: filters.rooms,
									onChange: (event) => visit({ rooms: event.target.value }),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Any size"
									}), roomOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: option.value,
										children: option.label
									}, option.value))]
								})]
							})
						}),
						isFiltered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: clear,
							className: cn(buttonVariants({ variant: "ghost" }), "shrink-0"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}), "Clear"]
						})
					]
				}),
				requests.data.length === 0 ? isFiltered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: SearchX,
					title: "No requests match",
					description: "Try another search, or clear the filters to see every request.",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: clear,
						className: buttonVariants({ variant: "outline" }),
						children: "Clear filters"
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: Inbox,
					title: "No demo requests yet",
					description: "When someone books a demo on the website, it shows up here and the team gets an email."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "hidden w-full text-start text-sm md:table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b border-slate-100 bg-slate-50/60 text-xs font-semibold tracking-wide text-slate-500 uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "px-6 py-3 text-start font-semibold",
								children: "Request"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "px-4 py-3 text-start font-semibold",
								children: "Contact"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "hidden px-4 py-3 text-start font-semibold xl:table-cell",
								children: "Size"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "px-4 py-3 text-start font-semibold",
								children: "Status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "px-4 py-3 text-start font-semibold",
								children: "Received"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "col",
								className: "w-10 pe-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "Open"
								})
							})
						]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y divide-slate-100",
						children: requests.data.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							onClick: () => open(request),
							className: cn("group cursor-pointer transition hover:bg-slate-50/80", request.is_unread && "bg-brand-mist/40"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-6 py-3.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: request.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link_default, {
													href: route("admin.demo-requests.show", request.id),
													onClick: (event) => event.stopPropagation(),
													className: cn("truncate text-slate-900 outline-none hover:text-brand-blue focus-visible:underline", request.is_unread ? "font-bold" : "font-semibold"),
													children: request.name
												}), request.is_unread && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnreadDot, {})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-[0.8125rem] text-slate-500",
												children: request.company
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "max-w-56 px-4 py-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-slate-700",
										children: request.email
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-[0.8125rem] text-slate-500 tabular-nums",
										children: request.phone
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "hidden px-4 py-3.5 whitespace-nowrap text-slate-600 xl:table-cell",
									children: request.rooms.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status }), request.status.value === "scheduled" && request.scheduled_at && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs whitespace-nowrap text-violet-700",
										children: request.scheduled_at.label
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-4 py-3.5 whitespace-nowrap",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-slate-700",
										children: request.received_at.date
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[0.8125rem] text-slate-400",
										children: request.received_at.ago
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "pe-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500" })
								})
							]
						}, request.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-slate-100 md:hidden",
					children: requests.data.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link_default, {
						href: route("admin.demo-requests.show", request.id),
						className: cn("flex gap-3 px-4 py-4 transition hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none", request.is_unread && "bg-brand-mist/40"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { name: request.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("truncate text-slate-900", request.is_unread ? "font-bold" : "font-semibold"),
											children: request.name
										}),
										request.is_unread && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnreadDot, {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "ms-auto shrink-0 text-xs text-slate-400",
											children: request.received_at.ago
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-[0.8125rem] text-slate-500",
									children: [
										request.company,
										" · ",
										request.rooms.label
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: request.status })
								})
							]
						})]
					}) }, request.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pagination, {
					paginator: requests,
					noun: "requests"
				})
			]
		})
	] });
}
Index.layout = (page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLayout, { children: page });
export { Index as default };
