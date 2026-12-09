import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as ArrowDown } from "../_libs/lucide-react.mjs";
import { a as string, i as object, t as email } from "../_libs/zod.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Cj1GfGRH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var studio = {
	name: "Mara Ellison",
	role: "Design engineer",
	email: "studio@maraellison.com",
	location: "Lisbon"
};
var categories = [
	"All",
	"Product",
	"Editorial",
	"Systems",
	"Identity"
];
var projects = [
	{
		id: "harbor",
		title: "Harbor Ledger",
		category: "Product",
		year: "2025",
		client: "Harbor",
		role: "Design and front end",
		summary: "A private ledger that treats figures like typography.",
		note: "The account home had become a wall of cards. We replaced it with one statement: a single column, tabular figures, and a margin for the notes a banker actually writes. Type does the hierarchy. Color barely appears.",
		outcomes: ["Eleven summary cards reduced to one statement", "Figures locked to a tabular grid"]
	},
	{
		id: "field",
		title: "Field Notes",
		category: "Editorial",
		year: "2024",
		client: "Field & Rule",
		role: "Art direction",
		summary: "A magazine for writers who prefer the long walk.",
		note: "An issue system for essays that can run long without feeling like a blog. Cover grid, caption style, and a reading measure that stays near sixty-six characters, including on a phone.",
		outcomes: ["Essay measure held near 66 characters", "One reading theme shared by print and phone"]
	},
	{
		id: "atelier",
		title: "Atelier Index",
		category: "Systems",
		year: "2024",
		client: "Atelier North",
		role: "Design systems",
		summary: "Tokens taken from the workshop, not invented in a file.",
		note: "The furniture house already had a visual language in paper samples and catalogs. We named the radii, the type steps, and the material colors, then used that list for the product site. Nothing in the system was new. It was finally written down.",
		outcomes: ["Print samples became the token source", "Catalog and site share one type ramp"]
	},
	{
		id: "northline",
		title: "Northline",
		category: "Identity",
		year: "2023",
		client: "Northline Rail",
		role: "Identity and wayfinding",
		summary: "Wayfinding for a coastal line, with almost no noise.",
		note: "Stations had accumulated signs. The new system is one steel panel, one typeface, and a color taken from the platform stone. The station name is set once, large, and left alone.",
		outcomes: ["Sign types cut from nine to one", "Station names set in a single size"]
	},
	{
		id: "press",
		title: "Press Room",
		category: "Editorial",
		year: "2023",
		client: "Press Room",
		role: "Product design",
		summary: "A publisher’s archive, organized like a colophon.",
		note: "Backlist, rights, and issue history lived in three spreadsheets. The archive reads as a colophon first: title, year, printer, then the rest. Search is a quiet field, not a dashboard.",
		outcomes: ["Three spreadsheets became one reading order", "Each title opens on its colophon"]
	},
	{
		id: "hours",
		title: "Studio Hours",
		category: "Product",
		year: "2022",
		client: "Independent practices",
		role: "Product design and front end",
		summary: "Booking for studios that still keep appointment cards.",
		note: "A scheduler that looks like the card on a studio desk: the day, the hour, and who is coming. No marketplace chrome. The confirmation reads as a short letter.",
		outcomes: ["A week reads as a column, not a grid of pills", "Confirmations written as letters"]
	}
];
var skillGroups = [
	{
		title: "Interface",
		items: [
			["Composition", "Grids, measure, and what to leave out"],
			["Type systems", "Pairing, hierarchy, and tabular figures"],
			["Art direction", "Covers, sequences, and photographic crops"],
			["Prototyping", "Clickable studies before the real build"]
		]
	},
	{
		title: "Engineering",
		items: [
			["React", "Interfaces that stay as quiet as the design"],
			["TypeScript", "Types as part of the spec, not a later pass"],
			["Accessibility", "Keyboard, names, contrast, and reduced motion"],
			["Design tokens", "One list shared by design and code"]
		]
	},
	{
		title: "Practice",
		items: [
			["Interviews", "Listening before the first grid"],
			["Workshops", "Decisions made in the room, then written down"],
			["Writing", "Interface copy with a measured line"],
			["Editorial", "Issues, archives, and long reading"]
		]
	}
];
var facts = [
	["Based", "Lisbon, working remotely"],
	["Practice", "Since 2014"],
	["Focus", "Product, editorial, identity"],
	["Booking", "A few projects in 2027"]
];
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "02 — About"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-12 md:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "section-title",
							children: "A practice between the page and the product."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 max-w-prose space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mara Ellison is a design engineer in Lisbon. The work is the overlap most teams split in two: the drawing, and the code that has to keep its promises." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Clients are usually publishers, small product companies, and studios that already care how a thing is made. Engagements are few, and they run long enough to finish." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Before the studio she was at Atelier North, and before that she set type for the press Field & Rule — paper, sequence, and a narrow measure." })
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "md:col-span-4 md:col-start-9",
						children: facts.map(([term, detail]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-line py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm text-muted",
								children: term
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: detail
							})]
						}, term))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pull mt-16 max-w-3xl text-balance",
					children: "Booking a small number of projects for 2027. Write if the work should be quiet."
				})
			]
		})
	});
}
var schema = object({
	name: string().trim().min(2, "Please enter your name."),
	email: email("Enter a valid email."),
	message: string().trim().min(12, "Add a little more detail.").max(1500, "Try a shorter note — under 1,500 characters.")
});
var empty = {
	name: "",
	email: "",
	message: ""
};
function mailHref(data) {
	const subject = `Studio inquiry from ${data.name}`;
	const body = `${data.message}\n\n— ${data.name}\n${data.email}`;
	return `mailto:${studio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function Contact() {
	const formId = (0, import_react.useId)();
	const [values, setValues] = (0, import_react.useState)(empty);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(null);
	function update(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setErrors((current) => ({
			...current,
			[key]: void 0
		}));
	}
	function onSubmit(event) {
		event.preventDefault();
		const parsed = schema.safeParse(values);
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (typeof key === "string" && !next[key]) next[key] = issue.message;
			}
			setErrors(next);
			const first = parsed.error.issues[0]?.path[0];
			if (typeof first === "string") {
				const node = document.getElementById(`${formId}-${first}`);
				if (node instanceof HTMLElement) node.focus();
			}
			return;
		}
		setErrors({});
		setSent(parsed.data);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "04 — Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mt-4",
					children: "Write to the studio."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-sm",
					children: "A short note is enough: what you are making, and when you hope to start. Nothing you type here is stored."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: `mailto:${studio.email}`,
						className: "text-sm underline decoration-line underline-offset-4",
						children: studio.email
					})
				})
			] }), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "border-t border-line pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl font-medium",
						children: "Your note is ready."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "This page does not keep a copy. Open your mail app to send it to the studio."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						className: "mt-6 border-l border-line pl-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: sent.message }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
							className: "mt-3 text-muted",
							children: [
								sent.name,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: " · "
								}),
								sent.email
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: mailHref(sent),
							className: "tap inline-flex min-h-11 items-center bg-ink px-5 text-sm text-paper",
							children: "Open mail"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "tap min-h-11 border border-line px-5 text-sm",
							onClick: () => setSent(null),
							children: "Edit note"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-6",
				onSubmit,
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-6 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: `${formId}-name`,
							label: "Name",
							value: values.name,
							error: errors.name,
							autoComplete: "name",
							onChange: (value) => update("name", value)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							id: `${formId}-email`,
							label: "Email",
							type: "email",
							value: values.email,
							error: errors.email,
							autoComplete: "email",
							onChange: (value) => update("email", value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: `${formId}-message`,
						label: "Note",
						value: values.message,
						error: errors.message,
						multiline: true,
						onChange: (value) => update("message", value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "tap min-h-11 bg-ink px-6 text-sm font-medium text-paper",
						children: "Prepare note"
					})
				]
			})]
		})
	});
}
function Field({ id, label, value, error, onChange, type = "text", autoComplete, multiline = false }) {
	const errorId = `${id}-error`;
	const shared = {
		id,
		value,
		name: id,
		"aria-invalid": error ? true : void 0,
		"aria-describedby": error ? errorId : void 0,
		onChange: (event) => onChange(event.target.value)
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "field",
		htmlFor: id,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "field-label",
				children: label
			}),
			multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				...shared,
				rows: 5
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				...shared,
				type,
				autoComplete
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				id: errorId,
				className: "text-sm",
				children: error
			}) : null
		]
	});
}
var index = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#skills",
		label: "Skills"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "bg-ink text-paper",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#top",
				className: "footer-name inline-block",
				children: studio.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 grid gap-10 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm on-ink-muted",
						children: "Index"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-2",
						children: index.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: link.href,
							className: "footer-link inline-flex min-h-11 items-center",
							children: link.label
						}) }, link.href))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm on-ink-muted",
							children: "Studio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4",
							children: studio.location
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${studio.email}`,
								className: "footer-link",
								children: studio.email
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm on-ink-muted",
							children: "Replies within a week."
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm on-ink-muted",
							children: "Colophon"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-normal",
							children: "Set in Fraunces and Outfit. Designed and built as one practice."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm on-ink-muted tabular-nums",
							children: ["© 2026 ", studio.name]
						})
					] })
				]
			})]
		})
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var links = [
	{
		href: "#work",
		label: "Work"
	},
	{
		href: "#about",
		label: "About"
	},
	{
		href: "#skills",
		label: "Skills"
	},
	{
		href: "#contact",
		label: "Contact"
	}
];
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		function onKey(event) {
			if (event.key === "Escape") setOpen(false);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 border-b border-line bg-paper",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#top",
					className: "text-sm font-medium tracking-wide",
					children: studio.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-1 md:flex",
					"aria-label": "Primary",
					children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: link.href,
						className: "min-h-11 px-3 py-2 text-sm",
						children: link.label
					}, link.href))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "tap min-h-11 px-2 text-sm md:hidden",
					"aria-expanded": open,
					"aria-controls": "site-menu",
					onClick: () => setOpen((value) => !value),
					children: open ? "Close" : "Menu"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "site-menu",
			className: cn("menu-panel", open && "is-open"),
			inert: !open,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mx-auto grid max-w-6xl px-5 py-2",
				"aria-label": "Mobile",
				children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: link.href,
					className: "font-display py-3 text-3xl",
					onClick: () => setOpen(false),
					children: link.label
				}, link.href))
			})
		})]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 pt-16 pb-20 md:pt-24 md:pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					studio.location,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: " · "
					}),
					"Independent practice"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "display mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block",
					children: "Mara"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block",
					children: "Ellison"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-8 md:grid-cols-12 md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xl text-lg md:col-span-7",
					children: "Design engineer. I shape interfaces with the restraint of a printed page — a clear measure, a steady grid, and nothing shouting."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4 md:col-start-9",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Booking a few projects for 2027."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#work",
						className: "mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium",
						children: ["View selected work", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
							className: "size-4",
							"aria-hidden": "true"
						})]
					})]
				})]
			})
		]
	});
}
function Skills() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "skills",
		className: "border-t border-line",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "03 — Skills"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "section-title mt-4 max-w-xl",
					children: "What the work actually uses."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-12 md:grid-cols-3",
					children: skillGroups.map((group, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display border-b border-line pb-3 text-2xl font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mr-3 text-sm text-muted tabular-nums",
							children: ["0", index + 1]
						}), group.title]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: group.items.map(([name, note]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-b border-line py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: note
						})]
					}, name)) })] }, group.title))
				})
			]
		})
	});
}
var labels = {
	harbor: "01",
	field: "No. 07",
	atelier: "Index",
	northline: "N",
	hours: "09"
};
function ProjectPlate({ id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `plate plate-${id}`,
		"aria-hidden": "true",
		children: [
			id === "atelier" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "atelier-grid",
				children: Array.from({ length: 12 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: i === 5 || i === 6 ? "is-ink" : void 0 }, i))
			}) : null,
			id === "press" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "press-sheets",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vol. III" })
				]
			}) : null,
			labels[id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "plate-label",
				children: labels[id]
			}) : null
		]
	});
}
function Work() {
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [active, setActive] = (0, import_react.useState)(null);
	const [announce, setAnnounce] = (0, import_react.useState)("");
	const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
	function select(next) {
		setFilter(next);
		setActive(null);
		const count = next === "All" ? projects.length : projects.filter((project) => project.category === next).length;
		setAnnounce(`${next}. ${count} ${count === 1 ? "study" : "studies"}.`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "work",
		className: "border-t border-line",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "01 — Work"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "section-title max-w-xl",
						children: "Selected work"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "max-w-sm text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hint-fine",
							children: "Hover a plate to read the line. Open it for the case."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hint-coarse",
							children: "Each plate carries its line. Open it for the case."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "group",
						"aria-label": "Filter by category",
						className: "flex flex-wrap gap-2",
						children: categories.map((item) => {
							const selected = filter === item;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("tap min-h-11 rounded-full border px-4 text-sm", selected ? "border-ink bg-ink text-paper" : "border-line bg-transparent text-ink hover:border-ink"),
								"aria-pressed": selected,
								onClick: () => select(item),
								children: item
							}, item);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted tabular-nums",
						children: [
							visible.length,
							" ",
							visible.length === 1 ? "study" : "studies"
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "sr-only",
					"aria-live": "polite",
					children: announce
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "work-grid mt-12",
					children: visible.map((project, index) => {
						const featured = filter === "All" && index === 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: cn("card-enter", featured && "md:col-span-2"),
							style: { animationDelay: `calc(${index} * var(--motion-stagger))` },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: cn("work-card", featured && "plate-wide"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "plate-wrap",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "plate-art",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectPlate, { id: project.id })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "work-meta",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-2xl leading-tight font-medium",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "work-open",
													"aria-haspopup": "dialog",
													onClick: () => setActive(project),
													children: project.title
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-muted tabular-nums",
												children: project.year
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-muted",
											children: [
												project.category,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: " · "
												}),
												project.client
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "summary",
										children: project.summary
									})
								]
							})
						}, project.id);
					})
				}),
				visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-10 text-muted",
					children: "Nothing in this category."
				}) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: active !== null,
			onOpenChange: (open) => {
				if (!open) setActive(null);
			},
			children: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "dialog-overlay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
				className: "dialog-panel",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dialog-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [
									active.category,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: " · "
									}),
									active.year
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								className: "tap min-h-11 px-2 text-sm",
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectPlate, { id: active.id }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display mt-6 text-3xl font-medium",
							children: active.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "mt-4 leading-normal",
							children: active.note
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-6 grid grid-cols-2 gap-4 border-t border-line pt-6 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Client"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: active.client
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted",
								children: "Role"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "mt-1",
								children: active.role
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 space-y-3 border-t border-line pt-6",
							children: active.outcomes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "mt-2 size-1 shrink-0 bg-ink"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, item))
						})
					]
				})
			})] }) : null
		})]
	});
}
function PortfolioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "top",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#work",
				children: "Skip to work"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Work, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skills, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortfolioPage, {});
}
//#endregion
export { Home as component };
