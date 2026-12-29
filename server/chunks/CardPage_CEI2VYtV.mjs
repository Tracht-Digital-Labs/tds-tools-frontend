import { c as hostOf, h as whatsappHref, i as PROFILE_LABELS, l as mailHref, p as telHref, u as normalize } from "./model_BtSyk3Qb.mjs";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-tool-businesscard/src/cardpage/CardPage.tsx
var COPY = {
	de: {
		contact: "Kontakt",
		links: "Links",
		profiles: "Profile",
		save: "Kontakt speichern",
		phone: "Telefon",
		mobile: "Mobil",
		email: "E-Mail",
		whatsapp: "WhatsApp",
		website: "Website",
		newTab: "öffnet in neuem Tab",
		imprint: "Impressum",
		report: "Karte melden"
	},
	en: {
		contact: "Contact",
		links: "Links",
		profiles: "Profiles",
		save: "Save contact",
		phone: "Phone",
		mobile: "Mobile",
		email: "Email",
		whatsapp: "WhatsApp",
		website: "Website",
		newTab: "opens in a new tab",
		imprint: "Imprint",
		report: "Report this card"
	}
};
function Icon({ name, size = 22 }) {
	return /* @__PURE__ */ jsx("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.8,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		children: ICONS[name] ?? ICONS.link
	});
}
var ICONS = {
	save: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
		/* @__PURE__ */ jsx("circle", {
			cx: "9",
			cy: "7",
			r: "4"
		}),
		/* @__PURE__ */ jsx("path", { d: "M19 8v6M22 11h-6" })
	] }),
	phone: /* @__PURE__ */ jsx("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" }),
	mobile: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("rect", {
		x: "6",
		y: "2",
		width: "12",
		height: "20",
		rx: "2.5"
	}), /* @__PURE__ */ jsx("path", { d: "M11 18h2" })] }),
	mail: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2"
	}), /* @__PURE__ */ jsx("path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" })] }),
	whatsapp: /* @__PURE__ */ jsx("path", { d: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" }),
	website: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}), /* @__PURE__ */ jsx("path", { d: "M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })] }),
	link: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }), /* @__PURE__ */ jsx("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" })] }),
	linkedin: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" }),
		/* @__PURE__ */ jsx("rect", {
			x: "2",
			y: "9",
			width: "4",
			height: "12"
		}),
		/* @__PURE__ */ jsx("circle", {
			cx: "4",
			cy: "4",
			r: "2"
		})
	] }),
	xing: /* @__PURE__ */ jsx("path", { d: "M17 3l-5.5 10 3.5 8M5 7l2 3.5L4 16" }),
	github: /* @__PURE__ */ jsx("path", { d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" }),
	instagram: /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("rect", {
			x: "2",
			y: "2",
			width: "20",
			height: "20",
			rx: "5"
		}),
		/* @__PURE__ */ jsx("circle", {
			cx: "12",
			cy: "12",
			r: "4"
		}),
		/* @__PURE__ */ jsx("path", { d: "M17.5 6.5h.01" })
	] }),
	facebook: /* @__PURE__ */ jsx("path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }),
	youtube: /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("path", { d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" }), /* @__PURE__ */ jsx("path", { d: "m10 15 5-3-5-3z" })] }),
	x: /* @__PURE__ */ jsx("path", { d: "M4 4l16 16M20 4L4 20" })
};
function CardPage({ card: input, lang = "de", vcardHref = null, reportHref = null, qr, nameAs: Name = "h1" }) {
	const card = normalize(input);
	if (!card) return null;
	const ui = COPY[lang];
	const Group = Name === "h1" ? "h2" : "p";
	const reach = [];
	const tel = telHref(card.phone);
	if (tel) reach.push({
		id: "phone",
		label: ui.phone,
		href: tel,
		icon: "phone",
		external: false
	});
	const cell = telHref(card.mobile);
	if (cell) reach.push({
		id: "mobile",
		label: ui.mobile,
		href: cell,
		icon: "mobile",
		external: false
	});
	const mail = mailHref(card.email);
	if (mail) reach.push({
		id: "mail",
		label: ui.email,
		href: mail,
		icon: "mail",
		external: false
	});
	const wa = card.whatsapp ? whatsappHref(card.mobile) : null;
	if (wa) reach.push({
		id: "whatsapp",
		label: ui.whatsapp,
		href: wa,
		icon: "whatsapp",
		external: true
	});
	const links = card.pages.map((p, i) => ({
		id: `page-${i}`,
		label: p.label,
		href: p.url,
		icon: "link",
		external: true
	}));
	const profiles = card.profiles.map((p) => ({
		id: p.kind,
		label: PROFILE_LABELS[p.kind],
		href: p.url,
		icon: p.kind,
		external: true
	}));
	const tile = (t, extra = "") => /* @__PURE__ */ jsx("li", {
		className: `cardpage__cell cardpage__cell--${t.id}`,
		children: /* @__PURE__ */ jsxs("a", {
			className: `cardpage__tile${extra}`,
			href: t.href,
			target: t.external ? "_blank" : void 0,
			rel: t.external ? "noopener noreferrer" : void 0,
			children: [/* @__PURE__ */ jsx("span", {
				className: "cardpage__icon",
				children: /* @__PURE__ */ jsx(Icon, { name: t.icon })
			}), /* @__PURE__ */ jsxs("span", {
				className: "cardpage__label",
				children: [t.label, t.external && /* @__PURE__ */ jsxs("span", {
					className: "sr-only",
					children: [
						" (",
						ui.newTab,
						")"
					]
				})]
			})]
		})
	}, t.id);
	return /* @__PURE__ */ jsxs("article", {
		className: `cardpage cardpage--${card.theme}`,
		lang,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "cardpage__aside",
				children: [
					/* @__PURE__ */ jsxs("header", {
						className: "cardpage__plate",
						children: [
							card.company && /* @__PURE__ */ jsx("p", {
								className: "cardpage__company",
								children: card.company
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "cardpage__id",
								children: [/* @__PURE__ */ jsx(Name, {
									className: "cardpage__name",
									children: card.name
								}), card.role && /* @__PURE__ */ jsx("p", {
									className: "cardpage__role",
									children: card.role
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "cardpage__plate-foot",
								children: [/* @__PURE__ */ jsx("span", {
									"aria-hidden": "true",
									className: "tds-brandbar tds-brandbar--sm cardpage__bar"
								}), card.place && /* @__PURE__ */ jsx("span", {
									className: "cardpage__place",
									children: card.place
								})]
							})
						]
					}),
					card.bio && /* @__PURE__ */ jsx("p", {
						className: "cardpage__bio",
						children: card.bio
					}),
					qr && /* @__PURE__ */ jsx("div", {
						className: "cardpage__qr",
						children: qr
					})
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "cardpage__main",
				children: [
					/* @__PURE__ */ jsxs("section", {
						className: "cardpage__group",
						"aria-label": ui.contact,
						children: [/* @__PURE__ */ jsx(Group, {
							className: "eyebrow cardpage__group-title",
							children: ui.contact
						}), /* @__PURE__ */ jsxs("ul", {
							className: "cardpage__bento cardpage__bento--contact",
							"data-count": reach.length,
							children: [vcardHref && /* @__PURE__ */ jsx("li", {
								className: "cardpage__cell cardpage__cell--save",
								children: /* @__PURE__ */ jsxs("a", {
									className: "cardpage__tile cardpage__tile--save",
									href: vcardHref,
									children: [/* @__PURE__ */ jsx("span", {
										className: "cardpage__icon",
										children: /* @__PURE__ */ jsx(Icon, {
											name: "save",
											size: 24
										})
									}), /* @__PURE__ */ jsx("span", {
										className: "cardpage__label",
										children: ui.save
									})]
								})
							}), reach.map((t) => tile(t))]
						})]
					}),
					(card.website || links.length > 0) && /* @__PURE__ */ jsxs("section", {
						className: "cardpage__group",
						"aria-label": ui.links,
						children: [/* @__PURE__ */ jsx(Group, {
							className: "eyebrow cardpage__group-title",
							children: ui.links
						}), /* @__PURE__ */ jsxs("ul", {
							className: "cardpage__bento cardpage__bento--links",
							children: [card.website && tile({
								id: "website",
								label: hostOf(card.website),
								href: card.website,
								icon: "website",
								external: true
							}, " cardpage__tile--feature"), links.map((t) => tile(t))]
						})]
					}),
					profiles.length > 0 && /* @__PURE__ */ jsxs("section", {
						className: "cardpage__group",
						"aria-label": ui.profiles,
						children: [/* @__PURE__ */ jsx(Group, {
							className: "eyebrow cardpage__group-title",
							children: ui.profiles
						}), /* @__PURE__ */ jsx("ul", {
							className: "cardpage__bento cardpage__bento--profiles",
							children: profiles.map((t) => tile(t))
						})]
					})
				]
			}),
			(card.imprint || reportHref) && /* @__PURE__ */ jsxs("footer", {
				className: "cardpage__legal",
				children: [card.imprint && /* @__PURE__ */ jsxs("a", {
					href: card.imprint,
					target: "_blank",
					rel: "noopener noreferrer nofollow",
					children: [ui.imprint, /* @__PURE__ */ jsxs("span", {
						className: "sr-only",
						children: [
							" (",
							ui.newTab,
							")"
						]
					})]
				}), reportHref && /* @__PURE__ */ jsx("a", {
					href: reportHref,
					children: ui.report
				})]
			})
		]
	});
}
export { CardPage as t };
