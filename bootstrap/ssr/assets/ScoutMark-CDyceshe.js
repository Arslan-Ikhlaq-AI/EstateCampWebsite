import { f as __toESM, l as require_react, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { a as createLucideIcon, o as cn } from "./BrandLogo-lTVbnyTO.js";
// node_modules/lucide-react/dist/esm/icons/calendar-check.mjs
var __iconData = {
	name: "calendar-check",
	size: 24,
	node: [
		["path", {
			d: "M8 2v3",
			key: "1ioesn"
		}],
		["path", {
			d: "M16 2v3",
			key: "otl347"
		}],
		["rect", {
			x: "3",
			y: "3",
			width: "18",
			height: "18",
			rx: "2",
			key: "h1oib"
		}],
		["path", {
			d: "M3 9h18",
			key: "1pudct"
		}],
		["path", {
			d: "m9 15 2 2 4-4",
			key: "1grp1n"
		}]
	]
};
__iconData.node;
var CalendarCheck = createLucideIcon(__iconData);
// resources/js/Components/ScoutMark.jsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* ECScout's mark, the AI assistant's face, as the EstateCamp app draws it: a
* gold north star with a small companion star on the night navy of the
* EstateCamp sky. Size it with `className` (a 36px tile by default); the
* star scales with the tile.
*/
function ScoutMark({ className }) {
	const gradientId = `scout-star-${(0, import_react.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		"aria-hidden": "true",
		className: cn("relative isolate inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-linear-to-br from-[#0b4f8a] via-brand-navy to-brand-navy shadow-md shadow-brand-navy/25 inset-ring inset-ring-white/15", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -end-1/3 -top-1/3 -z-10 size-full rounded-full bg-brand-cyan/45 blur-md" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 24 24",
			className: "size-[64%]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: gradientId,
					x1: "0",
					y1: "0",
					x2: "1",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0",
						stopColor: "#fff6d8"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "1",
						stopColor: "#f5b415"
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M11 3.5Q11.65 12.35 20.5 13Q11.65 13.65 11 22.5Q10.35 13.65 1.5 13Q10.35 12.35 11 3.5Z",
					fill: `url(#${gradientId})`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M19 1.5Q19.25 4.25 22 4.5Q19.25 4.75 19 7.5Q18.75 4.75 16 4.5Q18.75 4.25 19 1.5Z",
					fill: "#ffffff",
					opacity: "0.92"
				})
			]
		})]
	});
}
/**
* The assistant's name, ECScout AI, set like the EstateCamp wordmark: "EC"
* in the surrounding sans, "Scout" in the serif italic. On dark surfaces
* pass `onDark` for the gold "Scout"; `withAi` adds the "AI" after it, for
* headers and labels. Running text writes the name plainly.
*/
function ScoutWordmark({ className, withAi = false, onDark = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("whitespace-nowrap", className),
		children: [
			"EC",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("ms-[0.02em] font-serif text-[1.12em] font-normal tracking-[-0.005em] italic", onDark ? "text-brand-sun" : "text-brand-ink"),
				children: "Scout"
			}),
			withAi && " AI"
		]
	});
}
export { ScoutWordmark as n, CalendarCheck as r, ScoutMark as t };
