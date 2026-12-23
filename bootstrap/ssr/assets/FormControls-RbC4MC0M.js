import { o as cn } from "./BrandLogo-lTVbnyTO.js";
import { t as ChevronDown } from "./chevron-down-ChD4H4rW.js";
import { t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
// resources/js/Components/Admin/FormControls.jsx
var import_jsx_runtime = require_jsx_runtime();
var controlClassName = "w-full rounded-lg border border-slate-200 bg-white px-3 text-[0.9375rem] text-slate-900 shadow-xs transition outline-none placeholder:text-slate-400 hover:border-slate-300 focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 aria-invalid:border-rose-400 aria-invalid:focus:ring-rose-500/15";
/**
* A form field: its label, the control, a hint under it, and its error in place of the hint.
*/
function Field({ id, label, hint, error, optional = false, className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col gap-1.5", className),
		children: [
			label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				htmlFor: id,
				className: "flex items-baseline justify-between gap-2 text-sm font-medium text-slate-700",
				children: [label, optional && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-normal text-slate-400",
					children: "Optional"
				})]
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				className: "text-[0.8125rem] text-rose-600",
				children: error
			}) : hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-hint`,
				className: "text-[0.8125rem] text-slate-500",
				children: hint
			})
		]
	});
}
/** The attributes that tie a control to its field's error or hint. */
function describedBy(id, error, hint) {
	if (error) return {
		"aria-invalid": true,
		"aria-describedby": `${id}-error`
	};
	return hint ? { "aria-describedby": `${id}-hint` } : {};
}
function Input({ id, error, hint, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		className: cn(controlClassName, "h-10", className),
		...describedBy(id, error, hint),
		...props
	});
}
function Textarea({ id, error, hint, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		id,
		className: cn(controlClassName, "py-2.5", className),
		...describedBy(id, error, hint),
		...props
	});
}
function Select({ id, error, hint, className, children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			id,
			className: cn(controlClassName, "h-10 appearance-none pe-9", className),
			...describedBy(id, error, hint),
			...props,
			children
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
			"aria-hidden": "true",
			className: "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-400"
		})]
	});
}
/**
* An on/off switch with its label and a line about what it does.
*/
function Switch({ id, checked, onChange, label, description, disabled = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: "block text-sm font-medium text-slate-800",
				children: label
			}), description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 block text-[0.8125rem] text-pretty text-slate-500",
				children: description
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			id,
			type: "button",
			role: "switch",
			"aria-checked": checked,
			disabled,
			onClick: () => onChange(!checked),
			className: cn("relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-brand-blue" : "bg-slate-200"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("inline-block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-200", checked ? "translate-x-5.5" : "translate-x-0.5") })
		})]
	});
}
export { Textarea as a, Switch as i, Input as n, Select as r, Field as t };
