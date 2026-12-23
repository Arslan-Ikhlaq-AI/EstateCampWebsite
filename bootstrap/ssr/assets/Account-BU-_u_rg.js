import { c as CardHeader, i as KeyRound, l as Avatar, n as PageHeader, s as Card, t as AdminLayout } from "./AdminLayout-BBHGVdij.js";
import { n as Input, t as Field } from "./FormControls-RbC4MC0M.js";
import { i as buttonVariants } from "./BrandLogo-lTVbnyTO.js";
import { n as Head_default, o as useForm, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { t as LoaderCircle } from "./loader-circle-DGQqWAPU.js";
// resources/js/Pages/Admin/Account.jsx
var import_jsx_runtime = require_jsx_runtime();
/**
* The bar under a form: whether it has changes, and the button that saves them.
*/
function FormFooter({ status, isDisabled, isProcessing, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-slate-500",
			children: status
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "submit",
			disabled: isDisabled,
			className: buttonVariants({ variant: "brand" }),
			children: [isProcessing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), label]
		})]
	});
}
/**
* The admin's name, as the panel and the timeline show it, and the email they sign in with.
*/
function Details() {
	const { auth } = usePage().props;
	const form = useForm({
		name: auth.user.name,
		email: auth.user.email
	});
	const submit = (event) => {
		event.preventDefault();
		form.put(route("admin.account.update"), {
			preserveScroll: true,
			onSuccess: (page) => {
				const values = {
					name: page.props.auth.user.name,
					email: page.props.auth.user.email
				};
				form.setData(values);
				form.setDefaults(values);
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"aria-labelledby": "details-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			id: "details-title",
			title: "Your details",
			description: "How the team sees you in the panel."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 p-5 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: auth.user.name,
							className: "size-14 text-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-semibold text-slate-800",
								children: auth.user.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm text-slate-500",
								children: auth.user.email
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "name",
						label: "Name",
						error: form.errors.name,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "name",
							value: form.data.name,
							onChange: (event) => form.setData("name", event.target.value),
							error: form.errors.name,
							autoComplete: "name",
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "email",
						label: "Email",
						hint: "You sign in with this.",
						error: form.errors.email,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "email",
							type: "email",
							value: form.data.email,
							onChange: (event) => form.setData("email", event.target.value),
							error: form.errors.email,
							hint: true,
							autoComplete: "email",
							spellCheck: false,
							required: true
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFooter, {
				status: form.isDirty ? "You have unsaved changes." : "All changes saved.",
				isDisabled: form.processing || !form.isDirty,
				isProcessing: form.processing,
				label: "Save details"
			})]
		})]
	});
}
/**
* A new password, given with the current one. While the admin still uses
* the starter password, it says so here.
*/
function Password() {
	const { admin } = usePage().props;
	const form = useForm({
		current_password: "",
		password: "",
		password_confirmation: ""
	});
	const submit = (event) => {
		event.preventDefault();
		form.put(route("admin.account.password"), {
			preserveScroll: true,
			onSuccess: () => form.reset(),
			onError: (errors) => {
				if (errors.current_password) form.reset("current_password");
			}
		});
	};
	const field = (name, autoComplete) => ({
		id: name,
		type: "password",
		value: form.data[name],
		error: form.errors[name],
		autoComplete,
		onChange: (event) => form.setData(name, event.target.value)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"aria-labelledby": "password-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			id: "password-title",
			title: "Password",
			description: "At least 10 characters. A short phrase is easy to remember and hard to guess."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 p-5 sm:px-6",
				children: [
					admin?.weakPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "status",
						className: "flex items-start gap-3 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-900 ring-1 ring-amber-200/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "mt-0.5 size-4.5 shrink-0 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: "You signed in with the starter password."
						}), " Anyone who knows it could sign in as you, so choose your own now."] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "current_password",
						label: "Current password",
						error: form.errors.current_password,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							...field("current_password", "current-password"),
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "password",
						label: "New password",
						error: form.errors.password,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							...field("password", "new-password"),
							minLength: 10,
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "password_confirmation",
						label: "New password again",
						error: form.errors.password_confirmation,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							...field("password_confirmation", "new-password"),
							minLength: 10,
							required: true
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormFooter, {
				status: "You stay signed in on this device.",
				isDisabled: form.processing || form.data.current_password === "" || form.data.password === "",
				isProcessing: form.processing,
				label: "Change password"
			})]
		})]
	});
}
/**
* The signed-in admin's own account: their details and their password.
*/
function Account() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, { title: "Your account · Admin" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Your account",
			description: "Your name, the email you sign in with, and your password."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Details, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Password, {})]
		})
	] });
}
Account.layout = (page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLayout, { children: page });
export { Account as default };
