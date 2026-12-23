import { a as Reveal, g as BedDouble, h as Gift, i as QuestionList, l as Word, r as FaqStructuredData, s as DrawnUnderline, t as SiteLayout, u as shimmerClassName } from "./SiteLayout-Xy88ZrW7.js";
import { a as createLucideIcon, i as buttonVariants, o as cn } from "./BrandLogo-lTVbnyTO.js";
import { f as __toESM, l as require_react, n as Head_default, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { t as Check } from "./check-CkgwdGzk.js";
import { n as Minus } from "./sparkles-BGbsAg9C.js";
// node_modules/lucide-react/dist/esm/icons/tag.mjs
var __iconData = {
	name: "tag",
	size: 24,
	node: [["path", {
		d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
		key: "vktsd0"
	}], ["circle", {
		cx: "7.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor",
		key: "kqv944"
	}]]
};
__iconData.node;
var Tag = createLucideIcon(__iconData);
// resources/js/Pages/Pricing.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/** The currencies to see the prices in, in the order of their tabs. The plans are priced in dirhams. */
var CURRENCIES = [
	{
		code: "USD",
		sign: "$",
		name: "US dollar"
	},
	{
		code: "AED",
		name: "UAE dirham"
	},
	{
		code: "SAR",
		name: "Saudi riyal"
	},
	{
		code: "PKR",
		name: "Pakistani rupee"
	},
	{
		code: "EUR",
		sign: "€",
		name: "Euro"
	}
];
/** What a plan can have beyond the modules every plan has, by its name in config/estatecamp.php. */
var EXTRAS = [
	{
		key: "team_chat",
		label: "Team chat"
	},
	{
		key: "quotations",
		label: "Quotations"
	},
	{
		key: "payroll",
		label: "Staff, attendance and payroll"
	},
	{
		key: "team_setup",
		label: "Our team sets up your camps with you"
	},
	{
		key: "priority_support",
		label: "Priority support"
	}
];
/** The modules every plan has. */
var CORE = [
	"Rooms, shops and apartments",
	"Contracts and clients",
	"Cheques, payments and invoices",
	"Landlords and head leases",
	"Maintenance and AMCs",
	"Reports and VAT",
	"Permissions, page by page",
	"Arabic and English"
];
var number = (value) => value.toLocaleString("en-US");
/** The free months every plan starts with, in words: "1 month" or "2 months". */
var freeLabel = (months) => months === 1 ? "1 month" : `${months} months`;
/** A day such as 2027-01-10 as "10 January", with its year when asked. */
var dayLabel = (day, withYear = false) => (/* @__PURE__ */ new Date(`${day}T00:00:00Z`)).toLocaleDateString("en-GB", {
	day: "numeric",
	month: "long",
	timeZone: "UTC",
	...withYear && { year: "numeric" }
});
/** The rooms a plan is for, from where the plan before it ends. */
var roomsLabel = (plan, previous) => {
	if (!previous) return `Up to ${number(plan.rooms)}`;
	return plan.rooms === null ? `Over ${number(previous.rooms)}` : `${number(previous.rooms + 1)} to ${number(plan.rooms)}`;
};
/**
* One choice out of a few, on a soft track with a white pill on the one chosen.
*/
function PillChoice({ legend, value, choices, onChange, className }) {
	const name = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
		className: cn("inline-flex max-w-full rounded-full bg-[#eaf1fb] p-1 ring-1 ring-brand-navy/[0.07] ring-inset", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
			className: "sr-only",
			children: legend
		}), choices.map((choice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			title: choice.title,
			className: "flex h-11 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[0.9375rem] font-semibold whitespace-nowrap text-slate-600 transition-colors duration-200 hover:text-brand-navy has-checked:bg-white has-checked:text-brand-navy has-checked:shadow-[0_1px_3px_rgb(0_8_81/0.12),0_4px_12px_-4px_rgb(0_8_81/0.15)] has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "radio",
					name,
					checked: choice.value === value,
					onChange: () => onChange(choice.value),
					className: "sr-only"
				}),
				choice.label,
				choice.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[0.8125rem] text-emerald-700",
					children: choice.note
				})
			]
		}, choice.value))]
	});
}
/**
* The offer that is running: how much it takes off, and until when.
*/
function OfferBanner({ offer }) {
	const daysLeft = {
		0: "Last day today",
		1: "1 day left"
	}[offer.daysLeft] ?? `${offer.daysLeft} days left`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex max-w-3xl flex-col items-center gap-x-6 gap-y-4 rounded-[1.75rem] bg-linear-to-r from-[#fdeebd] via-brand-sun to-[#fbd25a] p-5 text-center text-brand-navy shadow-[0_24px_48px_-28px_rgb(180_120_0/0.6)] sm:flex-row sm:px-7 sm:text-start",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": "true",
				className: "grid size-12 shrink-0 place-items-center rounded-2xl bg-white/70 text-gold-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "size-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance",
					children: [offer.yearlyOff, "% off when you pay yearly"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "mt-0.5 block font-medium",
					children: [offer.monthlyOff, "% off when you pay monthly. On every plan."]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "shrink-0 rounded-2xl bg-white/70 px-4 py-2.5 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-display text-lg leading-tight font-extrabold whitespace-nowrap",
					children: daysLeft
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "block text-sm whitespace-nowrap",
					children: ["Ends ", dayLabel(offer.endsOn)]
				})]
			})
		]
	});
}
/**
* One plan: the rooms it is for, its price, and what it has.
* `isMain` is the one on the deep blue.
*/
function PlanCard({ plan, previous, isYearly, money, isMain }) {
	const { appLinks, pricing } = usePage().props;
	const { offer, yearlyMonths, freeMonths } = pricing;
	const price = isYearly ? plan.yearly.perMonth : plan.monthly.now;
	const isReduced = price < plan.monthly.full;
	const saving = offer ? `${isYearly ? offer.yearlyOff : offer.monthlyOff}% off` : `${12 - yearlyMonths} months free`;
	const added = EXTRAS.filter(({ key }) => plan.includes.includes(key) && !previous?.includes.includes(key)).map(({ label }) => label);
	const features = previous ? added : CORE;
	const rooms = roomsLabel(plan, previous);
	const line = isMain ? "border-white/20" : "border-slate-200";
	const quiet = isMain ? "text-white/80" : "text-slate-600";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"aria-labelledby": `plan-${plan.key}`,
		className: cn("relative isolate flex flex-col rounded-[1.75rem] p-6 sm:p-7", isMain ? "bg-linear-to-br from-[#16399c] via-brand-royal to-[#1d6fc8] text-white shadow-[0_40px_80px_-36px_rgb(30_64_175/0.75)]" : "bg-white text-slate-900 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-40px_rgb(30_64_175/0.4)] ring-1 ring-slate-200/80"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: `plan-${plan.key}`,
					className: cn("font-display text-2xl font-extrabold tracking-[-0.03em]", !isMain && "text-brand-navy"),
					children: plan.name
				}), freeMonths > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-bold whitespace-nowrap", isMain ? "bg-brand-sun text-brand-navy" : "bg-[#fdeebd] text-gold-ink ring-1 ring-brand-sun/70"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, {
							"aria-hidden": "true",
							className: "size-3.5"
						}),
						freeLabel(freeMonths),
						" free"
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("mt-3 flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-semibold", isMain ? "bg-white/12" : "bg-brand-mist text-brand-navy"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BedDouble, {
						"aria-hidden": "true",
						className: cn("size-5 shrink-0", isMain ? "text-brand-sun" : "text-brand-ink")
					}),
					rooms,
					" rooms"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 flex min-h-7 items-center justify-between gap-2",
				children: isReduced && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("s", {
					className: cn("font-medium tabular-nums", isMain ? "text-white/70" : "text-slate-500"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Full price "
					}), money(plan.monthly.full)]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("rounded-full px-2.5 py-1 text-[0.8125rem] font-bold whitespace-nowrap", isMain ? "bg-brand-sun text-brand-navy" : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"),
					children: saving
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 font-display text-[2.375rem] leading-tight font-extrabold tracking-[-0.04em] whitespace-nowrap tabular-nums xl:text-[2.125rem]", !isMain && "text-brand-navy"),
				children: money(price)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-1 font-medium", quiet),
				children: "a month"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: cn("mt-1 text-sm", quiet),
				children: [isYearly ? `${money(plan.yearly.now)} paid once a year` : "paid every month", freeMonths > 0 && `, after your free ${freeMonths === 1 ? "month" : "months"}`]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: `${appLinks.getStarted}?plan=${plan.key}&billing=${isYearly ? "yearly" : "monthly"}`,
				className: cn(buttonVariants({
					variant: isMain ? "inverse" : "default",
					size: "lg"
				}), "mt-6 w-full rounded-full font-semibold"),
				children: ["Choose ", plan.name]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("mt-6 border-t pt-6", line),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: previous ? `Everything in ${previous.name}${features.length ? ", and" : ", with higher limits"}` : "In every plan"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-2.5 text-[0.9375rem] empty:hidden",
					children: features.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							"aria-hidden": "true",
							className: cn("mt-1 size-4 shrink-0", isMain ? "text-brand-sun" : "text-emerald-600")
						}), label]
					}, label))
				})]
			})
		]
	});
}
/**
* Every limit and feature, plan beside plan. Phones go without it: four
* plans do not fit beside each other, and the cards say the same.
*/
function ComparisonTable({ plans }) {
	const everyPlan = plans.map(() => true);
	const groups = [{
		name: "Limits",
		rows: [["Rooms, shops and apartments", plans.map((plan, index) => roomsLabel(plan, plans[index - 1]))], ["Camps and properties", plans.map(() => "Unlimited")]]
	}, {
		name: "Features",
		rows: [...CORE.map((label) => [label, everyPlan]), ...EXTRAS.map(({ key, label }) => [label, plans.map((plan) => plan.includes.includes(key))])]
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "compare-title",
		className: "mx-auto hidden max-w-7xl px-8 pt-28 md:block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id: "compare-title",
			className: "text-center font-display text-3xl font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[2.75rem]",
			children: "Compare the plans"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 overflow-x-auto rounded-[1.75rem] bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-40px_rgb(30_64_175/0.4)] ring-1 ring-slate-200/80",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full border-collapse text-[0.9375rem]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { className: "w-[32%] px-7 py-5" }), plans.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					scope: "col",
					className: "px-3 py-5 text-center font-display text-lg font-extrabold text-brand-navy",
					children: plan.name
				}, plan.key))] }) }), groups.map(({ name, rows }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "bg-brand-mist",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						colSpan: plans.length + 1,
						scope: "colgroup",
						className: "px-7 py-2.5 text-start font-semibold text-brand-ink",
						children: name
					})
				}), rows.map(([label, values]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-b border-slate-100 last:border-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						scope: "row",
						className: "px-7 py-3.5 text-start font-medium text-slate-700",
						children: label
					}), values.map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "px-3 py-3.5 text-center font-semibold text-slate-900 tabular-nums",
						children: [
							value === true && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								"aria-label": "Included",
								className: "mx-auto size-5 text-emerald-600"
							}),
							value === false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
								"aria-label": "Not included",
								className: "mx-auto size-5 text-slate-300"
							}),
							typeof value === "string" && value
						]
					}, plans[index].key))]
				}, label))] }, name))]
			})
		})]
	});
}
/** The questions on price. */
function pricingQuestions({ offer, yearlyMonths, freeMonths, plans }) {
	return [
		freeMonths > 0 && {
			topic: "Free month",
			question: freeMonths === 1 ? "Is the first month free?" : `Are the first ${freeMonths} months free?`,
			answer: `Yes. Every plan is free for the first ${freeLabel(freeMonths)}, from the day you sign up. You pay for your month or year only after that.`
		},
		{
			topic: "Rooms",
			question: "What counts as a room?",
			answer: "Every room, shop or apartment you add to EstateCamp counts as one, whether it is let or empty. The number of beds or people in it makes no difference."
		},
		{
			topic: "Choosing",
			question: "Which plan do we need?",
			answer: `Add up the rooms in all your camps and properties and choose the plan for that number. With 2,000 rooms, for example, that is ${plans.find((plan) => plan.rooms === null || plan.rooms >= 2e3).name}.`
		},
		offer ? {
			topic: "Offer",
			question: "What is the offer, and when does it end?",
			answer: `Every plan is ${offer.yearlyOff}% off when you pay yearly and ${offer.monthlyOff}% off when you pay monthly. The offer ends on ${dayLabel(offer.endsOn, true)}.`
		} : {
			topic: "Paying",
			question: "Can we pay for the whole year?",
			answer: `Yes. A year paid at once costs ${yearlyMonths} months instead of 12.`
		},
		{
			topic: "Changing",
			question: "What happens when we reach our plan’s limit?",
			answer: "Everything you already have keeps working. To add more rooms, contact us and we move you to a bigger plan."
		},
		{
			topic: "Renewing",
			question: "What happens when our month or year ends?",
			answer: "Contact us to renew. If the plan is not renewed by its last day, nobody in your company can sign in until it is. Your records stay saved."
		},
		{
			topic: "Setup",
			question: "Is there a setup fee, and is VAT included?",
			answer: "There is no setup fee. Prices do not include VAT."
		}
	].filter(Boolean);
}
function Pricing() {
	const { meta, pricing } = usePage().props;
	const { offer, yearlyMonths, freeMonths, plans, exchange } = pricing;
	const [isYearly, setIsYearly] = (0, import_react.useState)(true);
	const [currency, setCurrency] = (0, import_react.useState)("AED");
	const questions = pricingQuestions(pricing);
	/** An amount in dirhams, as it is in the currency chosen. */
	const money = (dirhams) => `${currency} ${number(Math.round(dirhams * (exchange.rates[currency] ?? 1)))}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLayout, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, {
			title: meta.title,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meta", {
				"head-key": "description",
				name: "description",
				content: meta.description
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqStructuredData, { questions }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "px-5 pt-12 sm:px-8 sm:pt-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-3xl text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-[2.625rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance text-brand-navy sm:text-[4rem] sm:leading-[1.05]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 0,
									children: "Pay"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 90,
									children: "for"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 180,
									children: "the"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 270,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative inline-block whitespace-nowrap",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: shimmerClassName,
											children: "rooms"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrawnUnderline, {
											id: "pricing-underline",
											delay: 800,
											className: "-bottom-[0.1em] left-[3%] h-[0.26em] w-[94%]"
										})]
									})
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 360,
									children: "you"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Word, {
									delay: 450,
									children: "run"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-5 max-w-2xl text-lg text-pretty text-slate-600 sm:text-xl",
							children: "Count your rooms and choose the plan for that number. Camps and properties are unlimited."
						}),
						freeMonths > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-brand-navy shadow-[0_1px_3px_rgb(0_8_81/0.12),0_8px_20px_-8px_rgb(0_8_81/0.2)] ring-1 ring-brand-navy/[0.07]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, {
									"aria-hidden": "true",
									className: "size-5 text-gold-ink"
								}),
								"Every plan is free for the first ",
								freeLabel(freeMonths).replace(/^1 /, "")
							]
						})
					]
				}),
				offer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-9",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferBanner, { offer })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-9 flex max-w-7xl flex-col items-center justify-between gap-4 lg:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillChoice, {
						legend: "How you pay",
						value: isYearly ? "yearly" : "monthly",
						onChange: (value) => setIsYearly(value === "yearly"),
						choices: [{
							value: "yearly",
							label: "Yearly",
							note: offer ? `${offer.yearlyOff}% off` : `${12 - yearlyMonths} months free`
						}, {
							value: "monthly",
							label: "Monthly",
							note: offer && `${offer.monthlyOff}% off`
						}]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillChoice, {
						legend: "Currency",
						value: currency,
						onChange: setCurrency,
						choices: CURRENCIES.map(({ code, sign, name }) => ({
							value: code,
							title: name,
							label: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [sign && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden sm:inline",
								children: [sign, " "]
							}), code] })
						}))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto mt-6 grid max-w-7xl gap-5 md:grid-cols-2 xl:grid-cols-4",
					children: plans.map((plan, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PlanCard, {
						plan,
						previous: plans[index - 1],
						isYearly,
						money,
						isMain: plan.key === "professional"
					}, plan.key))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-center text-sm text-pretty text-slate-600",
					children: [
						"Prices do not include VAT. There is no setup fee.",
						freeMonths > 0 && ` The first ${freeMonths === 1 ? "month is" : `${freeMonths} months are`} free on every plan.`,
						currency !== "AED" && ` Converted from AED at the rate of ${dayLabel(exchange.date, true)}.`
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComparisonTable, { plans }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-labelledby": "pricing-faq-title",
			className: "mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "pricing-faq-title",
				className: "text-center font-display text-3xl font-extrabold tracking-[-0.035em] text-balance text-brand-navy sm:text-[2.75rem]",
				children: "Questions about the price"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				threshold: .15,
				className: "mt-10 flex flex-col gap-1 rounded-[1.75rem] bg-white/80 p-2 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_30px_60px_-36px_rgb(30_64_175/0.35)] ring-1 ring-slate-200/70",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionList, {
					name: "pricing-faq",
					questions
				})
			})]
		})
	] });
}
export { Pricing as default };
