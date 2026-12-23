import { o as cn } from "./BrandLogo-lTVbnyTO.js";
import { t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
// resources/js/Components/Admin/EmptyState.jsx
var import_jsx_runtime = require_jsx_runtime();
/**
* What a list shows while it has nothing in it, and what to do about it.
*/
function EmptyState({ icon: Icon, title, description, action, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex flex-col items-center px-6 py-14 text-center", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid size-12 place-items-center rounded-2xl bg-brand-mist text-brand-ink ring-1 ring-brand-cyan/20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 font-display font-semibold text-brand-navy",
				children: title
			}),
			description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-sm text-sm text-pretty text-slate-500",
				children: description
			}),
			action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children: action
			})
		]
	});
}
export { EmptyState as t };
