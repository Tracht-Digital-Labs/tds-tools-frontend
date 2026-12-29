import { d as slugError, u as normalize } from "./model_BtSyk3Qb.mjs";
import { t as apiBase } from "./connection_B_GpUtxc.mjs";
import { n as readPublicJson, t as PublicHttpError } from "./publicFetch_DwT-hG68.mjs";
// src/lib/cardPage.ts
async function lookupCard(slug) {
	if (slugError(slug) !== null) return { state: "missing" };
	try {
		const res = await readPublicJson(`${apiBase()}/tools/card?slug=${encodeURIComponent(slug)}`);
		const card = normalize(res.card?.data);
		return card ? {
			state: "found",
			card
		} : { state: "missing" };
	} catch (e) {
		return e instanceof PublicHttpError && e.status === 404 ? { state: "missing" } : { state: "unavailable" };
	}
}
/** The headers of every card response: never stored, never indexed. */
var CARD_HEADERS = {
	"Cache-Control": "no-store",
	"X-Robots-Tag": "noindex, nofollow"
};
/** Status and headers of a card page, set by the page before anything renders. */
function respondToCard(response, found) {
	for (const [name, value] of Object.entries(CARD_HEADERS)) response.headers.set(name, value);
	if (found.state !== "found") response.status = found.state === "missing" ? 404 : 503;
}
function cardPath(slug, lang) {
	return `${lang === "en" ? "/en" : ""}/karte/${slug}`;
}
var cardVcardPath = (slug) => `/karte/${slug}.vcf`;
export { respondToCard as a, lookupCard as i, cardPath as n, cardVcardPath as r, CARD_HEADERS as t };
