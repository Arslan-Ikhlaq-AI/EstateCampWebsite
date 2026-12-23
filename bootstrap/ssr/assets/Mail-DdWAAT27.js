import { c as CardHeader, f as plural, n as PageHeader, r as TriangleExclamationPoint, s as Card, t as AdminLayout } from "./AdminLayout-BBHGVdij.js";
import { i as Switch, n as Input, r as Select, t as Field } from "./FormControls-RbC4MC0M.js";
import { a as createLucideIcon, i as buttonVariants, o as cn } from "./BrandLogo-lTVbnyTO.js";
import { n as Head_default, o as useForm, s as usePage, t as require_jsx_runtime } from "./jsx-runtime-BuXN_jS3.js";
import { i as CircleCheck } from "./x-D34mG2MY.js";
import { t as LoaderCircle } from "./loader-circle-DGQqWAPU.js";
import { n as Send, t as Users } from "./users-CXEm2qpp.js";
// node_modules/lucide-react/dist/esm/icons/at-sign.mjs
var __iconData$1 = {
	name: "at-sign",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}], ["path", {
		d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",
		key: "7n84p3"
	}]]
};
__iconData$1.node;
var AtSign = createLucideIcon(__iconData$1);
// node_modules/lucide-react/dist/esm/icons/info.mjs
var __iconData = {
	name: "info",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "M12 16v-4",
			key: "1dtifu"
		}],
		["path", {
			d: "M12 8h.01",
			key: "e9boi3"
		}]
	]
};
__iconData.node;
var Info = createLucideIcon(__iconData);
// resources/js/Pages/Admin/Settings/Mail.jsx
var import_jsx_runtime = require_jsx_runtime();
/** Mailers that keep emails on the server instead of delivering them. */
var UNDELIVERED_MAILERS = ["log", "array"];
/**
* The website's own domain for the cPanel preset, or estatecamp.com while
* it runs on a local address.
*/
function siteDomain(url) {
	try {
		const host = new URL(url).hostname.replace(/^www\./, "");
		return /^[\d.]+$|^localhost$/.test(host) ? "estatecamp.com" : host;
	} catch {
		return "estatecamp.com";
	}
}
/**
* Where emails go out now: the saved SMTP account, or the .env mailer.
*/
function DeliveryStatus({ isActive, settings, fallback }) {
	if (isActive) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-200/80",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 size-5 shrink-0 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-emerald-900",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: "Emails are on."
				}),
				" They go out through",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-semibold",
					children: [
						settings.host,
						":",
						settings.port
					]
				}),
				" ",
				"from ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: settings.from_address
				}),
				"."
			]
		})]
	});
	const isUndelivered = UNDELIVERED_MAILERS.includes(fallback.mailer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("mb-6 flex items-start gap-3 rounded-2xl p-4 ring-1", isUndelivered ? "bg-amber-50 ring-amber-200/80" : "bg-sky-50 ring-sky-200/80"),
		children: [isUndelivered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleExclamationPoint, { className: "mt-0.5 size-5 shrink-0 text-amber-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-5 shrink-0 text-sky-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: cn("text-sm", isUndelivered ? "text-amber-950" : "text-sky-950"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold",
					children: "The SMTP account below is off."
				}),
				" Emails go through the mailer in .env (",
				fallback.mailer,
				fallback.host ? `, ${fallback.host}` : "",
				")",
				isUndelivered ? ", which only writes them to the log: nobody receives them until SMTP is set up here." : "."
			]
		})]
	});
}
/**
* The SMTP account the website sends from, with presets for the common providers.
*/
function SmtpForm({ settings, encryptionOptions }) {
	const { ziggy } = usePage().props;
	const { has_password: hasPassword, ...saved } = settings;
	const form = useForm({
		...saved,
		port: saved.port ?? "",
		host: saved.host ?? "",
		username: saved.username ?? "",
		from_address: saved.from_address ?? "",
		from_name: saved.from_name ?? "",
		password: ""
	});
	const presets = [
		{
			label: "Google Workspace",
			host: "smtp.gmail.com",
			port: 587,
			encryption: "tls"
		},
		{
			label: "Microsoft 365",
			host: "smtp.office365.com",
			port: 587,
			encryption: "tls"
		},
		{
			label: "Zoho Mail",
			host: "smtp.zoho.com",
			port: 465,
			encryption: "ssl"
		},
		{
			label: "Namecheap Private Email",
			host: "mail.privateemail.com",
			port: 465,
			encryption: "ssl"
		},
		{
			label: "cPanel email",
			host: `mail.${siteDomain(ziggy.url)}`,
			port: 465,
			encryption: "ssl"
		}
	];
	const submit = (event) => {
		event.preventDefault();
		form.put(route("admin.settings.mail.update"), {
			preserveScroll: true,
			preserveState: true,
			onSuccess: () => {
				const values = {
					...form.data,
					password: ""
				};
				form.setData(values);
				form.setDefaults(values);
			}
		});
	};
	const field = (name) => ({
		id: name,
		value: form.data[name] ?? "",
		error: form.errors[name],
		onChange: (event) => form.setData(name, event.target.value)
	});
	const needsAppPassword = /gmail|office365|outlook/.test(form.data.host);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"aria-labelledby": "smtp-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			id: "smtp-title",
			title: "SMTP account",
			description: "The mailbox the website sends demo alerts and confirmations from."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 p-5 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "enabled",
						checked: form.data.enabled,
						onChange: (enabled) => form.setData("enabled", enabled),
						label: "Send emails with this account",
						description: "While it’s off, the MAIL_* settings in .env are used instead."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium text-slate-700",
						children: "Fill in for"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-2",
						children: presets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => form.setData({
								...form.data,
								host: preset.host,
								port: preset.port,
								encryption: preset.encryption
							}),
							className: cn("rounded-full px-3 py-1 text-[0.8125rem] font-medium ring-1 transition focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none", form.data.host === preset.host ? "bg-brand-mist text-brand-navy ring-brand-cyan/40" : "text-slate-600 ring-slate-200 hover:bg-slate-50 hover:text-slate-800"),
							children: preset.label
						}, preset.label))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "host",
								label: "SMTP server",
								error: form.errors.host,
								className: "sm:col-span-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("host"),
									placeholder: "smtp.example.com",
									autoComplete: "off",
									spellCheck: false
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "port",
								label: "Port",
								error: form.errors.port,
								className: "sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("port"),
									type: "number",
									inputMode: "numeric",
									min: 1,
									max: 65535,
									placeholder: "587"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "encryption",
								label: "Security",
								error: form.errors.encryption,
								className: "sm:col-span-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									...field("encryption"),
									children: encryptionOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: option.value,
										children: option.label
									}, option.value))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "username",
								label: "Username",
								hint: "Usually the full email address.",
								error: form.errors.username,
								optional: true,
								className: "sm:col-span-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("username"),
									autoComplete: "off",
									spellCheck: false,
									hint: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "password",
								label: "Password",
								hint: needsAppPassword ? "Use an app password from the account’s security settings, not the normal one." : hasPassword ? "Saved and encrypted. Leave blank to keep it." : "Stored encrypted.",
								error: form.errors.password,
								optional: true,
								className: "sm:col-span-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("password"),
									type: "password",
									autoComplete: "new-password",
									placeholder: hasPassword ? "••••••••••••" : "",
									hint: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "from_address",
								label: "Send from",
								hint: "The address people see the emails come from.",
								error: form.errors.from_address,
								className: "sm:col-span-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("from_address"),
									type: "email",
									placeholder: "hello@estatecamp.com",
									spellCheck: false,
									hint: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "from_name",
								label: "Sender name",
								error: form.errors.from_name,
								optional: true,
								className: "sm:col-span-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									...field("from_name"),
									placeholder: "EstateCamp"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t border-slate-100 pt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "send_confirmation",
							checked: form.data.send_confirmation,
							onChange: (sendConfirmation) => form.setData("send_confirmation", sendConfirmation),
							label: "Email a confirmation to whoever books a demo",
							description: "They get a thank-you with what they sent and what happens next. Replies reach the first address in the alert list."
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-3 rounded-b-2xl border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500",
					children: form.isDirty ? "You have unsaved changes." : "All changes saved."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: form.processing || !form.isDirty,
					className: buttonVariants({ variant: "brand" }),
					children: [form.processing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), "Save settings"]
				})]
			})]
		})]
	});
}
/**
* Who the demo request alerts go to, as DEMO_REQUEST_NOTIFY_EMAILS lists them.
*/
function Recipients({ recipients, invalidRecipients }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"aria-labelledby": "recipients-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			id: "recipients-title",
			title: "Who gets alerts",
			description: recipients.length > 0 ? `${plural(recipients.length, "person", "people")}, each emailed on their own about every new request.` : "Nobody yet."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 p-5 sm:px-6",
			children: [
				recipients.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex flex-col gap-2",
					children: recipients.map((address) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200/70",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, { className: "size-4 shrink-0 text-brand-ink" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: address
						})]
					}, address))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-900 ring-1 ring-amber-200/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-5 shrink-0 text-amber-600" }), "No addresses yet, so new requests only show up here."]
				}),
				invalidRecipients.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-lg bg-rose-50 px-3 py-2 text-[0.8125rem] text-rose-700 ring-1 ring-rose-100",
					children: ["Skipped, not valid addresses: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold break-all",
						children: invalidRecipients.join(", ")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[0.8125rem] text-slate-500",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Set them in ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-700",
								children: ".env"
							}),
							", separated by commas:"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "mt-2 rounded-lg bg-brand-navy px-3 py-2.5 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap text-sky-100",
							children: "DEMO_REQUEST_NOTIFY_EMAILS=sales@estatecamp.com,support@estatecamp.com,ceo@estatecamp.com"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2",
							children: [
								"On the server, run ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "rounded bg-slate-100 px-1 font-mono text-xs text-slate-700",
									children: "php artisan optimize"
								}),
								" after changing .env."
							]
						})
					]
				})
			]
		})]
	});
}
function TestEmail() {
	const { auth } = usePage().props;
	const form = useForm({ email: auth.user.email });
	const submit = (event) => {
		event.preventDefault();
		form.post(route("admin.settings.mail.test"), {
			preserveScroll: true,
			preserveState: true
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		"aria-labelledby": "test-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			id: "test-title",
			title: "Send a test email",
			description: "Check the saved settings deliver."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "flex flex-col gap-3 p-5 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					id: "test_email",
					label: "Send it to",
					error: form.errors.email,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "test_email",
						type: "email",
						value: form.data.email,
						onChange: (event) => form.setData("email", event.target.value),
						error: form.errors.email
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: form.processing,
					className: cn(buttonVariants({ variant: "outline" }), "w-full"),
					children: [form.processing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), form.processing ? "Sending…" : "Send test email"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-400",
					children: "It uses the settings as last saved."
				})
			]
		})]
	});
}
/**
* How the website sends its emails: the SMTP account, who the alerts go
* to, and a way to check it all works.
*/
function Mail({ settings, isActive, recipients, invalidRecipients, encryptionOptions, fallback }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head_default, { title: "Email · Admin" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Email",
			description: "How the website emails the team about demo requests, and thanks the people who book them."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DeliveryStatus, {
			isActive,
			settings,
			fallback
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-6 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SmtpForm, {
					settings,
					encryptionOptions
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 lg:col-span-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Recipients, {
					recipients,
					invalidRecipients
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestEmail, {})]
			})]
		})
	] });
}
Mail.layout = (page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminLayout, { children: page });
export { Mail as default };
