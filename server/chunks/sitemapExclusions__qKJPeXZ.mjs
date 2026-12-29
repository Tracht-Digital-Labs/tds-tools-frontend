import { t as apiBase } from "./connection_B_GpUtxc.mjs";
import { i as createSitemapExclusions } from "./site_BP_r8uTf.mjs";
import { a as readContentJson, i as memoisedOr } from "./catalog_ChTg758-.mjs";
// node_modules/@tracht-digital-labs/tds-shared/dist/chunk-4DKQR7EN.js
var OG_LOCALE = {
	de: "de_DE",
	en: "en_GB"
};
function neutralPath(pathname) {
	return pathname.replace(/^\/en(?=\/|$)/, "") || "/";
}
function localizedPath(pathname, lang) {
	const neutral = neutralPath(pathname);
	if (lang === "de") return neutral;
	return neutral === "/" ? "/en/" : `/en${neutral}`;
}
// src/lib/seo.ts
/**
* SEO identity for the public tools site.
*
* This is the *who*, not the *what*: name, legal entity, NAP, coordinates,
* service area and topical focus. The copy (tagline, descriptions, category
* labels, sibling links) stays in `~/lib/site`; the JSON-LD renderers in
* `~/lib/jsonld` read from here.
*
* **Every value is a verbatim copy of `tds-landingpage-frontend/src/lib/seo.ts`.**
* That is the point: a local-business signal is only worth anything when the
* name, address and phone are byte-identical everywhere they appear (the
* Impressum, the landingpage's schema, the blog's, and this site's). A
* paraphrased street or a differently formatted phone number reads as a
* *different* business to a search engine, which is worse than emitting
* nothing at all. `seo.test.ts` compares the two files so a change on one side
* fails this build.
*
* What deliberately does NOT come along: `description` (this site describes
* tools, not services — see `site.description`), `pricing`, and the founder's
* `jobTitle` framing that only makes sense on the marketing site.
*/
var seoConfig = {
	/** Brand name as it should appear in search results. */
	name: "Tracht Digital Solutions",
	shortName: "TDS",
	/** This property's origin. Mirrors `astro.config.mjs#site` and `site.origin`. */
	url: "https://tools.tracht-digital.de",
	/** The main site — the entity all three properties belong to. */
	mainUrl: "https://tracht-digital.de",
	/** Sister origin where the journal lives. */
	blogUrl: "https://blog.tracht-digital.de",
	/** Verified contact channel. Safe to publish in schema. */
	email: "kontakt@tracht-digital.de",
	/** The business line, as in the Impressum and the Google Business Profile. */
	telephone: "+49 4151 8788264",
	/** Legal entity behind the brand. */
	legalName: "Julian Tracht",
	/** USt-IdNr. gemäß § 27a UStG — verified, matches the Impressum. */
	vatID: "DE450639725",
	founder: {
		name: "Julian Tracht",
		jobTitle: "Inhaber & Entwickler"
	},
	/** Verified business address (matches the Impressum). */
	address: {
		streetAddress: "Elbinger Straße 19",
		postalCode: "21493",
		addressLocality: "Schwarzenbek",
		addressRegion: "Schleswig-Holstein",
		addressCountry: "DE"
	},
	/** Approximate coordinates of the business address. */
	geo: {
		latitude: 53.504,
		longitude: 10.48
	},
	/** Service area for the ProfessionalService node. */
	areaServed: [
		"Hamburg",
		"Schwarzenbek",
		"Norddeutschland",
		"Deutschland"
	],
	/** Topics for schema `knowsAbout` — the keyword set the brand targets. */
	knowsAbout: [
		"Digitalisierung für Unternehmen",
		"Prozessautomatisierung",
		"Webentwicklung",
		"Webshop",
		"Onlineshop für lokale Geschäfte",
		"Individualsoftware",
		"App-Entwicklung",
		"IT-Beratung"
	],
	/** Public social URLs — surface in JSON-LD `sameAs`. */
	socials: {
		linkedin: "https://www.linkedin.com/in/julian-tracht/",
		xing: "https://www.xing.com/profile/Julian_Tracht073797",
		github: "https://github.com/Tracht-Digital-Labs",
		freelancermap: "https://www.freelancermap.de/profil/fullstack-entwickler-und-projektmanager",
		google: "https://www.google.com/search?kgmid=/g/11lzbmp0c2"
	},
	/**
	* Default OG card, generated at build time by `src/pages/og/default.png.ts`.
	*
	* It used to be `/og-default.png`, a path that existed in NO repo — not in
	* `public/`, not in the built `dist/`. So every share of this site on
	* LinkedIn, WhatsApp or X rendered with a blank card from the day the site
	* launched, and nothing anywhere reported it: the tag is well-formed, the
	* build is green, and the only symptom lives in someone else's preview
	* pane. `seo.test.ts` now pins the path against the route that emits it.
	*/
	defaultOgImage: "/og/default.png"
};
/**
* Every URL that shares one page's hreflang group. A pure prefix operation
* here, which is the whole reason the English tree was built with identical
* slugs. When `EN_ENABLED` is false there is no English tree.
*/
function hreflangGroup(pathname) {
	const neutral = neutralPath(pathname);
	return ["de", "en"].map((lang) => localizedPath(neutral, lang));
}
var exclusions = createSitemapExclusions({
	siteId: "tools",
	contentBase: () => `${apiBase()}/content`,
	read: (url) => readContentJson(url),
	memo: (key, load, fallback, label) => memoisedOr(key, load, () => fallback, label),
	hreflangGroup,
	disabled: false
});
/** The patterns, memoised for the render generation; failures exclude nothing. */
var exclusionPatterns = exclusions.exclusionPatterns;
/** Is this page excluded — counting its English or German twin as the same page? */
var isExcluded = exclusions.isExcluded;
export { OG_LOCALE as a, seoConfig as i, hreflangGroup as n, localizedPath as o, isExcluded as r, neutralPath as s, exclusionPatterns as t };
