import { C as renderComponent, F as defineScriptVars, I as unescapeHTML, L as createRenderInstruction, M as maybeRenderHead, N as renderHead, O as renderSlot, P as addAttribute, Vt as InvalidComponentArgs, j as renderTemplate, kt as AstroError, w as Fragment$2 } from "./sequence_CqbxBXk7.mjs";
import { t as createAstro } from "./compiler_DD6ybTs0.mjs";
import { t as apiBase } from "./connection_B_GpUtxc.mjs";
import { u as serializeJsonLd } from "./cache_L5X7A4hV.mjs";
import { n as createImageCatalog } from "./site_BP_r8uTf.mjs";
import { c as site, d as t, f as propertyContact, g as neutralPath, h as localizedPath, i as seoConfig, l as categoryLabels, m as OG_LOCALE, o as categoryOrder, p as propertyNav, r as isExcluded, s as links } from "./sitemapExclusions_rO1Kat0k.mjs";
import { i as memoisedOr, r as enabledTools, t as adsConfig } from "./catalog_BWXyI_7b.mjs";
import { r as toolCopyFor } from "./dataFlow_DsSU5DAm.mjs";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { flushSync } from "react-dom";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-ACLT4QON.js
var translations = {
	de: {
		nav: {
			about: "Über mich",
			services: "Leistungen",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Prozess",
			blog: "Ratgeber",
			contact: "Kontakt",
			cta: "Unverbindlich anfragen",
			pricing: "Preise"
		},
		blog: {
			label: "Ratgeber",
			headline: "Ratgeber für",
			headlineAccent: "Betriebe",
			readMore: "Weiterlesen",
			allPosts: "Alle Artikel",
			posts: [
				{
					category: "Digitalisierung",
					title: "Digitalisierung fängt nicht beim Großprojekt an.",
					excerpt: "Sie fängt bei dem einen Ablauf an, der Sie jede Woche Stunden kostet, und den außer Ihnen niemand sieht.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "Handgeschriebene Liste auf einem Klemmbrett neben einem Laptop, warmes Morgenlicht, Werkstatt im Hintergrund."
				},
				{
					category: "Webshop",
					title: "Lohnt sich ein Webshop für mein Ladengeschäft?",
					excerpt: "Nicht für jedes Sortiment. Vier Fragen, die die Antwort meist schon vorwegnehmen.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "Ladentheke von oben, Produkte, ein Notizblock und ein Smartphone mit offener Produktliste."
				},
				{
					category: "Werkzeuge",
					title: "Excel-Tabelle oder eigenes Werkzeug?",
					excerpt: "Eine Tabelle ist erstaunlich weit tragfähig. Es gibt aber drei Punkte, an denen sie zuverlässig kippt.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "Bildschirm mit einer weit gescrollten Tabelle, daneben ein Notizzettel mit Formelfragment."
				}
			]
		},
		contact: {
			label: "Kontakt",
			headline: "Kontakt",
			headlineAccent: "",
			sub: "Zwei Sätze dazu, wo es hakt, genügen. Antwort in der Regel innerhalb von 24 Stunden.",
			form: {
				name: "Name",
				namePlaceholder: "Hanna Schmidt",
				email: "E-Mail",
				emailPlaceholder: "hanna@manufaktur.de",
				company: "Unternehmen (optional)",
				companyPlaceholder: "Schmidt Manufaktur",
				message: "Nachricht",
				messagePlaceholder: "Wir pflegen unsere Preise noch in drei Listen gleichzeitig. Das kostet jede Woche einen halben Tag.",
				consent: "Ich willige in die Verarbeitung meiner Daten gemäß der",
				consentLink: "Datenschutzerklärung",
				consentSuffix: "ein.",
				submit: "Nachricht senden",
				submitting: "Wird gesendet …",
				successTitle: "Nachricht erhalten!",
				successMessage: "Danke für Ihre Nachricht. Ich melde mich in der Regel innerhalb von 24 Stunden.",
				errorMessage: "Etwas ist schiefgelaufen. Bitte versuchen Sie es noch einmal."
			},
			info: {
				emailLabel: "E-Mail",
				phoneLabel: "Handy",
				locationLabel: "Standort",
				socialLabel: "Social",
				email: "kontakt@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · nähe Hamburg"
			}
		},
		footer: {
			slogan: "Websites, Software und Digitalisierung für Betriebe.",
			tagline: "Aus der Nähe von Hamburg.",
			nav: "Navigation",
			contactTitle: "Kontakt",
			copyright: "© 2026 Tracht Digital Solutions. Alle Rechte vorbehalten.",
			impressum: "Impressum",
			datenschutz: "Datenschutz",
			pricing: "Preise"
		},
		errors: {
			name: "Bitte geben Sie Ihren Namen an.",
			email: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
			message: "Mindestens 20 Zeichen, bitte.",
			consent: "Zustimmung erforderlich."
		},
		cookieNotice: {
			label: "Hinweis zu Cookies und Datenschutz",
			siteText: "Keine Tracking-Cookies: Nur technisch nötige Einstellungen wie das Farbschema bleiben lokal im Browser.",
			panelText: "Dieser Bereich verwendet ausschließlich ein technisch notwendiges Cookie für die sichere Anmeldung (Session-Cookie). Es findet kein Tracking statt.",
			privacy: "Mehr in der Datenschutzerklärung.",
			accept: "Verstanden",
			consentText: "Wir zeigen auf diesem Blog Werbung von Google AdSense. Dafür werden nur mit Ihrer Einwilligung Cookies und ähnliche Technologien zu Werbezwecken gesetzt. Ihre Wahl ist freiwillig und jederzeit änderbar.",
			consentAccept: "Akzeptieren",
			consentDecline: "Ablehnen"
		},
		consent: {
			label: "Datenschutz-Einstellungen",
			title: "Ihre Auswahl",
			intro: "Notwendige Speicherung ist immer aktiv, alles Weitere nur mit Zustimmung.",
			privacy: "Datenschutzerklärung",
			imprint: "Impressum",
			acceptAll: "Alle akzeptieren",
			necessaryOnly: "Nur notwendige",
			settings: "Einstellungen",
			save: "Auswahl speichern",
			close: "Schließen",
			manage: "Cookie-Einstellungen",
			alwaysOn: "Immer aktiv",
			categories: {
				necessary: {
					label: "Notwendig",
					description: "Speichert, was die Seite zum Betrieb braucht: Ihr Farbschema, Ihre Sprache, den Inhalt Ihres Warenkorbs und diese Auswahl selbst. Ohne diese Speicherung funktioniert die Seite nicht, deshalb ist sie nicht abwählbar (§ 25 Abs. 2 Nr. 2 TDDDG)."
				},
				functional: {
					label: "Komfort",
					description: "Merkt sich, was die Bedienung angenehmer macht, für den Betrieb aber nicht nötig ist: die zuletzt gewählte Ansicht, dass Sie die Startanimation schon gesehen haben, und im Journal, welche Themen Sie gelesen haben, um passende Artikel vorzuschlagen. Gespeichert nur in Ihrem Browser, höchstens 180 Tage."
				},
				analytics: {
					label: "Statistik",
					description: "Eigene Reichweitenmessung: welche Seiten gelesen werden, woher Besucher kommen, welche Schaltflächen sie nutzen und wo sie abbrechen. Dafür speichert Ihr Browser eine zufällige Kennung für 30 Tage. Ihre IP-Adresse wird nicht gespeichert, die Daten liegen auf unserem Server in Deutschland und gehen an niemanden weiter."
				},
				marketing: {
					label: "Werbung",
					description: "Erlaubt Werbeanzeigen und die dafür nötigen Cookies unserer Werbepartner. Ohne Ihre Einwilligung wird kein Werbeskript geladen."
				}
			},
			placeholder: {
				title: "Externer Inhalt",
				body: "Dieser Inhalt wird von {provider} geladen. Dabei werden Ihre IP-Adresse und Angaben zu Ihrem Gerät an {provider} übertragen.",
				load: "Inhalt laden",
				settings: "Dauerhaft entscheiden"
			}
		},
		season: {
			greeting: {
				christmas: "Frohe Weihnachten und erholsame Feiertage",
				newyear: "Einen guten Start ins neue Jahr",
				easter: "Frohe Ostern",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Frohe Weihnachten! Ein kleiner Tipp: Tippen Sie auf der Seite „schnee“.",
				newyear: "Einen guten Start ins neue Jahr! Ein kleiner Tipp: Tippen Sie auf der Seite „prost“.",
				easter: "Frohe Ostern! Ein kleiner Tipp: Tippen Sie auf der Seite „hase“.",
				halloween: "Happy Halloween! Ein kleiner Tipp: Tippen Sie auf der Seite „buh“."
			},
			/** Beside the logo: "[Logo] wünscht Ihnen …". */
			wish: {
				christmas: "wünscht Ihnen frohe Weihnachten",
				newyear: "wünscht Ihnen einen guten Rutsch",
				easter: "wünscht Ihnen frohe Ostern",
				halloween: "wünscht Ihnen ein schaurig-schönes Halloween"
			},
			/** A hidden figure's accessible name (`mountSeasonFinds`); nothing visible. */
			find: "Versteckte Figur"
		},
		a11y: { skipToContent: "Zum Inhalt springen" },
		toast: { dismiss: "Schließen" }
	},
	en: {
		nav: {
			about: "About",
			services: "Services",
			tech: "Tech",
			portfolio: "Portfolio",
			process: "Process",
			blog: "Ratgeber",
			contact: "Contact",
			cta: "Get in touch",
			pricing: "Pricing"
		},
		blog: {
			label: "Guides",
			headline: "Guides for",
			headlineAccent: "businesses",
			readMore: "Read more",
			allPosts: "All articles",
			posts: [
				{
					category: "Digitalization",
					title: "Digitalization doesn't start with a big project.",
					excerpt: "It starts with the one routine that costs you hours every week, the one nobody but you can see.",
					date: "2026-08-04",
					slug: "digitalisierung-faengt-klein-an",
					imagePlaceholder: "A handwritten list on a clipboard beside a laptop, warm morning light, workshop in the background."
				},
				{
					category: "Online shop",
					title: "Is an online shop worth it for my local business?",
					excerpt: "Not for every range of products. Four questions that usually answer it for you.",
					date: "2026-07-21",
					slug: "lohnt-sich-ein-webshop",
					imagePlaceholder: "A shop counter from above, products, a notepad and a phone showing an open product list."
				},
				{
					category: "Tools",
					title: "Spreadsheet or a tool of your own?",
					excerpt: "A spreadsheet carries you surprisingly far. There are three points, though, where it reliably tips over.",
					date: "2026-07-07",
					slug: "excel-oder-eigenes-werkzeug",
					imagePlaceholder: "A screen showing a spreadsheet scrolled far down, next to a sticky note with a fragment of a formula."
				}
			]
		},
		contact: {
			label: "Contact",
			headline: "Contact",
			headlineAccent: "",
			sub: "Two sentences on where things are stuck are enough. Replies usually within 24 hours.",
			form: {
				name: "Name",
				namePlaceholder: "Alex Marlow",
				email: "Email",
				emailPlaceholder: "alex@marlow.studio",
				company: "Company (optional)",
				companyPlaceholder: "Marlow Studios",
				message: "Message",
				messagePlaceholder: "We still keep our prices in three separate lists. It costs us half a day every week.",
				consent: "I consent to the processing of my data in accordance with the",
				consentLink: "Privacy Policy",
				consentSuffix: ".",
				submit: "Send message",
				submitting: "Sending …",
				successTitle: "Message received!",
				successMessage: "Thank you for your message. I'll get back to you within 24 hours.",
				errorMessage: "Something went wrong. Please try again."
			},
			info: {
				emailLabel: "Email",
				phoneLabel: "Mobile",
				locationLabel: "Location",
				socialLabel: "Social",
				email: "contact@tracht-digital.de",
				phone: "+49 178 822 4022",
				location: "Schwarzenbek · near Hamburg"
			}
		},
		footer: {
			slogan: "Websites, software and digitalization for businesses.",
			tagline: "From near Hamburg.",
			nav: "Navigation",
			contactTitle: "Contact",
			copyright: "© 2026 Tracht Digital Solutions. All rights reserved.",
			impressum: "Legal Notice",
			datenschutz: "Privacy Policy",
			pricing: "Pricing"
		},
		errors: {
			name: "Please enter your name.",
			email: "Please enter a valid email address.",
			message: "At least 20 characters, please.",
			consent: "Consent required."
		},
		cookieNotice: {
			label: "Cookie and privacy notice",
			siteText: "No tracking cookies: only necessary preferences such as your colour scheme stay local in your browser.",
			panelText: "This area only uses one technically necessary cookie for secure sign-in (session cookie). No tracking takes place.",
			privacy: "More in the privacy policy.",
			accept: "Got it",
			consentText: "This blog shows advertising from Google AdSense. Cookies and similar technologies are set for advertising only with your consent. Your choice is free and can be changed at any time.",
			consentAccept: "Accept",
			consentDecline: "Decline"
		},
		consent: {
			label: "Privacy settings",
			title: "Your choice",
			intro: "Necessary storage is always on; anything else only with consent.",
			privacy: "Privacy policy",
			imprint: "Legal notice",
			acceptAll: "Accept all",
			necessaryOnly: "Necessary only",
			settings: "Settings",
			save: "Save choice",
			close: "Close",
			manage: "Cookie settings",
			alwaysOn: "Always on",
			categories: {
				necessary: {
					label: "Necessary",
					description: "Stores what the site needs to operate: your colour scheme, your language, the contents of your basket and this choice itself. The site does not work without it, which is why it cannot be switched off (sec. 25(2) no. 2 TDDDG)."
				},
				functional: {
					label: "Convenience",
					description: "Remembers what makes the site nicer to use but is not required to operate it: the view you last picked, that you have already seen the opening animation, and in the journal which topics you read, so it can suggest matching articles. Stored only in your browser, for at most 180 days."
				},
				analytics: {
					label: "Statistics",
					description: "Our own audience measurement: which pages get read, where visitors come from, which buttons they use and where they drop off. Your browser stores a random identifier for 30 days. Your IP address is not stored; the data stays on our server in Germany and is shared with no one."
				},
				marketing: {
					label: "Advertising",
					description: "Allows advertisements and the cookies our advertising partners need for them. Without your consent no advertising script is loaded."
				}
			},
			placeholder: {
				title: "External content",
				body: "This content is loaded from {provider}. Doing so transmits your IP address and details about your device to {provider}.",
				load: "Load content",
				settings: "Decide permanently"
			}
		},
		season: {
			greeting: {
				christmas: "Merry Christmas and happy holidays",
				newyear: "A happy start to the new year",
				easter: "Happy Easter",
				halloween: "Happy Halloween"
			},
			note: {
				christmas: "Merry Christmas! A small tip: type “snow” anywhere on the page.",
				newyear: "A happy new year! A small tip: type “cheers” anywhere on the page.",
				easter: "Happy Easter! A small tip: type “bunny” anywhere on the page.",
				halloween: "Happy Halloween! A small tip: type “boo” anywhere on the page."
			},
			/** Beside the logo: "[Logo] wishes you …". */
			wish: {
				christmas: "wishes you a merry Christmas",
				newyear: "wishes you a happy new year",
				easter: "wishes you a happy Easter",
				halloween: "wishes you a spooky Halloween"
			},
			find: "Hidden figure"
		},
		a11y: { skipToContent: "Skip to content" },
		toast: { dismiss: "Dismiss" }
	}
};
// node_modules/@tracht-digital-labs/tds-shared/dist/seasons/index.js
var SEASONS = [
	"christmas",
	"newyear",
	"easter",
	"halloween"
];
var pad = (n) => String(n).padStart(2, "0");
var day = (year, month, date) => `${year}-${pad(month)}-${pad(date)}`;
function easterSunday(year) {
	const a = year % 19;
	const b = Math.floor(year / 100);
	const c = year % 100;
	const d = Math.floor(b / 4);
	const e = b % 4;
	const f = Math.floor((b + 8) / 25);
	const g = Math.floor((b - f + 1) / 3);
	const h = (19 * a + b - d - g + 15) % 30;
	const i = Math.floor(c / 4);
	const k = c % 4;
	const l = (32 + 2 * e + 2 * i - h - k) % 7;
	const m = Math.floor((a + 11 * h + 22 * l) / 451);
	return {
		month: Math.floor((h + l - 7 * m + 114) / 31),
		day: (h + l - 7 * m + 114) % 31 + 1
	};
}
var shift = (year, month, date, offset) => {
	const at = new Date(Date.UTC(year, month - 1, date + offset));
	return day(at.getUTCFullYear(), at.getUTCMonth() + 1, at.getUTCDate());
};
function seasonWindows(year) {
	const easter = easterSunday(year);
	return [
		{
			season: "easter",
			from: shift(year, easter.month, easter.day, -2),
			to: shift(year, easter.month, easter.day, 1)
		},
		{
			season: "halloween",
			from: day(year, 10, 24),
			to: day(year, 10, 31)
		},
		{
			season: "christmas",
			from: day(year, 12, 1),
			to: day(year, 12, 26)
		},
		{
			season: "newyear",
			from: day(year, 12, 27),
			to: day(year + 1, 1, 6)
		}
	];
}
var SEASON_PREVIEW = {
	christmas: "christmas",
	weihnachten: "christmas",
	newyear: "newyear",
	jahreswechsel: "newyear",
	silvester: "newyear",
	easter: "easter",
	ostern: "easter",
	halloween: "halloween",
	off: "off",
	aus: "off"
};
function seasonBootScript(now = /* @__PURE__ */ new Date()) {
	const year = now.getFullYear();
	const windows = [
		year - 1,
		year,
		year + 1
	].flatMap(seasonWindows).map((w) => [
		w.season,
		w.from,
		w.to
	]);
	return `try{var w=${JSON.stringify(windows)},p=${JSON.stringify(SEASON_PREVIEW)},q=new URLSearchParams(location.search).get("season"),s=null;if(q&&p[q.toLowerCase()]){s=p[q.toLowerCase()]}else{var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);for(var i=0;i<w.length;i++)if(w[i][1]<=t&&t<=w[i][2]){s=w[i][0];break}}if(s&&s!=="off")document.documentElement.setAttribute("data-season",s)}catch(e){}`;
}
var COUNT = 32;
var PHI = .618033988749895;
var frac = (n) => n - Math.floor(n);
var round = (n, places = 2) => Math.round(n * 10 ** places) / 10 ** places;
function particles() {
	return Array.from({ length: COUNT }, (_, i) => {
		const a = frac((i + 1) * PHI);
		const depth = frac((i + 1) * PHI * PHI);
		return `<span class="tds-season-scene__p" style="${[
			`--x: ${round(a * 100, 1)}%`,
			`--y: ${round(frac((i + 1) * .381966 + .13) * 100, 1)}%`,
			`--z: ${round(depth)}`,
			`--fall: ${round(26 - depth * 12, 1)}s`,
			`--sway: ${round(3.2 + a * 2.6, 1)}s`,
			`--delay: ${-round(frac((i + 1) * .7548776662) * 26, 1)}s`
		].join("; ")}"></span>`;
	}).join("");
}
function seasonSceneMarkup({ local = false, sky = false } = {}) {
	return `<div class="${local ? "tds-season-scene tds-season-scene--local" : "tds-season-scene"}" aria-hidden="true">${particles()}${sky ? seasonSkyMarkup() : ""}</div>`;
}
function seasonSkyMarkup() {
	return `<div class="tds-season-sky"><svg class="tds-season-sky__art tds-season-sky__art--christmas" viewBox="0 0 120 40"><path d="M34 23 80 19" class="tds-season-sky__rein"/><g class="tds-season-sky__deer"><g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="tds-season-sky__leg tds-season-sky__leg--back tds-season-sky__leg--far" d="M83 22l-2 6 1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--front tds-season-sky__leg--far" d="M97 21l2 6-1 6" stroke="#4e3520"/><path class="tds-season-sky__leg tds-season-sky__leg--back" d="M79 22l-2 6 1 6" stroke="#6b4a2b"/><path class="tds-season-sky__leg tds-season-sky__leg--front" d="M93 22l2 6-1 6" stroke="#6b4a2b"/></g><ellipse cx="88" cy="19" rx="12" ry="5.5" fill="#6b4a2b"/><path d="M77 16l-4-3" stroke="#6b4a2b" stroke-width="2.6" stroke-linecap="round"/><g class="tds-season-sky__head"><path d="M96 17l5-6" stroke="#6b4a2b" stroke-width="4.5" stroke-linecap="round"/><ellipse cx="104" cy="10" rx="5.2" ry="3.3" fill="#6b4a2b"/><path d="M102 7l-2-5M100.5 4l-4-1M105 7l2-5M106.5 3.5l4-1" stroke="#6b4a2b" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="109" cy="10.5" r="2" fill="#d7263d"/></g></g><g class="tds-season-sky__sleigh"><path d="M4 22h32l-4 10H10z" fill="#d7263d"/><path d="M2 34h38" stroke="#f2b84b" stroke-width="2.4" stroke-linecap="round"/><rect x="12" y="14" width="16" height="9" rx="3" fill="#4fbf7b"/></g></svg><svg class="tds-season-sky__art tds-season-sky__art--newyear" viewBox="0 0 120 40"><path d="M6 30 96 12" stroke="#f2b84b" stroke-width="2" stroke-linecap="round" opacity="0.6"/><path d="M100 4l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#f2b84b"/></svg><svg class="tds-season-sky__art tds-season-sky__art--easter" viewBox="0 0 120 40"><g class="tds-season-sky__wing"><path d="M60 20C48 4 36 8 40 18c-8 2-6 14 6 10 4-2 10-6 14-8z" fill="#ffc2d1"/><path d="M60 20c12-16 24-12 20-2 8 2 6 14-6 10-4-2-10-6-14-8z" fill="#ffc2d1"/></g><path d="M60 12v18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg><svg class="tds-season-sky__art tds-season-sky__art--halloween" viewBox="0 0 120 40"><path d="M22 30 110 24" stroke="#6b4a2b" stroke-width="3" stroke-linecap="round"/><path d="M24 30c-6-4-14-5-20-1 6 3 14 5 20 1z" fill="#c9a26b"/><path d="M44 28c-2-8 2-14 8-16l4 14z" fill="#2a2140"/><circle cx="54" cy="10" r="4.5" fill="#9fd48a"/><path d="M47 8l9-10 3 10z" fill="#2a2140"/><path d="M44 8h18" stroke="#2a2140" stroke-width="2.4" stroke-linecap="round"/></svg></div>`;
}
function seasonHatMarkup() {
	return `<span class="tds-season-hat" aria-hidden="true"><svg class="tds-season-hat__art tds-season-hat__art--christmas" viewBox="0 0 32 28"><path d="M4 22C8 10 16 3 26 6l-4 6c2 3 2 6 1 10z" fill="#d7263d"/><rect x="2" y="20" width="23" height="6" rx="3" fill="#fff"/><circle cx="26" cy="7" r="3.6" fill="#fff"/></svg><svg class="tds-season-hat__art tds-season-hat__art--newyear" viewBox="0 0 32 28"><path d="M6 25 16 3l10 22z" fill="#8f9cff"/><path d="m8.8 19 3.4-7.6 7.6 3.8 2.4 5.4zM14 7.4l2-4.4 2.3 5z" fill="#f2b84b"/><rect x="4" y="23" width="24" height="3" rx="1.5" fill="#ff6f9c"/><circle cx="16" cy="3" r="2.6" fill="#ff6f9c"/></svg><svg class="tds-season-hat__art tds-season-hat__art--easter" viewBox="0 0 32 28"><ellipse cx="10" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(-14 10 13)"/><ellipse cx="10" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(-14 10 14)"/><ellipse cx="22" cy="13" rx="4.5" ry="12" fill="#efe6da" transform="rotate(12 22 13)"/><ellipse cx="22" cy="14" rx="2.2" ry="8.5" fill="#ffc2d1" transform="rotate(12 22 14)"/></svg><svg class="tds-season-hat__art tds-season-hat__art--halloween" viewBox="0 0 32 28"><path d="M9 21 15 4c3-2 7-2 9 1-3 0-5 1-6 4l4 12z" fill="#2a2140"/><rect x="1" y="20" width="30" height="5" rx="2.5" fill="#2a2140"/><rect x="10" y="17" width="12.5" height="3.2" fill="#ff8a2a"/></svg></span>`;
}
var BULBS = 18;
var STREAMERS = [
	6,
	19,
	33,
	52,
	67,
	81,
	94
];
function seasonEdgeMarkup() {
	const w = 1e3 / BULBS;
	return `<div class="tds-season-edge" aria-hidden="true"><div class="tds-season-edge__art tds-season-edge__art--christmas"><svg class="tds-season-edge__wire" viewBox="0 0 1000 30" preserveAspectRatio="none"><path d="M0 4 ${Array.from({ length: BULBS }, (_, i) => `Q${round((i + .5) * w)} 26 ${round((i + 1) * w)} 4`).join(" ")}"/></svg>${Array.from({ length: BULBS }, (_, i) => `<span class="tds-season-edge__bulb" style="--x: ${round((i + .5) / BULBS * 100, 1)}%"></span>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--newyear">${STREAMERS.map((x) => `<svg class="tds-season-edge__streamer" style="--x: ${x}%" viewBox="0 0 16 64"><path d="M8 0c-8 6 8 10 0 16s8 10 0 16 8 10 0 16 8 10 0 16"/></svg>`).join("")}</div><div class="tds-season-edge__art tds-season-edge__art--easter"><svg class="tds-season-edge__nest" viewBox="0 0 64 40"><rect class="tds-season-hit" x="14" y="0" width="40" height="40"/><g class="tds-season-edge__chick"><circle cx="34" cy="18" r="7" fill="#ffd84d"/><circle cx="31.5" cy="16.5" r="1.1" fill="#2a2140"/><circle cx="36.5" cy="16.5" r="1.1" fill="#2a2140"/><path d="m32.5 19.5 1.5 2 1.5-2z" fill="#ff8a2a"/></g><path d="M23 22q0 16 11 16t11-16l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><g class="tds-season-edge__shell"><path d="M23 22c0-9 5-12 11-12s11 3 11 12l-3.5 3-3.7-3-3.8 3-3.8-3-3.7 3z" fill="#ffd3de"/><path d="M24.5 17h19v3.6h-19z" fill="#ff8fab"/><circle cx="29" cy="14" r="1.6" fill="#fff"/><circle cx="38" cy="13" r="1.6" fill="#fff"/></g><path d="M0 40V28l5-10 4 12 5-14 5 14 6-11 4 11 6-13 5 13 6-10 5 10 5-12 4 12 4-9v18z" fill="#4fbf7b"/></svg></div><div class="tds-season-edge__art tds-season-edge__art--halloween"><svg class="tds-season-edge__web" viewBox="0 0 80 80"><path d="M0 0l78 22M0 0l60 60M0 0l22 78M0 18q9 -4 12 -14M0 36q19 -9 26 -28M0 54q28 -14 38 -40M8 64q20 -20 44 -24M30 70q8 -24 34 -30"/></svg><svg class="tds-season-edge__eyes" viewBox="0 0 30 10"><ellipse cx="6" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/><ellipse cx="22" cy="5" rx="3.2" ry="3.6" fill="#ff9b3d"/></svg><span class="tds-season-edge__spider"><svg viewBox="0 0 24 40"><path d="M12 -80v102" class="tds-season-edge__thread"/><path d="M5 22l-4-3M5 26l-5 0M5 30l-4 3M19 22l4-3M19 26l5 0M19 30l4 3" class="tds-season-edge__legs"/><ellipse cx="12" cy="27" rx="6.5" ry="7.5" fill="#9d8fd6"/><circle cx="10" cy="25" r="1.4" fill="#ff8a2a"/><circle cx="14" cy="25" r="1.4" fill="#ff8a2a"/></svg></span></div></div>`;
}
var MARKS = {
	christmas: `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path d="m9.5 4.5 2.5 2.5 2.5-2.5M9.5 19.5l2.5-2.5 2.5 2.5M4 10.5l3.4-.9-.9-3.4M20 13.5l-3.4.9.9 3.4M4 13.5l3.4.9-.9 3.4M20 10.5l-3.4-.9.9-3.4"/></g>`,
	newyear: `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2M8.8 15.2l-3.2 3.2"/></g>`,
	easter: `<ellipse cx="12" cy="13" rx="7" ry="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m5.6 12 2.1 2 2.1-2 2.2 2 2.1-2 2.1 2 2.2-2" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
	halloween: `<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6.5c1-2 2.4-3 4-3.2" stroke-linecap="round"/><ellipse cx="12" cy="14" rx="8.5" ry="7"/><path d="M12 7v14"/></g>`
};
var escapeAttr = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
function seasonGreetingMarkup(lang, tag = "span") {
	const words = translations[lang].season.greeting;
	return `<${tag} class="tds-season-greeting" ${SEASONS.map((s) => `data-${s}="${escapeAttr(words[s])}"`).join(" ")}>${SEASONS.map((s) => `<svg class="tds-season-greeting__mark tds-season-greeting__mark--${s}" viewBox="0 0 24 24" aria-hidden="true">${MARKS[s]}</svg>`).join("")}</${tag}>`;
}
Math.max(...Object.values({
	christmas: ["schnee", "snow"],
	newyear: ["prost", "cheers"],
	easter: ["hase", "bunny"],
	halloween: ["buh", "boo"]
}).flat().map((w) => w.length));
var svg = (body) => `<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">${body}</svg>`;
svg("<circle cx=\"16\" cy=\"22\" r=\"8\" fill=\"#fff\" stroke=\"#9fb3d1\"/><circle cx=\"16\" cy=\"11\" r=\"5.5\" fill=\"#fff\" stroke=\"#9fb3d1\"/><rect x=\"11\" y=\"3\" width=\"10\" height=\"3\" fill=\"#1d2a52\"/><rect x=\"13\" y=\"0\" width=\"6\" height=\"4\" fill=\"#1d2a52\"/><path d=\"M16 12l4 1-4 1z\" fill=\"#f08a24\"/><circle cx=\"14\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/><circle cx=\"18\" cy=\"10\" r=\"0.9\" fill=\"#1d2a52\"/>"), svg("<path d=\"M16 1v5\" stroke=\"#c9a227\" stroke-width=\"1.5\"/><rect x=\"13\" y=\"5\" width=\"6\" height=\"4\" rx=\"1\" fill=\"#c9a227\"/><circle cx=\"16\" cy=\"19\" r=\"11\" fill=\"#c8102e\"/><path d=\"M6 17q10 5 20 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"8\" r=\"6\" fill=\"#b5651d\"/><path d=\"M8 14h16l4 5-4 1-1 3 3 8h-6l-4-6-4 6H6l3-8-1-3-4-1z\" fill=\"#b5651d\"/><path d=\"M13 7h.1M19 7h.1\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M13 10q3 2 6 0\" stroke=\"#fff\" fill=\"none\"/><circle cx=\"16\" cy=\"17\" r=\"1\" fill=\"#fff\"/><circle cx=\"16\" cy=\"21\" r=\"1\" fill=\"#fff\"/>"), svg("<path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M12 30V11a6 6 0 0 1 12 0v3\" stroke=\"#c8102e\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/>"), svg("<ellipse cx=\"16\" cy=\"18\" rx=\"9\" ry=\"12\" fill=\"#1d2a52\"/><ellipse cx=\"16\" cy=\"20\" rx=\"6\" ry=\"9\" fill=\"#fff\"/><circle cx=\"13.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><circle cx=\"18.5\" cy=\"11\" r=\"1\" fill=\"#fff\"/><path d=\"M14 14h4l-2 2z\" fill=\"#f08a24\"/><path d=\"M11 30h4M17 30h4\" stroke=\"#f08a24\" stroke-width=\"2\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 2l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4L16 23.6 7.6 28l1.6-9.4L2.4 12l9.4-1.4z\" fill=\"#f2c230\" stroke=\"#c9a227\"/>"), svg("<circle cx=\"11\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"11\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"11\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><circle cx=\"21\" cy=\"21\" r=\"5.5\" fill=\"#2e9e4f\"/><path d=\"M16 16q4 8 9 14\" stroke=\"#1e7a3a\" stroke-width=\"2\" fill=\"none\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"11\" fill=\"#f4a6b7\"/><path d=\"M7 10l2-7 5 5zM25 10l-2-7-5 5z\" fill=\"#e57f98\"/><ellipse cx=\"16\" cy=\"21\" rx=\"5\" ry=\"3.5\" fill=\"#e57f98\"/><circle cx=\"14.2\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"17.8\" cy=\"21\" r=\"1\" fill=\"#8a3049\"/><circle cx=\"12\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/><circle cx=\"20\" cy=\"14\" r=\"1\" fill=\"#3b1f2a\"/>"), svg("<path d=\"M8 28V15a8 8 0 0 1 16 0v13\" stroke=\"#8a8f99\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"8\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"24\" cy=\"18\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"10\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/><circle cx=\"22\" cy=\"11\" r=\"1\" fill=\"#3a3f48\"/>"), svg("<path d=\"M16 2L6 29h20z\" fill=\"#7b4bd6\"/><path d=\"M11 16l9 4M8.6 23l13 5M13.5 9l5 2.5\" stroke=\"#f2c230\" stroke-width=\"2.4\"/><circle cx=\"16\" cy=\"3\" r=\"2.6\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"16\" cy=\"16\" r=\"13\" fill=\"#fff\" stroke=\"#1d2a52\" stroke-width=\"2\"/><path d=\"M16 16V6M16 16l1 0\" stroke=\"#1d2a52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M16 4.5v2M27.5 16h-2M16 27.5v-2M4.5 16h2\" stroke=\"#1d2a52\" stroke-width=\"1.5\"/><circle cx=\"16\" cy=\"16\" r=\"1.6\" fill=\"#c8102e\"/>"), svg("<path d=\"M6 30L18 14\" stroke=\"#8a8f99\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M20 12l-4-6M20 12l6-4M20 12l7 2M20 12l2 8M20 12l-7 0M20 12l1-9\" stroke=\"#f2c230\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"12\" r=\"2.4\" fill=\"#fff4c2\"/>"), svg("<ellipse cx=\"12\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><ellipse cx=\"20\" cy=\"7\" rx=\"2.6\" ry=\"7\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"16\" cy=\"20\" r=\"9\" fill=\"#f5f0ea\" stroke=\"#c9bfb4\"/><circle cx=\"13\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"18\" r=\"1\" fill=\"#3b2f2a\"/><path d=\"M15 21h2l-1 1.2z\" fill=\"#ec8fa8\"/>"), svg("<circle cx=\"16\" cy=\"18\" r=\"10\" fill=\"#f7d33c\"/><path d=\"M14 4q2-3 3 1\" stroke=\"#e0a800\" fill=\"none\" stroke-width=\"1.5\"/><circle cx=\"13\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><circle cx=\"19\" cy=\"15\" r=\"1.1\" fill=\"#3b2f2a\"/><path d=\"M14.5 18h3l-1.5 2z\" fill=\"#f08a24\"/>"), svg("<path d=\"M16 2c6 0 11 9 11 17a11 11 0 0 1-22 0C5 11 10 2 16 2z\" fill=\"#9ad0f5\"/><path d=\"M6 15q5 3 10 0t10 0\" stroke=\"#fff\" stroke-width=\"2\" fill=\"none\"/><path d=\"M5.6 22q5 3 10.4 0t10.4 0\" stroke=\"#ec8fa8\" stroke-width=\"2\" fill=\"none\"/>"), svg("<path d=\"M10 13l13-2-12 19z\" fill=\"#f08a24\"/><path d=\"M19 11l3-9M20 11l7-5M21 12l8 0\" stroke=\"#2e9e4f\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>"), svg("<path d=\"M16 30V16\" stroke=\"#2e9e4f\" stroke-width=\"2\"/><path d=\"M16 24q-7-1-8-7 6 0 8 5z\" fill=\"#2e9e4f\"/><path d=\"M9 5l3.5 4L16 3l3.5 6L23 5v8a7 7 0 0 1-14 0z\" fill=\"#ec5e8f\"/>"), svg("<circle cx=\"11\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"21\" cy=\"16\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"12\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><circle cx=\"16\" cy=\"20\" r=\"6\" fill=\"#fff\" stroke=\"#d6d0c8\"/><ellipse cx=\"25\" cy=\"12\" rx=\"4\" ry=\"3.4\" fill=\"#3b2f2a\"/><circle cx=\"26\" cy=\"11.4\" r=\"0.8\" fill=\"#fff\"/><path d=\"M12 26v4M20 26v4\" stroke=\"#3b2f2a\" stroke-width=\"2\"/>"), svg("<path d=\"M6 30V14a10 10 0 0 1 20 0v16l-3.4-3-3.3 3-3.3-3-3.3 3-3.4-3z\" fill=\"#f5f5f7\" stroke=\"#c7c3d6\"/><ellipse cx=\"12.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/><ellipse cx=\"19.5\" cy=\"14\" rx=\"1.6\" ry=\"2.4\" fill=\"#24173a\"/>"), svg("<path d=\"M16 12c-2-4-7-6-14-4 3 2 3 5 2 8 3-2 6-1 7 2 1-3 3-4 5-4s4 1 5 4c1-3 4-4 7-2-1-3-1-6 2-8-7-2-12 0-14 4z\" fill=\"#2a1f3d\"/><circle cx=\"14.6\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/><circle cx=\"17.4\" cy=\"13.5\" r=\"0.8\" fill=\"#f2c230\"/>"), svg("<path d=\"M7 14l1-9 6 5h4l6-5 1 9v6a9 9 0 0 1-18 0z\" fill=\"#1c1626\"/><ellipse cx=\"12.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><ellipse cx=\"19.5\" cy=\"17\" rx=\"1.6\" ry=\"2.2\" fill=\"#9bdc4b\"/><path d=\"M15 21h2l-1 1z\" fill=\"#ec8fa8\"/>"), svg("<path d=\"M16 0v10\" stroke=\"#8a8f99\"/><circle cx=\"16\" cy=\"18\" r=\"6\" fill=\"#1c1626\"/><path d=\"M10 16L3 11M10 18H2M10 20l-7 5M22 16l7-5M22 18h8M22 20l7 5\" stroke=\"#1c1626\" stroke-width=\"1.6\"/><circle cx=\"14\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/><circle cx=\"18\" cy=\"17\" r=\"1\" fill=\"#f08a24\"/>"), svg("<path d=\"M4 9l6 5-6 4zM28 9l-6 5 6 4z\" fill=\"#f08a24\"/><ellipse cx=\"16\" cy=\"14\" rx=\"7\" ry=\"5.5\" fill=\"#7b4bd6\"/><path d=\"M11 11q5 6 10 0\" stroke=\"#f2c230\" stroke-width=\"1.6\" fill=\"none\"/>"), svg("<path d=\"M2 26q14-6 28 0-14 4-28 0z\" fill=\"#2a1f3d\"/><path d=\"M9 24l5-15 9-7-3 9 3 12z\" fill=\"#2a1f3d\"/><path d=\"M10 21q7-2 13 0\" stroke=\"#f08a24\" stroke-width=\"3\" fill=\"none\"/>");
// node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url
var plus_jakarta_sans_latin_wght_normal_default = "/_astro/plus-jakarta-sans-latin-wght-normal.eXO_dkmS.woff2";
// node_modules/@fontsource/lato/files/lato-latin-900-normal.woff2?url
var lato_latin_900_normal_default = "/_astro/lato-latin-900-normal.C3uaq3BA.woff2";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-CKIWAE4V.js
var PREFS_COOKIE = "tds_prefs";
var PREFS_CHANGE_EVENT = "tds:prefs-change";
var MAX_AGE = 31536e3;
var PREF_VALUES = {
	theme: [
		"light",
		"dark",
		"system"
	],
	locale: ["de", "en"],
	reader_zoom: [
		"0.9",
		"1",
		"1.1",
		"1.25",
		"1.4"
	],
	reader_sidenav: ["open", "collapsed"],
	reader_toc: ["open", "collapsed"]
};
function sanitizePrefs(raw) {
	if (typeof raw !== "object" || raw === null) return {};
	const out = {};
	for (const key of Object.keys(PREF_VALUES)) {
		const value = raw[key];
		const asString = typeof value === "number" ? String(value) : value;
		if (typeof asString === "string" && PREF_VALUES[key].includes(asString)) out[key] = asString;
	}
	return out;
}
function prefsCookieDomain(hostname) {
	const host = hostname.toLowerCase();
	return host === "tracht-digital.de" || host.endsWith(".tracht-digital.de") ? ".tracht-digital.de" : null;
}
function parsePrefsCookie(cookieString) {
	const match = cookieString.match(new RegExp(`(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)`));
	if (!match) return {};
	try {
		return sanitizePrefs(JSON.parse(decodeURIComponent(match[1])));
	} catch {
		return {};
	}
}
function readPrefsCookie() {
	if (typeof document === "undefined") return {};
	try {
		return parsePrefsCookie(document.cookie);
	} catch {
		return {};
	}
}
function writePrefsCookie(partial, options = {}) {
	const next = { ...readPrefsCookie() };
	for (const [key, value] of Object.entries(partial)) if (value === void 0) delete next[key];
	else next[key] = value;
	const clean = sanitizePrefs(next);
	if (typeof document !== "undefined") try {
		const domain = prefsCookieDomain(location.hostname);
		document.cookie = `${PREFS_COOKIE}=${encodeURIComponent(JSON.stringify(clean))}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax` + (domain ? `; Domain=${domain}` : "") + (location.protocol === "https:" ? "; Secure" : "");
	} catch {}
	if (options.announce !== false && typeof window !== "undefined") try {
		window.dispatchEvent(new CustomEvent(PREFS_CHANGE_EVENT, { detail: clean }));
	} catch {}
	return clean;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-JQBEG2B3.js
var SEMANTIC_CHIP_VARIANTS = [
	"neutral",
	"success",
	"warning",
	"danger",
	"info"
];
var CATEGORICAL_CHIP_VARIANTS = [
	"cat-violet",
	"cat-teal",
	"cat-amber",
	"cat-rose",
	"cat-cyan"
];
var CHIP_VARIANTS = [...SEMANTIC_CHIP_VARIANTS, ...CATEGORICAL_CHIP_VARIANTS];
new Set(CHIP_VARIANTS);
var THEME_STORAGE_KEY = "tds-theme";
var THEME_ATTRIBUTE = "data-theme";
var THEME_CHANGE_EVENT = "tds:theme-change";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-UZIKSVJG.js
var DARK_QUERY = "(prefers-color-scheme: dark)";
var hasDocument = () => typeof document !== "undefined";
function systemTheme() {
	try {
		return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
	} catch {
		return "light";
	}
}
function resolveTheme(preference) {
	return preference === "system" ? systemTheme() : preference;
}
function currentTheme() {
	if (!hasDocument()) return "light";
	return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}
function applyThemePreference(preference, options = {}) {
	const theme = resolveTheme(preference);
	try {
		if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
		else localStorage.setItem(THEME_STORAGE_KEY, preference);
	} catch {}
	writePrefsCookie({ theme: preference }, { announce: options.announce });
	if (hasDocument()) document.documentElement.setAttribute(THEME_ATTRIBUTE, theme);
	if (options.announce !== false && typeof window !== "undefined") try {
		const detail = {
			preference,
			theme
		};
		window.dispatchEvent(new CustomEvent(THEME_CHANGE_EVENT, { detail }));
	} catch {}
	return theme;
}
function onThemeChange(handler) {
	if (typeof window === "undefined") return () => {};
	const listener = (event) => {
		const detail = event.detail;
		if (detail) handler(detail);
	};
	window.addEventListener(THEME_CHANGE_EVENT, listener);
	return () => window.removeEventListener(THEME_CHANGE_EVENT, listener);
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-37JAZLHG.js
var ease = [
	.2,
	.8,
	.2,
	1
];
var cssEase = {
	out: `cubic-bezier(${ease.join(", ")})`,
	inOut: `cubic-bezier(${[
		.4,
		0,
		.2,
		1
	].join(", ")})`
};
var durations = {
	fast: 160,
	base: 200,
	slow: 320
};
var transitions = {
	fast: {
		duration: durations.fast / 1e3,
		ease
	},
	base: {
		duration: durations.base / 1e3,
		ease
	},
	slow: {
		duration: durations.slow / 1e3,
		ease
	}
};
durations.slow / 1e3;
transitions.base, transitions.fast;
transitions.base, transitions.fast;
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-DQ3T2NT7.js
var PINNED = [
	"transform",
	"translate",
	"rotate",
	"scale",
	"opacity"
];
function collectPins() {
	const pins = /* @__PURE__ */ new Map();
	for (const animation of document.getAnimations?.() ?? []) {
		const effect = animation.effect;
		const element = effect?.target;
		if (!element) continue;
		if ("transitionProperty" in animation) continue;
		const iterations = effect.getComputedTiming?.().iterations ?? 1e400;
		const timeBased = typeof DocumentTimeline === "undefined" || !animation.timeline || animation.timeline instanceof DocumentTimeline;
		const frames = Number.isFinite(iterations) && timeBased && animation.playState === "running" ? effect.getKeyframes?.() ?? [] : [];
		const last = frames[frames.length - 1];
		if (last && PINNED.some((key) => key in last)) {
			if (!pins.has(element)) pins.set(element, last);
		} else pins.set(element, "current");
	}
	return pins;
}
function syncCloneState(original, copy, pins, scrolled, twins) {
	twins.set(original, copy);
	if (original.scrollLeft || original.scrollTop) scrolled.push([
		copy,
		original.scrollLeft,
		original.scrollTop
	]);
	const pin = pins.get(original);
	if (pin && (copy instanceof HTMLElement || copy instanceof SVGElement)) {
		const style = copy.style;
		if (pin === "current") {
			const cs = getComputedStyle(original);
			for (const key of PINNED) style.setProperty(key, cs[key]);
		} else for (const key of PINNED) {
			const value = pin[key];
			if (value != null) style.setProperty(key, String(value));
		}
	}
	const a = original.children;
	const b = copy.children;
	for (let i = 0; i < a.length && i < b.length; i++) syncCloneState(a[i], b[i], pins, scrolled, twins);
}
function mirrorAttributes(twins) {
	if (typeof MutationObserver === "undefined") return () => {};
	const observer = new MutationObserver((records) => {
		for (const record of records) {
			const copy = twins.get(record.target);
			const name = record.attributeName;
			if (!copy || !name || name === "name") continue;
			const value = record.target.getAttribute(name);
			if (value === null) copy.removeAttribute(name);
			else copy.setAttribute(name, value);
		}
	});
	observer.observe(document.body, {
		attributes: true,
		subtree: true
	});
	return () => observer.disconnect();
}
function buildClone(target) {
	const page = document.createElement("div");
	page.className = "tds-theme-preview__page";
	page.setAttribute("data-theme", target);
	const pins = collectPins();
	const scrolled = [];
	const twins = /* @__PURE__ */ new Map();
	for (const node of Array.from(document.body.children)) {
		if (node instanceof HTMLElement && node.classList.contains("tds-theme-preview")) continue;
		if (node.tagName === "SCRIPT" || node.tagName === "LINK") continue;
		if (node instanceof HTMLElement && node.dataset.themePreview === "skip") continue;
		const copy = node.cloneNode(true);
		syncCloneState(node, copy, pins, scrolled, twins);
		page.appendChild(copy);
	}
	for (const stray of page.querySelectorAll("script, link, [name], [data-theme-preview=\"skip\"], .tds-hover-tip")) {
		if (stray.tagName === "SCRIPT" || stray.tagName === "LINK" || stray.classList.contains("tds-hover-tip") || stray.dataset?.themePreview === "skip") {
			stray.remove();
			continue;
		}
		stray.removeAttribute("name");
	}
	page.inert = true;
	const restoreScroll = () => {
		for (const [copy, left, top] of scrolled) copy.scrollTo?.({
			left,
			top,
			behavior: "instant"
		});
	};
	return {
		page,
		restoreScroll,
		twins
	};
}
function attachThemeToggle(button, { commit = (apply) => apply() } = {}) {
	let preview = null;
	let frame = 0;
	let removeTimer = 0;
	let point = {
		x: 0,
		y: 0
	};
	let stopMirror = () => {};
	const alignClone = () => {
		const page = preview?.firstElementChild;
		if (page) page.style.top = `${-window.scrollY}px`;
	};
	const paintPreview = () => {
		frame = 0;
		if (!preview) return;
		preview.style.setProperty("--tds-theme-preview-x", `${point.x}px`);
		preview.style.setProperty("--tds-theme-preview-y", `${point.y}px`);
	};
	const trackPointer = (event) => {
		point = {
			x: event.clientX,
			y: event.clientY
		};
		if (!preview || frame) return;
		frame = requestAnimationFrame(paintPreview);
	};
	const discardPreview = () => {
		if (removeTimer) {
			clearTimeout(removeTimer);
			removeTimer = 0;
		}
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		stopMirror();
		stopMirror = () => {};
		preview?.remove();
		preview = null;
	};
	const closePreview = () => {
		if (frame) {
			cancelAnimationFrame(frame);
			frame = 0;
		}
		if (!preview || removeTimer) return;
		preview.removeAttribute("data-visible");
		const fade = parseFloat(getComputedStyle(preview).transitionDuration) || .2;
		removeTimer = window.setTimeout(discardPreview, fade * 1e3 + 40);
	};
	const openPreview = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let el = preview;
		if (el) {
			if (removeTimer) {
				clearTimeout(removeTimer);
				removeTimer = 0;
			}
		} else {
			el = document.createElement("div");
			el.className = "tds-theme-preview";
			el.setAttribute("aria-hidden", "true");
			const clone = buildClone(currentTheme() === "dark" ? "light" : "dark");
			el.appendChild(clone.page);
			document.body.appendChild(el);
			clone.restoreScroll();
			stopMirror = mirrorAttributes(clone.twins);
			preview = el;
		}
		point = {
			x: event.clientX,
			y: event.clientY
		};
		paintPreview();
		alignClone();
		const target = el;
		requestAnimationFrame(() => {
			if (preview === target) target.setAttribute("data-visible", "true");
		});
	};
	const flip = () => {
		const next = currentTheme() === "dark" ? "light" : "dark";
		for (const icon of button.querySelectorAll("svg")) icon.classList.add("tds-theme-toggle__icon--turn");
		closePreview();
		const apply = () => commit(() => applyThemePreference(next));
		const startViewTransition = document.startViewTransition;
		const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (!startViewTransition || prefersReduced) {
			apply();
			return;
		}
		if (window.matchMedia("(pointer: coarse)").matches) {
			startViewTransition.call(document, apply).ready.then(() => {
				document.documentElement.animate([
					{ transform: "translateY(-100%)" },
					{
						transform: "translateY(1.5%)",
						offset: .78
					},
					{ transform: "translateY(0)" }
				], {
					duration: 560,
					easing: cssEase.out,
					pseudoElement: "::view-transition-new(root)"
				});
				document.documentElement.animate({ transform: ["translateY(0)", "translateY(10%)"] }, {
					duration: 560,
					easing: cssEase.inOut,
					pseudoElement: "::view-transition-old(root)"
				});
			});
			return;
		}
		const rect = button.getBoundingClientRect();
		const x = rect.left + rect.width / 2;
		const y = rect.top + rect.height / 2;
		const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
		startViewTransition.call(document, apply).ready.then(() => {
			document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] }, {
				duration: 480,
				easing: cssEase.inOut,
				pseudoElement: "::view-transition-new(root)"
			});
		});
	};
	const onScroll = () => {
		if (preview) alignClone();
	};
	button.addEventListener("click", flip);
	button.addEventListener("pointerenter", openPreview);
	button.addEventListener("pointermove", trackPointer);
	button.addEventListener("pointerleave", closePreview);
	button.addEventListener("pointercancel", closePreview);
	button.addEventListener("blur", closePreview);
	window.addEventListener("scroll", onScroll, { passive: true });
	return () => {
		window.removeEventListener("scroll", onScroll);
		button.removeEventListener("click", flip);
		button.removeEventListener("pointerenter", openPreview);
		button.removeEventListener("pointermove", trackPointer);
		button.removeEventListener("pointerleave", closePreview);
		button.removeEventListener("pointercancel", closePreview);
		button.removeEventListener("blur", closePreview);
		discardPreview();
	};
}
var MOON_PATH = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
var SUN_RAYS = [
	[
		12,
		2,
		12,
		5
	],
	[
		12,
		19,
		12,
		22
	],
	[
		2,
		12,
		5,
		12
	],
	[
		19,
		12,
		22,
		12
	],
	[
		4.93,
		4.93,
		6.99,
		6.99
	],
	[
		17.01,
		17.01,
		19.07,
		19.07
	],
	[
		4.93,
		19.07,
		6.99,
		17.01
	],
	[
		17.01,
		6.99,
		19.07,
		4.93
	]
];
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-QA2JLIZJ.js
var CONSENT_KEY = "tds-consent";
var CONSENT_EVENT = "tds:consent-change";
var CONSENT_OPEN_EVENT = "tds:consent-open";
function openConsentSettings() {
	if (typeof window === "undefined") return;
	window[OPEN_PENDING] = true;
	try {
		window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
	} catch {}
}
var OPEN_PENDING = /* @__PURE__ */ Symbol.for("tds.consent.open-pending");
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-OQTQZJ4F.js
var DEFAULT_PRIVACY_URL = "https://tracht-digital.de/legal/datenschutz";
var attr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function consentBannerHostMarkup({ lang = "de", categories = [], askAgainFor = [], variant = "site", privacyUrl = DEFAULT_PRIVACY_URL, imprintUrl } = {}) {
	return `<div data-tds-consent-banner data-lang="${attr(lang)}" data-categories="${attr(categories.join(","))}"` + (askAgainFor.length > 0 ? ` data-ask-again="${attr(askAgainFor.join(","))}"` : "") + ` data-variant="${attr(variant)}" data-privacy="${attr(privacyUrl)}"` + (imprintUrl ? ` data-imprint="${attr(imprintUrl)}"` : "") + ` style="display: contents"></div>`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-J7OBMTKV.js
var BOUNCE_KEYFRAMES = [
	{ translate: "0px 0px" },
	{
		translate: "-7px 0px",
		offset: .16
	},
	{
		translate: "6px 0px",
		offset: .36
	},
	{
		translate: "-4px 0px",
		offset: .56
	},
	{
		translate: "2px 0px",
		offset: .76
	},
	{ translate: "0px 0px" }
];
var BOUNCE_OPTIONS = {
	duration: 420,
	easing: "ease-out",
	composite: "add"
};
// node_modules/@tracht-digital-labs/tds-shared/dist/astro/index.js
var pageTransitionOptIn = "@view-transition{navigation:auto;types:page}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}";
var themeBootstrapScript = `(function () {
  /* The cross-site preference cookie (tds-shared/prefs), parsed once and
     published as window.__tdsPrefs for the other pre-paint scripts of a site
     (reader zoom, sidebar state) \u2014 so none of them re-implements the parse. */
  var prefs = {};
  try {
    var m = document.cookie.match(/(?:^|;\\s*)${PREFS_COOKIE}=([^;]*)/);
    if (m) prefs = JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { prefs = {}; }
  window.__tdsPrefs = prefs;
  function apply(root) {
    try {
      var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
      if (saved === "light" || saved === "dark") {
        root.setAttribute("${THEME_ATTRIBUTE}", saved);
        return;
      }
    } catch (e) { /* storage disabled \u2014 fall through to the cookie / OS */ }
    if (prefs.theme === "light" || prefs.theme === "dark") {
      root.setAttribute("${THEME_ATTRIBUTE}", prefs.theme);
      return;
    }
    var dark = window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("${THEME_ATTRIBUTE}", dark ? "dark" : "light");
  }
  apply(document.documentElement);
  document.addEventListener("astro:before-swap", function (event) {
    apply(event.newDocument.documentElement);
  });
})();`;
var pageDirectionScript = `(function () {
  window.addEventListener("pagereveal", function (e) {
    try {
      if (!e.viewTransition || !window.navigation || !navigation.activation) return;
      var a = navigation.activation;
      var back = a.navigationType === "traverse" && a.from && a.entry && a.entry.index < a.from.index;
      /* A tab or the language switch said which way (tds-shared/app
         setNavDirection); one hop, at most 4 s old. */
      try {
        var hint = JSON.parse(sessionStorage.getItem("tds-nav-dir") || "null");
        sessionStorage.removeItem("tds-nav-dir");
        if (hint && Date.now() - hint.t < 4000 && a.navigationType !== "traverse") back = hint.d === "back";
      } catch (err) {}
      e.viewTransition.types.add(back ? "back" : "forward");
    } catch (err) { /* older engine \u2014 the fade applies */ }
  });
})();`;
function speculationRules(excludePrefixes = []) {
	const never = [
		"/tds/",
		"/install",
		"/api/",
		...excludePrefixes
	];
	return JSON.stringify({ prerender: [{
		where: { and: [
			{ href_matches: "/*" },
			...never.map((p) => ({ not: { href_matches: `${p.replace(/\/$/, "")}*` } })),
			{ not: { selector_matches: "[rel~=nofollow], [target=_blank], [download], [data-no-prerender]" } }
		] },
		eagerness: "moderate"
	}] });
}
var errorBounceScript = `(function () {
  if (window.__tdsBounce) return;
  var KF = ${JSON.stringify(BOUNCE_KEYFRAMES)};
  var OPT = ${JSON.stringify(BOUNCE_OPTIONS)};
  var ERR = '[role="alert"], .form-alert, .tds-toast--error, .tds-alert--danger, [data-error]';
  function still() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function bounce(el) {
    if (!el || !el.animate || still()) return;
    if (el.closest && el.closest("[inert], .tds-theme-preview")) return;
    var running = el.getAnimations ? el.getAnimations() : [];
    for (var i = 0; i < running.length; i++) if (running[i].id === "tds-bounce") running[i].cancel();
    try { el.animate(KF, OPT).id = "tds-bounce"; } catch (e) { /* no Web Animations */ }
  }
  window.__tdsBounce = bounce;

  var last = null, lastAt = 0;
  function remember(el) { if (el) { last = el; lastAt = Date.now(); } }
  function blame() {
    if (last && last.isConnected && Date.now() - lastAt < 4000) bounce(last);
    last = null;
  }
  document.addEventListener("submit", function (e) { remember(e.submitter); }, true);
  document.addEventListener("click", function (e) {
    var t = e.target;
    remember(t && t.closest ? t.closest('button, [role="button"], input[type="submit"], input[type="button"]') : null);
  }, true);
  document.addEventListener("invalid", function (e) { bounce(e.target); blame(); }, true);

  var live = document.readyState !== "loading";
  if (!live) document.addEventListener("DOMContentLoaded", function () { live = true; });
  document.addEventListener("astro:before-swap", function () { live = false; });
  document.addEventListener("astro:after-swap", function () {
    requestAnimationFrame(function () { live = true; });
  });

  function errorIn(node) {
    if (node.nodeType !== 1) return null;
    if (node.matches(ERR)) return node;
    return node.firstElementChild ? node.querySelector(ERR) : null;
  }
  new MutationObserver(function (records) {
    if (!live) return;
    var hits = [];
    function add(el) {
      if (!el || el.getAttribute("data-bounce") === "off" || hits.indexOf(el) >= 0) return;
      if (!(el.textContent || "").trim() && !el.matches("[aria-invalid]")) return;
      hits.push(el);
    }
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes") {
        if (r.target.getAttribute("aria-invalid") === "true" && r.oldValue !== "true") add(r.target);
        continue;
      }
      var found = false;
      for (var j = 0; j < r.addedNodes.length; j++) {
        var n = r.addedNodes[j];
        var err = errorIn(n);
        if (err) { add(err); found = true; }
        if (n.nodeType === 1 && n.matches('[aria-invalid="true"]')) { add(n); found = true; }
      }
      if (!found) {
        var host = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        var owner = host && host.closest ? host.closest(ERR) : null;
        if (owner && (r.type === "characterData" || r.addedNodes.length)) add(owner);
      }
    }
    if (!hits.length) return;
    for (var k = 0; k < hits.length; k++) {
      var nested = false;
      for (var m = 0; m < hits.length; m++) if (m !== k && hits[m].contains(hits[k])) nested = true;
      if (!nested) bounce(hits[k]);
    }
    blame();
  }).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-invalid"],
    attributeOldValue: true,
  });
})();`;
var offscreenAnimationScript = `(function () {
  if (window.__tdsOffscreen || !window.IntersectionObserver || !document.getAnimations) return;
  window.__tdsOffscreen = true;
  var ATTR = "data-tds-offscreen";
  var watched = new WeakSet();
  var ours = new WeakSet();
  function endless(a) {
    var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : null;
    return !!t && t.iterations === Infinity;
  }
  function isCss(a) { return typeof a.animationName === "string"; }
  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var el = entries[i].target, off = !entries[i].isIntersecting;
      if (off) el.setAttribute(ATTR, ""); else el.removeAttribute(ATTR);
      var list = el.getAnimations ? el.getAnimations() : [];
      for (var j = 0; j < list.length; j++) {
        var a = list[j];
        if (isCss(a) || !endless(a)) continue;
        if (off && a.playState === "running") { a.pause(); ours.add(a); }
        else if (!off && ours.has(a)) { ours.delete(a); a.play(); }
      }
    }
  }, { rootMargin: "128px" });
  function watch(el) {
    if (!el || el.nodeType !== 1 || watched.has(el)) return;
    watched.add(el);
    io.observe(el);
  }
  function scan() {
    var all = document.getAnimations();
    for (var i = 0; i < all.length; i++) {
      var a = all[i];
      var el = a.effect && a.effect.target;
      if (!el || !endless(a)) continue;
      watch(el);
      if (!isCss(a) && a.playState === "running" && el.hasAttribute(ATTR)) { a.pause(); ours.add(a); }
    }
  }
  document.addEventListener("animationstart", function (e) {
    var el = e.target;
    if (!el || !el.getAnimations) return;
    var list = el.getAnimations();
    for (var i = 0; i < list.length; i++) if (endless(list[i])) { watch(el); return; }
  }, true);
  var timer = 0;
  function later(ms) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.requestIdleCallback) requestIdleCallback(scan, { timeout: 1000 }); else scan();
    }, ms);
  }
  new MutationObserver(function () { later(400); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "complete") later(0); else window.addEventListener("load", function () { later(0); setTimeout(scan, 3000); });
  document.addEventListener("astro:page-load", function () { later(200); });
})();`;
var hoverTipScript = `(function () {
  if (window.__tdsHoverTip || !window.matchMedia) return;
  window.__tdsHoverTip = true;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var DELAY = 700, WARM = 400, GAP = 8, OFFSET = 16;
  var SEL = "button, [role=button], [role=tab], summary, input[type=submit], input[type=button], input[type=reset], [data-tip], .btn, a[class*=btn], a[class*=button], a[class*=cta], a[class*=action], a[aria-label]";
  var tip = null, current = null, timer = 0, warmUntil = 0, px = 0, py = 0;
  function de() { return (document.documentElement.lang || "de").toLowerCase().indexOf("en") !== 0; }
  function norm(s) { return (s || "").toLowerCase().split(/[^a-z0-9\xE4\xF6\xFC\xDF]+/).join(" ").trim(); }
  function linkHint(a) {
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#") return "";
    if (href.indexOf("mailto:") === 0) return (de() ? "E-Mail an " : "Email ") + decodeURIComponent(href.slice(7).split("?")[0]);
    if (href.indexOf("tel:") === 0) return (de() ? "Anrufen: " : "Call ") + decodeURIComponent(href.slice(4));
    if (a.hasAttribute("download")) return de() ? "Datei herunterladen" : "Download the file";
    var url;
    try { url = new URL(href, location.href); } catch (e) { return ""; }
    var tab = a.getAttribute("target") === "_blank";
    if (url.host && url.host !== location.host) {
      return (de() ? "\xD6ffnet " : "Opens ") + url.host.replace(/^www[.]/, "") + (tab ? (de() ? " in einem neuen Tab" : " in a new tab") : "");
    }
    return tab ? (de() ? "\xD6ffnet in einem neuen Tab" : "Opens in a new tab") : "";
  }
  function textFor(el) {
    var own = el.getAttribute("data-tip");
    if (own !== null) return own.trim();
    var visible = norm(el.textContent);
    var title = el.getAttribute("title");
    if (title) {
      if (!el.getAttribute("aria-label") && !visible) el.setAttribute("aria-label", title);
      el.setAttribute("data-tip", norm(title) === visible ? "" : title);
      el.removeAttribute("title");
      return norm(title) === visible ? "" : title.trim();
    }
    var label = el.getAttribute("aria-label");
    if (label && norm(label) !== visible) return label.trim();
    if (el.tagName === "A") return linkHint(el);
    if (el.tagName === "SUMMARY" && el.parentElement && el.parentElement.tagName === "DETAILS") {
      if (el.parentElement.open) return de() ? "Zuklappen" : "Collapse";
      return de() ? "Aufklappen" : "Expand";
    }
    return "";
  }
  function ensure() {
    if (tip && tip.isConnected) return tip;
    tip = document.createElement("div");
    tip.className = "tds-hover-tip";
    tip.setAttribute("aria-hidden", "true");
    if (tip.showPopover) tip.setAttribute("popover", "manual");
    document.body.appendChild(tip);
    return tip;
  }
  function place() {
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var left = px + OFFSET + w + GAP > vw ? px - OFFSET - w : px + OFFSET;
    var top = py + OFFSET + h + GAP > vh ? py - OFFSET - h : py + OFFSET;
    tip.style.left = Math.round(Math.max(GAP, left)) + "px";
    tip.style.top = Math.round(Math.max(GAP, top)) + "px";
    tip.setAttribute("data-side", top < py ? "top" : "bottom");
  }
  function show(el, text) {
    ensure();
    tip.textContent = text;
    if (tip.showPopover) {
      try { if (tip.matches(":popover-open")) tip.hidePopover(); tip.showPopover(); } catch (e) {}
    }
    tip.setAttribute("data-open", "");
    place();
  }
  function hide() {
    clearTimeout(timer);
    if (tip && tip.hasAttribute("data-open")) {
      warmUntil = Date.now() + WARM;
      tip.removeAttribute("data-open");
      if (tip.hidePopover) { try { tip.hidePopover(); } catch (e) {} }
    }
    current = null;
  }
  function dismiss() {
    if (!current && !(tip && tip.hasAttribute("data-open"))) return;
    hide();
    warmUntil = 0;
  }
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    px = e.clientX;
    py = e.clientY;
    if (tip && tip.hasAttribute("data-open")) place();
  }, { capture: true, passive: true });
  document.addEventListener("pointerover", function (e) {
    if (e.pointerType !== "mouse" || !fine.matches) return;
    px = e.clientX;
    py = e.clientY;
    var t = e.target;
    var el = t && t.closest ? t.closest(SEL) : null;
    if (el && el === current) return;
    hide();
    if (!el || el.closest("[data-no-tip]") || el.hasAttribute("disabled")) return;
    var text = textFor(el);
    if (!text) return;
    current = el;
    timer = setTimeout(function () {
      if (current === el && el.isConnected) show(el, text);
    }, Date.now() < warmUntil ? 0 : DELAY);
  }, true);
  document.addEventListener("pointerout", function (e) {
    if (!current) return;
    var to = e.relatedTarget;
    if (!to || !current.contains(to)) hide();
  }, true);
  ["pointerdown", "keydown", "wheel", "scroll"].forEach(function (type) {
    window.addEventListener(type, dismiss, { capture: true, passive: true });
  });
  document.addEventListener("astro:before-swap", dismiss);
})();`;
var SPLASH_SESSION_KEY = "tds-splash";
var SPLASH_MIN_MS = 1400;
var SPLASH_MAX_MS = 2400;
var EASE_OUT = "cubic-bezier(.16,1,.3,1)";
var EASE_CURTAIN = "cubic-bezier(.7,0,.2,1)";
var TILES = [
	[173, 151],
	[251, 233],
	[331, 307]
];
var SPOTS = [
	"31% 23%",
	"72% 61%",
	"13% 83%"
];
var SPLASH_SEASONS = {
	christmas: {
		dots: [
			["#fff", 2.2],
			["rgba(255,255,255,.85)", 3.4],
			["rgba(255,255,255,.7)", 4.6]
		],
		dir: [.1, 1],
		ms: 6e3
	},
	newyear: {
		dots: [
			["#e9b455", 2.6],
			["#ff7a9c", 3.2],
			["#fff3c4", 2]
		],
		dir: [0, -1],
		ms: 4600,
		trail: "#c99a3c"
	},
	easter: {
		dots: [
			["#f9c6d3", 3.6],
			["#cfe8b0", 4.2],
			["#fde7a0", 3.4]
		],
		dir: [.35, 1],
		ms: 7600,
		trail: "#5f8f45"
	},
	halloween: {
		dots: [
			["#ff9a3c", 2.6],
			["#b07cd8", 3.2],
			["#ffc06b", 2]
		],
		dir: [-.1, -1],
		ms: 5200,
		trail: "#d9661f"
	}
};
var layers = (season) => season.dots.map(([colour, r], i) => `radial-gradient(circle at ${SPOTS[i]},${colour} 0 ${r}px,transparent ${r + .6}px)`).join(",");
var drift = (season) => TILES.map(([w, h]) => `${Math.round(season.dir[0] * w)}px ${Math.round(season.dir[1] * h)}px`).join(",");
var SEASON_CSS = [
	"#tds-splash>u::before{content:\"\";position:absolute;inset:0;pointer-events:none;display:none;",
	`background-size:${TILES.map(([w, h]) => `${w}px ${h}px`).join(",")}}`,
	"html[data-season] #tds-splash>u::before{display:block}",
	...Object.entries(SPLASH_SEASONS).flatMap(([name, season]) => [
		`html[data-season=${name}] #tds-splash>u::before{background-image:${layers(season)};`,
		`animation:tds-splash-${name} ${season.ms}ms linear infinite}`,
		`@keyframes tds-splash-${name}{from{background-position:0 0,0 0,0 0}to{background-position:${drift(season)}}}`,
		...season.trail ? [`html[data-season=${name}] #tds-splash>s{background:${season.trail}}`] : []
	])
];
var CSS = [
	"#tds-splash{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;color:#fff}",
	"#tds-splash.is-out{pointer-events:none}",
	"#tds-splash>s,#tds-splash>u{position:absolute;inset:0;clip-path:inset(0 0 0 0);",
	`transition:clip-path 620ms ${EASE_CURTAIN}}`,
	"#tds-splash>s{background:#a4153f}",
	"#tds-splash>u{background:var(--color-surface-navy,#050f68)}",
	"#tds-splash.is-out>u{clip-path:inset(0 0 100% 0);transition-delay:80ms}",
	"#tds-splash.is-out>s{clip-path:inset(0 0 100% 0);transition-delay:150ms}",
	"#tds-splash>span{position:relative;display:grid;justify-items:center;gap:.6em;padding-inline:1.5rem;",
	"text-align:center;font-size:clamp(1.5rem,1rem + 1.5vw,2.5rem);",
	"transition:transform 300ms cubic-bezier(.4,0,1,1),opacity 300ms linear}",
	"#tds-splash.is-out>span{transform:translateY(-.5em);opacity:0}",
	"#tds-splash b{font:700 1em/1.15 var(--font-display,\"Lato\",\"Helvetica Neue\",Arial,sans-serif);letter-spacing:-.015em}",
	"#tds-splash b>span{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em}",
	`#tds-splash b>span>span{display:inline-block;animation:tds-splash-rise 700ms ${EASE_OUT} both}`,
	"#tds-splash b>span:nth-of-type(2)>span{animation-delay:90ms}",
	"#tds-splash b>span:nth-of-type(3)>span{animation-delay:180ms}",
	"@keyframes tds-splash-rise{from{transform:translateY(110%)}to{transform:none}}",
	"#tds-splash>span>i{display:flex;gap:.33em;height:.22em}",
	`#tds-splash>span>i>i{border-radius:999px;transform-origin:left;animation:tds-splash-draw 520ms ${EASE_OUT} both}`,
	"#tds-splash>span>i>i:nth-child(1){width:2.35em;background:#a4153f;animation-delay:480ms}",
	"#tds-splash>span>i>i:nth-child(2){width:1.1em;background:#ff7a9c;animation-delay:600ms}",
	"#tds-splash>span>i>i:nth-child(3){width:.68em;background:#e9b455;animation-delay:700ms}",
	"@keyframes tds-splash-draw{from{transform:scaleX(0)}to{transform:none}}",
	"html.tds-splash-lock{overflow:hidden}",
	...SEASON_CSS
].join("");
var splashScript = `(function () {
  try {
    var d = document, r = d.documentElement, w = window, KEY = ${JSON.stringify(SPLASH_SESSION_KEY)};
    var ss, ls = null;
    try { ss = w.sessionStorage; } catch (e) { return; }
    if (!ss) return;
    try { ls = w.localStorage; } catch (e) { ls = null; }

    var comfort = false;
    if (ls) {
      try {
        var c = JSON.parse(ls.getItem(${JSON.stringify(CONSENT_KEY)}) || "null");
        comfort = !!(c && c.v === 2 && c.choices && c.choices.functional === true);
      } catch (e) { comfort = false; }
      if (!comfort) ls.removeItem(KEY);
    }

    var now = Date.now(), seen = !!ss.getItem(KEY);
    if (comfort) {
      var at = Number(ls.getItem(KEY));
      if (at > 0 && now - at < 30 * 864e5) seen = true;
      else ls.setItem(KEY, String(now));
    }
    ss.setItem(KEY, "1");
    // A decision made on this page counts at once: granted, the splash this
    // tab has shown is remembered; withdrawn, the remembered time goes.
    if (ls) w.addEventListener(${JSON.stringify(CONSENT_EVENT)}, function (e) {
      try {
        var granted = !!(e.detail && e.detail.choices && e.detail.choices.functional === true);
        if (granted) { if (!ls.getItem(KEY)) ls.setItem(KEY, String(Date.now())); }
        else ls.removeItem(KEY);
      } catch (err) { /* storage refused: nothing to remember */ }
    });
    if (seen) return;
    if (r.hasAttribute("data-no-splash") || r.hasAttribute("data-a11y-motion")) return;
    if (w.matchMedia && w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var style = d.createElement("style");
    style.textContent = ${JSON.stringify(CSS)};
    var layer = d.createElement("div");
    layer.id = "tds-splash";
    layer.setAttribute("aria-hidden", "true");
    layer.appendChild(d.createElement("s"));
    layer.appendChild(d.createElement("u"));
    var mark = d.createElement("span");
    var name = d.createElement("b");
    ["Tracht", "Digital", "Solutions"].forEach(function (word, i) {
      if (i) name.appendChild(d.createTextNode(" "));
      var mask = d.createElement("span"), inner = d.createElement("span");
      inner.textContent = word;
      mask.appendChild(inner);
      name.appendChild(mask);
    });
    var bar = d.createElement("i");
    for (var k = 0; k < 3; k++) bar.appendChild(d.createElement("i"));
    mark.appendChild(name);
    mark.appendChild(bar);
    layer.appendChild(mark);
    (d.head || r).appendChild(style);
    r.appendChild(layer);
    r.classList.add("tds-splash-lock");

    var done = false;
    function leave() {
      if (done) return;
      done = true;
      setTimeout(function () {
        layer.classList.add("is-out");
        r.classList.remove("tds-splash-lock");
        setTimeout(function () {
          if (layer.parentNode) layer.parentNode.removeChild(layer);
          if (style.parentNode) style.parentNode.removeChild(style);
        }, 800);
      }, Math.max(0, ${SPLASH_MIN_MS} - (Date.now() - now)));
    }
    setTimeout(leave, ${SPLASH_MAX_MS});
    function ready() {
      var h = w.innerHeight, waits = [];
      d.querySelectorAll("img").forEach(function (img) {
        var b = img.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h && b.width > 0 && !img.complete) {
          waits.push(new Promise(function (f) {
            img.addEventListener("load", f, { once: true });
            img.addEventListener("error", f, { once: true });
          }));
        }
      });
      if (d.fonts && d.fonts.ready) waits.push(d.fonts.ready);
      Promise.all(waits).then(leave, leave);
    }
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", ready, { once: true });
    else ready();
  } catch (e) { /* a splash must never break a page */ }
})();`;
// src/components/AppChrome.astro
createAstro("https://tools.tracht-digital.de");
var $$AppChrome = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AppChrome;
	const { lang } = Astro.props;
	const de = lang === "de";
	const base = de ? "" : "/en";
	const path = Astro.url.pathname;
	let tools = [];
	try {
		tools = await enabledTools();
	} catch {
		tools = [];
	}
	const entries = tools.map((tool) => {
		const copy = toolCopyFor(lang, tool, site.name);
		return {
			slug: tool.slug,
			category: tool.category,
			name: copy.name,
			description: copy.description,
			href: `${base}/tools/${tool.slug}`
		};
	});
	const rank = (c) => {
		const i = categoryOrder.indexOf(c);
		return i === -1 ? categoryOrder.length : i;
	};
	const groups = [...new Set(entries.map((e) => e.category))].sort((a, b) => rank(a) - rank(b)).map((cat) => ({
		cat,
		label: categoryLabels[lang][cat] ?? cat,
		items: entries.filter((e) => e.category === cat)
	}));
	const others = propertyNav("tools", lang, `${base}/`).filter((p) => !p.current);
	const contact = propertyContact(lang);
	const t = de ? {
		tabs: "App-Navigation",
		catalog: "Katalog",
		discover: "Entdecken",
		more: "Mehr",
		discoverLead: "Finde das passende Werkzeug oder stöbere nach Bereich.",
		searchLabel: "Tools durchsuchen",
		searchPh: "z. B. QR-Code, PDF, Rechnung",
		none: "Kein Tool passt dazu.",
		areas: "Bereiche",
		look: "Darstellung",
		light: "Hell",
		dark: "Dunkel",
		auto: "Auto",
		language: "Sprache",
		elsewhere: "Mehr von Tracht Digital",
		cta: "Unverbindlich anfragen",
		count: (n) => n === 1 ? "1 Tool" : `${n} Tools`
	} : {
		tabs: "App navigation",
		catalog: "Catalog",
		discover: "Discover",
		more: "More",
		discoverLead: "Find the right tool, or browse by area.",
		searchLabel: "Search the tools",
		searchPh: "e.g. QR code, PDF, invoice",
		none: "No tool matches that.",
		areas: "Areas",
		look: "Appearance",
		light: "Light",
		dark: "Dark",
		auto: "Auto",
		language: "Language",
		elsewhere: "More from Tracht Digital",
		cta: "Get in touch",
		count: (n) => n === 1 ? "1 tool" : `${n} tools`
	};
	return renderTemplate`${maybeRenderHead($$result)}<nav class="tds-tabbar" id="app-tabbar"${addAttribute(t.tabs, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-tabbar__item"${addAttribute(`${base}/`, "href")}${addAttribute(`${base}/ ${base}/tools`, "data-tab-match")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><rect x="3" y="3" width="7.5" height="7.5" data-astro-cid-xmtaa75r></rect><rect x="13.5" y="3" width="7.5" height="7.5" data-astro-cid-xmtaa75r></rect><rect x="3" y="13.5" width="7.5" height="7.5" data-astro-cid-xmtaa75r></rect><rect x="13.5" y="13.5" width="7.5" height="7.5" data-astro-cid-xmtaa75r></rect></svg><span data-astro-cid-xmtaa75r>${t.catalog}</span></a><button type="button" class="tds-tabbar__item" data-tab-page="discover" aria-controls="tabpage-discover" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><span data-astro-cid-xmtaa75r>${t.discover}</span></button><button type="button" class="tds-tabbar__item" data-tab-page="more" aria-controls="tabpage-more" aria-expanded="false" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M4 7h10M18 7h2M4 17h4M12 17h8" data-astro-cid-xmtaa75r></path><circle cx="16" cy="7" r="2" data-astro-cid-xmtaa75r></circle><circle cx="10" cy="17" r="2" data-astro-cid-xmtaa75r></circle></svg><span data-astro-cid-xmtaa75r>${t.more}</span></button></nav><section class="tds-tabpage" id="tabpage-discover" data-tab-page-id="discover" aria-labelledby="tabpage-discover-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-discover-title" tabindex="-1" data-astro-cid-xmtaa75r>${t.discover}</h2><p data-astro-cid-xmtaa75r>${t.discoverLead}</p></header><div class="tds-tabpage__body" data-astro-cid-xmtaa75r><form class="tds-searchfield" role="search" data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="11" cy="11" r="7" data-astro-cid-xmtaa75r></circle><path d="m20 20-3.5-3.5" data-astro-cid-xmtaa75r></path></svg><label class="sr-only" for="discover-q" data-astro-cid-xmtaa75r>${t.searchLabel}</label><input id="discover-q" class="tds-searchfield__input" type="search" enterkeyhint="search" autocomplete="off"${addAttribute(t.searchPh, "placeholder")} data-autofocus data-astro-cid-xmtaa75r></form><p class="sr-only" role="status" aria-live="polite" id="discover-status" data-astro-cid-xmtaa75r></p><div class="tds-tabpage__section discover-results" id="discover-results" hidden data-astro-cid-xmtaa75r><ul class="discover-list" data-astro-cid-xmtaa75r>${entries.map((e) => renderTemplate`<li${addAttribute(`${e.name} ${e.description} ${categoryLabels[lang][e.category] ?? ""}`.toLowerCase(), "data-search")} data-astro-cid-xmtaa75r><a${addAttribute(e.href, "href")} class="discover-hit" data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${e.name}</strong><small data-astro-cid-xmtaa75r>${e.description}</small></a></li>`)}</ul><p class="discover-empty" id="discover-empty" hidden data-astro-cid-xmtaa75r>${t.none}</p></div><div id="discover-idle" data-astro-cid-xmtaa75r><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.areas}</p><div class="tds-tilegrid" data-astro-cid-xmtaa75r>${groups.map((g) => renderTemplate`<button type="button" class="tds-tile tds-tile--button"${addAttribute(`area-${g.cat}`, "data-jump")} data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${g.label}</strong><small data-astro-cid-xmtaa75r>${t.count(g.items.length)}</small></button>`)}</div></div>${groups.map((g) => renderTemplate`<div class="tds-tabpage__section"${addAttribute(`area-${g.cat}`, "id")} data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${g.label}</p><ul class="discover-list" data-astro-cid-xmtaa75r>${g.items.map((e) => renderTemplate`<li data-astro-cid-xmtaa75r><a${addAttribute(e.href, "href")} class="discover-hit"${addAttribute(path === e.href ? "page" : void 0, "aria-current")} data-astro-cid-xmtaa75r><strong data-astro-cid-xmtaa75r>${e.name}</strong><small data-astro-cid-xmtaa75r>${e.description}</small></a></li>`)}</ul></div>`)}</div></div></section><section class="tds-tabpage" id="tabpage-more" data-tab-page-id="more" aria-labelledby="tabpage-more-title" hidden data-astro-cid-xmtaa75r><header class="tds-tabpage__head" data-astro-cid-xmtaa75r><h2 id="tabpage-more-title" tabindex="-1" data-astro-cid-xmtaa75r>${t.more}</h2></header><div class="tds-tabpage__body" id="tabpage-more-body" data-astro-cid-xmtaa75r><div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.look}</p><div class="tds-segmented tds-segmented--icons" role="group"${addAttribute(t.look, "aria-label")} data-astro-cid-xmtaa75r><button type="button" class="tds-segmented__option" data-theme-choice="light" aria-pressed="false"${addAttribute(t.light, "aria-label")}${addAttribute(t.light, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="4" data-astro-cid-xmtaa75r></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="dark" aria-pressed="false"${addAttribute(t.dark, "aria-label")}${addAttribute(t.dark, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-xmtaa75r><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" data-astro-cid-xmtaa75r></path></svg></button><button type="button" class="tds-segmented__option" data-theme-choice="system" aria-pressed="false"${addAttribute(t.auto, "aria-label")}${addAttribute(t.auto, "title")} data-astro-cid-xmtaa75r><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true" data-astro-cid-xmtaa75r><circle cx="12" cy="12" r="8.5" data-astro-cid-xmtaa75r></circle><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z" fill="currentColor" stroke="none" data-astro-cid-xmtaa75r></path></svg></button></div></div>${renderTemplate`<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.language}</p><div class="tds-segmented" role="group"${addAttribute(t.language, "aria-label")} data-astro-cid-xmtaa75r><a class="tds-segmented__option"${addAttribute(localizedPath(path, "de"), "href")} hreflang="de" data-locale-link="de"${addAttribute(de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>Deutsch</a><a class="tds-segmented__option"${addAttribute(localizedPath(path, "en"), "href")} hreflang="en" data-locale-link="en"${addAttribute(!de ? "true" : void 0, "aria-current")} data-astro-cid-xmtaa75r>English</a></div></div>`}<div class="tds-tabpage__section" data-astro-cid-xmtaa75r><p class="tds-sheet-heading" data-astro-cid-xmtaa75r>${t.elsewhere}</p><div class="tds-linkgroup" data-astro-cid-xmtaa75r>${others.map((p) => renderTemplate`<a${addAttribute(p.href, "href")} data-astro-cid-xmtaa75r>${p.label}</a>`)}</div><a${addAttribute(contact, "href")} class="btn btn-primary no-underline more-cta" data-track="app-contact" data-astro-cid-xmtaa75r>${t.cta}</a></div></div></section>${renderScript($$result, "/src/components/AppChrome.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/AppChrome.astro", void 0);
var STATE_KEY = /* @__PURE__ */ Symbol.for("@tracht-digital-labs/tds-shared:api-state");
var state = (() => {
	const host = globalThis;
	const existing = host[STATE_KEY];
	if (existing !== void 0) return existing;
	const fresh = {
		cached: null,
		runtimePromise: null,
		runtimeValue: null,
		onUnauthorized: null,
		headersProvider: null
	};
	host[STATE_KEY] = fresh;
	return fresh;
})();
var trimEnd$1 = (value) => value.replace(/\/+$/, "");
var RUNTIME_CONFIG_PATH = "/tds-runtime.json";
async function runtimeConfig() {
	if (state.runtimePromise !== null) return state.runtimePromise;
	if (typeof document === "undefined" || typeof fetch !== "function") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	let declared = "";
	try {
		declared = document.querySelector(`meta[name="tds-api-base"]`)?.getAttribute("content") ?? "";
	} catch {}
	if (declared.trim() !== "") {
		state.runtimePromise = Promise.resolve(null);
		return state.runtimePromise;
	}
	state.runtimePromise = (async () => {
		try {
			const res = await fetch(RUNTIME_CONFIG_PATH, {
				credentials: "same-origin",
				headers: { Accept: "application/json" },
				signal: typeof AbortSignal?.timeout === "function" ? AbortSignal.timeout(3e3) : void 0
			});
			if (!res.ok) return null;
			if (!(res.headers.get("content-type") ?? "").includes("json")) return null;
			const parsed = await res.json();
			if (parsed === null || typeof parsed !== "object") return null;
			const config = parsed;
			if (typeof config.apiBase === "string" && config.apiBase !== "") state.cached = trimEnd$1(config.apiBase);
			state.runtimeValue = config;
			return config;
		} catch {
			return null;
		}
	})();
	return state.runtimePromise;
}
async function runtimeSetting(key, fallback) {
	const value = (await runtimeConfig())?.[key];
	return typeof value === "string" && value !== "" ? value : fallback;
}
async function runtimeAbsolute(key, fallback) {
	const value = await runtimeSetting(key, "");
	return trimEnd$1(/^https?:\/\//i.test(value) ? value : fallback);
}
var ACCOUNT_HINT_KEY = "tds_pub_account";
var ACCOUNT_LABEL_KEY = "tds_pub_account_label";
var trimEnd = (value) => value.replace(/\/+$/, "");
async function accountEndpoints(fallbacks = {}) {
	const base = await runtimeSetting("apiBase", fallbacks.apiBase ?? "https://api.tracht-digital.de");
	const login = await runtimeSetting("loginUrl", fallbacks.loginUrl ?? "https://auth.tracht-digital.de");
	const write = await runtimeAbsolute("authBase", fallbacks.authApi ?? "https://api.tracht-digital.de/auth");
	return {
		read: `${trimEnd(base)}/auth`,
		write,
		login: trimEnd(login)
	};
}
var mePromise = null;
async function fetchAccount(endpoints) {
	if (mePromise === null) {
		mePromise = (async () => {
			try {
				const res = await fetch(`${endpoints.read}/me`, { credentials: "include" });
				if (!res.ok) return null;
				return await res.json();
			} catch {
				return null;
			}
		})();
		mePromise = mePromise.then((me) => {
			if (me === null) mePromise = null;
			else setAccountHint(me.label ?? me.name ?? me.email ?? "");
			return me;
		});
	}
	return mePromise;
}
function invalidateAccount() {
	mePromise = null;
}
async function tryRefreshAccount(endpoints) {
	try {
		if (!(await fetch(`${endpoints.write}/refresh`, {
			method: "POST",
			credentials: "include"
		})).ok) return false;
		return (await fetch(`${endpoints.write}/me`, { credentials: "include" })).ok;
	} catch {
		return false;
	}
}
async function logoutAccount(endpoints) {
	try {
		await fetch(`${endpoints.write}/logout`, {
			method: "DELETE",
			credentials: "include"
		});
	} catch {}
	invalidateAccount();
	clearAccountHint();
}
var SIGNED_IN_COOKIE = "tds_signed_in";
function mayHaveSession() {
	if (hasAccountHint()) return true;
	try {
		return typeof document !== "undefined" && new RegExp(`(?:^|;\\s*)${SIGNED_IN_COOKIE}=1`).test(document.cookie);
	} catch {
		return false;
	}
}
function storage() {
	try {
		return typeof localStorage !== "undefined" ? localStorage : null;
	} catch {
		return null;
	}
}
function hasAccountHint() {
	try {
		return storage()?.getItem(ACCOUNT_HINT_KEY) === "1";
	} catch {
		return false;
	}
}
function setAccountHint(label = "") {
	try {
		const store = storage();
		store?.setItem(ACCOUNT_HINT_KEY, "1");
		if (label !== "") store?.setItem(ACCOUNT_LABEL_KEY, label);
	} catch {}
}
function clearAccountHint() {
	try {
		const store = storage();
		store?.removeItem(ACCOUNT_HINT_KEY);
		store?.removeItem(ACCOUNT_LABEL_KEY);
	} catch {}
}
function accountHintLabel() {
	try {
		return storage()?.getItem("tds_pub_account_label") ?? "";
	} catch {
		return "";
	}
}
function here() {
	return typeof location !== "undefined" ? location.href : "";
}
function loginHref(login, next = here()) {
	return `${trimEnd(login)}?next=${encodeURIComponent(next)}`;
}
function passwordHref(login, next = here()) {
	return `${trimEnd(login)}/passwort?next=${encodeURIComponent(next)}`;
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-46TDSZHT.js
function initialsOf(name) {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "?";
	const head = (value) => Array.from(value ?? "")[0] ?? "";
	return (head(words[0]) + (words.length > 1 ? head(words[words.length - 1]) : "")).toUpperCase() || "?";
}
function hash(value) {
	let h = 5381;
	for (let i = 0; i < value.length; i += 1) h = (h << 5) + h + value.charCodeAt(i) | 0;
	return Math.abs(h);
}
function Avatar({ name, src, seed, size = "md", decorative = false, className }) {
	const [failed, setFailed] = useState(false);
	const label = (name ?? "").trim();
	const classes = ["tds-avatar"];
	if (size === "sm") classes.push("tds-avatar--sm");
	else if (size === "lg") classes.push("tds-avatar--lg");
	if (className) classes.push(className);
	const showImage = Boolean(src) && !failed;
	const variant = CATEGORICAL_CHIP_VARIANTS[hash(String(seed ?? label ?? "")) % CATEGORICAL_CHIP_VARIANTS.length];
	const a11y = decorative ? { "aria-hidden": true } : {
		role: "img",
		"aria-label": label || "Profilbild"
	};
	if (showImage) return /* @__PURE__ */ jsx("img", {
		...a11y,
		alt: decorative ? "" : label,
		src: src ?? void 0,
		className: classes.join(" "),
		onError: () => setFailed(true),
		loading: "lazy",
		decoding: "async"
	});
	return /* @__PURE__ */ jsx("span", {
		...a11y,
		className: classes.join(" "),
		"data-avatar-variant": variant,
		children: /* @__PURE__ */ jsx("span", {
			"aria-hidden": "true",
			children: initialsOf(label)
		})
	});
}
var ICON = {
	user: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ jsx("circle", {
		cx: "12",
		cy: "7",
		r: "4"
	})] }),
	grid: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "3",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "14",
			y: "14",
			rx: "1"
		}),
		/* @__PURE__ */ jsx("rect", {
			width: "7",
			height: "7",
			x: "3",
			y: "14",
			rx: "1"
		})
	] }),
	shield: /* @__PURE__ */ jsx("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }),
	key: /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsx("path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }), /* @__PURE__ */ jsx("circle", {
		cx: "16.5",
		cy: "7.5",
		r: ".5",
		fill: "currentColor"
	})] }),
	logout: /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }),
		/* @__PURE__ */ jsx("polyline", { points: "16 17 21 12 16 7" }),
		/* @__PURE__ */ jsx("line", {
			x1: "21",
			x2: "9",
			y1: "12",
			y2: "12"
		})
	] }),
	chevron: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" })
};
function Glyph({ children, size = 16 }) {
	return /* @__PURE__ */ jsx("svg", {
		"aria-hidden": "true",
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children
	});
}
var STR = {
	de: {
		menuLabel: "Kontomenü",
		portal: "Kundenportal",
		management: "Verwaltung",
		password: "Passwort ändern",
		logout: "Abmelden",
		signIn: "Anmelden"
	},
	en: {
		menuLabel: "Account menu",
		portal: "Customer portal",
		management: "Administration",
		password: "Change password",
		logout: "Sign out",
		signIn: "Sign in"
	}
};
var DEFAULT_LINKS = [{
	key: "portal",
	href: "https://app.tracht-digital.de",
	icon: "grid"
}, {
	key: "management",
	href: "https://management.tracht-digital.de",
	icon: "shield",
	adminOnly: true
}];
function AccountMenu({ lang = "de", compact = false, loggedOut = "nothing", afterLogout = "reload", apiBase, authApi, loginUrl, links = DEFAULT_LINKS, className }) {
	const s = STR[lang] ?? STR.de;
	const [me, setMe] = useState(null);
	const [loading, setLoading] = useState(true);
	const [endpoints, setEndpoints] = useState(null);
	const [open, setOpen] = useState(false);
	const [seenBefore] = useState(() => hasAccountHint());
	const [cachedLabel] = useState(() => accountHintLabel());
	const rootRef = useRef(null);
	const triggerRef = useRef(null);
	const panelRef = useRef(null);
	useEffect(() => {
		let cancelled = false;
		(async () => {
			const resolved = await accountEndpoints({
				apiBase,
				authApi,
				loginUrl
			});
			if (cancelled) return;
			setEndpoints(resolved);
			if (!mayHaveSession()) {
				setMe(null);
				setLoading(false);
				return;
			}
			let principal = await fetchAccount(resolved);
			if (principal === null && seenBefore) {
				if (await tryRefreshAccount(resolved)) {
					invalidateAccount();
					principal = await fetchAccount(resolved);
				}
			}
			if (cancelled) return;
			if (principal === null) clearAccountHint();
			setMe(principal);
			setLoading(false);
		})();
		return () => {
			cancelled = true;
		};
	}, []);
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (event) => {
			if (!rootRef.current?.contains(event.target)) setOpen(false);
		};
		document.addEventListener("mousedown", onPointerDown);
		return () => document.removeEventListener("mousedown", onPointerDown);
	}, [open]);
	useEffect(() => {
		if (!open) return;
		panelRef.current?.querySelector("[data-menu-item]")?.focus();
	}, [open]);
	const onRootKeyDown = useCallback((event) => {
		if (event.key === "Escape") {
			setOpen(false);
			triggerRef.current?.focus();
			return;
		}
		if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
		event.preventDefault();
		const items = Array.from(panelRef.current?.querySelectorAll("[data-menu-item]") ?? []);
		if (items.length === 0) return;
		items[(items.indexOf(document.activeElement) + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
	}, []);
	const label = useMemo(() => me?.label ?? me?.name ?? me?.email ?? "", [me]);
	const login = endpoints?.login ?? loginUrl ?? "https://auth.tracht-digital.de";
	const signOut = useCallback(async () => {
		if (endpoints === null) return;
		await logoutAccount(endpoints);
		if (afterLogout === "reload") {
			location.reload();
			return;
		}
		setMe(null);
		setOpen(false);
	}, [endpoints, afterLogout]);
	const signInLink = /* @__PURE__ */ jsx("a", {
		className: `btn btn-ghost${className ? ` ${className}` : ""}`,
		href: loginHref(login),
		children: s.signIn
	});
	if (loading) {
		if (seenBefore) return /* @__PURE__ */ jsx("div", {
			className: `tds-dropdown${className ? ` ${className}` : ""}`,
			"aria-hidden": "true",
			children: /* @__PURE__ */ jsxs("button", {
				type: "button",
				className: "tds-dropdown__trigger",
				disabled: true,
				tabIndex: -1,
				children: [
					/* @__PURE__ */ jsx("span", { className: "tds-avatar tds-avatar--sm" }),
					!compact && cachedLabel !== "" && /* @__PURE__ */ jsx("span", {
						className: "min-w-0 hidden sm:block",
						children: /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: cachedLabel
						})
					}),
					/* @__PURE__ */ jsx("span", {
						style: { color: "var(--color-muted)" },
						children: /* @__PURE__ */ jsx(Glyph, {
							size: 14,
							children: ICON.chevron
						})
					})
				]
			})
		});
		return loggedOut === "login" ? signInLink : null;
	}
	if (me === null) return loggedOut === "login" ? signInLink : null;
	const rows = links.filter((link) => !link.adminOnly || me.isAdmin);
	return /* @__PURE__ */ jsxs("div", {
		className: `tds-dropdown${className ? ` ${className}` : ""}`,
		ref: rootRef,
		onKeyDown: onRootKeyDown,
		children: [/* @__PURE__ */ jsxs("button", {
			type: "button",
			ref: triggerRef,
			className: "tds-dropdown__trigger",
			"aria-haspopup": "menu",
			"aria-expanded": open,
			onClick: () => setOpen((v) => !v),
			children: [
				/* @__PURE__ */ jsx(Avatar, {
					name: label,
					src: me.hasAvatar ? me.avatarUrl : null,
					seed: me.userId,
					size: "sm",
					decorative: true
				}),
				!compact && /* @__PURE__ */ jsx("span", {
					className: "min-w-0 hidden sm:block",
					children: /* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__label text-sm font-medium",
						children: label
					})
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					style: { color: "var(--color-muted)" },
					children: /* @__PURE__ */ jsx(Glyph, {
						size: 14,
						children: ICON.chevron
					})
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "sr-only",
					children: [s.menuLabel, label ? `: ${label}` : ""]
				})
			]
		}), /* @__PURE__ */ jsxs("div", {
			ref: panelRef,
			className: "tds-dropdown__panel",
			role: "menu",
			"aria-label": s.menuLabel,
			hidden: !open,
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "tds-dropdown__head",
					children: [/* @__PURE__ */ jsx(Avatar, {
						name: label,
						src: me.hasAvatar ? me.avatarUrl : null,
						seed: me.userId,
						decorative: true
					}), /* @__PURE__ */ jsxs("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-sm font-medium",
							children: label
						}), /* @__PURE__ */ jsx("span", {
							className: "tds-dropdown__label text-xs",
							style: { color: "var(--color-muted)" },
							children: me.email
						})]
					})]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				rows.map((link) => /* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: link.href,
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON[link.icon ?? "user"] })
					}), link.label ?? s[link.key] ?? link.key]
				}, link.key)),
				/* @__PURE__ */ jsxs("a", {
					className: "tds-dropdown__item",
					role: "menuitem",
					"data-menu-item": true,
					href: passwordHref(login),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.key })
					}), s.password]
				}),
				/* @__PURE__ */ jsx("hr", { className: "tds-dropdown__sep" }),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					className: "tds-dropdown__item tds-dropdown__item--danger",
					role: "menuitem",
					"data-menu-item": true,
					onClick: () => void signOut(),
					children: [/* @__PURE__ */ jsx("span", {
						className: "tds-dropdown__icon",
						children: /* @__PURE__ */ jsx(Glyph, { children: ICON.logout })
					}), s.logout]
				})
			]
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-2UNEGEQK.js
function ThemeToggle({ labelToDark = "Auf Dunkel umschalten", labelToLight = "Auf Hell umschalten" } = {}) {
	const [theme, setTheme] = useState("light");
	const [mounted, setMounted] = useState(false);
	const [flipped, setFlipped] = useState(false);
	const buttonRef = useRef(null);
	useEffect(() => {
		const current = document.documentElement.getAttribute(THEME_ATTRIBUTE);
		setTheme(current === "dark" ? "dark" : "light");
		setMounted(true);
		return onThemeChange((detail) => setTheme(detail.theme));
	}, []);
	useEffect(() => {
		const button = buttonRef.current;
		if (!button) return;
		return attachThemeToggle(button, { commit: (apply) => flushSync(() => {
			setFlipped(true);
			apply();
		}) });
	}, []);
	const dark = mounted && theme === "dark";
	const label = dark ? labelToLight : labelToDark;
	const turn = flipped ? " tds-theme-toggle__icon--turn" : "";
	return /* @__PURE__ */ jsxs("button", {
		ref: buttonRef,
		type: "button",
		"aria-label": label,
		title: label,
		className: "tds-theme-toggle inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--color-muted)] hover:text-[var(--color-primary)] hover:bg-black/5 active:bg-black/10 transition-colors cursor-pointer",
		children: [/* @__PURE__ */ jsx("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "hidden" : "block"}${turn}`,
			children: /* @__PURE__ */ jsx("path", { d: MOON_PATH })
		}), /* @__PURE__ */ jsxs("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.75",
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: `${dark ? "block" : "hidden"}${turn}`,
			children: [/* @__PURE__ */ jsx("circle", {
				cx: "12",
				cy: "12",
				r: "4"
			}), SUN_RAYS.map(([x1, y1, x2, y2]) => /* @__PURE__ */ jsx("line", {
				x1,
				y1,
				x2,
				y2
			}, `${x1}-${y1}`))]
		})]
	});
}
// src/components/Header.astro
createAstro("https://tools.tracht-digital.de");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const { lang = "de" } = Astro.props;
	const s = t(lang);
	const base = lang === "de" ? "" : "/en";
	const path = Astro.url.pathname;
	const onCatalog = neutralPath(path) === "/";
	const nav = propertyNav("tools", lang, `${base}/`);
	const contact = propertyContact(lang);
	const langHrefs = [{
		code: "de",
		href: localizedPath(path, "de"),
		label: "DE"
	}, {
		code: "en",
		href: localizedPath(path, "en"),
		label: "EN"
	}];
	return renderTemplate`${maybeRenderHead($$result)}<header class="brand-header tds-app-header" id="site-header"><div class="tds-shell tds-sitebar"><div class="tds-sitebar__island"><a${addAttribute(`${base}/`, "href")} class="tds-sitebar__brand brand-wordmark tds-season-hat-host"${addAttribute(`${site.fullName}: ${s.navAllTools}`, "aria-label")}><span class="brand-logo" aria-hidden="true"></span>${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`${unescapeHTML(seasonHatMarkup())}` })}<span class="accent-italic">Online-Tools</span></a><span class="tds-sitebar__divider" aria-hidden="true"></span><nav class="tds-sitebar__nav" aria-label="Navigation">${nav.map((item) => renderTemplate`<a${addAttribute(item.href, "href")} class="tds-sitebar__link"${addAttribute(item.current ? onCatalog ? "page" : "true" : void 0, "aria-current")}>${item.label}</a>`)}</nav></div><div class="tds-sitebar__island"><div class="tds-sitebar__desktop">${renderTemplate`<div class="tds-lang-toggle" role="group" aria-label="Sprache / Language">${langHrefs.map((l) => renderTemplate`<a${addAttribute(l.href, "href")}${addAttribute(l.code, "hreflang")}${addAttribute(l.code, "lang")}${addAttribute(l.code, "data-locale-link")}${addAttribute(l.code === lang ? "on" : "", "class")}${addAttribute(l.code === lang ? "true" : void 0, "aria-current")}>${l.label}</a>`)}</div>`}${renderComponent($$result, "ThemeToggle", ThemeToggle, {
		"client:idle": true,
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/theme-toggle",
		"client:component-export": "ThemeToggle"
	})}<div class="tds-sitebar__wide"><a${addAttribute(contact, "href")} class="btn btn-primary no-underline" data-track="header-contact">${s.cta}</a></div></div><div class="tds-sitebar__actions">${renderComponent($$result, "AccountMenu", AccountMenu, {
		"client:idle": true,
		"lang": lang,
		"loggedOut": "login",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/islands/account-menu",
		"client:component-export": "AccountMenu"
	})}</div></div></div></header><span class="sr-only" data-site-tagline>${s.tagline}</span>${renderScript($$result, "/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/Header.astro", void 0);
// node_modules/@tracht-digital-labs/tds-shared/dist/consent/index.js
function ConsentLink({ lang = "de", className } = {}) {
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		className: className ? `consent-link ${className}` : "consent-link",
		onClick: openConsentSettings,
		children: translations[lang].consent.manage
	});
}
// src/components/Footer.astro
createAstro("https://tools.tracht-digital.de");
var $$Footer = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Footer;
	const { lang = "de" } = Astro.props;
	const s = t(lang);
	const year = (/* @__PURE__ */ new Date()).getFullYear();
	const ads = await adsConfig();
	const adsEnabled = ads.enabled && !!ads.publisherId;
	const services = [
		{
			label: "Digitalisierung für Unternehmen",
			href: `${links.main}/#services`
		},
		{
			label: "Digitale Konzepte",
			href: `${links.main}/#services`
		},
		{
			label: "Auftragsentwicklung",
			href: `${links.main}/#services`
		},
		{
			label: "Webauftritt",
			href: `${links.main}/#services`
		},
		{
			label: "Webshop",
			href: `${links.main}/#services`
		}
	];
	const groups = [
		{
			head: s.footerGroupBrand,
			items: [
				{
					label: s.footerHome,
					href: links.main
				},
				{
					label: s.footerBlog,
					href: links.blog
				},
				{
					label: s.footerPortal,
					href: links.portal
				},
				{
					label: s.footerContact,
					href: links.contact
				}
			]
		},
		{
			head: s.footerGroupServices,
			items: services
		},
		{
			head: s.footerGroupLegal,
			items: [
				{
					label: s.footerImprint,
					href: links.impressum
				},
				{
					label: s.footerPrivacy,
					href: links.datenschutz
				},
				{
					label: s.footerAccessibility,
					href: links.barrierefreiheit
				}
			],
			consent: true
		}
	];
	return renderTemplate`${maybeRenderHead($$result)}<footer class="mt-20 tds-tone-navy tools-footer tds-season-edge-host">${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonEdgeMarkup())}` })}<div class="tds-shell grid gap-9 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]"><div><p class="brand-wordmark mb-3 inline-flex items-center gap-2 text-lg" style="color: #fff;"><span class="brand-logo brand-logo--inverse" aria-hidden="true"></span><span><span style="color: var(--color-accent-pink);">Online-Tools</span><span class="sr-only"> von Tracht Digital Solutions</span></span></p><span aria-hidden="true" class="tds-brandbar tds-brandbar--sm tds-brandbar--on-dark mb-4"></span><p class="text-sm leading-relaxed" style="color: rgb(255 255 255 / 0.65); max-width: 34ch;">${s.footerBlurb}</p><p class="mt-5 text-[0.8125rem]" style="font-family: var(--font-mono); color: rgb(255 255 255 / 0.6);">Julian Tracht · 21493 Schwarzenbek</p></div>${groups.map((g) => renderTemplate`<div><p class="eyebrow mb-4" style="color: rgb(255 255 255 / 0.6);">${g.head}</p><ul class="m-0 flex list-none flex-col gap-2.5 p-0">${g.items.map((it) => renderTemplate`<li><a${addAttribute(it.href, "href")} class="text-sm text-white/75 no-underline transition-colors hover:text-white">${it.label}</a></li>`)}${g.consent ? renderTemplate`<li>${renderComponent($$result, "ConsentLink", ConsentLink, {
		"client:idle": true,
		"lang": lang,
		"className": "text-sm text-white/75 no-underline hover:text-white",
		"client:component-hydration": "idle",
		"client:component-path": "@tracht-digital-labs/tds-shared/consent",
		"client:component-export": "ConsentLink"
	})}</li>` : null}</ul></div>`)}</div><div class="tds-shell flex flex-wrap items-center justify-between gap-4 pt-4 pb-8 text-xs" style="border-top: 1px solid rgb(255 255 255 / 0.1); font-family: var(--font-mono); color: rgb(255 255 255 / 0.6);"><p>© ${year} Tracht Digital Solutions · ${s.footerTagline}</p>${adsEnabled && renderTemplate`<button type="button" id="tds-ad-consent-reset" class="btn btn-ghost" style="font-family: var(--font-mono); font-size: inherit;">${s.footerAdConsent}</button>`}</div>${adsEnabled && renderTemplate`<script>
      (function () {
        var b = document.getElementById("tds-ad-consent-reset");
        if (!b) return;
        b.addEventListener("click", function () {
          try { localStorage.removeItem("tds-ad-consent"); } catch (e) {}
          location.reload();
        });
      })();
    <\/script>`}</footer>`;
}, "/src/components/Footer.astro", void 0);
// src/layouts/Layout.astro
createAstro("https://tools.tracht-digital.de");
var $$Layout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title, lang = "de", description = site.description, canonical, ogImage = seoConfig.defaultOgImage, jsonLd, noindex = false } = Astro.props;
	const origin = Astro.site?.origin ?? site.origin;
	const pathname = Astro.url.pathname.replace(/(.)\/+$/, "$1").replace(/^\/en$/, "/en/");
	const url = canonical ?? new URL(pathname, origin).toString();
	const hidden = noindex || await isExcluded(pathname);
	const ogImageAbs = ogImage.startsWith("http") ? ogImage : new URL(ogImage, origin).toString();
	const deAltUrl = new URL(localizedPath(pathname, "de"), origin).toString();
	const enAltUrl = new URL(localizedPath(pathname, "en"), origin).toString();
	const altOgLocale = lang === "de" ? OG_LOCALE.en : OG_LOCALE.de;
	const ads = await adsConfig();
	const adsActive = ads.enabled && !!ads.publisherId;
	const jsonLdText = jsonLd ? serializeJsonLd(jsonLd) : null;
	return renderTemplate`<html${addAttribute(lang, "lang")} data-surface="blog" data-flat class="tds-app"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="preload"${addAttribute(plus_jakarta_sans_latin_wght_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload"${addAttribute(lato_latin_900_normal_default, "href")} as="font" type="font/woff2" crossorigin><link rel="preload" href="/brand/td-logomark.webp" as="image" type="image/webp" fetchpriority="high"><!-- The cross-page transition switch, as early as it can be: Chrome decides the
         incoming page's opt-in at its first render, and the stylesheet linked at the
         end of this head often arrives later (tds-shared pageTransitionOptIn). --><style>${unescapeHTML(pageTransitionOptIn)}</style><script>${unescapeHTML(pageDirectionScript)}<\/script><meta name="description"${addAttribute(description, "content")}><meta name="theme-color" content="#fafaf7" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#070a14" media="(prefers-color-scheme: dark)"><link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Online-Tools"><meta name="robots"${addAttribute(hidden ? "noindex,nofollow,max-image-preview:large" : "index,follow,max-image-preview:large", "content")}><link rel="icon" type="image/png" href="/favicon-tds-2026.png" sizes="64x64"><script>${unescapeHTML(themeBootstrapScript)}<\/script><script>${unescapeHTML(seasonBootScript())}<\/script><script>${unescapeHTML(splashScript)}<\/script><script>${unescapeHTML(errorBounceScript)}<\/script><script>${unescapeHTML(offscreenAnimationScript)}<\/script><script>${unescapeHTML(hoverTipScript)}<\/script><link rel="canonical"${addAttribute(url, "href")}>${!hidden && renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<link rel="alternate" hreflang="de"${addAttribute(deAltUrl, "href")}><link rel="alternate" hreflang="en"${addAttribute(enAltUrl, "href")}><link rel="alternate" hreflang="x-default"${addAttribute(deAltUrl, "href")}>` })}`}<link rel="alternate" type="application/rss+xml" title="Tracht Digital | Ratgeber"${addAttribute(`${seoConfig.blogUrl}/rss.xml`, "href")}><link rel="preconnect" href="https://api.tracht-digital.de" crossorigin><link rel="preconnect" href="https://tracht-digital.de" crossorigin>${adsActive && renderTemplate`<link rel="preconnect" href="https://pagead2.googlesyndication.com" crossorigin>`}<meta name="generator"${addAttribute(Astro.generator, "content")}><title>${title}</title><meta property="og:type" content="website"><meta property="og:url"${addAttribute(url, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(ogImageAbs, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt"${addAttribute(title, "content")}><meta property="og:locale"${addAttribute(OG_LOCALE[lang], "content")}>${!hidden && renderTemplate`<meta property="og:locale:alternate"${addAttribute(altOgLocale, "content")}>`}<meta property="og:site_name"${addAttribute(site.fullName, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(ogImageAbs, "content")}><meta name="twitter:image:alt"${addAttribute(title, "content")}>${jsonLdText && renderTemplate`<script type="application/ld+json">${unescapeHTML(jsonLdText)}<\/script>`}<script type="speculationrules">${unescapeHTML(speculationRules(["/og/"]))}<\/script>${renderHead($$result)}</head><body>${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(seasonSceneMarkup())}` })}<a href="#main" class="absolute -top-full left-0 z-50 px-6 py-3 bg-[var(--color-surface-navy)] text-white text-sm font-semibold focus:top-0 transition-all">${t(lang).skipToContent}</a>${renderComponent($$result, "Header", $$Header, { "lang": lang })}<main id="main">${renderSlot($$result, $$slots["default"])}</main>${renderComponent($$result, "Footer", $$Footer, { "lang": lang })}${renderComponent($$result, "AppChrome", $$AppChrome, { "lang": lang })}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=1&lang.ts")}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=2&lang.ts")}${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": async ($$result) => renderTemplate`${unescapeHTML(consentBannerHostMarkup({
		lang,
		categories: adsActive ? ["analytics", "marketing"] : ["analytics"],
		privacyUrl: links.datenschutz,
		imprintUrl: links.impressum
	}))}` })}${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=3&lang.ts")}${adsActive && renderTemplate`<script>(function(){${defineScriptVars({ adsClient: ads.publisherId })}
        (function () {
          function load() {
            if (window.__tdsAdsLoaded) return;
            window.__tdsAdsLoaded = true;
            var s = document.createElement("script");
            s.async = true;
            s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + adsClient;
            s.crossOrigin = "anonymous";
            document.head.appendChild(s);
          }
          try {
            if (localStorage.getItem("tds-ad-consent") === "granted") { load(); return; }
          } catch (e) {}
          window.addEventListener("tds-ad-consent", function (e) {
            if (e && e.detail === "granted") load();
          });
        })();
      })();<\/script>`}</body></html>`;
}, "/src/layouts/Layout.astro", void 0);
// src/components/Icon.astro
createAstro("https://tools.tracht-digital.de");
var $$Icon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Icon;
	const { name = "", class: cls = "" } = Astro.props;
	const d = {
		"qr-code": "M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h3v3h-3zM18 18h3v3h-3z",
		key: "M15 7a4 4 0 1 0-3.9 5H12l-2 2v2H8v2H5v-3l6-6a4 4 0 0 1 4-4z",
		link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
		braces: "M7 4a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2M17 4a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2",
		contrast: "M12 3a9 9 0 1 0 0 18zM12 3v18",
		image: "M3 5h18v14H3zM3 15l5-5 4 4 3-3 6 6",
		"file-text": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6",
		shrink: "M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7",
		stamp: "M5 21h14M8 17v-2a5 5 0 0 1-1.5-3.5V9a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v2.5A5 5 0 0 1 16 15v2zM6 17h12v4H6z",
		images: "M8 3h13v13H8zM3 8v13h13M12 11l2-2 3 3 2-2",
		"file-image": "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M8 18l3-3 2 2 2-2 2 3z",
		"map-pin": "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
		tags: "M3 7v5l8 8 6-6-8-8H5a2 2 0 0 0-2 2zM7 11h.01M13 3h4a2 2 0 0 1 2 2v4",
		clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
		"scan-text": "M3 8V6a2 2 0 0 1 2-2h2M17 4h2a2 2 0 0 1 2 2v2M21 16v2a2 2 0 0 1-2 2h-2M7 20H5a2 2 0 0 1-2-2v-2M7 9h10M7 13h7M7 17h4",
		"scroll-text": "M8 21h11a2 2 0 0 0 2-2v-2H8M8 21a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h11a2 2 0 0 1 2 2v12H8zM9 7h7M9 11h7M9 15h4",
		"shield-check": "M12 3l8 3v6c0 4.4-3.2 7.9-8 9-4.8-1.1-8-4.6-8-9V6zM9 12l2 2 4-4",
		accessibility: "M12 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM4 9l8 1 8-1M12 10v5M12 15l-3 6M12 15l3 6",
		sparkles: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18 15l.9 2.3 2.3.9-2.3.9L18 21.4l-.9-2.3-2.3-.9 2.3-.9z",
		"id-card": "M2 5h20v14H2zM9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 16a3 3 0 0 1 6 0M15 10h4M15 14h3",
		palette: "M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.7 1.6-1.5 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.1-4-7.6-9-7.6zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
		"arrow-right": "M5 12h14M13 6l6 6-6 6"
	}[name] ?? "M4 4h16v16H4z";
	return renderTemplate`${maybeRenderHead($$result)}<svg${addAttribute(cls, "class")} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path${addAttribute(d, "d")}></path></svg>`;
}, "/src/components/Icon.astro", void 0);
// src/lib/imageCatalog.ts
/** The generated editorial image catalogue, served from this origin (tds-shared helper). */
var { imageInfo, imageHints, imageObject } = createImageCatalog({
	"/images/editorial/hero-2026-1440.webp": {
		"src": "/images/editorial/hero-2026-1440.webp",
		"width": 1440,
		"height": 810,
		"alt": {
			"de": "Laptop mit einer Übersicht kleiner Online-Werkzeuge.",
			"en": "A laptop showing an overview of small online tools."
		},
		"variants": [
			{
				"src": "/images/editorial/hero-2026-480.webp",
				"width": 480,
				"height": 270,
				"hash": "6c38aacd9dfe",
				"bytes": 21068
			},
			{
				"src": "/images/editorial/hero-2026-800.webp",
				"width": 800,
				"height": 450,
				"hash": "051d1008eaab",
				"bytes": 42212
			},
			{
				"src": "/images/editorial/hero-2026-960.webp",
				"width": 960,
				"height": 540,
				"hash": "0038ebb1bfeb",
				"bytes": 53638
			},
			{
				"src": "/images/editorial/hero-2026-1440.webp",
				"width": 1440,
				"height": 810,
				"hash": "44e839c6a9ea",
				"bytes": 94714
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/content-2026-1440.webp": {
		"src": "/images/editorial/content-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit Texterkennung: Dokumentfoto links, erkannter Text rechts.",
			"en": "A laptop with text recognition: document photo on the left, extracted text on the right."
		},
		"variants": [
			{
				"src": "/images/editorial/content-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "efbe58d8fa30",
				"bytes": 25320
			},
			{
				"src": "/images/editorial/content-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "e3e825687285",
				"bytes": 49942
			},
			{
				"src": "/images/editorial/content-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "749393e90728",
				"bytes": 63708
			},
			{
				"src": "/images/editorial/content-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "536e72b18f34",
				"bytes": 108130
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/developer-2026-1440.webp": {
		"src": "/images/editorial/developer-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit formatierten Datenstrukturen in einem Editor.",
			"en": "A laptop with formatted data structures in an editor."
		},
		"variants": [
			{
				"src": "/images/editorial/developer-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "58d8dbba2e04",
				"bytes": 26180
			},
			{
				"src": "/images/editorial/developer-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "1a6d7f0ee76a",
				"bytes": 52272
			},
			{
				"src": "/images/editorial/developer-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "733cfbc5caaa",
				"bytes": 65302
			},
			{
				"src": "/images/editorial/developer-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "4db89a109ef7",
				"bytes": 111716
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/design-2026-1440.webp": {
		"src": "/images/editorial/design-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit Kontrastprüfung zweier Farbflächen, daneben Farbmusterkarten.",
			"en": "A laptop checking the contrast of two colour fields, colour swatch cards beside it."
		},
		"variants": [
			{
				"src": "/images/editorial/design-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "eb76c9b4aa46",
				"bytes": 23756
			},
			{
				"src": "/images/editorial/design-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "b07d836baa55",
				"bytes": 48456
			},
			{
				"src": "/images/editorial/design-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "65c594c26701",
				"bytes": 62778
			},
			{
				"src": "/images/editorial/design-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "7d7fd0b05afd",
				"bytes": 116312
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/marketing-2026-1440.webp": {
		"src": "/images/editorial/marketing-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit QR-Code-Generator, daneben Visitenkarten mit QR-Code.",
			"en": "A laptop with a QR code generator and business cards with a QR code beside it."
		},
		"variants": [
			{
				"src": "/images/editorial/marketing-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "af3404aff2ad",
				"bytes": 33012
			},
			{
				"src": "/images/editorial/marketing-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "b4250e448d4c",
				"bytes": 67982
			},
			{
				"src": "/images/editorial/marketing-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "6792eb7ecb99",
				"bytes": 87854
			},
			{
				"src": "/images/editorial/marketing-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "2608d94920d3",
				"bytes": 153072
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/media-2026-1440.webp": {
		"src": "/images/editorial/media-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit Bildkomprimierung: großes Bild wird zu kleiner Datei.",
			"en": "A laptop compressing an image: a large picture becomes a small file."
		},
		"variants": [
			{
				"src": "/images/editorial/media-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "9c3ffcfc43ae",
				"bytes": 22908
			},
			{
				"src": "/images/editorial/media-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "4131b3a4f6e7",
				"bytes": 43788
			},
			{
				"src": "/images/editorial/media-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "433c8745d779",
				"bytes": 55654
			},
			{
				"src": "/images/editorial/media-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "8c5fe70f6e47",
				"bytes": 94708
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/business-2026-1440.webp": {
		"src": "/images/editorial/business-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit Stundenzettel-Raster, daneben gedruckte Etiketten.",
			"en": "A laptop with a timesheet grid and printed labels beside it."
		},
		"variants": [
			{
				"src": "/images/editorial/business-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "0abddcf0f979",
				"bytes": 27412
			},
			{
				"src": "/images/editorial/business-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "a685fb4539c6",
				"bytes": 55222
			},
			{
				"src": "/images/editorial/business-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "3f73ffe49457",
				"bytes": 69766
			},
			{
				"src": "/images/editorial/business-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "bb5cdfaa8707",
				"bytes": 120492
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/compliance-2026-1440.webp": {
		"src": "/images/editorial/compliance-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Laptop mit Generator-Formular und fertiger Rechtsseite mit Paragrafenzeichen.",
			"en": "A laptop with a generator form and a finished legal page with a section sign."
		},
		"variants": [
			{
				"src": "/images/editorial/compliance-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "bed1b6642d61",
				"bytes": 20890
			},
			{
				"src": "/images/editorial/compliance-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "d7cd411ffa9c",
				"bytes": 39872
			},
			{
				"src": "/images/editorial/compliance-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "ebd3e1833aaf",
				"bytes": 49646
			},
			{
				"src": "/images/editorial/compliance-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "82b626ab69db",
				"bytes": 83194
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	},
	"/images/editorial/security-2026-1440.webp": {
		"src": "/images/editorial/security-2026-1440.webp",
		"width": 1440,
		"height": 960,
		"alt": {
			"de": "Zwei Hardware-Sicherheitsschlüssel auf einem Schlüsselring.",
			"en": "Two hardware security keys on a key ring."
		},
		"variants": [
			{
				"src": "/images/editorial/security-2026-480.webp",
				"width": 480,
				"height": 320,
				"hash": "2816ae2a2356",
				"bytes": 25414
			},
			{
				"src": "/images/editorial/security-2026-800.webp",
				"width": 800,
				"height": 533,
				"hash": "c2e1b0ce1a1c",
				"bytes": 53454
			},
			{
				"src": "/images/editorial/security-2026-960.webp",
				"width": 960,
				"height": 640,
				"hash": "7df44f491ac0",
				"bytes": 70908
			},
			{
				"src": "/images/editorial/security-2026-1440.webp",
				"width": 1440,
				"height": 960,
				"hash": "7a3df80aedab",
				"bytes": 129962
			}
		],
		"digitalSourceType": "http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia"
	}
}, {
	origin: "https://tools.tracht-digital.de",
	about: "webpage"
});
// src/lib/editorialImages.ts
/** Illustrative subjects, never screenshots or promises about tool results. */
var categoryArtwork = {
	content: "content",
	developer: "developer",
	design: "design",
	marketing: "marketing",
	media: "media",
	security: "security",
	business: "business",
	compliance: "compliance",
	other: "hero"
};
var editorialSrc = (id, width = 960) => `/images/editorial/${id}-2026-${width}.webp`;
var editorialSrcset = (id) => [
	480,
	960,
	1440
].map((w) => `${editorialSrc(id, w)} ${w}w`).join(", ");
// src/lib/publicFetch.ts
/**
* A read of a PUBLIC API route, deliberately without the site key.
*
* Two routes this site renders from are public and must not carry the key:
*
*  - `/tools/tiers` — prices are public, and a key paired before the route
*    existed does not allow it; a refused key would also count as a rejection
*    and keep the page out of the cache (`src/middleware.ts`).
*  - `/content/blog/{slug}` — the blog CMS resolves WHICH blog from the key.
*    This site's key is a tools key with no blog binding, so with it the CMS
*    answers "no blog" for every article. Without a key it serves the default
*    blog, which is the Ratgeber.
*/
var PublicHttpError = class extends Error {
	status;
	constructor(status, url) {
		super(`HTTP ${status} for ${url}`);
		this.status = status;
	}
};
async function readPublicJson(url, timeoutMs = 8e3) {
	const res = await fetch(url, {
		headers: { Accept: "application/json" },
		signal: AbortSignal.timeout(timeoutMs)
	});
	if (!res.ok) throw new PublicHttpError(res.status, url);
	return await res.json();
}
// src/lib/premium.ts
/**
* Premium stages, as the admin manages them (`tds-ext-tools`, `/tools/tiers`).
*
* Premium is a monthly subscription since 2026-10-24: each stage has a FIXED
* monthly price, its advertising copy and the tools it unlocks. The site
* renders those prices server-side, so they are on the page for every visitor
* and every crawler; a stage change in the panel refreshes the cache.
*
* Fails soft to no stages: the premium block then still shows the tools, just
* without anything to book. One-off purchases made before stay valid (the
* backend honours them); this site no longer sells them.
*/
var NONE = {
	tiers: [],
	currency: "EUR"
};
var text = (v) => typeof v === "string" && v.trim() !== "" ? v.trim() : null;
var list = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim() !== "") : [];
/** Normalise the API payload; drops a stage without a name, a slug or a price. */
function parseTiers(data) {
	const tiers = [];
	for (const t of data.tiers ?? []) {
		const slug = text(t.slug);
		const name = text(t.name);
		const price = typeof t.price_cents === "number" && Number.isInteger(t.price_cents) ? t.price_cents : 0;
		if (!slug || !name || price <= 0) continue;
		tiers.push({
			slug,
			name,
			tagline: text(t.tagline),
			features: list(t.features),
			nameEn: text(t.name_en),
			taglineEn: text(t.tagline_en),
			featuresEn: list(t.features_en),
			priceCents: price,
			toolIds: list(t.tool_ids),
			highlight: t.highlight === true
		});
	}
	return {
		tiers,
		currency: typeof data.currency === "string" && /^[A-Z]{3}$/.test(data.currency) ? data.currency : "EUR"
	};
}
function premiumOffer() {
	return memoisedOr("tools:tiers", async () => parseTiers(await readPublicJson(`${apiBase()}/tools/tiers`)), () => NONE, "premium stages (none shown)");
}
/** The cheapest stage that unlocks the tool — what "Freischalten" on its page books. */
function cheapestTierFor(toolId, tiers) {
	let best = null;
	for (const t of tiers) if (t.toolIds.includes(toolId) && (best === null || t.priceCents < best.priceCents)) best = t;
	return best;
}
/** The stage in the page language; English falls back to the German copy field by field. */
function tierCopy(tier, lang) {
	if (lang === "en") return {
		name: tier.nameEn ?? tier.name,
		tagline: tier.taglineEn ?? tier.tagline,
		features: tier.featuresEn.length > 0 ? tier.featuresEn : tier.features
	};
	return {
		name: tier.name,
		tagline: tier.tagline,
		features: tier.features
	};
}
/** `990` → `9,90 €` (de) / `€9.90` (en). */
function formatPrice(cents, currency, lang) {
	return (cents / 100).toLocaleString(lang === "de" ? "de-DE" : "en-GB", {
		style: "currency",
		currency
	});
}
// src/components/AdSlot.astro
createAstro("https://tools.tracht-digital.de");
var $$AdSlot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AdSlot;
	const { client, slot, lang = "de" } = Astro.props;
	const t = lang === "de" ? {
		region: "Werbung",
		label: "Anzeige"
	} : {
		region: "Advertisement",
		label: "Advertisement"
	};
	return renderTemplate`${maybeRenderHead($$result)}<aside class="tds-adslot"${addAttribute(t.region, "aria-label")} data-astro-cid-ygkiugat><span class="tds-adslot__label" data-astro-cid-ygkiugat>${t.label}</span><ins class="adsbygoogle" style="display:block"${addAttribute(client, "data-ad-client")}${addAttribute(slot, "data-ad-slot")} data-ad-format="auto" data-full-width-responsive="true" data-astro-cid-ygkiugat></ins><script>
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  <\/script></aside>`;
}, "/src/components/AdSlot.astro", void 0);
// src/lib/jsonld.ts
/**
* Schema.org JSON-LD generators for the tools site.
*
* Ported from `tds-landingpage-frontend/src/lib/jsonld.ts` — same function
* names and shapes, so what is true about the structured data of one property
* stays true for the others. What is new here is the part the marketing site
* has no use for: a `SoftwareApplication` node per tool, and `HowTo`/`FAQPage`
* built from the per-tool guides.
*
* Every node is a plain object destined for `JSON.stringify` inside a
* `<script type="application/ld+json">`. Nodes are joined with {@link asGraph}
* rather than emitted as several script blocks: one `@graph` lets the nodes
* reference each other by `@id` (every tool points at the same organization
* node instead of restating the business), which is what makes the whole site
* read as one entity.
*/
/**
* Stable node ids. They are anchored on the MAIN site's origin, not this
* one — the organization behind these tools is the same entity the
* landingpage describes, and a second `#organization` id on a second origin
* would describe a second business.
*/
var ORG_ID = `${seoConfig.mainUrl}/#organization`;
var PERSON_ID = `${seoConfig.mainUrl}/#person`;
var WEBSITE_ID = `${seoConfig.url}/#website`;
/** The founder, referenced by the organization node. */
function personSchema() {
	return {
		"@type": "Person",
		"@id": PERSON_ID,
		name: seoConfig.founder.name,
		jobTitle: seoConfig.founder.jobTitle,
		worksFor: { "@id": ORG_ID },
		url: seoConfig.mainUrl,
		email: `mailto:${seoConfig.email}`,
		sameAs: Object.values(seoConfig.socials).filter(Boolean)
	};
}
/**
* Organization (+ ProfessionalService traits). Search engines treat
* ProfessionalService as a LocalBusiness subtype, which is what the business
* actually is. Street, postal code, phone and VAT ID match the Impressum.
*/
function organizationSchema() {
	const socials = Object.values(seoConfig.socials).filter(Boolean);
	const base = {
		"@type": ["Organization", "ProfessionalService"],
		"@id": ORG_ID,
		name: seoConfig.name,
		alternateName: seoConfig.shortName,
		legalName: seoConfig.legalName,
		vatID: seoConfig.vatID,
		url: seoConfig.mainUrl,
		email: `mailto:${seoConfig.email}`,
		telephone: seoConfig.telephone,
		logo: `${seoConfig.url}/brand/td-logomark.webp`,
		founder: { "@id": PERSON_ID },
		areaServed: seoConfig.areaServed.map((a) => ({
			"@type": "Place",
			name: a
		})),
		address: {
			"@type": "PostalAddress",
			streetAddress: seoConfig.address.streetAddress,
			postalCode: seoConfig.address.postalCode,
			addressLocality: seoConfig.address.addressLocality,
			addressRegion: seoConfig.address.addressRegion,
			addressCountry: seoConfig.address.addressCountry
		},
		geo: {
			"@type": "GeoCoordinates",
			latitude: seoConfig.geo.latitude,
			longitude: seoConfig.geo.longitude
		},
		knowsAbout: [...seoConfig.knowsAbout]
	};
	if (socials.length > 0) base.sameAs = socials;
	return base;
}
/** WebSite node for this property, published by the shared organization. */
function websiteSchema(description) {
	return {
		"@type": "WebSite",
		"@id": WEBSITE_ID,
		url: seoConfig.url,
		name: site.fullName,
		alternateName: site.name,
		description,
		publisher: { "@id": ORG_ID },
		inLanguage: ["de-DE", "en-GB"]
	};
}
/**
* The page itself as an entity: part of this property, published by the
* organisation, written by the person the Impressum names, dated.
*
* Ported from the marketing site, where the service and platform pages have
* carried it since 2026-09. A tool page used to declare the TOOL
* (`WebApplication`) and the breadcrumb but never the page, so nothing in the
* markup said when the text was last true or who stands behind it — the two
* things an answer engine weighs besides the content itself.
*
* Every value here must be visible on the page too: `dateModified` is the
* guide's "Stand" line, the author the byline beside it.
*/
function webPageNode(input) {
	return {
		"@type": "WebPage",
		"@id": `${input.url}#webpage`,
		url: input.url,
		name: input.name,
		description: input.description,
		inLanguage: input.lang === "de" ? "de-DE" : "en-GB",
		isPartOf: { "@id": WEBSITE_ID },
		publisher: { "@id": ORG_ID },
		author: { "@id": PERSON_ID },
		...input.dateModified ? { dateModified: input.dateModified } : {},
		...input.breadcrumbId ? { breadcrumb: { "@id": input.breadcrumbId } } : {}
	};
}
/**
* BreadcrumbList — emitted on every tool page. The page has always DRAWN a
* breadcrumb ("Alle Tools / QR-Code-Generator") and never declared one, so
* the hierarchy was visible to a reader and invisible to everything else.
*/
function breadcrumbSchema(items, id) {
	return {
		"@type": "BreadcrumbList",
		...id ? { "@id": id } : {},
		itemListElement: items.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: item.name,
			item: item.url
		}))
	};
}
/**
* The catalog itself, as an ordered list of tool pages.
*
* With `isFree` an entry names its tool as a `WebApplication` that points at
* the tool page's own `#app` node and says whether it is free. Prices stay on
* the tool page, where the current stage price is known.
*/
function itemListSchema(items) {
	return {
		"@type": "ItemList",
		itemListElement: items.map((item, i) => ({
			"@type": "ListItem",
			position: i + 1,
			...item.isFree === void 0 ? {
				name: item.name,
				url: item.url
			} : { item: {
				"@type": "WebApplication",
				"@id": `${item.url}#app`,
				name: item.name,
				url: item.url,
				isAccessibleForFree: item.isFree
			} }
		}))
	};
}
/**
* One tool as a SoftwareApplication (via its `WebApplication` subtype).
*
* A free tool gets `isAccessibleForFree: true` and an Offer at price 0 —
* both, deliberately: the boolean is what Google reads, and an `offers` node
* is what several AI answer engines look for before they will state a price.
* It used to emit `price: "0.00"` for everything including the premium PDF
* tool's real price, which stated the wrong thing about the one tool that
* charges money.
*/
function softwareApplicationSchema(input) {
	const currency = input.currency ?? "EUR";
	const price = input.isFree ? 0 : input.priceCents === null ? null : input.priceCents / 100;
	const offers = price === null ? {} : { offers: {
		"@type": "Offer",
		price: price.toFixed(2),
		priceCurrency: currency,
		availability: "https://schema.org/InStock",
		...input.monthly && !input.isFree ? { priceSpecification: {
			"@type": "UnitPriceSpecification",
			price: price.toFixed(2),
			priceCurrency: currency,
			referenceQuantity: {
				"@type": "QuantitativeValue",
				value: 1,
				unitCode: "MON"
			}
		} } : {}
	} };
	return {
		"@type": input.type,
		"@id": `${input.url}#app`,
		name: input.name,
		url: input.url,
		description: input.description,
		applicationCategory: "BusinessApplication",
		operatingSystem: "Web",
		browserRequirements: "Requires JavaScript",
		inLanguage: input.lang === "de" ? "de-DE" : "en-GB",
		isAccessibleForFree: input.isFree,
		...offers,
		provider: { "@id": ORG_ID },
		publisher: { "@id": ORG_ID },
		...input.keywords?.length ? { keywords: input.keywords.join(", ") } : {}
	};
}
/**
* FAQPage. The answer text must match the visible answer 1:1 or Google
* strips the rich result — which is why the page and this node are rendered
* from the same guide object rather than from two hand-kept copies.
*/
function faqPageSchema(items) {
	return {
		"@type": "FAQPage",
		mainEntity: items.map((item) => ({
			"@type": "Question",
			name: item.q,
			acceptedAnswer: {
				"@type": "Answer",
				text: item.a
			}
		}))
	};
}
/** HowTo — the "so gehen Sie vor" steps of a tool guide. */
function howToSchema(name, steps) {
	return {
		"@type": "HowTo",
		name,
		step: steps.map((step, i) => ({
			"@type": "HowToStep",
			position: i + 1,
			name: step.title,
			text: step.description
		}))
	};
}
/**
* Combine nodes into a single `@graph` — the canonical way to emit several
* typed entities in one script block without repeating `@context`.
*/
function asGraph(...nodes) {
	return {
		"@context": "https://schema.org",
		"@graph": nodes.filter(Boolean)
	};
}
export { $$Icon as C, renderScript as D, seasonGreetingMarkup as E, createComponent as O, imageObject as S, runtimeSetting as T, readPublicJson as _, itemListSchema as a, editorialSrcset as b, softwareApplicationSchema as c, $$AdSlot as d, cheapestTierFor as f, PublicHttpError as g, tierCopy as h, howToSchema as i, webPageNode as l, premiumOffer as m, breadcrumbSchema as n, organizationSchema as o, formatPrice as p, faqPageSchema as r, personSchema as s, asGraph as t, websiteSchema as u, categoryArtwork as v, $$Layout as w, imageHints as x, editorialSrc as y };
