// node_modules/@tracht-digital-labs/tds-tool-businesscard/src/cardpage/model.ts
/**
* The digital business card (premium): its shape, its limits and every link
* it may produce.
*
* `tds-ext-tools-pkg` (`CardPagePayload`) is the security boundary and stores
* only what passes its rules. This module mirrors those rules so the editor can
* say what is wrong before saving, and `normalize` applies them once more
* wherever a stored card is rendered: a card is shown under the domain the
* session cookie lives on, so no field reaches the page without being checked
* here too. Every `href` on a card comes from the helpers below.
*/
var CARD_PAGE_TOOL_ID = "digital-businesscard";
var THEMES = ["navy", "bordeaux"];
var PROFILE_KINDS = [
	"linkedin",
	"xing",
	"github",
	"instagram",
	"facebook",
	"youtube",
	"tiktok",
	"x",
	"behance",
	"dribbble"
];
var PROFILE_LABELS = {
	linkedin: "LinkedIn",
	xing: "XING",
	github: "GitHub",
	instagram: "Instagram",
	facebook: "Facebook",
	youtube: "YouTube",
	tiktok: "TikTok",
	x: "X",
	behance: "Behance",
	dribbble: "Dribbble"
};
/** Field caps, the same numbers as the server's. */
var LIMITS = {
	name: 80,
	role: 120,
	company: 80,
	bio: 400,
	place: 80,
	email: 120,
	phone: 30,
	url: 300,
	pageLabel: 40
};
function emptyCard() {
	return {
		schema: 1,
		name: "",
		role: "",
		company: "",
		bio: "",
		place: "",
		theme: "navy",
		phone: "",
		mobile: "",
		whatsapp: false,
		email: "",
		website: "",
		pages: [],
		profiles: [],
		imprint: ""
	};
}
var RESERVED = /* @__PURE__ */ new Set([
	"about",
	"admin",
	"api",
	"app",
	"assets",
	"auth",
	"card",
	"cards",
	"datenschutz",
	"de",
	"en",
	"favicon",
	"help",
	"hilfe",
	"impressum",
	"install",
	"karte",
	"karten",
	"kontakt",
	"login",
	"logout",
	"neu",
	"new",
	"null",
	"premium",
	"robots",
	"settings",
	"shop",
	"sitemap",
	"static",
	"support",
	"test",
	"tools",
	"undefined",
	"visitenkarte",
	"www"
]);
var RESERVED_PREFIXES = ["tracht", "tds"];
/** Why an address cannot be used, or null. Taken or free is the server's answer. */
function slugError(slug) {
	if (!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(slug) || slug.includes("--")) return "format";
	if (RESERVED.has(slug) || RESERVED_PREFIXES.some((p) => slug.startsWith(p))) return "reserved";
	return null;
}
/** A suggestion from a name: "Anna Müller" → "anna-mueller". */
function slugFrom(text) {
	return text.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/, "");
}
/** Plain text: control characters and line breaks out, spaces collapsed, capped. */
function cleanText(value, max) {
	if (typeof value !== "string") return "";
	return value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, max);
}
/** An https address with a real host and no credentials, or null. */
function safeHttps(value) {
	const text = cleanText(value, LIMITS.url);
	if (text === "" || /\s/.test(text)) return null;
	let url;
	try {
		url = new URL(text);
	} catch {
		return null;
	}
	if (url.protocol !== "https:" || !url.hostname.includes(".") || url.username !== "" || url.password !== "") return null;
	return text;
}
var PHONE = /^\+?[0-9][0-9 /()-]{4,28}$/;
function validPhone(value) {
	return PHONE.test(value);
}
function validEmail(value) {
	return /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/.test(value) && value.length <= LIMITS.email;
}
/** The first rule the card breaks, in form order, or null. Mirrors the server. */
function cardError(card) {
	if (cleanText(card.name, LIMITS.name) === "") return "name";
	for (const phone of [card.phone, card.mobile]) {
		const value = cleanText(phone, LIMITS.phone);
		if (value !== "" && !validPhone(value)) return "phone";
	}
	const email = cleanText(card.email, LIMITS.email);
	if (email !== "" && !validEmail(email)) return "email";
	if (cleanText(card.phone, LIMITS.phone) === "" && cleanText(card.mobile, LIMITS.phone) === "" && email === "") return "reach";
	if (card.website.trim() !== "" && safeHttps(card.website) === null) return "website";
	if (card.imprint.trim() !== "" && safeHttps(card.imprint) === null) return "imprint";
	const pages = card.pages.filter((p) => p.label.trim() !== "" || p.url.trim() !== "");
	if (pages.some((p) => cleanText(p.label, LIMITS.pageLabel) === "" || safeHttps(p.url) === null)) return "page";
	if (pages.length > 6) return "pages";
	if (card.profiles.some((p) => p.url.trim() !== "" && safeHttps(p.url) === null)) return "profile";
	return null;
}
/**
* A stored card in its canonical shape, every field checked again, or null if
* it has no name. Invalid links are dropped rather than rendered.
*/
function normalize(data) {
	if (typeof data !== "object" || data === null || Array.isArray(data)) return null;
	const d = data;
	const name = cleanText(d.name, LIMITS.name);
	if (name === "") return null;
	const phoneOf = (v) => {
		const p = cleanText(v, LIMITS.phone);
		return validPhone(p) ? p : "";
	};
	const email = cleanText(d.email, LIMITS.email);
	const mobile = phoneOf(d.mobile);
	const list = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "object" && x !== null) : [];
	const pages = [];
	for (const p of list(d.pages)) {
		const label = cleanText(p.label, LIMITS.pageLabel);
		const url = safeHttps(p.url);
		if (label !== "" && url !== null && pages.length < 6) pages.push({
			label,
			url
		});
	}
	const profiles = [];
	for (const p of list(d.profiles)) {
		const kind = p.kind;
		const url = safeHttps(p.url);
		if (PROFILE_KINDS.includes(kind) && url !== null && !profiles.some((x) => x.kind === kind)) profiles.push({
			kind,
			url
		});
	}
	return {
		schema: 1,
		name,
		role: cleanText(d.role, LIMITS.role),
		company: cleanText(d.company, LIMITS.company),
		bio: cleanText(d.bio, LIMITS.bio),
		place: cleanText(d.place, LIMITS.place),
		theme: THEMES.includes(d.theme) ? d.theme : "navy",
		phone: phoneOf(d.phone),
		mobile,
		whatsapp: mobile !== "" && d.whatsapp === true,
		email: validEmail(email) ? email : "",
		website: safeHttps(d.website) ?? "",
		pages,
		profiles,
		imprint: safeHttps(d.imprint) ?? ""
	};
}
/** Digits with an optional leading +, the only form a tel: link carries. */
function dialable(phone) {
	const digits = phone.replace(/[^0-9+]/g, "");
	return digits.startsWith("+") ? "+" + digits.slice(1).replace(/\+/g, "") : digits.replace(/\+/g, "");
}
function telHref(phone) {
	return validPhone(phone) ? `tel:${dialable(phone)}` : null;
}
function mailHref(email) {
	return validEmail(email) ? `mailto:${email}` : null;
}
/**
* wa.me wants the number in international form without + or leading zeros.
* A national number ("0151 …") is read as German.
*/
function whatsappHref(mobile) {
	if (!validPhone(mobile)) return null;
	let digits = dialable(mobile);
	if (digits.startsWith("+")) digits = digits.slice(1);
	else if (digits.startsWith("00")) digits = digits.slice(2);
	else if (digits.startsWith("0")) digits = "49" + digits.slice(1);
	return digits.length >= 6 ? `https://wa.me/${digits}` : null;
}
/** The host of an address for display: "https://www.example.org/x" → "example.org". */
function hostOf(url) {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
}
/** RFC 6350 text escaping: backslash, comma, semicolon, line break. */
function vcardEscape(value) {
	return value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\r?\n/g, "\\n");
}
/** Lines longer than 75 octets are folded with CRLF + space, never inside a character. */
function fold(line) {
	const out = [];
	let current = "";
	let bytes = 0;
	for (const ch of line) {
		const size = new TextEncoder().encode(ch).length;
		if (bytes + size > (out.length === 0 ? 75 : 74)) {
			out.push(current);
			current = "";
			bytes = 0;
		}
		current += ch;
		bytes += size;
	}
	out.push(current);
	return out.join("\r\n ");
}
/** A vCard 3.0 of the card, with the card's own address as its first URL. */
function toVcard(card, cardUrl) {
	const parts = card.name.split(" ");
	const family = parts.length > 1 ? parts[parts.length - 1] : card.name;
	const given = parts.length > 1 ? parts.slice(0, -1).join(" ") : "";
	const lines = [
		"BEGIN:VCARD",
		"VERSION:3.0",
		`N:${vcardEscape(family)};${vcardEscape(given)};;;`,
		`FN:${vcardEscape(card.name)}`
	];
	if (card.company) lines.push(`ORG:${vcardEscape(card.company)}`);
	if (card.role) lines.push(`TITLE:${vcardEscape(card.role)}`);
	if (card.phone && validPhone(card.phone)) lines.push(`TEL;TYPE=WORK,VOICE:${dialable(card.phone)}`);
	if (card.mobile && validPhone(card.mobile)) lines.push(`TEL;TYPE=CELL:${dialable(card.mobile)}`);
	if (card.email && validEmail(card.email)) lines.push(`EMAIL;TYPE=INTERNET:${vcardEscape(card.email)}`);
	const own = safeHttps(cardUrl);
	if (own) lines.push(`URL:${vcardEscape(own)}`);
	const website = safeHttps(card.website);
	if (website) lines.push(`URL;TYPE=WORK:${vcardEscape(website)}`);
	if (card.place) lines.push(`ADR;TYPE=WORK:;;;${vcardEscape(card.place)};;;`);
	if (card.bio) lines.push(`NOTE:${vcardEscape(card.bio)}`);
	lines.push("END:VCARD");
	return lines.map(fold).join("\r\n") + "\r\n";
}
export { THEMES as a, hostOf as c, slugError as d, slugFrom as f, whatsappHref as h, PROFILE_LABELS as i, mailHref as l, toVcard as m, LIMITS as n, cardError as o, telHref as p, PROFILE_KINDS as r, emptyCard as s, CARD_PAGE_TOOL_ID as t, normalize as u };
